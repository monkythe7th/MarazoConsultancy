"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import type { HireRateType } from "@/types/rental";

export function TlbBookingForm() {
  const [startDate, setStartDate] = useState("");
  const [rateType, setRateType] = useState<HireRateType>("daily");
  const [siteAddress, setSiteAddress] = useState("");
  const [workDescription, setWorkDescription] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage("Checking availability...");

    const response = await fetch("/api/tlb-availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ startDate, rateType, siteAddress, workDescription }),
    });

    if (response.ok) {
      setStatusMessage("TLB hire inquiry received. We will confirm availability shortly.");
    } else {
      setStatusMessage("Unable to submit inquiry right now.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card form-stack">
      <h3>Book the TLB</h3>
      <label>
        Preferred Start Date
        <input
          type="date"
          required
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </label>
      <label>
        Hire Rate
        <select
          value={rateType}
          onChange={(e) => setRateType(e.target.value as HireRateType)}
        >
          <option value="hourly">Hourly (minimum hours apply)</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>
      </label>
      <label>
        Site Address / Suburb
        <input
          type="text"
          required
          placeholder="Where will the TLB work?"
          value={siteAddress}
          onChange={(e) => setSiteAddress(e.target.value)}
        />
      </label>
      <label>
        Work Description
        <textarea
          rows={3}
          placeholder="e.g. Foundation trenching, site clearing, sand loading"
          value={workDescription}
          onChange={(e) => setWorkDescription(e.target.value)}
        />
      </label>
      <Button type="submit">Check Availability &amp; Request Booking</Button>
      {statusMessage ? <p>{statusMessage}</p> : null}
    </form>
  );
}
