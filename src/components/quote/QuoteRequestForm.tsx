"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

export function QuoteRequestForm() {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliverySuburb, setDeliverySuburb] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const response = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName,
        phone,
        deliverySuburb,
        deliveryRequired: Boolean(deliverySuburb),
        items: [],
        notes,
      }),
    });

    if (response.ok) {
      setSubmitted(true);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card form-stack">
      <h3>Request a Materials or TLB Quote</h3>
      <label>
        Full Name
        <input
          type="text"
          required
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
      </label>
      <label>
        Phone / WhatsApp Number
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </label>
      <label>
        Delivery Suburb (leave blank for yard collection)
        <input
          type="text"
          value={deliverySuburb}
          onChange={(e) => setDeliverySuburb(e.target.value)}
        />
      </label>
      <label>
        Bricks, Sand &amp; TLB Requirements
        <textarea
          rows={4}
          required
          placeholder="List brick types/quantities, cubic metres of sand, or TLB hire dates"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </label>
      <Button type="submit">Submit Quote Request</Button>
      {submitted ? (
        <p>Quote request submitted. Our yard team will contact you shortly.</p>
      ) : null}
    </form>
  );
}
