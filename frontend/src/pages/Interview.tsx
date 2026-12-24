import { TextField } from "../components/Fields";
import FormPage from "../components/FormPage";
import { INTERVIEW } from "../config";

function Interview() {
  return (
    <FormPage
      target={INTERVIEW}
      title="Tell us what you built"
      lead="Finished, half-broken, made for your mom's bakery: it all counts. Answer in your own words, and skip any question that doesn't fit."
      asks="Only your name, email and one sentence about what you built are required. The rest is up to you: why you made it, what broke, and what you're proud of."
      button="Send my answers"
      doneTitle="Thanks for sharing it"
      doneText="We'll write it up and email you the exact post before anything goes up, along with a link to upload a photo."
      aside={
        <>
          <h2>What happens next</h2>
          <ol className="steps">
            <li><b>We write it up.</b> They stay your words. We only fix grammar and make it easy to read.</li>
            <li><b>You read it first.</b> We email you the exact post, with a link to upload a photo.</li>
            <li><b>You say yes.</b> Then it goes on 312coders.com and our socials. Until then, nothing goes up.</li>
          </ol>
        </>
      }
    >
      <TextField name="name" label="Your name" required autoComplete="name" />
      <TextField name="email" label="Your email" hint="Only so we can send you the post. It won't be public." type="email" required autoComplete="email" />
      <TextField name="built" label="What did you build, in one sentence?" required />
      <TextField name="link" label="Is there a link where people can see it?" hint="One link. We check it before we share it." inputMode="url" />
      <TextField name="why" label="Why did you make it?" long />
      <TextField name="used" label="What did you use to make it?" long />
      <TextField name="broke" label="What broke along the way?" hint="Everyone's favorite part." long />
      <TextField name="proud" label="What part are you proudest of?" long />
      <TextField name="start" label="How did you get into coding or design?" long />
      <TextField name="advice" label="What would you tell someone starting out?" long />
      <TextField name="spot" label="What's your favorite spot in Chicago to work or think?" long />
      <TextField name="looking" label="Are you looking for work, or for people to build with?" long />
      <TextField name="tag" label="Which Instagram or LinkedIn should we tag?" placeholder="@312coders" />
    </FormPage>
  );
}

export default Interview;
