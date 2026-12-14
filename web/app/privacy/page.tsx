import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/ProjectParts";
import { site } from "@/content/site";

export const metadata = pageMetadata("/privacy/");

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy notice"
        subtitle="This notice describes what this website collects when you use a form. It is written from how the site works today and should be reviewed by the company’s legal adviser before it is treated as a final policy."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy notice", path: "/privacy/" },
        ]}
      />
      <section className="mx-auto max-w-3xl space-y-8 px-6 py-12 text-base leading-relaxed text-slate-700">
        <div>
          <h2 className="font-display text-2xl text-bb-obsidian">Who this notice is for</h2>
          <p className="mt-3">
            {site.legalName} operates {site.url}. Questions about this notice can be sent to{" "}
            <a className="text-bb-accent-deep" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-bb-obsidian">What the forms collect</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Contact form: name, email, phone, the service you select, and your message.</li>
            <li>Inspection form: name, email, phone, the project, and the date and time you request.</li>
            <li>Enquiry form: name, phone, email, property interest, budget, purpose, and how you heard about us, plus your confirmation of the declaration on the form.</li>
            <li>Brochure download: name, email, phone, and the name of the document you request.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl text-bb-obsidian">How those details are used</h2>
          <p className="mt-3">
            Submissions are emailed to Beyond Borders so a consultant can reply about a property, inspection, or document. The site sends those emails through Resend. The company does not sell form submissions. Do not send passwords or payment card numbers through these forms.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-bb-obsidian">Cookies and analytics</h2>
          <p className="mt-3">
            This website does not install Google Analytics or a tag manager today. If that changes, this notice should be updated before any analytics cookies are added.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-bb-obsidian">How long details are kept</h2>
          <p className="mt-3">
            Enquiry and inspection emails are kept for as long as the sales conversation needs them, and then according to the company’s own record-keeping. Ask {site.email} if you want a copy of what a form submitted, or if you want those messages deleted where the company is not required to keep them.
          </p>
        </div>
      </section>
    </>
  );
}
