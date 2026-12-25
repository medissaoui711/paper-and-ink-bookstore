"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [stage, setStage] = useState("");
  const [priceSignal, setPriceSignal] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/gate/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, stage, priceSignal }),
      });
      const data = (await res.json()) as { already?: boolean; error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setState("done");
      setMessage(
        data.already
          ? "You are already on the waitlist — thank you."
          : "You are on the waitlist. We will email you at launch.",
      );
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "done") return <p className="free" role="status">{message}</p>;

  return (
    <form onSubmit={submit}>
      <div className="field">
        <label htmlFor="wl-email">Email</label>
        <input
          id="wl-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
        />
      </div>
      <div className="field">
        <label htmlFor="wl-stage">Your dominant stage (optional)</label>
        <select id="wl-stage" value={stage} onChange={(e) => setStage(e.target.value)}>
          <option value="">Prefer not to say</option>
          <option value="1">1 — Proposals get no views</option>
          <option value="2">2 — Views, but no replies</option>
          <option value="3">3 — Replies, but no hires</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="wl-price">Would you buy the full guide at $24? (optional)</label>
        <select id="wl-price" value={priceSignal} onChange={(e) => setPriceSignal(e.target.value)}>
          <option value="">Prefer not to say</option>
          <option value="yes">Yes</option>
          <option value="maybe">Maybe</option>
          <option value="no">No</option>
        </select>
      </div>
      <button className="btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Joining…" : "Join the waitlist"}
      </button>
      {state === "error" && <p className="note" role="alert">{message}</p>}
      <p className="note">One launch email. No spam, no sharing your address.</p>
    </form>
  );
}
