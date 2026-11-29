"use client";

import { useState } from "react";

import { ArrowCircle } from "./arrow-link";

export function NewsletterForm() {
  const [email, setEmail] = useState("");

  return (
    <form
      className="footer-newsletter-form"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <label className="form-label flex flex-col gap-3">
        Email
        <input
          className="form-field"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
          type="email"
          value={email}
        />
      </label>
      <button
        className="arrow-link cursor-pointer self-start text-[1.375rem]"
        type="submit"
      >
        Sign me up
        <ArrowCircle />
      </button>
    </form>
  );
}
