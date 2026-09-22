import Image from "next/image";

type Props = {
  src: string;
  alt: string;
};

export const ImageComponent: React.FC<Props> = ({
  src,
  alt,
}) => {
  return (
    <div className="flex flex-col">
      <Image
        alt={alt}
        src={src}
        sizes="100vw"
        style={{
          width: "100%",
          height: "auto",
        }}
      />
    </div>
  );
};