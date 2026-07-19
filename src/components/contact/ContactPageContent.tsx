"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { notifyEmailSent } from "@/lib/notify";
import { z } from "zod";
import { CheckoutField } from "@/components/checkout/CheckoutField";
import { ContactSocialDock } from "@/components/contact/ContactSocialDock";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { withRequest } from "@/stores/uiStore";

const contactSchema = z.object({
  name: z.string().trim().min(2, "name"),
  email: z.string().trim().email("email"),
  subject: z.string().trim().min(3, "subject"),
  message: z.string().trim().min(10, "message"),
});

type ContactForm = z.infer<typeof contactSchema>;

export function ContactPageContent() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const formInView = useInView(formRef, { once: true, margin: "-8% 0px" });
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, touchedFields, dirtyFields, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const values = watch();

  function errMsg(key?: string) {
    if (!key) return undefined;
    return t.contact.errors[key as keyof typeof t.contact.errors] ?? key;
  }

  function isValid(name: keyof ContactForm) {
    return Boolean(
      (touchedFields[name] || dirtyFields[name]) &&
        values[name] &&
        !errors[name],
    );
  }

  async function onSubmit(data: ContactForm) {
    await withRequest(
      t.common.working,
      async () => {
        const existing = JSON.parse(
          window.localStorage.getItem("mamanpazi-messages") ?? "[]",
        ) as unknown[];
        existing.unshift({
          id: `MSG-${Date.now()}`,
          ...data,
          createdAt: new Date().toISOString(),
          read: false,
        });
        window.localStorage.setItem(
          "mamanpazi-messages",
          JSON.stringify(existing.slice(0, 50)),
        );
        setSent(true);
        notifyEmailSent(t.contact.success);
        reset();
      },
      "bar",
    );
  }

  return (
    <div>
      <section
        ref={heroRef}
        className="mf-section relative overflow-x-clip pt-site-header"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "linear-gradient(165deg, color-mix(in srgb, var(--peach) 40%, white) 0%, transparent 50%), radial-gradient(ellipse at 90% 40%, color-mix(in srgb, var(--saffron) 16%, transparent), transparent 50%)",
          }}
          aria-hidden
        />
        <motion.div
          className={`relative mf-section-inner max-w-3xl ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={heroInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-saffron uppercase">
            {t.contact.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl text-bg-charcoal text-balance sm:text-4xl md:text-5xl">
            {t.contact.title}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-limoo/75 sm:text-base">
            {t.contact.lede}
          </p>
        </motion.div>
      </section>

      <section className="mf-section !pt-0">
        <div className="mf-section-inner grid gap-[var(--site-gap)] lg:grid-cols-3">
          {t.contact.channels.map((ch, i) => (
            <motion.div
              key={ch.label}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={heroInView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                delay: reduced ? 0 : 0.1 * i,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`rounded-2xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_40%,white),color-mix(in_srgb,var(--bg-cream)_92%,white))] p-5 shadow-[0_10px_28px_-14px_color-mix(in_srgb,var(--limoo)_16%,transparent)] ${
                dir === "rtl" ? "text-right" : "text-left"
              }`}
            >
              <p className="text-xs font-medium tracking-[0.16em] text-saffron uppercase">
                {ch.label}
              </p>
              <p className="mt-2 text-lg font-medium text-bg-charcoal sm:text-xl">
                {ch.value}
              </p>
              <p className="mt-2 text-sm text-limoo/65">{ch.note}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section ref={formRef} className="px-6 pb-40 md:px-12 md:pb-44">
        <motion.div
          className="mx-auto max-w-2xl rounded-2xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_35%,white),color-mix(in_srgb,var(--bg-cream)_94%,white))] p-6 shadow-[0_16px_40px_-18px_color-mix(in_srgb,var(--limoo)_22%,transparent)] md:p-10"
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={formInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className={`font-display text-2xl text-bg-charcoal md:text-3xl ${
              dir === "rtl" ? "text-right" : "text-left"
            }`}
          >
            {t.contact.formTitle}
          </h2>
          <p
            className={`mt-2 text-sm text-limoo/65 ${
              dir === "rtl" ? "text-right" : "text-left"
            }`}
          >
            {t.contact.formSubtitle}
          </p>

          {sent ? (
            <motion.div
              className="mt-8 rounded-2xl bg-pistachio/15 px-5 py-6"
              initial={reduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <p
                className={`font-display text-xl text-bg-charcoal ${
                  dir === "rtl" ? "text-right" : "text-left"
                }`}
              >
                {t.contact.successTitle}
              </p>
              <p
                className={`mt-2 text-sm text-limoo/70 ${
                  dir === "rtl" ? "text-right" : "text-left"
                }`}
              >
                {t.contact.successBody}
              </p>
              <button
                type="button"
                className="mt-5 text-sm text-saffron hover:underline"
                onClick={() => setSent(false)}
              >
                {t.contact.sendAnother}
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8 space-y-4"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <CheckoutField
                  id="contact-name"
                  label={t.contact.fields.name}
                  registration={register("name")}
                  error={
                    errors.name
                      ? { ...errors.name, message: errMsg(errors.name.message) }
                      : undefined
                  }
                  valid={isValid("name")}
                />
                <CheckoutField
                  id="contact-email"
                  label={t.contact.fields.email}
                  type="email"
                  dir="ltr"
                  registration={register("email")}
                  error={
                    errors.email
                      ? {
                          ...errors.email,
                          message: errMsg(errors.email.message),
                        }
                      : undefined
                  }
                  valid={isValid("email")}
                />
              </div>
              <CheckoutField
                id="contact-subject"
                label={t.contact.fields.subject}
                registration={register("subject")}
                error={
                  errors.subject
                    ? {
                        ...errors.subject,
                        message: errMsg(errors.subject.message),
                      }
                    : undefined
                }
                valid={isValid("subject")}
              />
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-limoo/65"
                >
                  {t.contact.fields.message}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  className={`w-full rounded-xl border bg-bg-cream px-3.5 py-3 text-sm outline-none transition-[border,box-shadow] ${
                    errors.message
                      ? "border-sumac focus:ring-2 focus:ring-sumac/30"
                      : isValid("message")
                        ? "border-pistachio/70 focus:ring-2 focus:ring-pistachio/25"
                        : "border-border/70 focus:border-saffron focus:ring-2 focus:ring-saffron/25"
                  }`}
                  aria-invalid={Boolean(errors.message)}
                  {...register("message")}
                />
                {errors.message ? (
                  <p className="mt-1 text-xs text-sumac" role="alert">
                    {errMsg(errors.message.message)}
                  </p>
                ) : null}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-full bg-sumac text-sm font-medium text-bg-cream hover:bg-sumac/90 disabled:opacity-50"
              >
                {t.contact.submit}
              </button>
            </form>
          )}
        </motion.div>
      </section>

      <ContactSocialDock />
    </div>
  );
}
