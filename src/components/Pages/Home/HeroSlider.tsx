"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import hero1 from "../../../assets/hero/hero-1.png";
import hero2 from "../../../assets/hero/hero-2.png";
import hero3 from "../../../assets/hero/hero-3.png";
import hero4 from "../../../assets/hero/hero-4.png";
import hero5 from "../../../assets/hero/hero-5.png";
import hero6 from "../../../assets/hero/hero-6.png";

const slides = [hero1, hero2, hero3, hero4, hero5, hero6];

type HeroSliderProps = {
  className?: string;
  imgClassName?: string;
  width: number;
  height: number;
  showDots?: boolean;
};

const HeroSlider = ({
  className = "",
  imgClassName = "",
  width,
  height,
  showDots = true,
}: HeroSliderProps) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Respect users who prefer reduced motion: don't auto-advance for them.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || slides.length <= 1) return;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {slides.map((img, i) => (
        <Image
          key={i}
          src={img.src}
          alt="featured gadgets"
          width={width}
          height={height}
          priority={i === 0}
          className={`${imgClassName} transition-opacity duration-700 ease-out ${
            i === 0 ? "relative" : "absolute inset-0"
          } ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {showDots && slides.length > 1 && (
        <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === active
                  ? "w-6 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HeroSlider;