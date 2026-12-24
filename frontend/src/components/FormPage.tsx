import { FormEvent, ReactNode, useEffect, useRef } from "react";
import type { FormTarget } from "../config";
import { useGoogleForm } from "../useGoogleForm";
import FormNote from "./FormNote";
import Layout from "./Layout";

type Props = {
  target: FormTarget;
  title: string;
  lead: string;
  button: string;
  asks: string; // what the form asks, shown when people go to Google's version
  doneTitle: string;
  doneText: string;
  aside: ReactNode;
  children: ReactNode;
  onAnswers?: (answers: FormData) => void;
};

// Browsers can require one radio button, but not "at least one checkbox".
function checkGroups(form: HTMLFormElement) {
  form.querySelectorAll("[data-pick-one]").forEach((group) => {
    const boxes = [...group.querySelectorAll("input")];
    boxes[0].setCustomValidity(boxes.some((b) => b.checked) ? "" : "Pick at least one.");
  });
}

function FormPage({ target, title, lead, button, asks, doneTitle, doneText, aside, children, onAnswers }: Props) {
  const { status, send } = useGoogleForm(target);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (status === "done") done.current?.focus(); }, [status]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    send(new FormData(e.currentTarget));
  }

  return (
    <Layout>
      <section className="form-top">
        <div className="wrap">
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </section>
      <section className="form-body">
        <div className="wrap">
          {!target.action ? (
            <div className="panel">
              <h2>It takes a few minutes</h2>
              <p className="lead">{asks}</p>
              <a className="button" href={target.fallback}>Open the form</a>
              <p className="hint">It opens in Google Forms. You don't need a Google account.</p>
            </div>
          ) : status === "done" ? (
            <div className="panel">
              <h2 ref={done} tabIndex={-1}>{doneTitle}</h2>
              <p className="lead">{doneText}</p>
              <a className="button" href="/">Back to the home page</a>
            </div>
          ) : (
            <form
              className="panel"
              ref={form}
              onSubmit={submit}
              onChange={(e) => {
                checkGroups(e.currentTarget);
                onAnswers?.(new FormData(e.currentTarget));
              }}
            >
              {children}
              <button type="submit" disabled={status === "sending"} onClick={() => form.current && checkGroups(form.current)}>
                {status === "sending" ? "Sending" : button}
              </button>
              <FormNote status={status} target={target} />
            </form>
          )}
          <aside>{aside}</aside>
        </div>
      </section>
    </Layout>
  );
}

export default FormPage;
