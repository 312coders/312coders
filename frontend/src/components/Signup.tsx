import { FormEvent } from "react";
import { NEXT_EVENT, SIGNUP } from "../config";
import { useGoogleForm } from "../useGoogleForm";
import FormNote from "./FormNote";

function Signup() {
  const { status, send } = useGoogleForm(SIGNUP);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const answers = new FormData(e.currentTarget);
    if (!answers.has("updates")) answers.set("updates", "No");
    send(answers);
  }

  // Until the form's fields are mapped in config.ts, send people to Google's own page, which works.
  if (!SIGNUP.action) {
    return (
      <div className="signup" id="next-event">
        <h2>Want to come to the next one?</h2>
        <p>{NEXT_EVENT}</p>
        <p><a className="button" href={SIGNUP.fallback}>Put me on the list</a></p>
        <p className="hint">Opens a two-question Google Form.</p>
      </div>
    );
  }

  if (status === "done") {
    return (
      <div className="signup" id="next-event" role="status">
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
        <input className="input" id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Let me know"}</button>
      </div>
      <label className="check" htmlFor="updates">
        <input id="updates" name="updates" value="Yes" type="checkbox" />
        <span>Also send me member spotlights and gigs now and then</span>
      </label>
      <FormNote status={status} target={SIGNUP} />
    </form>
  );
}

export default Signup;
