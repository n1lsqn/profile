"use client";

import React, {
  useEffect,
  useState,
} from "react";

const preload = (url: string) => {
  const img = new Image();
  img.src = url;
};

export default function LoadingScreen() {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    preload("/assets/banner.webp");
    preload("/assets/25-05-09 02-23-43 at_2.png");
    preload("/assets/bg_blur.webp");

    const timer = setTimeout(() => {
      setFadeOut(true);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`
        fixed
        inset-0
        z-[9999]

        flex
        items-center
        justify-center

        bg-[url('/assets/bg_blur.webp')]
        bg-cover
        bg-center

        before:absolute
        before:inset-0
        before:bg-white/65
        before:pointer-events-none

        dark:before:bg-[#080d14]/60

        backdrop-blur-xl

        transition-opacity
        duration-500

        ${
          fadeOut
            ? "pointer-events-none opacity-0"
            : "opacity-100"
        }
      `}
    >
      <div
        className="
          relative
          z-10

          h-14
          w-14

          animate-spin

          rounded-full

          border-4
          border-primary/20
          border-t-primary

          md:h-16
          md:w-16
        "
      />
    </div>
  );
}