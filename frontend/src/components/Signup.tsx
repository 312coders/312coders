import { FormEvent } from "react";
import { NEXT_EVENT, SIGNUP } from "../config";
import { useGoogleForm } from "../useGoogleForm";
import FormNote from "./FormNote";

function Signup() {
  const { status, send } = useGoogleForm(SIGNUP);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const answers = new FormData(e.currentTarget);
    // Only bots fill in the hidden box. Drop those without sending anything.
    if (answers.get("website")) return;
    answers.delete("website");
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
        <input className="input" id="email" name="email" type="email" required autoComplete="email" maxLength={254} placeholder="you@example.com" />
        <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Put me on the list"}</button>
      </div>
      <label className="check" htmlFor="updates">
        <input id="updates" name="updates" value="Yes" type="checkbox" />
        <span>Also send me member spotlights and gigs now and then</span>
      </label>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="hint">We'll only use it to email you about 312 Coders.</p>
      <FormNote status={status} target={SIGNUP} />
    </form>
  );
}

export default Signup;
