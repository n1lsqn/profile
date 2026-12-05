"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CiMail, CiShoppingCart, CiTwitter } from "react-icons/ci";
import { FaMoon, FaSun } from "react-icons/fa";
import { SiGithub, SiVrchat } from "react-icons/si";

interface LeftSideProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const links = [
  { label: "X / Twitter", href: "https://twitter.com/n1lsqn", Icon: CiTwitter },
  { label: "VRChat", href: "https://vrchat.com/home/user/usr_22e0ade6-5183-42a8-b9fa-0c31ad47887e", Icon: SiVrchat },
  { label: "BOOTH", href: "https://vyra.booth.pm/", Icon: CiShoppingCart },
  { label: "Gumroad", href: "https://vyr4.gumroad.com/", Icon: CiShoppingCart },
  { label: "GitHub", href: "https://github.com/n1lsqn", Icon: SiGithub },
];

export function LeftSide({ theme, toggleTheme }: LeftSideProps) {
  const [copyStatus, setCopyStatus] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("owner@n1l.dev");
      setCopyStatus("コピーしました");
    } catch {
      setCopyStatus("owner@n1l.dev");
    }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyStatus(""), 3000);
  };

  const linkClass = "flex min-w-0 items-center gap-2 py-2 text-sm hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <aside>
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image src="/assets/banner.webp" alt="青い空と水辺の風景" fill className="object-cover" sizes="(min-width: 768px) 260px, 100vw" priority />
      </div>
      <div className="mt-5 flex items-center gap-4">
        <Image src="/assets/n1lsqn_logo_zn.webp" alt="にるのアバター" width={72} height={72} className="rounded-full" priority />
        <div>
          <h1 className="text-2xl font-bold">にる</h1>
          <p className="mt-1 text-sm text-muted">@n1lsqn</p>
        </div>
      </div>
      <nav aria-label="SNSと連絡先" className="mt-6 grid grid-cols-2 gap-x-4 border-y border-border py-3">
        {links.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
        <button onClick={copyEmail} className={linkClass} aria-label="メールアドレスをコピー">
          <CiMail className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>メール</span>
        </button>
      </nav>
      <p role="status" className="mt-2 min-h-5 break-all text-xs text-muted">{copyStatus}</p>
      <button onClick={toggleTheme} className="mt-3 inline-flex min-h-11 items-center gap-2 text-xs text-muted hover:text-foreground" aria-label={theme === "light" ? "ダークモードに切り替え" : "ライトモードに切り替え"}>
        {theme === "light" ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
        {theme === "light" ? "ダークモード" : "ライトモード"}
      </button>
    </aside>
  );
}
