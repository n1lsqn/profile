import { NextPage } from "next";

const likes = [
  "ASIAN KUNG-FU GENERATION",
  "King Gnu",
  "VOCALOID",
  "Fallout 4",
  "Death Stranding",
  "攻殻機動隊",
  "METRO",
  "ESCAPE FROM TARKOV",
];

export const RightSide: NextPage = () => {
  const sectionTitleClass = `
    mb-2

    text-xs
    font-semibold
    uppercase
    tracking-wider

    text-muted
  `;

  const tagClass = `
    rounded-full

    border
    border-primary/20

    bg-primary-soft

    px-3
    py-1

    text-sm
    font-medium
    text-primary

    transition-all
    duration-200

    hover:-translate-y-0.5
    hover:border-primary/40
  `;

  return (
    <div
      className="
        flex
        w-full
        flex-col
        justify-between

        p-5

        text-foreground

        transition-colors
        duration-500

        md:w-1/2
        md:p-8
      "
    >
      <div>

        {/* =========================
            Activity Logs
            ========================= */}

        <p className={sectionTitleClass}>
          Activity Logs
        </p>

        <p
          className="
            mb-5

            rounded-lg

            border
            border-border

            bg-foreground/5

            p-3

            font-mono
            text-sm
            text-foreground

            transition-colors
            duration-500
          "
        >
          2024/9/11 Join, /13 NU, /19 U, 10/7 KU, 11/2 TU
        </p>

        {/* =========================
            VRChat Avatars
            ========================= */}

        <p className={sectionTitleClass}>
          VRChat Avatars
        </p>

        <p
          className="
            mb-5

            text-base
            leading-relaxed
            text-foreground

            transition-colors
            duration-500
          "
        >
          アバターは{" "}
          <a
            href="https://nanka-tsukurouyo.booth.pm/items/5787485"
            className="
              font-medium
              text-primary

              transition-colors

              hover:text-primary-hover
              hover:underline
            "
            target="_blank"
            rel="noopener noreferrer"
          >
            むんきちゃん
          </a>{" "}
          と{" "}
          <a
            href="https://booth.pm/ja/items/7543853"
            className="
              font-medium
              text-primary

              transition-colors

              hover:text-primary-hover
              hover:underline
            "
            target="_blank"
            rel="noopener noreferrer"
          >
            ししゅかちゃん
          </a>{" "}
          を使っています！！かわいいね🍩
        </p>

        {/* =========================
            Likes
            ========================= */}

        <p className={sectionTitleClass}>
          Likes
        </p>

        <div
          className="
            mb-5
            flex
            flex-wrap
            gap-2
          "
        >
          {likes.map((like) => (
            <span
              key={like}
              className={tagClass}
            >
              {like}
            </span>
          ))}
        </div>

        {/* =========================
            Works
            ========================= */}

        <p className={sectionTitleClass}>
          Works
        </p>

        <div
          className="
            flex
            flex-wrap
            items-center
            gap-2
          "
        >
          <a
            href="https://nogiwa.booth.pm/"
            className="
              inline-flex
              items-center
              gap-1.5

              rounded-full

              border
              border-primary/20

              bg-primary-soft

              px-3
              py-1

              text-sm
              font-medium
              text-primary

              transition-all
              duration-200

              hover:scale-105
              hover:border-primary/40
              hover:text-primary-hover

              active:scale-95
            "
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>NOWA_shop</span>

            <span className="text-xs opacity-80">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* =========================
          Contact
          ========================= */}

      <div
        className="
          mt-8

          border-t
          border-border

          pt-6

          transition-colors
          duration-500
        "
      >
        <p
          className="
            text-sm
            leading-relaxed
            text-muted

            transition-colors
            duration-500
          "
        >
          このようなサイトを制作しております。
          お仕事のご依頼やお問い合わせは、
          DMまたはメールからお気軽にご連絡ください！
        </p>
      </div>
    </div>
  );
};