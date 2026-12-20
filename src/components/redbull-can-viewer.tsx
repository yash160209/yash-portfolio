"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { Group, Object3D, Texture, WebGLRenderTarget, WebGLRenderer } from "three";
import styles from "./redbull-can-viewer.module.css";

type ViewerStatus = "loading" | "ready" | "webgl-unavailable" | "model-error";

type ModelDiagnostics = {
  meshes: number;
  materials: number;
  textures: number;
};

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
  startRotationX: number;
  startRotationY: number;
};

const defaultModelUrl = "/models/redbull-web-can.glb";
const targetCanHeight = 2.55;

function disposeModel(three: typeof import("three"), root: Object3D) {
  const textures = new Set<Texture>();

  root.traverse((object) => {
    if (!(object instanceof three.Mesh)) {
      return;
    }

    object.geometry.dispose();

    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value instanceof three.Texture) {
          textures.add(value);
        }
      }

      material.dispose();
    }
  });

  textures.forEach((texture) => texture.dispose());
}

export function RedBullCanViewer({ modelUrl = defaultModelUrl }: { modelUrl?: string }) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const interactiveGroupRef = useRef<Group | null>(null);
  const drawRef = useRef<(() => void) | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const instructionsId = useId();
  const [status, setStatus] = useState<ViewerStatus>("loading");
  const [diagnostics, setDiagnostics] = useState<ModelDiagnostics>({
    meshes: 0,
    materials: 0,
    textures: 0,
  });

  useEffect(() => {
    const viewer = viewerRef.current;
    const canvas = canvasRef.current;
    if (!viewer || !canvas) {
      return;
    }

    let disposed = false;
    let webglUnavailable = false;
    let isVisible = false;
    let prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame: number | null = null;
    let elapsedSeconds = 0;
    let previousFrameTime = 0;
    let three: typeof import("three") | null = null;
    let renderer: WebGLRenderer | null = null;
    let scene: import("three").Scene | null = null;
    let camera: import("three").PerspectiveCamera | null = null;
    let automaticRotation: Group | null = null;
    let loadedModel: Object3D | null = null;
    let environmentTarget: WebGLRenderTarget | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let usesWindowResize = false;

    const draw = () => {
      if (renderer && scene && camera) {
        renderer.render(scene, camera);
      }
    };

    drawRef.current = draw;

    const stopAnimation = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
      previousFrameTime = 0;
    };

    const animate = (time: number) => {
      if (
        disposed ||
        !isVisible ||
        document.hidden ||
        prefersReducedMotion ||
        !automaticRotation
      ) {
        animationFrame = null;
        return;
      }

      const delta = previousFrameTime === 0 ? 0 : Math.min((time - previousFrameTime) / 1000, 0.05);
      previousFrameTime = time;
      elapsedSeconds += delta;
      automaticRotation.rotation.y += delta * 0.32;
      automaticRotation.position.y = Math.sin(elapsedSeconds * 0.85) * 0.055;
      draw();
      animationFrame = window.requestAnimationFrame(animate);
    };

    const syncAnimation = () => {
      if (!renderer) {
        return;
      }

      if (prefersReducedMotion || !isVisible || document.hidden || !automaticRotation) {
        stopAnimation();
        if (automaticRotation) {
          automaticRotation.position.y = 0;
        }
        draw();
        return;
      }

      if (animationFrame === null) {
        previousFrameTime = 0;
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    const handleVisibilityChange = () => syncAnimation();
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      syncAnimation();
    };
    const handleWebGLContextLost = (event: Event) => {
      event.preventDefault();
      webglUnavailable = true;
      stopAnimation();
      if (!disposed) {
        console.warn("The WebGL context for the Red Bull can viewer was lost.");
        setStatus("webgl-unavailable");
      }
    };
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const resize = () => {
      if (!renderer || !camera) {
        return;
      }

      const width = viewer.clientWidth;
      const height = viewer.clientHeight;
      if (width === 0 || height === 0) {
        return;
      }

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      draw();
    };

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(viewer);
    } else {
      usesWindowResize = true;
      window.addEventListener("resize", resize);
    }

    let hasStartedLoading = false;
    const loadScene = async () => {
      if (hasStartedLoading || disposed) {
        return;
      }
      hasStartedLoading = true;

      try {
        const [threeModule, loaderModule, environmentModule] = await Promise.all([
          import("three"),
          import("three/addons/loaders/GLTFLoader.js"),
          import("three/addons/environments/RoomEnvironment.js"),
        ]);
        if (disposed) {
          return;
        }

        three = threeModule;
        scene = new three.Scene();
        scene.background = null;

        camera = new three.PerspectiveCamera(30, 1, 0.1, 100);
        camera.position.set(0, 0, 7.6);
        scene.add(camera);

        const keyLight = new three.DirectionalLight(0xffffff, 3.1);
        keyLight.position.set(-3.5, 4.5, 5);
        scene.add(keyLight);

        const fillLight = new three.DirectionalLight(0x00e5ff, 0.75);
        fillLight.position.set(4, 1.5, 3);
        scene.add(fillLight);

        const rimLight = new three.DirectionalLight(0xffffff, 2.2);
        rimLight.position.set(1.5, 3, -4);
        scene.add(rimLight);

        scene.add(new three.HemisphereLight(0xf1f3f8, 0x171329, 1.1));

        try {
          renderer = new three.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: window.devicePixelRatio <= 1.5,
            powerPreference: "low-power",
          });
        } catch (error) {
          webglUnavailable = true;
          console.warn("WebGL could not be initialized for the Red Bull can viewer.", error);
          setStatus("webgl-unavailable");
          return;
        }

        canvas.addEventListener("webglcontextlost", handleWebGLContextLost);
        renderer.outputColorSpace = three.SRGBColorSpace;
        renderer.toneMapping = three.NoToneMapping;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setClearColor(0x171329, 0);
        resize();

        try {
          const pmremGenerator = new three.PMREMGenerator(renderer);
          const roomEnvironment = new environmentModule.RoomEnvironment();
          environmentTarget = pmremGenerator.fromScene(roomEnvironment);
          scene.environment = environmentTarget.texture;
          roomEnvironment.dispose();
          pmremGenerator.dispose();
        } catch (error) {
          console.error("The studio reflection environment could not be created.", error);
        }

        const loader = new loaderModule.GLTFLoader();
        loader.load(
          modelUrl,
          (gltf) => {
            if (disposed || webglUnavailable) {
              disposeModel(threeModule, gltf.scene);
              return;
            }

            try {
              const modelBounds = new threeModule.Box3().setFromObject(gltf.scene);
              const modelSize = modelBounds.getSize(new threeModule.Vector3());
              const modelCenter = modelBounds.getCenter(new threeModule.Vector3());

              if (!Number.isFinite(modelSize.y) || modelSize.y <= 0) {
                throw new Error("The GLB contains no measurable model geometry.");
              }

              let meshCount = 0;
              let materialCount = 0;
              const textures = new Set<Texture>();

              gltf.scene.traverse((object) => {
                if (!(object instanceof threeModule.Mesh)) {
                  return;
                }

                meshCount += 1;
                const materials = Array.isArray(object.material) ? object.material : [object.material];
                for (const material of materials) {
                  materialCount += 1;
                  for (const value of Object.values(material)) {
                    if (value instanceof threeModule.Texture) {
                      textures.add(value);
                    }
                  }
                }
              });

              if (meshCount === 0 || textures.size === 0) {
                throw new Error("The original GLB did not provide its expected geometry and embedded texture.");
              }

              const rotationGroup = new threeModule.Group();
              const interactiveGroup = new threeModule.Group();
              gltf.scene.position.sub(modelCenter);
              interactiveGroup.scale.setScalar(targetCanHeight / modelSize.y);
              interactiveGroup.add(gltf.scene);
              rotationGroup.add(interactiveGroup);
              scene?.add(rotationGroup);

              loadedModel = gltf.scene;
              automaticRotation = rotationGroup;
              interactiveGroupRef.current = interactiveGroup;
              setDiagnostics({
                meshes: meshCount,
                materials: materialCount,
                textures: textures.size,
              });
              setStatus("ready");
              syncAnimation();
            } catch (error) {
              console.error("The original Red Bull can model could not be prepared.", error);
              disposeModel(threeModule, gltf.scene);
              setStatus("model-error");
            }
          },
          undefined,
          (error) => {
            if (!disposed) {
              console.error("The original Red Bull can GLB failed to load.", error);
              setStatus("model-error");
            }
          },
        );
      } catch (error) {
        if (!disposed) {
          console.error("The 3D viewer libraries could not be loaded.", error);
          setStatus("model-error");
        }
      }
    };

    if ("IntersectionObserver" in window) {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          if (isVisible) {
            void loadScene();
          }
          syncAnimation();
        },
        { rootMargin: "160px" },
      );
      intersectionObserver.observe(viewer);
    } else {
      isVisible = true;
      void loadScene();
    }

    return () => {
      disposed = true;
      stopAnimation();
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      if (usesWindowResize) {
        window.removeEventListener("resize", resize);
      }
      motionPreference.removeEventListener("change", handleMotionPreferenceChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleWebGLContextLost);
      drawRef.current = null;
      interactiveGroupRef.current = null;

      if (three && loadedModel) {
        disposeModel(three, loadedModel);
      }
      environmentTarget?.dispose();
      if (scene) {
        scene.environment = null;
      }
      renderer?.dispose();
    };
  }, [modelUrl]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const group = interactiveGroupRef.current;
    if (!group || event.button !== 0) {
      return;
    }

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startRotationX: group.rotation.x,
      startRotationY: group.rotation.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const group = interactiveGroupRef.current;
    if (!drag || !group || drag.pointerId !== event.pointerId) {
      return;
    }

    group.rotation.y = drag.startRotationY + (event.clientX - drag.startX) * 0.008;
    group.rotation.x = Math.max(
      -0.22,
      Math.min(0.22, drag.startRotationX + (event.clientY - drag.startY) * 0.003),
    );
    drawRef.current?.();
  };

  const finishPointerDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) {
      return;
    }

    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const group = interactiveGroupRef.current;
    if (!group) {
      return;
    }

    const rotationStep = 0.12;
    if (event.key === "ArrowLeft") {
      group.rotation.y -= rotationStep;
    } else if (event.key === "ArrowRight") {
      group.rotation.y += rotationStep;
    } else if (event.key === "ArrowUp") {
      group.rotation.x = Math.max(-0.22, group.rotation.x - rotationStep);
    } else if (event.key === "ArrowDown") {
      group.rotation.x = Math.min(0.22, group.rotation.x + rotationStep);
    } else {
      return;
    }

    event.preventDefault();
    drawRef.current?.();
  };

  const stateMessage = {
    loading: "Loading the original 3D model…",
    ready: "Original Red Bull can model loaded.",
    "webgl-unavailable": "WebGL is unavailable in this browser.",
    "model-error": "The original 3D model could not be loaded.",
  }[status];

  return (
    <div
      className={styles.viewer}
      ref={viewerRef}
      role="group"
      tabIndex={0}
      aria-label="Interactive 3D Red Bull can model"
      aria-describedby={instructionsId}
      data-model-status={status}
      data-mesh-count={diagnostics.meshes}
      data-material-count={diagnostics.materials}
      data-texture-count={diagnostics.textures}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointerDrag}
      onPointerCancel={finishPointerDrag}
      onLostPointerCapture={() => {
        dragRef.current = null;
      }}
      onKeyDown={handleKeyDown}
    >
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div className={styles.metadata} aria-hidden="true">
        <span>ORIGINAL BLENDER MODEL</span>
        <span>
          {status === "ready"
            ? "GLB / READY"
            : status === "loading"
              ? "GLB / LOADING"
              : "GLB / UNAVAILABLE"}
        </span>
      </div>
      <p className={styles.partnershipDisclaimer}>
        Independent 3D Illustration — Not affiliated with, sponsored by, or partnered with Red Bull.
      </p>
      <p className={styles.srOnly} role="status" aria-live="polite">
        {stateMessage}
      </p>
      {status === "loading" && (
        <p className={styles.loadingMessage} aria-hidden="true">
          Loading the original 3D model…
        </p>
      )}
      {(status === "webgl-unavailable" || status === "model-error") && (
        <div className={styles.fallback} role="alert">
          <p>{stateMessage}</p>
          <a href={modelUrl} download>
            Download the original GLB
          </a>
        </div>
      )}
      <span className={styles.dragHint} aria-hidden="true">
        DRAG TO ROTATE · ARROW KEYS
      </span>
      <span id={instructionsId} className={styles.srOnly}>
        Drag horizontally to rotate the can, or focus this viewer and use the arrow keys.
      </span>
    </div>
  );
}
