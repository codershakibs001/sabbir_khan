import Link from "next/link";
import { GridLines, Nav } from "@/components/site/chrome";
import { Footer } from "@/components/site/footer";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Sabbir Khan’s website and professional services.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title: "Privacy Policy | Sabbir Khan", description: "Privacy Policy for Sabbir Khan’s website and professional services.", type: "website", images: [{ url: "/images/sabbir-avatar.jpg", width: 512, height: 512, alt: "Sabbir Khan" }] },
  twitter: { card: "summary_large_image", title: "Privacy Policy | Sabbir Khan", images: ["/images/sabbir-avatar.jpg"] },
};

const SECTION_CLASS = "border-t border-line pt-8";

export default function PrivacyPolicy() {
  return (
    <div className="relative min-h-screen bg-background text-ink">
      <GridLines />
      <Nav />
      <main className="site-container relative z-10 py-28 sm:py-36">
        <div className="max-w-3xl">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-ink">
            Legal
          </p>
          <h1 className="display-lg mt-4 max-w-[12ch]">Privacy policy.</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-ink">
            This Privacy Policy explains what information may be collected when you use this
            website or contact SABBIR KHAN, how that information may be used, and the
            choices available to you.
          </p>
          <p className="mt-3 font-mono text-[0.6875rem] text-muted-ink">
            Last updated: August 10, 2026
          </p>

          <div className="mt-16 space-y-10 text-sm leading-7">
            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">1. Information you provide</h2>
              <p className="mt-3 text-muted-ink">
                If you contact me, request a service, or start a project, you may
                provide information such as your name, email address, company details,
                project information, website access, and other information needed to
                provide the requested service.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">2. How information is used</h2>
              <p className="mt-3 text-muted-ink">
                Information may be used to respond to enquiries, understand project requirements,
                prepare proposals, provide and manage services, deliver project-related
                updates, maintain records, prevent misuse, and improve the website and
                services.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">3. Website analytics</h2>
              <p className="mt-3 text-muted-ink">
                The website may use analytics or similar technologies to understand general
                website usage, such as pages visited, device type, traffic source,
                approximate location, browser information, and general usage patterns.
                Analytics tools may collect this information according to their own
                privacy policies.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">4. Cookies</h2>
              <p className="mt-3 text-muted-ink">
                Cookies may be used when required for website functionality, analytics,
                preferences, or third-party services. You can control cookies through
                your browser settings.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">5. Third-party services</h2>
              <p className="mt-3 text-muted-ink">
                The website or projects may connect with third-party services such as
                hosting providers, analytics platforms, payment providers, social
                networks, APIs, or other tools. Those services may process information
                under their own privacy policies.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">6. Data sharing</h2>
              <p className="mt-3 text-muted-ink">
                Personal information is not sold. Information may be shared with trusted service
                providers when reasonably necessary to operate the website, communicate
                with you, process payments, provide a requested service, or complete a
                project. Information may also be disclosed where required by law or to
                protect legitimate rights and security.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">7. Data security</h2>
              <p className="mt-3 text-muted-ink">
                Reasonable steps are taken to protect information from unauthorized
                access, loss, misuse, or disclosure. No online system can be
                guaranteed to be completely secure.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">8. Data retention</h2>
              <p className="mt-3 text-muted-ink">
                Information is kept only for as long as reasonably necessary for
                communication, project delivery, legal, accounting, security, or
                legitimate business purposes.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">9. Your choices</h2>
              <p className="mt-3 text-muted-ink">
                You can contact me to ask questions about information you have provided, request
                corrections, or ask how your information is handled. Where applicable,
                you may also request deletion or restriction of certain information,
                subject to legal, contractual, security, and record-keeping requirements.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">10. Links to other websites</h2>
              <p className="mt-3 text-muted-ink">
                This website may contain links to third-party websites, services, social
                profiles, project websites, or other external resources. Their privacy
                practices are controlled by the respective providers, so review their
                policies before submitting personal information.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">11. Changes to this policy</h2>
              <p className="mt-3 text-muted-ink">
                This Privacy Policy may be updated when website features, services,
                technologies, or business practices change. The latest version will be
                published on this page with a revised update date.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">12. Contact</h2>
              <p className="mt-3 text-muted-ink">
                For privacy questions, contact{" "}
                <a
                  href="mailto:sabbirkhanx3@gmail.com"
                  className="font-medium text-ink underline underline-offset-4"
                >
                  sabbirkhanx3@gmail.com
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-14 border-t border-line pt-6">
            <Link
              href="/"
              className="text-sm font-medium underline underline-offset-4 hover:opacity-60"
            >
              Back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
