"use client";

import { NextPage } from "next";
import Image from "next/image";
import { useState } from "react";

import {
  CiMail,
  CiShoppingCart,
  CiTwitter,
} from "react-icons/ci";

import {
  FaMoon,
  FaSun,
} from "react-icons/fa";

import {
  SiGithub,
  SiVrchat,
} from "react-icons/si";

interface LeftSideProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export const LeftSide: NextPage<LeftSideProps> = ({
  theme,
  toggleTheme,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("owner@n1l.dev");

    setShowTooltip(true);

    setTimeout(() => {
      setShowTooltip(false);
    }, 2000);
  };

  const socialButtonClass = `
    inline-flex
    items-center
    justify-center

    rounded-full

    border
    border-border

    p-1.5

    text-foreground

    transition-all
    duration-300

    hover:-translate-y-1
    hover:scale-110

    hover:border-primary/50
    hover:bg-primary-soft
    hover:text-primary

    active:scale-95
  `;

  const socialIconClass = `
    h-10
    w-10

    md:h-12
    md:w-12
  `;

  return (
    <div className="relative w-full md:w-1/2">

      {/* =========================
          Theme Toggle
          ========================= */}

      <button
        onClick={toggleTheme}
        className="
          absolute
          right-4
          top-4
          z-20

          rounded-full

          border
          border-white/40
          dark:border-white/10

          bg-white/30
          dark:bg-[#080d14]/50

          p-2.5

          backdrop-blur-md

          shadow-sm

          transition-all
          duration-300

          hover:scale-110
          hover:bg-white/50

          dark:hover:bg-[#080d14]/70

          active:scale-95

          cursor-pointer
        "
        title={
          theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode"
        }
      >
        {theme === "light" ? (
          <FaMoon
            className="
              h-4
              w-4
              text-primary

              md:h-5
              md:w-5
            "
          />
        ) : (
          <FaSun
            className="
              h-4
              w-4
              text-accent

              md:h-5
              md:w-5
            "
          />
        )}
      </button>

      {/* =========================
          Banner
          ========================= */}

      <div
        className="
          relative
          aspect-[3/1]
          w-full
          overflow-hidden
        "
      >
        <Image
          src="/assets/banner.webp"
          alt="banner"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* =========================
          Avatar
          ========================= */}

      <div className="relative flex justify-center">
        <div className="absolute -bottom-16 md:-bottom-24">
          <div
            className="
              relative

              h-40
              w-40

              cursor-pointer

              transition-all
              duration-500
              ease-out

              hover:rotate-3
              hover:scale-105

              md:h-52
              md:w-52
            "
          >
            <Image
              src="/assets/n1lsqn_logo_zn.webp"
              alt="avatar img"
              fill
              className="
                rounded-full

                border-4
                border-surface

                object-cover

                shadow-md
              "
              sizes="200px"
              priority
            />
          </div>
        </div>
      </div>

      {/* =========================
          Name
          ========================= */}

      <div
        className="
          pt-20

          text-center
          text-2xl
          text-foreground

          transition-colors
          duration-500

          md:pt-32
          md:text-3xl
        "
      >
        にる / @n1lsqn
      </div>

      {/* =========================
          Social Links
          ========================= */}

      <div
        className="
          mt-10
          mb-8

          flex
          flex-row
          flex-nowrap
          items-center
          justify-center

          gap-2.5

          px-2

          sm:gap-4
          sm:px-4

          md:mt-48
          md:mb-16
        "
      >
        {/* X */}
        <a
          href="https://twitter.com/n1lsqn"
          target="_blank"
          rel="noopener noreferrer"
          className={socialButtonClass}
          aria-label="X"
        >
          <CiTwitter className={socialIconClass} />
        </a>

        {/* VRChat */}
        <a
          href="https://vrchat.com/home/user/usr_22e0ade6-5183-42a8-b9fa-0c31ad47887e"
          target="_blank"
          rel="noopener noreferrer"
          className={socialButtonClass}
          aria-label="VRChat"
        >
          <SiVrchat className={socialIconClass} />
        </a>

        {/* BOOTH */}
        <a
          href="https://vyra.booth.pm/"
          target="_blank"
          rel="noopener noreferrer"
          className={socialButtonClass}
          aria-label="BOOTH"
        >
          <CiShoppingCart className={socialIconClass} />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/n1lsqn"
          target="_blank"
          rel="noopener noreferrer"
          className={socialButtonClass}
          aria-label="GitHub"
        >
          <SiGithub className={socialIconClass} />
        </a>

        {/* Email */}
        <div className="relative inline-flex">
          <button
            onClick={handleCopyEmail}
            className={`${socialButtonClass} cursor-pointer`}
            title="Click to copy email address"
            aria-label="Copy email address"
          >
            <CiMail className={socialIconClass} />
          </button>

          {showTooltip && (
            <div
              className="
                pointer-events-none

                absolute
                -top-10
                left-1/2
                -translate-x-1/2

                whitespace-nowrap

                rounded

                bg-foreground

                px-2.5
                py-1

                text-xs
                text-surface

                shadow-md

                animate-bounce
              "
            >
              コピーしました！🍩
            </div>
          )}
        </div>
      </div>
    </div>
  );
};