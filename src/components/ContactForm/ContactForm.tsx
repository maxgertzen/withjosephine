"use client";

import { type FormEvent, useState } from "react";

import { Button } from "@/components/Button";
import { FloatingLabel } from "@/components/Form/FieldShell";
import { SectionHeading } from "@/components/SectionHeading";
import { TurnstileGate } from "@/components/TurnstileGate";
import { CONTACT_DEFAULTS, type ContactFormContent } from "@/data/defaults";
import { withNonBlankOverrides } from "@/lib/content/nonBlank";
import { errorClasses, inputClasses, isValidEmail } from "@/lib/formStyles";
import { CONTACT_API_ROUTE, HOME_SECTION_IDS } from "@/lib/http/routes";
import { homeSectionPaddingClasses } from "@/lib/layoutStyles";
import { mergeClasses } from "@/lib/utils";

interface ContactFormProps {
  content?: ContactFormContent;
  className?: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

const CONTACT_ERROR_ID = "contact-form-error";

export function ContactForm({ content, className }: ContactFormProps) {
  const merged = withNonBlankOverrides(CONTACT_DEFAULTS, content);
  const {
    heading,
    description,
    submitText,
    successHeading,
    successBody,
    sendAnotherButtonText,
  } = merged;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [visitorStartedForm, setVisitorStartedForm] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!trimmedEmail) {
      setErrorMessage("Please enter your email address.");
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!trimmedMessage) {
      setErrorMessage("Please enter a message.");
      return;
    }
    if (!turnstileToken) {
      setErrorMessage("Please complete the verification check.");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch(CONTACT_API_ROUTE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          turnstileToken,
          botcheck: "",
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        setTurnstileToken(null);
      } else {
        setStatus("error");
        setErrorMessage("Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Could not send your message. Please try again later.");
    }
  }

  const isLoading = status === "loading";
  const errorDescribedBy = errorMessage ? CONTACT_ERROR_ID : undefined;

  if (status === "success") {
    return (
      <section id={HOME_SECTION_IDS.contact} className={mergeClasses(homeSectionPaddingClasses, className)}>
        <div className="max-w-lg mx-auto text-center">
          <SectionHeading heading={successHeading ?? ""} className="mb-6" />
          <p className="font-body text-base text-j-text-muted-warm">{successBody}</p>
          <div className="mt-8">
            <Button type="button" variant="ghost" onClick={() => setStatus("idle")}>
              {sendAnotherButtonText}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={HOME_SECTION_IDS.contact} className={mergeClasses(homeSectionPaddingClasses, className)}>
      <div className="max-w-lg mx-auto">
        <SectionHeading heading={heading} className="mb-6" />

        <p className="font-body text-base text-j-text-muted-warm text-center mb-12">{description}</p>

        <form
          onSubmit={handleSubmit}
          onFocus={() => setVisitorStartedForm(true)}
          noValidate
          className="flex flex-col gap-6"
        >
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            aria-hidden="true"
            tabIndex={-1}
            autoComplete="off"
          />
          <div className="relative">
            <input
              id="contact-name"
              type="text"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder=" "
              className={inputClasses}
              disabled={isLoading}
              autoComplete="name"
              aria-describedby={errorDescribedBy}
            />
            <FloatingLabel id="contact-name" label="Your name" />
          </div>

          <div className="relative">
            <input
              id="contact-email"
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder=" "
              className={inputClasses}
              disabled={isLoading}
              autoComplete="email"
              inputMode="email"
              autoCapitalize="none"
              aria-describedby={errorDescribedBy}
            />
            <FloatingLabel id="contact-email" label="Your email" />
          </div>

          <div className="relative">
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder=" "
              className={`${inputClasses} min-h-32`}
              disabled={isLoading}
              aria-describedby={errorDescribedBy}
            />
            <FloatingLabel id="contact-message" label="Your message" multiline />
          </div>

          {turnstileSiteKey && (
            <div className="min-h-[65px]">
              {visitorStartedForm && (
                <TurnstileGate siteKey={turnstileSiteKey} onToken={setTurnstileToken} />
              )}
            </div>
          )}

          {errorMessage && (
            <p id={CONTACT_ERROR_ID} role="alert" className={`${errorClasses} text-center`}>
              {errorMessage}
            </p>
          )}

          <div className="text-center">
            <Button
              type="submit"
              disabled={
                isLoading ||
                !name.trim() ||
                !isValidEmail(email.trim()) ||
                !message.trim() ||
                !turnstileToken
              }
            >
              {isLoading ? "Sending\u2026" : submitText}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
