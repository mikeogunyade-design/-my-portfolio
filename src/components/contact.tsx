"use client";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { contactSchema, ContactValues } from "@/lib/validation";
import { personal } from "@/data/personal";
export function Contact() {
  const [status, setStatus] = useState("");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });
  const values = useWatch({ control });
  return (
    <form
      onSubmit={handleSubmit(async (data) => {
        setStatus("");
        try {
          const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          setStatus(
            response.ok
              ? "Message sent. Thank you for getting in touch."
              : response.status === 503
                ? "Direct delivery is unavailable. Open an email draft below."
                : "Your message could not be sent. Please retry or open an email draft.",
          );
        } catch {
          setStatus(
            "Connection failed. Your message is still here. Please retry.",
          );
        }
      })}
      noValidate
    >
      {(["name", "email", "subject", "message"] as const).map((key) => (
        <label key={key}>
          <span id={`${key}-label`}>{key[0].toUpperCase() + key.slice(1)}</span>
          {key === "message" ? (
            <textarea
              rows={5}
              {...register(key)}
              aria-labelledby={`${key}-label`}
              aria-invalid={!!errors[key]}
              aria-describedby={`${key}-error`}
            />
          ) : (
            <input
              type={key === "email" ? "email" : "text"}
              {...register(key)}
              aria-labelledby={`${key}-label`}
              aria-invalid={!!errors[key]}
              aria-describedby={`${key}-error`}
            />
          )}
          <span className="error" id={`${key}-error`}>
            {errors[key]?.message}
          </span>
        </label>
      ))}
      <label>
        Enquiry category (optional)
        <select {...register("category")}>
          <option value="">Choose a category</option>
          <option>Internship</option>
          <option>Collaboration</option>
          <option>Question</option>
        </select>
      </label>
      <div className="trap" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>
      <button className="primary" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send message ↗"}
      </button>
      <p role="status">{status}</p>
      <a
        href={`mailto:${personal.email}?subject=${encodeURIComponent(values.subject || "Portfolio enquiry")}&body=${encodeURIComponent((values.message || "") + "\n\n" + (values.name || ""))}`}
      >
        Open an email draft ↗
      </a>
    </form>
  );
}
