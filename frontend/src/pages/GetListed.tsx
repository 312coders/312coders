import { useState } from "react";
import { Choices, TextField } from "../components/Fields";
import FormPage from "../components/FormPage";
import { GET_LISTED } from "../config";
import { OTHER } from "../useGoogleForm";

function GetListed() {
  const [answers, setAnswers] = useState<FormData>();
  const text = (name: string) => String(answers?.get(name) ?? "").trim();
  const picked = answers?.getAll("looking").map(String) ?? [];
  const wantsOther = picked.includes(OTHER);
  const looking = picked.map((p) => (p === OTHER ? text("looking.other") : p)).filter(Boolean).join(", ");
  const hidden = text("public") === "No";

  return (
    <FormPage
      target={GET_LISTED}
      title="Get listed"
      lead="Chicago coder or web designer, and open to work? Put yourself where local people are looking."
      asks="We'll ask what you do, the tools you like, where people can see your work, and what you're looking for."
      button="Add me to the list"
      doneTitle="Got it, thank you"
      doneText="We'll look it over and email you if we have a question. If you ever want to come off the list, write to 312coders@gmail.com."
      onAnswers={setAnswers}
      aside={
        <>
          <h2>{hidden ? "You'll stay off the site" : "How you'll show up"}</h2>
          <div className={hidden ? "card hidden-card" : "card"}>
            <h3>{text("name") || "Your name"}</h3>
            <p>{text("does") || "What you do"}</p>
            <p>{text("tools") || "The tools you like"}</p>
            {text("loves") && <p><b>Loves</b> {text("loves")}</p>}
            <p><b>Looking for</b> {looking || "work, or people to build with"}</p>
            <p className="link">{text("link") || "Your link"}</p>
          </div>
          <p>{hidden ? "We'll only use your answers to get in touch." : "Your email never goes on the website."}</p>
        </>
      }
    >
      <TextField name="name" label="Your name" required autoComplete="name" />
      <TextField name="email" label="Your email" hint="Only so we can reach you." type="email" required autoComplete="email" />
      <TextField name="does" label="What do you do?" required placeholder="Front-end developer, web designer, learning Python" />
      <TextField name="tools" label="What tools or languages do you use?" placeholder="React, Figma, WordPress" />
      <TextField name="loves" label="What do you love working on?" placeholder="Small business sites, data puzzles, games" />
      <TextField name="link" label="Where can people see your work?" hint="Your portfolio, GitHub or LinkedIn." required inputMode="url" />
      <Choices name="looking" label="What are you looking for?" many required other options={["Freelance work", "A full-time job", "Part-time work", "People to build with"]} />
      {wantsOther && <TextField name="looking.other" label="What else are you looking for?" required />}
      <Choices name="demo" label="Want to give a five-minute demo at a meetup?" options={["Yes", "No"]} />
      <Choices name="public" label="Can we list you publicly on 312coders.com?" required options={["Yes", "No"]} />
    </FormPage>
  );
}

export default GetListed;
