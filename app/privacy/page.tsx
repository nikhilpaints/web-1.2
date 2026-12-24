import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Nikhil Paint",
  description:
    "How Nikhil Paint collects, uses and protects the information you share through our website enquiry form and WhatsApp.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-28">
      <Link
        href="/"
        className="text-[13px] font-semibold tracking-[0.16em] text-walnut uppercase transition-colors hover:text-terracotta"
      >
        ← Back to Home
      </Link>
      <h1 className="font-serif-display mt-8 text-4xl font-medium text-charcoal sm:text-5xl">
        Privacy <span className="italic text-terracotta">Policy</span>
      </h1>
      <p className="mt-4 text-sm text-charcoal-mist">Last updated: December 2025</p>

      <div className="mt-10 space-y-8 text-[15px] leading-[1.85] text-charcoal-mist">
        <section>
          <h2 className="font-serif-display text-2xl font-medium text-charcoal">What we collect</h2>
          <p className="mt-3">
            When you submit the enquiry form on our website, we collect the
            details you choose to share: your name, phone number, location,
            required service, project type, project requirements and any photo
            you upload. If you contact us on WhatsApp or by phone, those
            conversations are handled by our team in the same spirit.
          </p>
        </section>
        <section>
          <h2 className="font-serif-display text-2xl font-medium text-charcoal">How we use it</h2>
          <p className="mt-3">
            Your information is used for one purpose only — understanding your
            project and preparing a quotation. We may contact you by phone or
            WhatsApp to discuss your requirements. We do not sell, rent or
            share your details with unrelated third parties.
          </p>
        </section>
        <section>
          <h2 className="font-serif-display text-2xl font-medium text-charcoal">Storage & retention</h2>
          <p className="mt-3">
            Enquiries are stored securely and retained only as long as needed
            to serve your request and maintain our project records. You may ask
            us to delete your enquiry at any time.
          </p>
        </section>
        <section>
          <h2 className="font-serif-display text-2xl font-medium text-charcoal">Your choices</h2>
          <p className="mt-3">
            To review, correct or remove the information you have shared, call
            us at {SITE.phoneDisplay} or message us on WhatsApp. We will act on
            every reasonable request promptly.
          </p>
        </section>
        <section>
          <h2 className="font-serif-display text-2xl font-medium text-charcoal">Contact</h2>
          <p className="mt-3">
            Questions about this policy? Reach Nikhil Paint at{" "}
            <a href={SITE.phoneHref} className="font-semibold text-walnut underline underline-offset-4">
              {SITE.phoneDisplay}
            </a>{" "}
            — {SITE.location}.
          </p>
        </section>
      </div>
    </main>
  );
}
