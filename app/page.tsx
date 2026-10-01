import Image from "next/image";
import { OfferForm } from "@/app/offer-form";

const creatives = [
  {
    src: "/coco-1.jpeg",
    alt: "عبوة فحم كوكونارا مع فحم متوهج",
  },
  {
    src: "/coco-2.jpeg",
    alt: "فحم كوكونارا في سهرة شيشة",
  },
  {
    src: "/coco-3.jpeg",
    alt: "فحم كوكونارا مصنوع من قشرة جوز الهند",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10">
      <header className="flex flex-col items-center text-center">
        <Image
          src="/Original%20copy.jpg.jpeg"
          alt="شعار كوكونارا"
          width={1080}
          height={1080}
          priority
          className="h-36 w-36 sm:h-44 sm:w-44"
        />
        <h1 className="brand-title mt-1 text-4xl leading-tight sm:text-6xl">
          سجّل كود الكوبون
        </h1>
        <p className="mt-3 max-w-md text-base leading-7 text-white sm:text-lg">
          اكتب اسمك ورقم موبايلك والكود اللي طلع لك بعد كشط الكوبون.
        </p>
      </header>

      <section className="mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-4" aria-label="إعلانات كوكونارا">
        {creatives.map((creative) => (
          <Image
            key={creative.src}
            src={creative.src}
            alt={creative.alt}
            width={1080}
            height={1080}
            className="aspect-square w-full rounded-2xl object-cover shadow-lg"
          />
        ))}
      </section>

      <section className="mt-6 sm:mt-8">
        <OfferForm />
      </section>
    </main>
  );
}
