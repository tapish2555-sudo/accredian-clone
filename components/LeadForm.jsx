"use client";

import { useState } from "react";

export default function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
  });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const result = await response.json();
    setMessage(result.message || "Submitted.");
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="text-center py-20">
      <h2 className="text-2xl font-bold mb-4">
        Contact Us
      </h2>

      <form onSubmit={submit} className="flex flex-col gap-3 max-w-md mx-auto">
        <input
          placeholder="Name"
          className="border p-2"
          required
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          type="email"
          className="border p-2"
          required
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="Company"
          className="border p-2"
          required
          value={form.company}
          onChange={(e) =>
            setForm({ ...form, company: e.target.value })
          }
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 text-white py-2"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>

        {message ? <p className="text-sm">{message}</p> : null}
      </form>
    </section>
  );
}
