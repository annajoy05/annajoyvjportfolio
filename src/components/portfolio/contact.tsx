import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUp, ArrowUpRight, Check, Loader2, Mail, MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { contact, profile, socials } from "@/content/portfolio";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, type ContactInput } from "@/lib/contact.schema";
import { cn } from "@/lib/utils";

import { PlaceholderLink } from "./placeholder-link";
import { Magnetic, Marquee, Reveal, SectionHeading } from "./motion";

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };
type Errors = Partial<Record<keyof ContactInput, string>>;

const fields: { key: keyof ContactInput; label: string; type?: string; max: number; auto?: string }[] = [
  { key: "name", label: "Name", max: 100, auto: "name" },
  { key: "email", label: "Email", type: "email", max: 255, auto: "email" },
  { key: "subject", label: "Subject", max: 150 },
];

const fieldClass =
  "peer w-full border-b border-input bg-transparent pb-3 pt-6 text-lg outline-hidden transition-colors placeholder:text-transparent focus:border-primary";
const labelClass =
  "pointer-events-none absolute left-0 top-0 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground transition-colors peer-focus:text-primary";

function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: (data: ContactInput) => send({ data }),
    onSuccess: (result) => {
      if (!result.ok) {
        toast.error("Your message couldn't be sent. Please try again.");
        return;
      }
      setValues(empty);
      setSent(true);
      toast.success("Message sent. Thank you!");
    },
    onError: () => toast.error("Your message couldn't be sent. Please try again."),
  });

  const set = (key: keyof ContactInput, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setSent(false);
    if (errors[key]) setErrors(({ [key]: _removed, ...rest }) => rest);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={cn("relative", f.key === "subject" && "sm:col-span-2")}>
            <input
              id={`contact-${f.key}`}
              name={f.key}
              type={f.type ?? "text"}
              autoComplete={f.auto ?? "off"}
              maxLength={f.max}
              value={values[f.key]}
              onChange={(e) => set(f.key, e.target.value)}
              aria-invalid={Boolean(errors[f.key])}
              aria-describedby={errors[f.key] ? `contact-${f.key}-error` : undefined}
              placeholder={f.label}
              className={fieldClass}
            />
            <label htmlFor={`contact-${f.key}`} className={labelClass}>
              {f.label}
            </label>
            {errors[f.key] ? (
              <p id={`contact-${f.key}-error`} className="mt-2 text-sm text-destructive">
                {errors[f.key]}
              </p>
            ) : null}
          </div>
        ))}
      </div>
      <div className="relative">
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          maxLength={2000}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Message"
          className={cn(fieldClass, "resize-none")}
        />
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        {errors.message ? (
          <p id="contact-message-error" className="mt-2 text-sm text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <Magnetic>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="group inline-flex items-center gap-3 rounded-full bg-primary py-2 pl-8 pr-2 text-sm font-semibold uppercase tracking-wider text-primary-foreground disabled:opacity-70"
          >
            {contact.cta}
            <span className="flex size-11 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-500 group-hover:rotate-45">
              {mutation.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <ArrowUpRight className="size-4" />
              )}
            </span>
          </button>
        </Magnetic>
        <p role="status" className="flex items-center gap-2 text-sm text-primary">
          {sent ? (
            <>
              <Check className="size-4" /> Thanks, your message is in.
            </>
          ) : null}
        </p>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-28 lg:py-44">
      <div aria-hidden="true" className="absolute -bottom-[30%] left-1/2 size-[70vw] -translate-x-1/2 animate-drift rounded-full bg-[radial-gradient(circle,var(--primary),transparent_60%)] opacity-[0.09] blur-3xl" />
      <div className="shell relative">
        <SectionHeading index="05" label="Contact" title={contact.heading} />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-10 lg:col-span-5">
            <div>
              <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                <Mail className="size-3.5 text-primary" /> Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 inline-block break-all font-serif text-4xl italic underline decoration-primary/40 decoration-1 underline-offset-8 transition-colors hover:text-primary sm:text-5xl"
              >
                {profile.email}
              </a>
            </div>
            <div>
              <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                <MapPin className="size-3.5 text-primary" /> Location
              </p>
              <p className="mt-3 text-xl">{profile.location}</p>
            </div>
            <ul className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <li key={s.name}>
                  <Magnetic strength={0.25}>
                    <PlaceholderLink
                      url={s.url}
                      name={s.name}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm uppercase tracking-wider transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      {s.name}
                      <ArrowUpRight className="size-4" />
                    </PlaceholderLink>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const words = contact.footerLine.split(". ").map((w) => w.replace(/\.$/, ""));
  return (
    <footer className="border-t border-border">
      <p className="sr-only">{contact.footerLine}</p>
      <Marquee duration={40} className="py-10 lg:py-14">
        {words.concat(words).map((w, i) => (
          <span key={i} className="flex items-center gap-10 px-5">
            <span
              className={cn(
                "whitespace-nowrap font-display text-6xl uppercase leading-none sm:text-8xl lg:text-9xl",
                i % 2 ? "text-outline" : "text-foreground",
              )}
            >
              {w}.
            </span>
            <span className="size-4 rotate-45 bg-primary sm:size-6" />
          </span>
        ))}
      </Marquee>
      <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="flex items-center gap-2 transition-colors hover:text-primary">
          Back to top <ArrowUp className="size-3.5" />
        </a>
      </div>
    </footer>
  );
}
