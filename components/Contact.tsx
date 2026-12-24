"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { SITE, SERVICE_OPTIONS, waLink } from "@/lib/site";
import { IconCheck, IconPhone, IconPin, IconUpload, IconWhatsApp } from "./icons";

type FormState = {
  name: string;
  phone: string;
  location: string;
  service: string;
  projectType: string;
  requirements: string;
};

const EMPTY: FormState = {
  name: "",
  phone: "",
  location: "",
  service: "",
  projectType: "",
  requirements: "",
};

/* Formats every field the visitor filled in as a ready-to-send WhatsApp
   message, so the enquiry lands straight in the Nikhil Paint chat. */
const buildWhatsAppMessage = (f: FormState, hasPhoto?: boolean) =>
  [
    "Hello Nikhil Paint! I would like to request a free quote.",
    "",
    `*Name:* ${f.name}`,
    `*Phone:* ${f.phone}`,
    `*Location:* ${f.location}`,
    `*Service Required:* ${f.service}`,
    `*Project Type:* ${f.projectType}`,
    f.requirements ? `*Project Requirements:* ${f.requirements}` : "",
    hasPhoto ? "(Project photo attached with this message.)" : "",
    "",
    "— Sent from the Nikhil Paint website enquiry form",
  ]
    .filter((line) => line !== "")
    .join("\n");

/* True when this browser can hand a real file to a native app through the
   share sheet — this is how the photo travels INSIDE the WhatsApp message. */
const canShareFiles = (file: File): boolean => {
  try {
    const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
    return typeof nav.canShare === "function" && nav.canShare({ files: [file] });
  } catch {
    return false;
  }
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [photo, setPhoto] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  /* How the enquiry was delivered — decides what the confirmation says. */
  const [delivery, setDelivery] = useState<"share" | "whatsapp" | "cancelled">("whatsapp");

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) e.name = "Please enter your full name.";
    const digits = form.phone.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith("91")))) {
      e.phone = "Enter a valid 10-digit mobile number.";
    }
    if (form.location.trim().length < 2) e.location = "Please enter your locality or town.";
    if (!form.service) e.service = "Select the service you need.";
    if (!form.projectType) e.projectType = "Select a project type.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;

    setStatus("submitting");
    const message = buildWhatsAppMessage(form, !!photo);

    /* Backup copy: quietly saved on the website server (photo included)
       for records, whatever happens below. */
    const saveBackup = async () => {
      try {
        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => fd.append(k, v));
        if (photo) fd.append("photo", photo);
        await fetch("/api/enquiry", { method: "POST", body: fd });
      } catch {
        /* backup failed — the WhatsApp delivery below still goes through */
      }
    };

    /* 1) Best path — the photo itself travels with the enquiry.
          On phones the native share sheet opens; the customer taps
          WhatsApp there and the image is genuinely ATTACHED to the
          chat, with the enquiry text as the message. */
    if (photo && canShareFiles(photo)) {
      try {
        await navigator.share({
          files: [photo],
          text: message,
          title: "Enquiry for Nikhil Paint",
        });
        setDelivery("share");
        void saveBackup();
        setStatus("success");
        return;
      } catch (err) {
        if ((err as DOMException)?.name === "AbortError") {
          /* Customer closed the share sheet — no popup tricks; the
             confirmation screen offers a direct WhatsApp link. */
          setDelivery("cancelled");
          void saveBackup();
          setStatus("success");
          return;
        }
        /* Any other failure falls through to the classic link below. */
      }
    }

    /* 2) Classic path — WhatsApp opens with the enquiry pre-filled.
          A wa.me link can only carry text (WhatsApp's own limit), so
          the customer attaches the photo inside the chat and the
          confirmation screen reminds them. */
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setDelivery("whatsapp");
    void saveBackup();
    setStatus("success");
  };

  const inputCls = (hasError?: string) =>
    `w-full rounded-sm border bg-ivory px-4 py-3 text-[15px] text-charcoal placeholder:text-charcoal/40 transition-colors duration-300 focus:outline-none ${
      hasError ? "border-terracotta" : "border-charcoal/20 focus:border-walnut"
    }`;

  return (
    <section id="contact" className="grain bg-ivory" aria-label="Contact and enquiry">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        <Reveal className="mb-10 flex items-center justify-between text-[11px] tracking-[0.3em] text-charcoal-mist uppercase">
          <span>09 — Lead Generation & Contact</span>
          <span className="hidden sm:block">Free Quotations</span>
        </Reveal>

        <SectionHeading
          index="10"
          eyebrow="Get in touch"
          title={
            <>
              Let&apos;s Bring Your
              <br />
              <span className="italic text-terracotta">Vision to Life.</span>
            </>
          }
          lead="Planning a new project, refreshing your home or looking for the perfect finish? We'd love to help."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          {/* Contact info side */}
          <Reveal>
            <div className="flex h-full flex-col gap-8">
              <div className="rounded-sm bg-charcoal p-8 text-ivory sm:p-10">
                <p className="font-serif-display text-3xl font-medium italic leading-snug">
                  Prefer a quick chat?
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                  Message us on WhatsApp with your requirements and photos of
                  the space — we usually respond the same day.
                </p>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-7 w-full bg-[#1f8a4c] px-7 py-3.5 text-sm text-ivory hover:bg-[#17703d]"
                >
                  <IconWhatsApp className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <div className="mt-8 space-y-4 border-t border-ivory/15 pt-8 text-sm">
                  <a href={SITE.phoneHref} className="flex items-center gap-3 text-ivory/85 transition-colors hover:text-sand">
                    <IconPhone className="h-4.5 w-4.5 text-sand" />
                    {SITE.phoneDisplay}
                  </a>
                  <p className="flex items-center gap-3 text-ivory/85">
                    <IconPin className="h-4.5 w-4.5 text-sand" />
                    {SITE.location}
                  </p>
                </div>
              </div>

              <figure className="kenburns relative hidden aspect-[16/10] overflow-hidden rounded-sm lg:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/plaster-soft.jpg"
                  alt="Soft ivory plaster wall with a gentle shadow — the calm, finished look we deliver"
                  className="object-cover"
                  loading="lazy"
                />
              </figure>
            </div>
          </Reveal>

          {/* Form side */}
          <Reveal delay={120}>
            {status === "success" ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-sm border border-charcoal/10 bg-ivory-deep/60 p-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-terracotta text-ivory">
                  <IconCheck className="h-7 w-7" />
                </span>
                <h3 className="font-serif-display mt-6 text-3xl font-medium text-charcoal">
                  Thank you, {form.name.split(" ")[0]}.
                </h3>
                {delivery === "share" && (
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-charcoal-mist">
                    Your enquiry <strong className="font-semibold text-charcoal">and photo</strong>{" "}
                    were shared to WhatsApp — press{" "}
                    <strong className="font-semibold text-charcoal">Send</strong> in the chat and
                    it lands directly with us. We usually reply the same day.
                  </p>
                )}

                {delivery === "whatsapp" && (
                  <>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-charcoal-mist">
                      WhatsApp has opened with your enquiry ready to send — just
                      press <strong className="font-semibold text-charcoal">Send</strong> there and
                      it lands directly in the Nikhil Paint chat. We usually reply
                      the same day.
                    </p>
                    {photo && (
                      <p className="mt-2 max-w-md text-[13px] text-charcoal-mist">
                        Don&apos;t forget to attach the photo you selected inside
                        the WhatsApp chat — pictures cannot travel through the
                        link itself.
                      </p>
                    )}
                    <p className="mt-2 text-[13px] text-charcoal-mist">
                      WhatsApp didn&apos;t open?{" "}
                      <a
                        href={waLink(buildWhatsAppMessage(form, !!photo))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-walnut underline underline-offset-4"
                      >
                        Open WhatsApp again
                      </a>
                    </p>
                  </>
                )}

                {delivery === "cancelled" && (
                  <>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-charcoal-mist">
                      Tap below to open WhatsApp with your enquiry ready — press{" "}
                      <strong className="font-semibold text-charcoal">Send</strong> there and it
                      lands directly in our chat.
                    </p>
                    <a
                      href={waLink(buildWhatsAppMessage(form, !!photo))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary mt-6 w-full max-w-xs px-8 py-4 text-sm"
                    >
                      Open WhatsApp with my enquiry
                    </a>
                    {photo && (
                      <p className="mt-2 max-w-md text-[13px] text-charcoal-mist">
                        Then attach your photo inside the chat as well.
                      </p>
                    )}
                  </>
                )}
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="rounded-sm border border-charcoal/10 bg-ivory-deep/50 p-7 sm:p-9"
                aria-label="Enquiry form"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-[13px] font-semibold text-charcoal">
                      Full Name <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Rohit Sharma"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={!!errors.name}
                      className={inputCls(errors.name)}
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-terracotta">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-[13px] font-semibold text-charcoal">
                      Phone Number <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="e.g. 93527 97395"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      aria-invalid={!!errors.phone}
                      className={inputCls(errors.phone)}
                    />
                    {errors.phone && <p className="mt-1.5 text-xs text-terracotta">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="location" className="mb-1.5 block text-[13px] font-semibold text-charcoal">
                      Location <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="location"
                      type="text"
                      placeholder="e.g. Malakhera, Alwar"
                      value={form.location}
                      onChange={(e) => set("location", e.target.value)}
                      aria-invalid={!!errors.location}
                      className={inputCls(errors.location)}
                    />
                    {errors.location && <p className="mt-1.5 text-xs text-terracotta">{errors.location}</p>}
                  </div>

                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-[13px] font-semibold text-charcoal">
                      Required Service <span className="text-terracotta">*</span>
                    </label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => set("service", e.target.value)}
                      aria-invalid={!!errors.service}
                      className={`${inputCls(errors.service)} ${form.service ? "" : "text-charcoal/40"}`}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                      <option value="Other / Not Sure">Other / Not Sure</option>
                    </select>
                    {errors.service && <p className="mt-1.5 text-xs text-terracotta">{errors.service}</p>}
                  </div>
                </div>

                <fieldset className="mt-5">
                  <legend className="mb-1.5 block text-[13px] font-semibold text-charcoal">
                    Project Type <span className="text-terracotta">*</span>
                  </legend>
                  <div className="flex gap-3">
                    {["Residential", "Commercial"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => set("projectType", t)}
                        aria-pressed={form.projectType === t}
                        className={`flex-1 rounded-sm border px-4 py-3 text-sm font-semibold transition-colors duration-300 ${
                          form.projectType === t
                            ? "border-charcoal bg-charcoal text-ivory"
                            : "border-charcoal/20 text-charcoal/70 hover:border-charcoal/50"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  {errors.projectType && (
                    <p className="mt-1.5 text-xs text-terracotta">{errors.projectType}</p>
                  )}
                </fieldset>

                <div className="mt-5">
                  <label htmlFor="requirements" className="mb-1.5 block text-[13px] font-semibold text-charcoal">
                    Project Requirements
                  </label>
                  <textarea
                    id="requirements"
                    rows={4}
                    placeholder="Tell us about your space, the rooms involved, preferred colours or timelines…"
                    value={form.requirements}
                    onChange={(e) => set("requirements", e.target.value)}
                    className={`${inputCls()} resize-none`}
                  />
                </div>

                <div className="mt-5">
                  <label className="mb-1.5 block text-[13px] font-semibold text-charcoal">
                    Project Photo <span className="font-normal text-charcoal-mist">(optional)</span>
                  </label>
                  <label
                    htmlFor="photo"
                    className="flex cursor-pointer items-center justify-center gap-3 rounded-sm border border-dashed border-charcoal/30 bg-ivory px-4 py-6 text-sm text-charcoal-mist transition-colors hover:border-walnut hover:text-walnut"
                  >
                    <IconUpload className="h-5 w-5" />
                    {photo ? photo.name : "Upload a photo of your space (JPG or PNG, up to 10 MB)"}
                    <input
                      id="photo"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0] ?? null;
                        if (f && f.size > 10 * 1024 * 1024) {
                          setErrors((er) => ({ ...er }));
                          alert("Photo is larger than 10 MB. Please choose a smaller image.");
                          e.target.value = "";
                          return;
                        }
                        setPhoto(f);
                      }}
                    />
                  </label>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-mist">
                    On mobile, your photo is attached to the WhatsApp message
                    automatically when you pick WhatsApp in the share sheet.
                  </p>
                </div>

                {status === "error" && (
                  <p role="alert" className="mt-4 rounded-sm border border-terracotta/40 bg-terracotta/10 px-4 py-3 text-sm text-terracotta">
                    {serverMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn btn-primary mt-7 w-full px-8 py-4 text-sm disabled:opacity-70"
                >
                  {status === "submitting" ? "Opening WhatsApp…" : "Request a Free Quote"}
                </button>
                <p className="mt-3 text-center text-xs text-charcoal-mist">
                  Your details open in WhatsApp ready to send to Nikhil Paint (+91 93527 97395);
                  on phones, your photo is attached automatically. A record is also kept on the
                  website server. By submitting, you agree to be contacted regarding your enquiry.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
