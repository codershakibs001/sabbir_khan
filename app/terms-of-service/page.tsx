import Link from "next/link";
import { GridLines, Nav } from "@/components/site/chrome";
import { Footer } from "@/components/site/footer";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Sabbir Khan’s web development, software development, SEO, and digital services.",
  alternates: { canonical: "/terms-of-service" },
  openGraph: { title: "Terms of Service | Sabbir Khan", description: "Terms of Service for Sabbir Khan’s web development, software development, SEO, and digital services.", type: "website", images: [{ url: "/images/sabbir-avatar.jpg", width: 512, height: 512, alt: "Sabbir Khan" }] },
  twitter: { card: "summary_large_image", title: "Terms of Service | Sabbir Khan", images: ["/images/sabbir-avatar.jpg"] },
};

const SECTION_CLASS = "border-t border-line pt-8";

export default function TermsOfService() {
  return (
    <div className="relative min-h-screen bg-background text-ink">
      <GridLines />
      <Nav />
      <main className="site-container relative z-10 py-28 sm:py-36">
        <div className="max-w-3xl">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-ink">
            Legal
          </p>
          <h1 className="display-lg mt-4 max-w-[12ch]">Terms of service.</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-ink">
            These Terms of Service explain the general rules that apply when you use this
            website or engage SABBIR KHAN for web development, software development,
            WordPress, mobile app, SEO, digital marketing, or related consulting services.
            Project-specific proposals and written agreements may include additional terms.
          </p>
          <p className="mt-3 font-mono text-[0.6875rem] text-muted-ink">
            Last updated: August 10, 2026
          </p>

          <div className="mt-16 space-y-10 text-sm leading-7">
            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">1. Services</h2>
              <p className="mt-3 text-muted-ink">
                Services may include website design and development, full-stack web applications,
                SaaS products, WordPress development, mobile apps, e-commerce development,
                technical SEO, on-page SEO, analytics, digital marketing, maintenance,
                and consulting. The exact deliverables, timeline, revisions, and price are
                defined in the agreed project scope.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">2. Project scope and changes</h2>
              <p className="mt-3 text-muted-ink">
                Work is completed according to the agreed scope. New features,
                additional pages, major revisions, or changes outside the agreed scope
                may require additional time or cost.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">3. Client responsibilities</h2>
              <p className="mt-3 text-muted-ink">
                Clients are responsible for providing accurate content, access,
                approvals, brand assets, and other information needed to complete the
                work. Delays in receiving these items may affect the project timeline.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">4. Payments</h2>
              <p className="mt-3 text-muted-ink">
                Payment terms are agreed before work begins. Work may be paused if an agreed
                payment is overdue. Domain registration, hosting, premium plugins, paid
                themes, APIs, stock assets, advertising spend, payment processing fees,
                app store fees, and other third-party costs are the client's responsibility
                unless the project agreement states otherwise.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">5. Intellectual property</h2>
              <p className="mt-3 text-muted-ink">
                After full payment, the client receives the agreed project deliverables
                and source code included in the project scope. Third-party software,
                fonts, images, plugins, APIs, and other licensed materials remain
                subject to their own licenses.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">6. Third-party services</h2>
              <p className="mt-3 text-muted-ink">
                Projects may use services such as hosting providers, payment systems,
                APIs, analytics tools, app stores, or WordPress plugins. Their
                availability and policies are controlled by those providers.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">7. Results and warranties</h2>
              <p className="mt-3 text-muted-ink">
                Services will be provided with reasonable care and skill. Development, SEO,
                advertising, analytics, and marketing work cannot guarantee a specific
                search ranking, traffic level, lead volume, conversion rate, revenue,
                or other business result because many factors are outside my control.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">8. Cancellation</h2>
              <p className="mt-3 text-muted-ink">
                Either party may discuss ending a project if circumstances change.
                Completed work and approved costs remain payable according to the
                agreed project terms.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">9. SEO and marketing results</h2>
              <p className="mt-3 text-muted-ink">
                Search engines, advertising platforms, competitors, market conditions,
                algorithms, policies, and third-party services can affect performance.
                SEO and marketing recommendations are based on available data and
                professional best practices, but results may vary over time.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">10. Cancellation and unfinished work</h2>
              <p className="mt-3 text-muted-ink">
                Either party may request to end a project. Work already completed,
                approved expenses, and other amounts due under the agreed project terms
                remain payable. Delivery or transfer of unfinished files, source code,
                credentials, or project materials will follow the agreed project terms.
              </p>
            </section>

            <section className={SECTION_CLASS}>
              <h2 className="text-lg font-medium">11. Contact</h2>
              <p className="mt-3 text-muted-ink">
                For questions about these terms, contact{" "}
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
