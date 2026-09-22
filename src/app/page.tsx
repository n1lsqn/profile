"use client";

import { LeftSide } from "@/features/leftSide";
import { RightSide } from "@/features/rightSide";
import { useEffect, useState } from "react";

const Home = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as
      | "light"
      | "dark"
      | null;

    if (savedTheme) {
      setTheme(savedTheme);

      document.documentElement.classList.toggle(
        "dark",
        savedTheme === "dark"
      );

      return;
    }

    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    const initialTheme = systemPrefersDark ? "dark" : "light";

    setTheme(initialTheme);

    document.documentElement.classList.toggle(
      "dark",
      systemPrefersDark
    );
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";

    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);

    document.documentElement.classList.toggle(
      "dark",
      nextTheme === "dark"
    );
  };

  const currentYear = new Date().getFullYear();

  return (
    <div
      className="
        relative
        flex
        min-h-screen
        flex-col
        items-center
        justify-center

        bg-[url('/assets/bg_blur.webp')]
        bg-cover
        bg-center

        p-4

        before:absolute
        before:inset-0
        before:bg-white/65
        before:pointer-events-none
        before:transition-colors
        before:duration-500

        dark:before:bg-[#080d14]/60
      "
    >
      <div
        className="
          z-10

          flex
          w-full
          max-w-4xl
          flex-col

          overflow-hidden
          rounded-xl

          border
          border-border

          bg-surface/90
          backdrop-blur-md

          shadow-[0_20px_60px_-20px_rgba(20,40,55,0.20)]

          transition-all
          duration-500
          ease-out

          hover:scale-[1.01]
          hover:shadow-[0_25px_65px_-18px_rgba(63,127,159,0.25)]

          dark:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.55)]
          dark:hover:shadow-[0_25px_65px_-18px_rgba(112,175,208,0.16)]

          md:flex-row

          animate-fade-in-up
        "
      >
        <LeftSide
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <div
          className="
            border-t
            border-border

            md:border-l
            md:border-t-0
          "
        />

        <RightSide />
      </div>

      <p
        className="
          z-10
          mt-6

          select-none

          text-xs
          font-medium
          tracking-wider

          text-[#536574]/70
          dark:text-white/55

          animate-fade-in-up
          [animation-delay:200ms]
        "
      >
        © 2024 - {currentYear} にる / n1lsqn. All Rights Reserved.
      </p>
    </div>
  );
};

export default Home;