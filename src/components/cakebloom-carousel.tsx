"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Props = {
  compact: boolean;
  previewHref?: string;
};

const screenshots = [
  {
    src: "/images/cakebloom-home.png",
    alt: "CakeBloom homepage with a featured cake hero and custom-order call to action",
    label: "Homepage",
  },
  {
    src: "/images/cakebloom-3.png.png",
    alt: "CakeBloom page displaying a gallery of cake photographs",
    label: "Cake gallery",
  },
  {
    src: "/images/cakebloom-4.png.png",
    alt: "CakeBloom custom-order page with a form for cake requests",
    label: "Custom-order form",
  },
  {
    src: "/images/cakebloom-2.png.png",
    alt: "CakeBloom collection page with cake product cards",
    label: "Cake collection",
  },
  {
    src: "/images/cakebloom-5.png.png",
    alt: "CakeBloom bakery story section with an unavailable image placeholder in the captured page",
    label: "Bakery story",
  },
  {
    src: "/images/cakebloom-6.png.png",
    alt: "CakeBloom contact page with bakery contact details and options",
    label: "Contact details",
  },
];

export function CakeBloomCarousel({ compact, previewHref }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedSlides, setVisitedSlides] = useState([0]);
  const [failedImages, setFailedImages] = useState<number[]>([]);
  const [hasEntered, setHasEntered] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  function showSlide(index: number) {
    const nextIndex = (index + screenshots.length) % screenshots.length;
    setActiveIndex(nextIndex);
    setVisitedSlides((visited) =>
      visited.includes(nextIndex) ? visited : [...visited, nextIndex],
    );
  }

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || hasEntered) return;

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(carousel);
    return () => observer.disconnect();
  }, [hasEntered]);

  function renderSlideImage(index: number) {
    const screenshot = screenshots[index];
    const imageFailed = failedImages.includes(index);

    if (!visitedSlides.includes(index)) return null;

    if (imageFailed) {
      return (
        <div className="cakebloom-carousel-fallback" role="img" aria-label={`${screenshot.alt} unavailable`}>
          Screenshot unavailable
        </div>
      );
    }

    return (
      <Image
        className="cakebloom-carousel-image"
        src={screenshot.src}
        alt={screenshot.alt}
        fill
        loading={!compact && index === 0 ? "eager" : "lazy"}
        fetchPriority={!compact && index === 0 ? "high" : "auto"}
        sizes={
          compact
            ? "(max-width: 700px) calc(100vw - 40px), (max-width: 1000px) 48vw, 38vw"
            : "(max-width: 760px) 100vw, 90vw"
        }
        onError={() => {
          setFailedImages((failed) =>
            failed.includes(index) ? failed : [...failed, index],
          );
        }}
      />
    );
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1);
    }
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;

    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(distance) > 45) {
      showSlide(activeIndex + (distance < 0 ? 1 : -1));
    }
  }

  const screenshot = screenshots[activeIndex];

  return (
    <div
      ref={carouselRef}
      className={`project-visual visual-cake cakebloom-carousel${compact ? " is-compact" : " is-detail"}${hasEntered ? " has-entered" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="CakeBloom website screenshots"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={handleTouchEnd}
    >
      <div className="cakebloom-carousel-frame" aria-live="polite">
        <div
          className="cakebloom-carousel-track"
          style={{ transform: `translate3d(-${activeIndex * (100 / screenshots.length)}%, 0, 0)` }}
        >
          {screenshots.map((item, index) => {
            const isActive = index === activeIndex;
            const image = (
              <div className="cakebloom-carousel-image-motion">
                {renderSlideImage(index)}
              </div>
            );

            return (
              <div
                key={item.src}
                className={`cakebloom-carousel-slide${isActive ? " is-active" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${screenshots.length}: ${item.label}`}
                aria-hidden={!isActive}
              >
                {previewHref && visitedSlides.includes(index) && !failedImages.includes(index) ? (
                  <Link
                    className="cakebloom-carousel-image-link"
                    href={previewHref}
                    aria-label={`View CakeBloom project details — ${item.label}`}
                    tabIndex={isActive ? undefined : -1}
                  >
                    {image}
                  </Link>
                ) : (
                  image
                )}
              </div>
            );
          })}
        </div>
      </div>

      <button
        className="cakebloom-carousel-arrow cakebloom-carousel-prev"
        type="button"
        aria-label="Show previous CakeBloom screenshot"
        onClick={() => showSlide(activeIndex - 1)}
      >
        <span aria-hidden="true">←</span>
      </button>
      <button
        className="cakebloom-carousel-arrow cakebloom-carousel-next"
        type="button"
        aria-label="Show next CakeBloom screenshot"
        onClick={() => showSlide(activeIndex + 1)}
      >
        <span aria-hidden="true">→</span>
      </button>
      <div className="cakebloom-carousel-dots" aria-label="Choose a screenshot">
        {screenshots.map((item, index) => (
          <button
            key={item.src}
            className="cakebloom-carousel-dot"
            type="button"
            aria-label={`Show screenshot ${index + 1}: ${item.label}`}
            aria-pressed={index === activeIndex}
            onClick={() => showSlide(index)}
          />
        ))}
      </div>
      <span className="cakebloom-carousel-status" aria-live="polite" aria-atomic="true">
        {screenshot.label}, screenshot {activeIndex + 1} of {screenshots.length}
      </span>
    </div>
  );
}
