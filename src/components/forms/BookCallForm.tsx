"use client";

import Link from "next/link";
import { useCallback } from "react";

import {
  Checkbox,
  ErrorSummary,
  Field,
  FieldError,
  Honeypot,
  TextArea,
  TextInput,
} from "@/components/forms/Fields";
import { readNumber, useFormSubmit } from "@/components/forms/useFormSubmit";
import { Button } from "@/components/ui/button";
import { bookCallForm, microcopy, routes } from "@/content/global";
import { formMessages } from "@/content/pilot";
import { callRequestFieldOrder, validateCallRequest } from "@/lib/validations";

/**
 * The booking-page contact form (client request, 28 November).
 *
 * The page used to fall back to a mailto: button, which made the visitor do
 * the work - open their mail client, compose, send. The client's instruction:
 * the visitor fills a form, presses one button, and the details land in the
 * business inbox; the reply with times comes from a person.
 *
 * Four visible fields and a consent box, no more: first name and email are
 * the only requirements, because every extra required field measurably
 * reduces submissions. No phone number is asked for on any form on this
 * site.
 *
 * Behaviour comes from useFormSubmit (spec 8.1), validation from the same
 * function the API route calls, anti-spam from the shared honeypot and
 * timing check.
 */
export function BookCallForm() {
  const readValues = useCallback(
    (form: HTMLFormElement) => ({
      firstName: (form.elements.namedItem("firstName") as HTMLInputElement)?.value,
      lastName: (form.elements.namedItem("lastName") as HTMLInputElement)?.value,
      workEmail: (form.elements.namedItem("workEmail") as HTMLInputElement)?.value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)?.value,
      consent:
        (form.elements.namedItem("consent") as HTMLInputElement)?.checked === true,
      honeypot:
        (form.elements.namedItem("company_website_url") as HTMLInputElement)?.value ??
        "",
      startedAt: readNumber(form, "startedAt"),
    }),
    []
  );

  const {
    formRef,
    startedAtRef,
    errors,
    submitting,
    failed,
    onSubmit,
    errorCount,
  } = useFormSubmit({
    endpoint: "/api/book-call",
    validate: validateCallRequest,
    fieldOrder: callRequestFieldOrder,
    successPath: routes.thankYouRequest,
    readValues,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6">
      <Honeypot name="company_website_url" />
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="0" />

      <ErrorSummary message={formMessages.summary} count={errorCount} />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="call-firstName"
          label={bookCallForm.labels.firstName}
          required
          error={errors.firstName}
        >
          {(aria) => (
            <TextInput
              {...aria}
              name="firstName"
              autoComplete="given-name"
            />
          )}
        </Field>
        <Field
          id="call-lastName"
          label={bookCallForm.labels.lastName}
          error={errors.lastName}
        >
          {(aria) => (
            <TextInput {...aria} name="lastName" autoComplete="family-name" />
          )}
        </Field>
      </div>

      <Field
        id="call-workEmail"
        label={bookCallForm.labels.workEmail}
        required
        error={errors.workEmail}
      >
        {(aria) => (
          <TextInput
            {...aria}
            name="workEmail"
            type="email"
            autoComplete="email"
            inputMode="email"
          />
        )}
      </Field>

      <Field
        id="call-message"
        label={bookCallForm.labels.message}
        help={bookCallForm.hints.message}
        error={errors.message}
      >
        {(aria) => <TextArea {...aria} name="message" rows={4} />}
      </Field>

      <div className="flex flex-col gap-1">
        <Checkbox
          id="call-consent"
          name="consent"
          data-field="consent"
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? "call-consent-error" : undefined}
          label={
            <span>
              {bookCallForm.labels.consent}{" "}
              <Link
                href={routes.privacy}
                className="text-fern underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </span>
          }
        />
        <FieldError id="call-consent-error" message={errors.consent} />
      </div>

      <div>
        <Button type="submit" full disabled={submitting}>
          {submitting ? microcopy.submitting : bookCallForm.submit}
        </Button>
      </div>

      {failed && (
        <p role="alert" className="text-body text-error">
          {failed}
        </p>
      )}
    </form>
  );
}
