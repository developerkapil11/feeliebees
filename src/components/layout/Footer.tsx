
"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { FooterLogo } from "@/components/ui/brand";
import { SocialIcon } from "@/components/ui/social-icon";

import { navigation, site } from "@/lib/site";

export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/studio")) {
    return null;
  }

  return (
    <footer className="site-footer relative isolate overflow-hidden bg-[#f4f4ec] max-tablet:grid max-tablet:grid-cols-2">
      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto w-[86%] max-tablet:contents">
        <div
          className="
            contents
            tablet:grid
            tablet:grid-cols-[1fr_2fr_1fr]
            tablet:items-start
            tablet:gap-[4vw]
            tablet:pt-[3vw]
            tablet:pb-4
          "
        >

        {/* Logo */}
        <div
          className="
            relative
            z-10
            col-start-1
            row-start-2
            flex
            min-w-0
            items-center
            justify-end
            self-center
            overflow-visible
            pr-[10%]
            pb-4
            tablet:row-start-1
            tablet:justify-start
            tablet:self-start
            tablet:p-0
          "
        >
          <Link
            href="/"
            aria-label="FeelieBees home"
            className="
              block
              w-[clamp(7rem,32vw,9rem)]
              shrink-0
              overflow-visible
              tablet:w-40
            "
          >
            <FooterLogo />
          </Link>
        </div>


          {/* Center Content */}
          <div className="col-span-2 row-start-1 px-[7%] pt-6 pb-4 text-center tablet:col-span-1 tablet:col-start-2 tablet:px-0 tablet:pt-2 tablet:pb-0 tablet:text-left">
            {/* Description */}
            <p
              className="
                mx-auto max-w-[60ch] tablet:mx-0
                text-[14px]
                leading-[1.55]
                tablet:text-[max(13px,1.05vw)]
              "
            >
              Thoughtfully designed stories and playful tools that help children
              recognize, understand, and share their feelings with the grownups
              they love.
            </p>

            {/* Instagram */}
            {site.instagram && (
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-2 tablet:mt-4
                  inline-flex
                  min-h-10
                  items-center
                  gap-3
                  text-[14px]
                  transition-colors
                  hover:text-orange
                  tablet:text-[max(13px,1vw)]
                "
              >
                <SocialIcon name="instagram" />
                Find us on Instagram
              </a>
            )}

            {/* Navigation */}
            <nav
              aria-label="Footer navigation"
              className="
                mt-3 tablet:mt-6
                grid grid-cols-[repeat(3,auto)]
                min-[32rem]:flex min-[32rem]:flex-wrap
                items-center
                justify-center
                gap-x-5 tablet:gap-x-7
                gap-y-2 tablet:gap-y-3
                text-[14px]
                tablet:justify-start
                tablet:text-[max(13px,1vw)]
              "
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap transition-colors hover:text-orange"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

     {/* Meadow + Heartly */}
      <div
        className="
          relative
          col-start-1
          col-end-3
          row-start-2
          w-full
          pb-3
          tablet:h-30
          tablet:pb-0
          desktop:h-41!
        "
      >
        {/* Full Meadow Image with Natural Ground Shadow */}
        <Image
          src="/assets/footer/footer-book-meadow.png"
          alt=""
          width={1600}
          height={150}
          sizes="100vw"
          className="
            absolute
            bottom-0.75
            left-0
            z-10
            block
            h-auto
            w-full
            max-w-none
          "
        />

        {/* Heartly */}
        <div
          className="
            pointer-events-none
            relative
            ml-[55%]
            z-20
            w-[clamp(5.5rem,26vw,7rem)]
            tablet:absolute
            tablet:ml-0
            tablet:bottom-0.5
            tablet:right-[11%]
            tablet:w-41.25
          "
        >
          <Image
            src="/assets/contact/heartly-grass-patch.png"
            alt=""
            width={2172}
            height={724}
            sizes="(max-width: 900px) 280px, 0px"
            className="absolute top-[98%] left-[55%] h-auto w-[245%] max-w-none! -translate-x-1/2 translate-y-[-55%] tablet:hidden"
          />

          <span
            aria-hidden="true"
            className="footer-heartly-shadow absolute inset-x-0 bottom-0 h-[8%]"
          />

          <Image
            src="/assets/footer/heartly-holding-heart.png"
            alt="Heartly holding a heart"
            width={948}
            height={1660}
            className="relative z-10 block h-auto w-full object-contain"
            sizes="(max-width: 900px) 112px, 165px"
          />
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-20 col-span-2 mx-auto w-[86%] border-t border-black/10">
        <div
          className="
            flex
            min-h-14.5
            flex-col
            justify-center
            gap-1.5 tablet:gap-3
            py-3 tablet:py-4
            text-[12px]
            max-tablet:items-center
            max-tablet:text-center
            tablet:flex-row
            tablet:items-center
            tablet:justify-between
            tablet:text-[max(11px,.95vw)]
          "
        >
          {/* Copyright */}
          <p className="text-black/65">
            © {new Date().getFullYear()} FeelieBees. All rights reserved.
          </p>

          {/* Legal Links */}
          <nav
            aria-label="Legal navigation"
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              href="/privacy"
              className="transition-colors hover:text-orange"
            >
              Privacy Policy
            </Link>

            <span aria-hidden="true" className="text-black/40">
              |
            </span>

            <Link
              href="/terms"
              className="transition-colors hover:text-orange"
            >
              Terms of Use
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
