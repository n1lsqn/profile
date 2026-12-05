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
    <main className="min-h-screen bg-background px-5 py-10 text-foreground sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <header className="mb-5 flex items-center justify-between border-b border-border pb-3 text-xs text-muted">
          <span>n1l.dev</span>
          <span>にるの個人サイト</span>
        </header>
        <div className="grid gap-10 md:grid-cols-[260px_1fr] md:gap-16">
          <LeftSide theme={theme} toggleTheme={toggleTheme} />
          <RightSide />
        </div>
        <footer className="mt-12 border-t border-border pt-4 text-xs text-muted">
          © 2024 – {currentYear} にる / n1lsqn
        </footer>
      </div>
    </main>
  );
};

export default Home;
