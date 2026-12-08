"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type GalleryImage = { src: string; alt: string };

// Swipeable photo gallery: swipe or scroll sideways on touch/trackpad,
// or use the arrow buttons and dots.
export default function CommissionGallery({ images }: { images: GalleryImage[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const index = Math.round(track.scrollLeft / track.clientWidth);
      setActive(Math.max(0, Math.min(images.length - 1, index)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [images.length]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = (index + images.length) % images.length;
    track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
  };

  if (images.length === 0) return null;

  return (
    <div className="studio-gallery" aria-roledescription="carousel" aria-label="Crochet work">
      <div className="studio-gallery-track" ref={trackRef} tabIndex={0}>
        {images.map((image, index) => (
          <div
            className="studio-gallery-slide"
            key={image.src}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${images.length}`}
          >
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 860px) 92vw, 45vw" />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button className="studio-gallery-arrow studio-gallery-prev" type="button" onClick={() => goTo(active - 1)} aria-label="Previous photo">
            <ChevronLeft size={22} />
          </button>
          <button className="studio-gallery-arrow studio-gallery-next" type="button" onClick={() => goTo(active + 1)} aria-label="Next photo">
            <ChevronRight size={22} />
          </button>
          <div className="studio-gallery-dots">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                className={index === active ? "active" : undefined}
                onClick={() => goTo(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === active}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
