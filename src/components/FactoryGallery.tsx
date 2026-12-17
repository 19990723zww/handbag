import Image from "next/image";

const factoryImages = [
  "01_may-tui.jpg",
  "02_day-chuyen.jpg",
  "03_cat-tu-dong.jpg",
  "04_kho-vai.jpg",
  "05_in-cuon.jpg",
  "06_kiem-tra.jpg",
  "08_xuong-thiet-bi.jpg",
];

export default function FactoryGallery({ captions }: { captions: readonly string[] }) {
  return (
    <div className="factory-shots grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {captions.map((caption, i) => (
        <figure key={caption} className="group">
          <div className="overflow-hidden rounded-xl">
            <Image
              src={`/factory/${factoryImages[i]}`}
              alt={caption}
              width={1600}
              height={900}
              className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <figcaption className="mt-2 text-sm font-medium text-soft">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
