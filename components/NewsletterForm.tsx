"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { ArrowIcon } from "./Icons";

/** No mailing-list service yet: the sign-up opens an email to the studio with the address filled in. */
export default function NewsletterForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    const body = `Please add me to the 369 Pilates Bali updates list: ${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Updates sign-up")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="mt-5">
      <div className="relative">
        <label htmlFor="footer-email" className="sr-only">
          Your email address
        </label>
        <input
          id="footer-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your Email Address"
          className="h-14 w-full rounded-full bg-cream/90 pl-7 pr-16 text-[15px] font-semibold text-olive-deep shadow-[0_8px_24px_-16px_rgba(47,59,28,0.35)] outline-none ring-1 ring-olive/5 placeholder:font-medium placeholder:text-moss focus-visible:ring-2 focus-visible:ring-olive"
        />
        <button
          type="submit"
          aria-label="Sign up for updates"
          className="absolute right-0 top-0 grid size-14 cursor-pointer place-items-center rounded-full bg-olive text-cream transition-colors hover:bg-olive-deep"
        >
          <ArrowIcon className="size-5" />
        </button>
      </div>
      {/* mailto can fail silently when no mail app is set up, so say what to do either way */}
      <p aria-live="polite" className="mt-2 min-h-5 pl-7 text-sm text-olive">
        {sent && (
          <>
            Send the email that opened to finish. Nothing opened? Write to{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline">
              {site.email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
