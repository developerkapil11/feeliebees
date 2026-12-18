import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { primaryButton } from "@/components/ui/page-ui";

const productFeatures = [
  {
    image: "/assets/product-icons/story-book-cutout.png",
    alt: "Heartly's Pocket of Feelings storybook",
    lines: ["Beautiful", "Storybook"],
  },
  {
    image: "/assets/product-icons/fox-plush-cutout.png",
    alt: "Heartly plush fox companion",
    lines: ["Plush Fox", "Companion"],
  },
  {
    image: "/assets/product-icons/feeling-hearts-sheet.png",
    alt: "Nine illustrated feeling hearts",
    lines: ["9 Feeling", "Hearts"],
  },
  {
    image: "/assets/product-icons/emotion-cards-fan.png",
    alt: "Nine Heartly emotion cards",
    lines: ["9 Emotion", "Cards"],
  },
];

export default function Product({ src }: { src: string }) {
  return (
    <section
      className="product-section relative isolate grid bg-white"
      id="shop"
      aria-labelledby="product-title"
    >
      <picture className="product-image pointer-events-none col-start-1 row-start-2 block self-end">
        <source media="(min-width: 56.3125rem)" srcSet={src} width={2078} height={757} />
        <Image
          src="/assets/homepage/adventure-dreamy-foxes.webp"
          alt=""
          width={2172}
          height={724}
          unoptimized
          className="block h-auto w-full object-cover object-left max-tablet:aspect-[1.12] max-tablet:mask-t-from-90%"
        />
      </picture>

      <div className="product-copy relative z-1 col-start-1 row-start-1">
        <p className="product-eyebrow font-[850] tracking-[.015em] uppercase">
          Discover Our Signature Gift Set
        </p>
        <h2 id="product-title" className="text-button-orange">
          Heartly’s
          <br />
          Pocket of Feelings
        </h2>
        <p className="product-description">
          A playful gift set that makes talking about feelings easier, more natural, and more fun.
        </p>
        <div className="product-steps">
          <p className="font-semibold">How It Works:-</p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
            <li className="font-semibold">
              Read Heartly’s story.
            </li>
            <li className="font-semibold">
              Choose a feeling heart from his pocket.
            </li>
            <li className="font-semibold">
              Place it on his chest to share how you feel.
            </li>
            <li className="font-semibold">
              Explore the matching emotion card together to keep the conversation going.
            </li>
          </ul>
        </div>
        <div className="product-features grid grid-cols-4 text-center">
          {productFeatures.map(({ image, alt, lines }) => (
            <div key={image} className="min-w-0">
              <div className="product-feature-image relative mx-auto mb-1.5 w-full">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  unoptimized
                  sizes="(min-width: 901px) 9vw, 20vw"
                  className="object-contain"
                />
              </div>
              <span>
                {lines[0]}
                <br />
                {lines[1]}
              </span>
            </div>
          ))}
        </div>
        <Link href="/shop" className={primaryButton}>
          Learn More <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
