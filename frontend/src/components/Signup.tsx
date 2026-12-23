import { FormEvent, useState } from "react";
import { NEXT_EVENT, SIGNUP } from "../config";

type Status = "idle" | "sending" | "done" | "failed" | "unconnected";

function Signup() {
  const [email, setEmail] = useState("");
  const [updates, setUpdates] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!SIGNUP.action) return setStatus("unconnected");

    setStatus("sending");
    const data = new FormData();
    data.append(SIGNUP.emailField, email);
    data.append(SIGNUP.updatesField, updates ? "Yes" : "No");
    try {
      // Google Forms doesn't allow cross-site replies, so we can only tell that the request went out.
      await fetch(SIGNUP.action, { method: "POST", mode: "no-cors", body: data });
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "done") {
    return (
      <div className="signup" role="status">
        <h2>You're on the list</h2>
        <p>We'll email you when the next event is coming up. See you there.</p>
      </div>
    );
  }

  return (
    <form className="signup" id="next-event" onSubmit={submit}>
      <h2>Want to come to the next one?</h2>
      <p>{NEXT_EVENT}</p>
      <label htmlFor="email">Your email</label>
      <div className="row">
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Let me know"}
        </button>
      </div>
      <label className="check" htmlFor="updates">
        <input id="updates" type="checkbox" checked={updates} onChange={(e) => setUpdates(e.target.checked)} />
        <span>Also send me member spotlights and gigs now and then</span>
      </label>
      <p className="note" role="status">
        {status === "failed" && "That didn't go through. Check your connection and try again."}
        {status === "unconnected" && "Signups aren't open yet, so your email wasn't saved."}
      </p>
    </form>
  );
}

export default Signup;
