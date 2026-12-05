const likes = [
  "ASIAN KUNG-FU GENERATION", "King Gnu", "VOCALOID", "Fallout 4",
  "Death Stranding", "攻殻機動隊", "METRO", "ESCAPE FROM TARKOV",
];

export function RightSide() {
  const heading = "mb-3 text-sm font-bold text-foreground";
  const link = "text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

  return (
    <div className="space-y-8 md:pt-1">
      <section aria-labelledby="avatars-title">
        <h2 id="avatars-title" className={heading}>VRChat</h2>
        <p className="text-sm leading-8">
          アバターは <a href="https://nanka-tsukurouyo.booth.pm/items/5787485" className={link} target="_blank" rel="noopener noreferrer">むんきちゃん</a> と <a href="https://booth.pm/ja/items/7543853" className={link} target="_blank" rel="noopener noreferrer">ししゅかちゃん</a> を使っています！！かわいいね🍩
        </p>
        <p className="mt-4 border-l-2 border-border pl-3 font-mono text-xs leading-6 text-muted">
          2024/9/11 Join, /13 NU, /19 U, 10/7 KU, 11/2 TU
        </p>
      </section>
      <section aria-labelledby="likes-title">
        <h2 id="likes-title" className={heading}>好きなもの</h2>
        <ul className="grid gap-x-5 gap-y-2 text-sm leading-6 sm:grid-cols-2">
          {likes.map(like => <li key={like}>{like}</li>)}
        </ul>
      </section>
      <section aria-labelledby="works-title">
        <h2 id="works-title" className={heading}>制作</h2>
        <a href="https://nogiwa.booth.pm/" className={`${link} text-sm`} target="_blank" rel="noopener noreferrer">NOWA_shop <span aria-hidden="true">↗</span></a>
      </section>
      <section aria-labelledby="contact-title" className="border-t border-border pt-6">
        <h2 id="contact-title" className={heading}>連絡先</h2>
        <p className="text-sm leading-7 text-muted">
          このようなサイトを制作しております。<br />
          お仕事のご依頼やお問い合わせは、DMまたはメールからお気軽にご連絡ください！
        </p>
      </section>
    </div>
  );
}
