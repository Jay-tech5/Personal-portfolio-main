import { useState, type FormEvent } from "react";
import { Download, Github, Linkedin, Mail, Send } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { Section } from "./Section";
import { card, fieldClass } from "./styles";

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const emptyForm: ContactForm = { name: "", email: "", message: "" };

function prettyUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function Contact() {
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<ContactForm>>({});
  const [status, setStatus] = useState("");

  function update(field: keyof ContactForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<ContactForm> = {};

    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Message should be at least 10 characters.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    );
    if (!portfolio.socials.email) {
      setStatus("Add your email in portfolio.ts before this form can send.");
      return;
    }

    const href = `mailto:${portfolio.socials.email}?subject=${subject}&body=${body}`;
    if (href.length > 1800) {
      setStatus("That message is too long for an email app. Shorten it and try again.");
      return;
    }

    window.location.href = href;
    setStatus("Your email app should open with this message ready to send.");
  }

  const rows = [
    portfolio.socials.email
      ? {
          label: "Email",
          value: portfolio.socials.email,
          href: `mailto:${portfolio.socials.email}`,
          icon: Mail,
          external: false,
        }
      : null,
    portfolio.socials.github
      ? {
          label: "GitHub",
          value: prettyUrl(portfolio.socials.github),
          href: portfolio.socials.github,
          icon: Github,
          external: true,
        }
      : null,
    portfolio.socials.linkedin
      ? {
          label: "LinkedIn",
          value: prettyUrl(portfolio.socials.linkedin),
          href: portfolio.socials.linkedin,
          icon: Linkedin,
          external: true,
        }
      : null,
    portfolio.resumeUrl
      ? {
          label: "Resume",
          value: portfolio.resumeUrl.endsWith(".pdf") ? "Download" : "Open resume",
          href: portfolio.resumeUrl,
          icon: Download,
          external: portfolio.resumeUrl.startsWith("http"),
        }
      : null,
  ].filter((row) => row !== null);

  return (
    <Section id="contact" title="Contact">
      <div className={`${card} p-3.5 sm:p-4`}>
        <ul className="divide-y divide-white/[0.06]">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <li key={row.label}>
                <a
                  href={row.href}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  {...(row.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  {...(row.href.endsWith(".pdf") ? { download: true } : {})}
                >
                  <span className="inline-flex items-center gap-2 text-neutral-300">
                    <Icon className="h-4 w-4 text-neutral-500" aria-hidden />
                    {row.label}
                  </span>
                  <span className="truncate text-neutral-400">{row.value}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <form className="mt-3 border-t border-white/[0.06] pt-4" onSubmit={onSubmit} noValidate>
          <div className="grid gap-3">
            <div>
              <label htmlFor="contact-name" className="mb-1 block text-xs font-medium text-neutral-400">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                className={fieldClass}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
              />
              {errors.name ? (
                <p id="contact-name-error" className="mt-1 text-xs text-rose-300">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1 block text-xs font-medium text-neutral-400">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
                className={fieldClass}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
              />
              {errors.email ? (
                <p id="contact-email-error" className="mt-1 text-xs text-rose-300">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1 block text-xs font-medium text-neutral-400">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(event) => update("message", event.target.value)}
                className={`${fieldClass} resize-y`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
              />
              {errors.message ? (
                <p id="contact-message-error" className="mt-1 text-xs text-rose-300">
                  {errors.message}
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              className="contact-submit inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-black transition-colors hover:bg-neutral-200"
            >
              <Send className="h-4 w-4" aria-hidden />
              Contact
            </button>
            <p className="min-h-4 text-xs text-neutral-400" aria-live="polite">
              {status}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
