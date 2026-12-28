"use client";
import ThinkArqWhiteLogo from "@/app/Assets/Images/thinkarq-white-logo.webp";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useState } from "react";
import { ContactUsSectionInfo } from "../Constant/CotactUsInfo";
import { HirePageArray } from "../Constant/HirePagesArray";
import { NavbarLinks } from "../Constant/NavbarConstant";
import { AiMlServicesDataArray } from "../Constant/Services/Ai-Ml-Services";
import { DataEngineeringServiceArray } from "../Constant/Services/DataEngineeringService";
import { DigitalMarketingServices } from "../Constant/Services/DigitalMarketingServices";
import { SocialMediaLinksArray } from "../Constant/SocialMediaConstant";

const BASE_URL = process.env.NEXT_PUBLIC_ORBIT_CONTACT_FORM_BASE_URL;
const ORBIT_API_KEY = process.env.NEXT_PUBLIC_ORBIT_API_KEY;
const ORBIT_API_SECRETE = process.env.NEXT_PUBLIC_ORBIT_API_SECRETE;
const ORBIT_SUBSCRIBE_NEWS_LETTER = process.env.NEXT_PUBLIC_ORBIT_SUBSCRIBE_NEWS_LETTER;

import { NotificationContext, NotificationContextApiProps } from "../Context/Notification/NotificationContextApi";
import { isValidEmail } from "../Helper/Helper";
import { prettify } from "../Helper/ui";
import { HiArrowRight } from "react-icons/hi";
const SERVICE_LINKS = [
  ...AiMlServicesDataArray.slice(0, 3),
  ...DataEngineeringServiceArray.slice(0, 2),
  ...DigitalMarketingServices.slice(0, 2),
];

const COLUMNS = [
  { title: "Studio", span: "md:col-span-2", links: NavbarLinks.map((l) => ({ label: l.label, href: l.href })) },
  { title: "Services", span: "md:col-span-3", links: [...SERVICE_LINKS.map((s) => ({ label: prettify(s.text), href: s.href })), { label: "All services", href: "/services" }] },
  { title: "Hire", span: "md:col-span-2", links: HirePageArray.map((h) => ({ label: h.text, href: h.href })) },
  { title: "Legal", span: "md:col-span-2", links: [{ label: "Privacy Policy", href: "/privacy-policy" }, { label: "Sitemap", href: "/sitemap" }] },
];

function Footer() {
  const [email, setEmail] = useState<string>("");
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const { handelNotification } = useContext(NotificationContext) as NotificationContextApiProps;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (email.trim() === "" || !isValidEmail(email)) {
      setShowError(true);
      return;
    } else {
      setLoading(true);

      try {
        const response = await fetch(
          `${BASE_URL}?api_key=${ORBIT_API_KEY}&api_secret=${ORBIT_API_SECRETE}&form_id=${ORBIT_SUBSCRIBE_NEWS_LETTER}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email: email }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        handelNotification(
          {
            success: data?.success,
            message: data?.success
              ? "Subscribed News Letter SuccessFully"
              : "Unable To Submit Your Subscribed Right Now",
          },
          "center"
        );
        setLoading(false);
      } catch (error) {
        setLoading(false);
        handelNotification({ success: false, message: "Some Thing Went Wrong" }, "center");
      }
    }
  };
  return (
    <footer className="px-2 md:px-3 pb-2 md:pb-3 pt-16 md:pt-24">
      <div className="relative isolate overflow-hidden rounded-[28px] md:rounded-[40px] bg-[#0E0F15] text-white">
        <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div
          className="absolute -z-10 -top-48 left-1/3 w-[620px] h-[620px] rounded-full bg-[#B9FF66]/[0.07] blur-3xl"
          aria-hidden="true"
        />

        <div className="home-wrap pt-16 md:pt-24">
          {/* Statement + newsletter */}
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-space-grotesk font-bold tracking-[-0.05em] leading-[0.92] text-[clamp(2.75rem,7vw,6rem)]">
                Let’s build
                <br />
                <span className="text-[#B9FF66]">what’s next.</span>
              </p>
              <Link
                href="/contact"
                className="home-btn home-press mt-10 font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#B9FF66] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-[#191A23]">
                Start a project
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#191A23] text-[#B9FF66]">
                  <HiArrowRight className="home-btn-arrow w-5 h-5" aria-hidden="true" />
                </span>
              </Link>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-5 rounded-[24px] border border-white/10 bg-white/[0.04] p-6 md:p-7 backdrop-blur-sm">
              <label htmlFor="footer-email" className="font-space-grotesk text-lg font-semibold">
                Get the newsletter
              </label>
              <p className="mt-1 font-space-grotesk text-sm text-white/50">
                Occasional notes on AI, data and growth. No spam.
              </p>
              <div className="mt-5 flex flex-col sm:flex-row gap-2">
                <input
                  id="footer-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (showError) setShowError(false);
                  }}
                  disabled={loading}
                  aria-invalid={showError}
                  aria-describedby={showError ? "footer-email-error" : undefined}
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3.5 font-space-grotesk text-base text-white placeholder:text-white/35 outline-none transition-colors duration-150 focus:border-[#B9FF66] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="home-press shrink-0 rounded-full bg-white px-6 py-3.5 font-space-grotesk text-base font-semibold text-[#191A23] hover:bg-[#B9FF66] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer">
                  {loading ? "Subscribing…" : "Subscribe"}
                </button>
              </div>
              {showError ? (
                <p id="footer-email-error" className="mt-2 px-2 font-space-grotesk text-sm text-rose-400">
                  {email.trim() === "" ? "This field is required." : "Please enter a valid email address."}
                </p>
              ) : null}
            </form>
          </div>

          {/* Link columns */}
          <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-12 border-t border-white/10 pt-12 md:pt-16">
            <div className="col-span-2 md:col-span-3 flex flex-col gap-6">
              <Link href="/" title="ThinkArq" aria-label="ThinkArq home" className="w-fit">
                <Image src={ThinkArqWhiteLogo} className="w-[150px] h-auto" alt="ThinkArq" width={150} height={42} />
              </Link>
              <p className="max-w-xs font-space-grotesk text-sm leading-relaxed text-white/50">
                AI development, data engineering and growth marketing for businesses in the USA &amp; Europe.
              </p>
              <div className="flex flex-col gap-1">
                {ContactUsSectionInfo?.map((item) =>
                  item?.link ? (
                    <Link
                      key={item.id}
                      href={item.link}
                      target={item?.target}
                      className="w-fit font-space-grotesk text-base text-white border-b border-white/20 transition-colors duration-150 hover:border-[#B9FF66]">
                      {item.value}
                    </Link>
                  ) : (
                    <p key={item.id} className="font-space-grotesk text-base text-white/70">
                      {item.value}
                    </p>
                  )
                )}
              </div>
              <div className="flex items-center gap-2">
                {SocialMediaLinksArray?.map((link) => (
                  <Link
                    key={link?.label}
                    href={link?.link}
                    aria-label={link?.value}
                    title={link?.value}
                    target={link?.target}
                    className="home-press grid place-items-center w-10 h-10 rounded-full bg-white/[0.08] text-white hover:bg-[#B9FF66] hover:text-[#191A23]">
                    {link?.icon}
                  </Link>
                ))}
              </div>
            </div>

            {COLUMNS.map((col) => (
              <div key={col.title} className={col.span}>
                <p className="font-space-grotesk text-xs font-semibold uppercase tracking-[0.16em] text-white/35">
                  {col.title}
                </p>
                <ul className="mt-5 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="font-space-grotesk text-[15px] text-white/70 transition-colors duration-150 hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-16 flex flex-col-reverse md:flex-row gap-3 items-start md:items-center justify-between border-t border-white/10 py-8">
            <p className="font-space-grotesk text-sm text-white/45">
              © {new Date().getFullYear()} ThinkArq Studios. All Rights Reserved.
            </p>
            <p className="font-space-grotesk text-sm text-white/45">Think. Build. Disrupt.</p>
          </div>
        </div>

        {/* Wordmark */}
        <div className="pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <p className="home-outline-text -mb-[0.2em] text-center font-space-grotesk font-bold leading-none tracking-[-0.06em] text-[clamp(5rem,21vw,20rem)] opacity-50">
            ThinkArq
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
