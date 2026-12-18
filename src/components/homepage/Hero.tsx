
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import imageUrlBuilder from "@sanity/image-url";

import { site } from "@/lib/site";
import { type EmblemType, Emblem } from "@/components/ui/brand";
import { sanityClient } from "@/sanity/client";
import { HOME_PAGE_QUERY } from "@/sanity/queries";

const builder = imageUrlBuilder(sanityClient);

const buttonStyles = {
  base: "inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[26px] border-2 px-[25px] py-3 text-[max(14px,1.45vw)] leading-[1.15] font-[850] whitespace-nowrap shadow-[0_3px_0_#a9791811,inset_0_0_0_1px_#fff3] transition duration-200 hover:-translate-y-[3px] hover:shadow-[0_6px_12px_#10234416] active:translate-y-0 [&>svg]:size-[21px] wide:min-h-[2.6em] wide:gap-[.5em] wide:rounded-[1.4em] wide:px-[1.25em] wide:py-[.6em] wide:[&>svg]:size-[1.1em]",
  orange: "button-orange",
};

type HeroContent = {
  eyebrow?: string;
  title?: string;
  description?: string;
  heroImage?: {
    asset?: {
      _ref?: string;
      _type?: string;
    };
    alt?: string;
  };
  primaryButton?: {
    label?: string;
    href?: string;
  };
  amazonButton?: {
    label?: string;
    url?: string;
  };
  features?: {
    icon?: string;
    text?: string;
  }[];
};

const fallbackFeatures: {
  icon: EmblemType;
  text: string;
}[] = [
  { icon: "star", text: "Builds Emotional Skills" },
  { icon: "butterfly", text: "Fun & Engaging" },
  { icon: "heart", text: "Loved by Families & Educators" },
];

const fallback = {
  eyebrow: "Helping little hearts understand big feelings",
  title: "Growing Emotional & Social Skills Through Play.",
  description:
    "At FeelieBees, we believe emotional growth begins with connection. Our playful stories, games, and hands-on activities help children understand and share their feelings while connecting with the people who care for them.",
  primaryButton: {
    label: "Meet Heartly",
    href: "/shop",
  },
  amazonButton: {
    label: "Buy on Amazon",
    url: site.amazon,
  },
};

function AmazonButton({
  label,
  url,
}: {
  label: string;
  url?: string;
}) {
  const amazonUrl = url || site.amazon;

  if (!amazonUrl) return null;

  return (
    <a
      href={amazonUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`button amazon-button ${buttonStyles.base} button-amazon`}
    >
      <span
        className="amazon-a relative -top-0.5 mr-0.5 font-[Georgia,serif] text-[29px] leading-6 font-extrabold after:absolute after:-bottom-0.5 after:-left-0.75 after:h-1.75 after:w-5 after:-rotate-9 after:rounded-[50%] after:border-b-[3px] after:border-[#ff9e00] after:content-[''] wide:text-[1.5em] wide:leading-none wide:after:bottom-[-0.08em] wide:after:left-[-0.1em] wide:after:h-[.3em] wide:after:w-[.8em] wide:after:border-b-[.12em]"
        aria-hidden="true"
      >
        a
      </span>
      {label}
    </a>
  );
}

export default function Hero({ src }: { src: string }) {
  const [content, setContent] = useState<HeroContent | null>(null);

  useEffect(() => {
    let active = true;

    sanityClient
      .fetch<HeroContent | null>(HOME_PAGE_QUERY)
      .then((data) => {
        if (active && data) setContent(data);
      })
      .catch((error) => {
        console.error("Failed to load Hero content from Sanity:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  const eyebrow = content?.eyebrow || fallback.eyebrow;
  const title = content?.title || fallback.title;
  const description = content?.description || fallback.description;

  const primaryLabel =
    content?.primaryButton?.label || fallback.primaryButton.label;
  const primaryHref =
    content?.primaryButton?.href || fallback.primaryButton.href;

  const amazonLabel =
    content?.amazonButton?.label || fallback.amazonButton.label;
  const amazonHref =
    content?.amazonButton?.url || fallback.amazonButton.url;

  const heroImage = content?.heroImage?.asset
    ? builder.image(content.heroImage).width(1711).url()
    : src;

  const features =
    content?.features?.length
      ? content.features
          .filter(
            (feature): feature is { icon: EmblemType; text: string } =>
              ["star", "butterfly", "heart"].includes(feature.icon || "") &&
              Boolean(feature.text),
          )
          .slice(0, 3)
      : fallbackFeatures;

  const emphasis = "Emotional & Social Skills";
  const emphasisIndex = title.indexOf(emphasis);

  return (
    <section
      className="hero relative flex flex-col overflow-hidden bg-white tablet:grid tablet:grid-cols-1 tablet:bg-[#fff9eb] [&_h1]:mb-4.75 [&_h1]:text-center [&_h1]:text-[clamp(39px,8.7vw,54px)] [&_h1]:leading-none [&_h1]:tracking-[-.035em] [&_h1>span]:text-button-orange! max-desktop:[&_h1>br:first-of-type]:hidden desktop:[&_h1]:mb-4.5 desktop:[&_h1]:text-left desktop:[&_h1]:text-[41px] desktop:[&_h1]:leading-[.91] tablet:[&_h1]:text-[max(43px,4.4vw)] min-[71.9375rem]:[&_h1]:mb-6.25 wide:[&_h1]:mb-[.4em]"
      aria-labelledby="hero-title"
    >
      <picture className="pointer-events-none order-last block tablet:col-start-1 tablet:row-start-1">
        <source
          media="(width < 56.3125rem)"
          srcSet="/assets/homepage/hero-foxes-butterflies-mobile.png"
          width={941}
          height={1672}
        />
        <Image
          src={heroImage}
          unoptimized
          alt={content?.heroImage?.alt || "Heartly and a little fox watch blue butterflies together"}
          width={1672}
          height={941}
          loading="eager"
          fetchPriority="high"
          className="hero-art block h-auto w-full object-cover object-bottom max-tablet:aspect-[1.05] max-tablet:mask-t-from-90%"
        />
      </picture>

      <div className="hero-inner relative px-[6%] pt-31.25 desktop:col-start-1 desktop:row-start-1 desktop:z-1 desktop:pt-30 desktop:pr-0 desktop:pl-[9%] min-[71.9375rem]:pt-[clamp(125px,8.5vw,165px)] min-[71.9375rem]:pl-[10%] max-[23.75rem]:px-[5%]">
        <div className="hero-copy relative z-1 w-full desktop:w-[47%] tablet:w-[46%] min-[71.9375rem]:w-[43%]">
          <p className="eyebrow mb-3 text-center text-[10px] font-[850] tracking-[.015em] uppercase desktop:mb-2.75 desktop:text-left tablet:text-[max(10px,1.17vw)] wide:mb-[.65em]">
            {eyebrow}
          </p>

          <h1 id="hero-title">
            {emphasisIndex >= 0 ? (
              <>
                {title.slice(0, emphasisIndex)}
                <span>{emphasis}</span>
                {title.slice(emphasisIndex + emphasis.length)}
              </>
            ) : (
              title
            )}
          </h1>

          <p className="hero-description mx-auto max-w-101.25 text-center text-sm leading-[1.45] font-[750] desktop:mx-0 desktop:max-w-none desktop:text-left desktop:text-xs tablet:text-sm min-[71.9375rem]:text-[max(13px,1.36vw)] max-[23.75rem]:text-[13px]">
            {description}
          </p>

          <div className="hero-buttons mt-5 flex justify-center gap-3 desktop:mt-4.5 desktop:justify-start desktop:gap-2.5 min-[71.9375rem]:mt-5.75 min-[71.9375rem]:gap-3.75 wide:mt-[1.15em] wide:gap-[.75em] [&>.button]:min-h-11.75 [&>.button]:px-4.25 [&>.button]:py-2.75 [&>.button]:text-[13px] desktop:[&>.button]:min-h-10.5 desktop:[&>.button]:px-3 desktop:[&>.button]:text-xs tablet:[&>.button]:min-h-11.5 tablet:[&>.button]:px-3.75 tablet:[&>.button]:text-[max(13px,1.31vw)] min-[71.9375rem]:[&>.button]:min-h-13.5 min-[71.9375rem]:[&>.button]:px-5.25 min-[71.9375rem]:[&>.button]:py-3.25 wide:[&>.button]:min-h-[2.85em] wide:[&>.button]:px-[1.1em] wide:[&>.button]:py-[.7em] max-[23.75rem]:gap-2 max-[23.75rem]:[&>.button]:px-3 max-[23.75rem]:[&>.button]:text-xs">
            <Link
              className={`button ${buttonStyles.base} ${buttonStyles.orange}`}
              href={primaryHref}
            >
              {primaryLabel} <ArrowRight />
            </Link>

            <AmazonButton label={amazonLabel} url={amazonHref} />
          </div>

          <div className="hero-features relative isolate mx-auto mt-6 flex w-full max-w-97.5 items-start gap-3 desktop:mx-0 desktop:mt-5 desktop:w-[95%] desktop:max-w-none desktop:gap-[4%] tablet:mt-5.5 min-[71.9375rem]:mt-[clamp(22px,2.45vw,45px)] min-[71.9375rem]:w-[94%] wide:mt-[2.45vw] desktop:before:absolute desktop:before:-inset-x-3 desktop:before:-inset-y-2.5 desktop:before:-z-1 desktop:before:rounded-[40%] desktop:before:bg-[#fff9ebdf] desktop:before:blur-[13px] desktop:before:content-[''] [&>div]:flex [&>div]:flex-1 [&>div]:flex-col [&>div]:items-center [&>div]:text-center [&>div>span:last-child]:mt-1.75 [&>div>span:last-child]:text-[10px] [&>div>span:last-child]:leading-[1.15] [&>div>span:last-child]:font-black desktop:[&>div>span:last-child]:text-[11px] tablet:[&>div>span:last-child]:text-[max(10px,.95vw)] wide:[&>div>span:last-child]:mt-[.5em] max-desktop:[&_.emblem]:size-8.5">
            {features.map(({ icon, text }) => (
              <div key={icon}>
                <Emblem type={icon} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
