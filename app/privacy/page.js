import Link from 'next/link'
import LegalLayout from '@/components/LegalLayout'
import PageHero from '@/components/PageHero'
import { formatLegalDate, legal } from '@/lib/legal'
import { pageMetadata } from '@/lib/seo'
import { mailto, site } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  path: '/privacy',
  description:
    'How the Little Kidz Academy website handles information, including hosting, email inquiries, our Kids Games and Teacher Tools, children’s privacy, cookies, analytics and links to Amazon and social media.',
})

const toc = [
  { id: 'overview', title: 'Overview' },
  { id: 'information-we-collect', title: 'Information we collect' },
  { id: 'how-we-use-information', title: 'How we use information' },
  { id: 'how-we-share-information', title: 'How we share information' },
  { id: 'kids-games', title: 'Kids Games' },
  { id: 'teacher-tools', title: 'Teacher Tools' },
  { id: 'childrens-privacy', title: 'Children’s privacy' },
  { id: 'cookies', title: 'Cookies' },
  { id: 'analytics', title: 'Analytics' },
  { id: 'third-parties', title: 'Amazon & social media' },
  { id: 'retention', title: 'Data retention' },
  { id: 'international', title: 'International visitors' },
  { id: 'security', title: 'Security' },
  { id: 'your-choices', title: 'Your choices & rights' },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact us' },
]

const privacyDate = legal.privacyEffectiveDate || legal.effectiveDate

const Email = () => <a href={mailto('Privacy Question')}>{site.email}</a>

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy Policy" title="Your privacy matters to us">
        <p>
          This policy explains what information is involved when you visit the Little Kidz Academy
          website or contact us, how it is used and the choices you have. We have kept this website
          simple on purpose: no accounts, no forms and no advertising.
        </p>
        {privacyDate && (
          <p className="text-base font-bold text-slate-500">Effective date: {formatLegalDate(privacyDate)}</p>
        )}
      </PageHero>

      <LegalLayout toc={toc}>
        <section id="overview">
          <h2>1. Overview</h2>
          <p>
            This website, <strong>littlekidzacademy.com</strong>, is operated by Little Kidz
            Academy (&ldquo;Little Kidz Academy,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo; or
            &ldquo;our&rdquo;), a personally owned and operated educational entertainment brand.
            The website provides information about the Little Kidz Academy brand, our books and our
            social media channels, and includes a Kids Games section of original learning games for
            young children, a Teacher Tools section for making printable worksheets, and free printable
            worksheets, coloring pages and drawing lessons. Most of the website is written for parents,
            caregivers, educators and business partners. The Kids Games, coloring pages and drawing
            lessons are designed for young children, ideally with a grown-up nearby. The website can be visited from anywhere in the world.
          </p>
          <p>In short:</p>
          <ul>
            <li>You can browse the website without creating an account or telling us who you are.</li>
            <li>
              The website has no user accounts, registration, contact forms, newsletters, chat,
              music players or embedded videos.
            </li>
            <li>
              Our Kids Games need no sign-up, ask for no personal information, contain no ads or
              purchases, and send no gameplay information anywhere.
            </li>
            <li>
              Our Teacher Tools create printable worksheets in your browser; anything you type into
              them stays on your device.
            </li>
            <li>
              Our hosting provider processes limited technical information to deliver the website,
              and we receive the information you choose to include if you email us.
            </li>
            <li>Books are sold on Amazon. We do not take orders or payments on this website.</li>
            <li>We do not show advertising on this website, and we do not sell personal information.</li>
            <li>Google Analytics is prepared in the website code but is <strong>turned off</strong>.</li>
          </ul>
        </section>

        <section id="information-we-collect">
          <h2>2. Information we collect</h2>
          <h3>Information you choose to send us</h3>
          <p>
            If you email us at <Email />, we receive the information you include. This is usually
            your name, your email address, the content of your message and any attachments. Your
            message is sent from your own email app, not through a form on this website. Our email
            is provided by Google through Gmail, so your message is also processed by Google.
          </p>
          <h3>Technical information processed by our hosting provider</h3>
          <p>
            This website is hosted by Vercel Inc. When you visit, your browser connects to
            Vercel&rsquo;s servers and content delivery network. To deliver the pages, protect the
            website against abuse and keep it running reliably, Vercel automatically processes
            standard technical information sent by your browser. This can include your IP address,
            browser and device type, the pages and files requested, the referring page, and the date
            and time of the request. Vercel may record this information in server and security logs
            and keeps them according to its own practices, as described in{' '}
            <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">
              Vercel&rsquo;s Privacy Notice
            </a>
            . We do not use this information to identify individual visitors, and no Vercel
            analytics, performance-monitoring or visitor-tracking tools run on this website.
          </p>
          <h3>Information we do not ask for</h3>
          <ul>
            <li>We do not offer accounts, logins, forms, comments, chat or newsletters on this website.</li>
            <li>We do not collect payment information. Book purchases take place on Amazon.</li>
            <li>We do not request precise location information.</li>
            <li>We do not ask children to provide any personal information, including in our games.</li>
            <li>
              Our Teacher Tools do not ask for or receive names or other details you type into a
              worksheet; worksheets are made on your device.
            </li>
          </ul>
        </section>

        <section id="how-we-use-information">
          <h2>3. How we use information</h2>
          <p>We use the limited information described above to:</p>
          <ul>
            <li>read and respond to your questions, feedback and business inquiries;</li>
            <li>discuss partnership, licensing and collaboration opportunities you contact us about;</li>
            <li>operate, maintain and protect the website; and</li>
            <li>meet legal obligations and enforce our <Link href="/terms">Terms of Use</Link>.</li>
          </ul>
          <p>
            We do not use information from this website for targeted advertising, and we do not
            build advertising profiles of visitors.
          </p>
        </section>

        <section id="how-we-share-information">
          <h2>4. How we share information</h2>
          <p>We do not sell personal information. We share information only in these limited situations:</p>
          <ul>
            <li>
              <strong>Service providers.</strong> Google (Gmail) processes the emails you send us,
              and Vercel processes the technical information needed to host and deliver the website.
              Each provides its service under its own terms and privacy policy.
            </li>
            <li>
              <strong>Legal reasons.</strong> We may disclose information if required by law, or
              where reasonably necessary to protect the rights, safety and security of Little Kidz
              Academy, visitors or others.
            </li>
            <li>
              <strong>Business changes.</strong> If the Little Kidz Academy brand or business is
              reorganized, sold or transferred, related information may be transferred as part of
              that transaction.
            </li>
          </ul>
        </section>

        <section id="kids-games">
          <h2>5. Kids Games</h2>
          <p>
            Our Kids Games section offers original educational games for toddlers and preschool
            children. We designed the games so that children can play without sharing anything
            about themselves:
          </p>
          <ul>
            <li>There are no accounts, registration, log-ins or profiles.</li>
            <li>Games never ask for a child&rsquo;s name, age, email address, photo, voice or location.</li>
            <li>There is no chat, messaging or user-generated content.</li>
            <li>There is no advertising, no advertising pixels, no behavioral tracking and no in-game purchases.</li>
            <li>
              Games run in your browser. What happens during play, such as taps, answers and
              progress, stays on your device for that session and is not sent to us or to anyone
              else.
            </li>
            <li>
              The sound on/off setting is kept in your browser&rsquo;s memory only while the page
              is open. Our games do not use cookies or browser storage such as local storage.
            </li>
            <li>
              Game files are downloaded from our own website only when you press Play. Like every
              page on this website, those requests are handled by our hosting provider as described
              above. Games do not load content from other services.
            </li>
          </ul>
          <p>
            If we ever want to add a feature that would change any of these points, such as saving
            progress on your device, we will review it for children&rsquo;s privacy and update this
            policy first.
          </p>
        </section>

        <section id="teacher-tools">
          <h2>6. Teacher Tools</h2>
          <p>
            Our Teacher Tools let parents, caregivers and teachers make printable worksheets, such
            as alphabet tracing pages. They are designed for parents, caregivers and educators to
            use. The worksheet generation process does not collect or transmit personal
            information entered into the tools.
          </p>
          <ul>
            <li>
              Worksheets are created entirely in your web browser, on your own device. The settings
              you choose, and anything you type (for example a child&rsquo;s first name on a
              name-tracing worksheet), are not sent to us, to our hosting provider or to anyone
              else.
            </li>
            <li>
              We do not put what you type into web addresses, file names or the document details of
              downloaded PDFs.
            </li>
            <li>
              There are no accounts, registration, log-ins or email sign-ups, and the tools do not
              use cookies or browser storage such as local storage. Your choices are kept in your
              browser&rsquo;s memory only while the page is open.
            </li>
            <li>
              When you download or print a worksheet, the file is made on your device and saved or
              printed by your own browser. We do not receive a copy.
            </li>
            <li>
              Like every page on this website, loading a Teacher Tools page (including the worksheet
              fonts and pictures, which come from our own website) is handled by our hosting
              provider as described in section 2. These requests do not include anything you typed
              into a worksheet.
            </li>
            <li>
              Our browser security settings stop Teacher Tools pages from sending information to
              other websites.
            </li>
          </ul>
          <p>
            Worksheets are free for personal and educational use. Our{' '}
              <Link href="/terms">Terms of Use</Link> explain what is allowed.
          </p>
          <p>
            If we add features that would change any of these points, such as saved worksheets or
            teacher accounts, we will review them for privacy, including children&rsquo;s privacy,
            and update this policy before they go live.
          </p>
        </section>

        <section id="childrens-privacy">
          <h2>7. Children&rsquo;s privacy</h2>
          <p>
            Little Kidz Academy creates educational entertainment for young children, and our Kids Games,
            coloring pages and drawing lessons are designed for them. Opening, printing or downloading a
            coloring page or drawing lesson does not ask for any personal information. We do not intentionally collect personal
            information from children anywhere on this website, and it has no accounts, forms,
            chat or other features designed to collect it. As with any website, our hosting
            provider processes technical information such as IP addresses to deliver pages and
            game files and to keep the website secure, as described in section 2. We do not use
            that information to identify, profile or contact children.
          </p>
          <p>
            If we learn that a child under 13 has sent us personal information, for example by
            email, we will delete it. If you are a parent or guardian and believe your child has
            contacted us, please email <Email /> and we will delete the information.
          </p>
          <p>
            We take children&rsquo;s privacy seriously, including the U.S. Children&rsquo;s Online
            Privacy Protection Act (COPPA). Before we add any feature that could collect information
            from visitors, including analytics, we will review it for children&rsquo;s privacy and
            update this policy. Parents and guardians can contact us at any time with questions
            about our games or this policy.
          </p>
        </section>

        <section id="cookies">
          <h2>8. Cookies</h2>
          <p>
            Cookies are small text files that websites can store in your browser. This website does
            not set cookies for analytics, advertising or tracking. Our fonts and images are served
            from our own website rather than loaded from third-party services in your browser, and
            our games and Teacher Tools do not use cookies or browser storage. Our
            hosting provider may use technologies that are strictly necessary to deliver the website
            securely.
          </p>
          <p>
            Because we do not track visitors over time or across other websites, this website does
            not respond differently to browser &ldquo;Do Not Track&rdquo; signals.
          </p>
          <p>
            When you follow a link to another website, such as Amazon or a social media platform,
            that website may set its own cookies under its own policies. You can block or delete
            cookies at any time in your browser settings.
          </p>
        </section>

        <section id="analytics">
          <h2>9. Analytics</h2>
          <p>
            We have prepared, but <strong>not activated</strong>, Google Analytics 4 (a web
            analytics service provided by Google) on this website. While it is turned off, the
            Google Analytics script is not loaded, no analytics requests are sent and no analytics
            data is collected.
          </p>
          <p>
            We will only consider turning on analytics after a privacy review that includes
            children&rsquo;s privacy. If we do, we will update this policy before any collection
            begins and ask for consent where required. Advertising features and ad personalization
            would remain disabled, and analytics would not run in the Kids Games section. Gameplay
            is never tracked.
          </p>
        </section>

        <section id="third-parties">
          <h2>10. Amazon and social media</h2>
          <p>
            This website links to services that we do not control. When you select one of these
            links, the other website opens in a new browser tab.
          </p>
          <ul>
            <li>
              <strong>Amazon.</strong> Our &ldquo;View on Amazon&rdquo; buttons are standard links
              to the Amazon product pages for our own Little Kidz Academy books. Browsing, purchases,
              payment, shipping and returns all take place on Amazon under Amazon&rsquo;s own terms
              and privacy notice. We do not take orders or process payments on this website, and we
              do not collect your payment information.
            </li>
            <li>
              <strong>Social media.</strong> We link to our official profiles on Facebook, YouTube,
              Instagram, TikTok and Pinterest. Those platforms operate under their own terms,
              privacy policies and minimum-age requirements.
            </li>
          </ul>
          <p>
            The social media icons on this website are part of our own pages. We do not embed social
            media feeds, video players, &ldquo;like&rdquo; buttons, advertising pixels or other
            third-party widgets. Once you are on another website, it may collect information under
            its own policies, so please review them.
          </p>
        </section>

        <section id="retention">
          <h2>11. Data retention</h2>
          <p>
            We keep inquiry emails and related correspondence for up to 12 months after the inquiry
            has been resolved, and then delete them. We may keep some correspondence longer where it
            is reasonably needed for legitimate business purposes, such as an ongoing partnership or
            licensing relationship, or where required to meet legal, tax or record-keeping
            obligations or to resolve disputes.
          </p>
          <p>
            Technical information processed by our hosting provider is kept according to the
            provider&rsquo;s own practices.
          </p>
        </section>

        <section id="international">
          <h2>12. International visitors</h2>
          <p>
            Little Kidz Academy is based in the United States, and this website can be visited from
            other countries. Information you send us and technical information processed by our
            service providers may be processed in the United States and in other countries where
            those providers operate, which may have different data protection laws from your own.
          </p>
        </section>

        <section id="security">
          <h2>13. Security</h2>
          <p>
            This website is served over a secure HTTPS connection, and we use reasonable measures to
            protect the information we receive. However, no website, email service or method of
            transmission is completely secure, so please don&rsquo;t send sensitive personal
            information by email.
          </p>
        </section>

        <section id="your-choices">
          <h2>14. Your choices and rights</h2>
          <ul>
            <li>You can browse this website without providing any personal information.</li>
            <li>You can choose whether to email us and what to include.</li>
            <li>
              You can ask us to access, correct or delete the information you have sent us by
              emailing <Email />.
            </li>
          </ul>
          <p>
            Depending on where you live, you may have additional privacy rights under the laws that
            apply to you. We will respond to requests in line with those laws.
          </p>
        </section>

        <section id="changes">
          <h2>15. Changes to this policy</h2>
          <p>
            We may update this policy when our website or practices change, for example if we add
            new features or turn on analytics. We will post the updated policy on this page and
            update the effective date shown at the top.
          </p>
        </section>

        <section id="contact">
          <h2>16. Contact us</h2>
          <p>
            If you have questions about this policy or our privacy practices, or would like to make
            a request, please email <Email />.
          </p>
        </section>
      </LegalLayout>
    </>
  )
}
