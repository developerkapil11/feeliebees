import { site } from "@/lib/site";

const buttonStyles = {
    base: "inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[26px] border-2 px-[25px] py-3 text-[max(14px,1.45vw)] leading-[1.15] font-[850] whitespace-nowrap shadow-[0_3px_0_#a9791811,inset_0_0_0_1px_#fff3] transition duration-200 hover:-translate-y-[3px] hover:shadow-[0_6px_12px_#10234416] active:translate-y-0 [&>svg]:size-[21px] wide:min-h-[2.6em] wide:gap-[.5em] wide:rounded-[1.4em] wide:px-[1.25em] wide:py-[.6em] wide:[&>svg]:size-[1.1em]",
    orange: "button-orange",
  };
  
export default function AmazonButton({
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