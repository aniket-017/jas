import { useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Eyebrow } from './ui/Section.jsx'

const EFFECTIVE_DATE = '27 December 2026'
const EMAIL = 'info@jasdigitaltechnologies.com'
const ADDRESS =
  'PL-546, Sector 28, PCNTDA, Nigdi, Pradhikaran, Pune – 411044, Maharashtra, India'

/* ---------- Small typographic helpers ---------- */
function H2({ children }) {
  return <h2 className="mb-4 mt-12 text-[22px] font-bold leading-snug text-navy-900 first:mt-0">{children}</h2>
}

function H3({ children }) {
  return <h3 className="mb-3 mt-7 text-[17px] font-semibold text-navy-900">{children}</h3>
}

function P({ children }) {
  return <p className="mb-4 text-[15.5px] leading-[1.75] text-muted">{children}</p>
}

function UL({ items }) {
  return (
    <ul className="mb-5 space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[15.5px] leading-[1.7] text-muted">
          <span className="mt-[11px] h-[5px] w-[5px] shrink-0 bg-brand-500" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function A({ href, children }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className="font-medium text-brand-600 underline decoration-brand-300 underline-offset-2 transition-colors duration-200 hover:text-brand-700"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

const Mail = () => <A href={`mailto:${EMAIL}`}>{EMAIL}</A>

/* ---------- Privacy policy ---------- */
function PrivacyContent() {
  return (
    <>
      <P>
        This Privacy Policy explains how JAS Digital Technologies (&quot;JAS Digital&quot;, &quot;we&quot;,
        &quot;us&quot; or &quot;our&quot;) collects, uses and protects information when you visit
        jasdigitaltechnologies.com (the &quot;Website&quot;) and when we use our internal automation tools,
        including the application &quot;JAS n8n Automation&quot; (together, the &quot;Services&quot;).
      </P>

      <H2>1. Information we collect</H2>
      <H3>When you visit the Website</H3>
      <UL
        items={[
          'We do not ask you to create an account, and the Website has no sign-up or tracking forms.',
          'If you email us, we receive your name, email address and anything you choose to include in your message.',
          'Like most websites, our hosting server may keep standard technical logs (such as IP address, browser type and the pages requested) for security and troubleshooting.',
          'The Website loads fonts from Google Fonts, so your browser connects to Google servers when a page loads. Google’s handling of that request is covered by its own privacy policy.',
        ]}
      />

      <H3>When we use Google and YouTube services</H3>
      <P>
        JAS n8n Automation is an internal tool we use to publish and manage video content on YouTube channels that
        we own or manage. When an authorised account holder connects a Google account to it, the tool receives an
        OAuth access token and, depending on the permissions granted, may access:
      </P>
      <UL
        items={[
          'Basic channel information (channel name and ID) to identify which channel to publish to.',
          'The ability to upload videos and set their titles, descriptions, tags, thumbnails and privacy status.',
          'Information about videos we have uploaded, such as their IDs and processing status.',
        ]}
      />
      <P>We do not access Gmail, contacts, Drive files or any other Google data beyond what is listed above.</P>

      <H3>When we use Meta (Instagram and Facebook) services</H3>
      <P>
        For Instagram professional accounts that we own or manage, our tools use the Meta Graph API to publish posts
        and Reels and to read basic account and media information (such as account ID, username and media IDs).
      </P>

      <H2>2. How we use information</H2>
      <UL
        items={[
          'To reply to your enquiries and provide the services you request.',
          'To upload, schedule and manage content on the YouTube channels and Instagram accounts we are authorised to manage.',
          'To keep our Website and systems secure and working properly.',
          'To meet legal, tax and accounting obligations.',
        ]}
      />
      <P>
        We do not sell, rent or trade personal information, and we do not use Google or Meta user data for
        advertising.
      </P>

      <H2>3. Google API Services User Data Policy</H2>
      <P>
        Our use and transfer of information received from Google APIs complies with the{' '}
        <A href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </A>
        , including the Limited Use requirements. Data from Google APIs is used only to provide the publishing
        features described above. It is not transferred to others except where needed to provide those features,
        to comply with law, or as part of a merger or acquisition with appropriate notice, and it is never used to
        train generalised AI or machine-learning models.
      </P>
      <P>
        Because the Services use YouTube API Services, by connecting a YouTube account you also agree to be bound by
        the <A href="https://www.youtube.com/t/terms">YouTube Terms of Service</A>, and Google’s handling of data is
        governed by the <A href="https://policies.google.com/privacy">Google Privacy Policy</A>.
      </P>

      <H2>4. Storage and security</H2>
      <UL
        items={[
          'OAuth tokens and access keys are stored encrypted in our self-hosted automation server, which only authorised JAS Digital staff can access.',
          'Connections to Google, Meta and our own servers use encrypted HTTPS.',
          'We keep tokens only while the connection is needed. We delete them when an account is disconnected or when we stop managing that channel or account.',
          'Emails and business records are kept for as long as needed for the purpose they were collected for, or as required by law.',
        ]}
      />
      <P>No method of storage or transmission is completely secure, but we take reasonable steps to protect your information.</P>

      <H2>5. Sharing</H2>
      <P>We share information only:</P>
      <UL
        items={[
          'With the platform itself (for example, YouTube or Instagram) when we publish content you have authorised us to publish.',
          'With service providers that host or run our systems, who are bound to protect it.',
          'When required by law, court order or a government authority, or to protect our rights and safety.',
        ]}
      />

      <H2>6. Your choices and rights</H2>
      <UL
        items={[
          <>
            You can remove our access to your Google account at any time from{' '}
            <A href="https://myaccount.google.com/permissions">Google Account permissions</A>.
          </>,
          <>
            You can remove access to Instagram or Facebook from your Meta account settings under Business
            Integrations / Apps and Websites.
          </>,
          <>
            You can ask us to access, correct or delete the personal information we hold about you by emailing{' '}
            <Mail />.
          </>,
        ]}
      />

      <H2>7. Children</H2>
      <P>Our Website and Services are intended for businesses and are not directed at children under 18.</P>

      <H2>8. Changes to this policy</H2>
      <P>
        We may update this policy from time to time. The &quot;Effective date&quot; at the top of this page shows when
        it was last changed.
      </P>

      <H2>9. Contact us</H2>
      <P>
        JAS Digital Technologies
        <br />
        {ADDRESS}
        <br />
        Email: <Mail />
      </P>
    </>
  )
}

/* ---------- Terms of service ---------- */
function TermsContent() {
  return (
    <>
      <P>
        These Terms of Service (&quot;Terms&quot;) govern your use of jasdigitaltechnologies.com (the
        &quot;Website&quot;) and the tools and applications operated by JAS Digital Technologies (&quot;JAS
        Digital&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;), including &quot;JAS n8n Automation&quot;
        (together, the &quot;Services&quot;). By using the Website or Services, you agree to these Terms.
      </P>

      <H2>1. Our services</H2>
      <P>
        JAS Digital builds custom software, mobile apps, AI automation and cloud infrastructure for businesses. The
        Website gives general information about our work. Paid client projects are governed by a separate written
        agreement or proposal, which takes priority over these Terms if the two conflict.
      </P>

      <H2>2. Use of the Website</H2>
      <P>You agree not to:</P>
      <UL
        items={[
          'Use the Website for anything unlawful, or in a way that could harm us or anyone else.',
          'Try to gain unauthorised access to our servers, systems or data.',
          'Copy, scrape or republish Website content for commercial use without our written permission.',
          'Upload or send viruses or other harmful code.',
        ]}
      />

      <H2>3. Connected accounts and third-party platforms</H2>
      <P>
        Some Services connect to third-party platforms such as YouTube, Google and Instagram. When you authorise a
        connection:
      </P>
      <UL
        items={[
          'You confirm that you own the account or are authorised to grant access to it.',
          'You remain responsible for the content published to your account and for following each platform’s rules.',
          <>
            You agree to the <A href="https://www.youtube.com/t/terms">YouTube Terms of Service</A> when YouTube API
            Services are used, and to the relevant Google and Meta terms.
          </>,
          'You can revoke access at any time from that platform’s account settings.',
        ]}
      />
      <P>
        We are not responsible for outages, API changes, policy decisions or actions taken by these platforms.
      </P>

      <H2>4. Intellectual property</H2>
      <P>
        The Website, including its design, text, graphics and logo, belongs to JAS Digital Technologies and is
        protected by law. Content you give us remains yours. You give us permission to use it only as needed to
        provide the Services. Ownership of work we create for clients is set out in the relevant project agreement.
      </P>

      <H2>5. Privacy</H2>
      <P>
        Our <A href="/privacy-policy">Privacy Policy</A> explains how we handle personal information and data received
        from connected accounts.
      </P>

      <H2>6. Disclaimer</H2>
      <P>
        The Website and Services are provided &quot;as is&quot; and &quot;as available&quot;. We work to keep them
        accurate and running, but we do not promise that they will always be error-free, uninterrupted or suitable
        for a particular purpose.
      </P>

      <H2>7. Limitation of liability</H2>
      <P>
        To the extent the law allows, JAS Digital will not be liable for any indirect, incidental or consequential
        loss, or for loss of profits, data or goodwill, arising from your use of the Website or Services. Our total
        liability for any claim relating to the Services is limited to the amount, if any, you paid us for the
        specific Service the claim relates to in the 12 months before the claim.
      </P>

      <H2>8. Third-party links</H2>
      <P>
        The Website may link to other websites. We do not control them and are not responsible for their content or
        practices.
      </P>

      <H2>9. Changes to these terms</H2>
      <P>
        We may update these Terms from time to time. The &quot;Effective date&quot; at the top of this page shows when
        they were last changed. Continuing to use the Website after a change means you accept the updated Terms.
      </P>

      <H2>10. Governing law</H2>
      <P>
        These Terms are governed by the laws of India. Any dispute will be subject to the exclusive jurisdiction of
        the courts in Pune, Maharashtra.
      </P>

      <H2>11. Contact us</H2>
      <P>
        JAS Digital Technologies
        <br />
        {ADDRESS}
        <br />
        Email: <Mail />
      </P>
    </>
  )
}

const documents = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    pageTitle: 'Privacy Policy — JAS Digital Technologies',
    Content: PrivacyContent,
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of Service',
    pageTitle: 'Terms of Service — JAS Digital Technologies',
    Content: TermsContent,
  },
}

export default function LegalPage({ doc }) {
  const { eyebrow, title, pageTitle, Content } = documents[doc]

  useEffect(() => {
    document.title = pageTitle
    window.scrollTo(0, 0)
  }, [pageTitle])

  return (
    <>
      <Header />
      <main id="top">
        <section className="surface-dark py-16 md:py-20">
          <div className="grid-lines-lg mask-fade pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative z-[2] mx-auto max-w-site px-5 md:px-8">
            <Eyebrow dark>{eyebrow}</Eyebrow>
            <h1 className="mt-5 text-display-lg font-bold text-white">{title}</h1>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-slate-400">
              Effective date: {EFFECTIVE_DATE}
            </p>
          </div>
        </section>

        <section className="bg-canvas py-14 md:py-20">
          <div className="mx-auto max-w-site px-5 md:px-8">
            <article className="max-w-[780px] border border-line bg-white px-6 py-10 shadow-card md:px-12 md:py-14">
              <Content />
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
