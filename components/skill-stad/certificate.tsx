import { GraduationCap } from "lucide-react";
import { Great_Vibes, Playfair_Display } from "next/font/google";

import { cn } from "@/lib/utils";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cert-display",
  display: "swap",
});

const signatureScript = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cert-signature",
  display: "swap",
});

export type CertificateProps = {
  recipientName: string;
  courseName: string;
  description?: string;
  issuedDate: string;
  preamble?: string;
  subtitle?: string;
  issuer?: string;
  className?: string;
};

/** Static Skill-Stad signature mark — SVG flourish + script wordmark */
function StaticBrandSignature() {
  return (
    <div className="flex w-full flex-col items-end gap-1">
      <svg
        viewBox="0 0 220 52"
        className="text-primary h-11 w-54 max-w-full md:h-12 md:w-60"
        aria-hidden
      >
        <path
          d="M8 38c18-26 52-34 78-22 14 6 28 22 52 18 18-3 32-14 46-26"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
        <path
          d="M42 42c28 4 56-6 82-12 22-5 44-4 62 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.4"
        />
        <circle cx="188" cy="22" r="2.25" fill="currentColor" opacity="0.5" />
      </svg>
      <p
        className="text-primary pr-0.5 text-[1.65rem] leading-none tracking-wide md:text-[1.85rem]"
        style={{ fontFamily: "var(--font-cert-signature), cursive" }}
      >
        Skill-Stad
      </p>
    </div>
  );
}

export function Certificate({
  recipientName,
  courseName,
  description = "Awarded for meeting all course requirements and assessments through Skill-Stad.",
  issuedDate,
  preamble = "This is to certify that",
  subtitle = "Certificate of completion",
  issuer = "Skill-Stad Learning",
  className,
}: CertificateProps) {
  return (
    <div
      className={cn(
        display.variable,
        signatureScript.variable,
        "certificate-print-root certificate-surface text-neutral-900 relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border/80 bg-white shadow-sm",
        className,
      )}
    >
      <div className="relative flex min-h-120 flex-col md:min-h-136">
        <div
          className="from-primary via-primary/90 to-warm h-1.5 w-full shrink-0 bg-linear-to-r"
          aria-hidden
        />

        <div className="relative flex flex-1 flex-col gap-8 px-10 py-12 md:gap-10 md:px-16 md:py-14">
          <span
            className="border-primary/20 absolute top-6 left-6 size-10 border-t-2 border-l-2 md:top-8 md:left-8"
            aria-hidden
          />
          <span
            className="border-primary/20 absolute top-6 right-6 size-10 border-t-2 border-r-2 md:top-8 md:right-8"
            aria-hidden
          />
          <span
            className="border-primary/20 absolute bottom-6 left-6 size-10 border-b-2 border-l-2 md:bottom-8 md:left-8"
            aria-hidden
          />
          <span
            className="border-primary/20 absolute right-6 bottom-6 size-10 border-r-2 border-b-2 md:right-8 md:bottom-8"
            aria-hidden
          />

          <header className="relative flex flex-col items-center gap-5 text-center md:gap-6">
            <div className="bg-primary/10 text-primary flex items-center gap-2.5 rounded-2xl px-4 py-3 md:px-5 md:py-3.5">
              <span className="ring-primary/10 flex size-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 md:size-11">
                <GraduationCap className="size-6 md:size-7" aria-hidden />
              </span>
              <div className="text-left">
                <p className="font-heading text-base font-semibold tracking-tight text-primary md:text-lg">
                  Skill-Stad
                </p>
                <p className="mt-1 text-xs font-medium text-neutral-600 md:text-sm">
                  Structured skills for the digital world
                </p>
              </div>
            </div>

            <p className="text-primary font-heading text-xs font-semibold tracking-[0.22em] uppercase md:text-sm">
              {subtitle}
            </p>
            <div
              className="mt-4 h-px w-28 bg-linear-to-r from-transparent via-primary/35 to-transparent md:w-36"
              aria-hidden
            />
          </header>

          <div className="relative flex flex-1 flex-col items-center space-y-5 text-center md:space-y-7">
            <p className="text-[11px] font-medium tracking-[0.2em] text-neutral-500 uppercase md:text-xs">
              {preamble}
            </p>

            <h2
              className="max-w-[90%] text-balance text-3xl leading-tight font-semibold tracking-tight text-neutral-900 md:text-4xl lg:text-[2.35rem]"
              style={{
                fontFamily: "var(--font-cert-display), Georgia, serif",
              }}
            >
              {recipientName}
            </h2>

            <p className="text-primary max-w-xl text-base font-semibold md:text-lg">
              {courseName}
            </p>

            <p className="max-w-xl text-sm leading-relaxed text-neutral-600 md:text-[0.9375rem]">
              {description}
            </p>
          </div>

          <footer className="relative mt-auto border-t border-neutral-200 pt-10 md:pt-12">
            {/* Row 1: equal-height cells so the rules share one baseline */}
            <div className="grid grid-cols-2 gap-x-10 md:gap-x-20">
              <div className="flex min-h-27 flex-col justify-end border-b border-neutral-200 pb-2.5 md:min-h-30">
                <span className="text-sm font-medium tabular-nums text-neutral-900">
                  {issuedDate}
                </span>
              </div>
              <div className="flex min-h-27 flex-col items-end justify-end border-b border-neutral-200 pb-2.5 text-right md:min-h-30">
                <StaticBrandSignature />
              </div>
            </div>
            {/* Row 2: labels align under each column */}
            <div className="mt-2 grid grid-cols-2 gap-x-10 md:gap-x-20">
              <p className="text-[10px] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                Date issued
              </p>
              <div className="text-right">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                  Authorized signature
                </p>
                <p className="mt-1 text-[10px] text-neutral-600 md:text-xs">
                  {issuer}
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
