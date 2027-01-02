import Link from 'next/link'
import LegalLayout from '@/components/LegalLayout'
import PageHero from '@/components/PageHero'
import { formatLegalDate, legal } from '@/lib/legal'
import { pageMetadata } from '@/lib/seo'
import { mailto, site } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Terms of Use',
  path: '/terms',
  description:
    'The terms that apply when you use the Little Kidz Academy website, including our Kids Games, intellectual property, Amazon book links, external links and limitations of liability.',
})

const toc = [
  { id: 'acceptance', title: 'Acceptance of these terms' },
  { id: 'about', title: 'About Little Kidz Academy' },
  { id: 'who-may-use', title: 'Who may use the website' },
  { id: 'intellectual-property', title: 'Intellectual property' },
  { id: 'permitted-use', title: 'Permitted use' },
  { id: 'kids-games', title: 'Kids Games' },
  { id: 'printables', title: 'Free printables' },
  { id: 'submissions', title: 'Ideas and submissions' },
  { id: 'books', title: 'Books and Amazon' },
  { id: 'external-links', title: 'External links' },
  { id: 'disclaimers', title: 'Disclaimers' },
  { id: 'liability', title: 'Limitation of liability' },
  { id: 'indemnification', title: 'Indemnification' },
  { id: 'governing-law', title: 'Governing law & disputes' },
  { id: 'changes', title: 'Changes' },
  { id: 'general', title: 'General' },
  { id: 'contact', title: 'Contact us' },
]

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms of Use" title="Terms for using our website">
        <p>
          These terms explain the rules for using littlekidzacademy.com. Please read them
          carefully. By using the website, you agree to them.
        </p>
        {legal.effectiveDate && (
          <p className="text-base font-bold text-slate-500">Effective date: {formatLegalDate(legal.effectiveDate)}</p>
        )}
      </PageHero>

      <LegalLayout toc={toc}>
        <section id="acceptance">
          <h2>1. Acceptance of these terms</h2>
          <p>
            These Terms of Use (&ldquo;Terms&rdquo;) apply to your use of littlekidzacademy.com
            (the &ldquo;website&rdquo;), operated by Little Kidz Academy (&ldquo;we,&rdquo;
            &ldquo;us&rdquo; or &ldquo;our&rdquo;). By using the website, you agree to these Terms
            and acknowledge our <Link href="/privacy">Privacy Policy</Link>. If you do not agree,
            please do not use the website.
          </p>
        </section>

        <section id="about">
          <h2>2. About Little Kidz Academy</h2>
          <p>
            Little Kidz Academy is a personally owned educational entertainment brand for young
            children. This website provides information about the brand, our books and our social
            media channels, and includes a Kids Games section of original learning games for young
            children, and free printables for families and teachers. Content on the website is provided for general information and family
            entertainment purposes. Little Kidz Academy is not a school, daycare or accredited
            educational program, and nothing on this website is professional educational, medical,
            developmental or legal advice.
          </p>
        </section>

        <section id="who-may-use">
          <h2>3. Who may use the website</h2>
          <p>
            Most of this website is intended for parents, caregivers, educators and business
            partners. The Kids Games, coloring pages and drawing lessons are designed for young children,
            who should use them with the involvement and supervision of a parent, guardian or teacher.
            Grown-ups are responsible for deciding whether an activity is suitable for their child and
            for managing screen time.
          </p>
        </section>

        <section id="intellectual-property">
          <h2>4. Intellectual property</h2>
          <p>
            The website and its content, including the Little Kidz Academy name and logo, characters,
            illustrations, artwork, text, designs, games, videos, music, songs and books, belong to
            Little Kidz Academy or are used with permission. They are protected by copyright and other
            intellectual property laws to the extent those laws apply. Some pictures were made with the
            help of artificial intelligence tools. Copyright may not protect those pictures, or may
            protect only parts of them, and we claim only the rights the law gives us in them. The Little Kidz Academy name, logo and characters are
            brand identifiers of Little Kidz Academy, and we reserve all rights in them.
          </p>
          <p>
            These Terms do not transfer any ownership rights to you or grant you any license, except
            the limited permissions described in Permitted use, Kids Games and Free printables. You may
            not copy, reproduce, distribute, modify, publicly display, sell or create derivative works
            from our content or brand assets without our prior written permission. Licensing requests are welcome at{' '}
            <a href={mailto('Content Licensing Inquiry')}>{site.email}</a>.
          </p>
        </section>

        <section id="permitted-use">
          <h2>5. Permitted use</h2>
          <p>
            You may view the website and share links to its pages for personal, non-commercial
            purposes, and download and print Printables as described in Free printables. When using the
            website, you agree not to:
          </p>
          <ul>
            <li>use the website for any unlawful purpose or in violation of these Terms;</li>
            <li>copy, scrape or harvest content or data from the website by automated means;</li>
            <li>attempt to interfere with, disrupt or gain unauthorized access to the website or its systems;</li>
            <li>impersonate Little Kidz Academy or suggest an affiliation or endorsement that does not exist; or</li>
            <li>use our name, logo or characters in a way that could confuse others or harm our brand.</li>
          </ul>
        </section>

        <section id="kids-games">
          <h2>6. Kids Games</h2>
          <p>
            Our games are free to play for personal, non-commercial and classroom use on this
            website. No account is needed, and the games contain no advertising or purchases. You
            may not copy, download, modify, embed on another website or redistribute the games or
            their code, artwork, characters, music or sounds without our written permission.
          </p>
          <p>
            We aim to make the games work well on phones, tablets and computers, but we cannot
            guarantee they will work on every device or browser. We may update, change or remove
            games at any time. For games that involve music and movement, please make sure children
            have a safe, clear space to move, and supervise them while they play.
          </p>
        </section>

        <section id="printables">
          <h2>7. Free printables</h2>
          <p>
            Some pages offer free printables, such as worksheets, coloring pages, drawing lessons and
            practice sheets (&ldquo;Printables&rdquo;). We give you a limited, non-exclusive,
            non-transferable permission, which we may withdraw, to download and print them for personal and
            educational activities with:
          </p>
          <ul>
            <li>your own family, at home; and</li>
            <li>the children you teach, tutor, treat or care for, in a classroom, homeschool, library, childcare, tutoring, therapy or similar setting.</li>
          </ul>
          <p>
            This includes teachers, tutors and therapists who are paid for their work. Please do not charge
            for the Printables themselves, apart from the cost of printing.
          </p>
          <p>
            You may make as many paper copies as those children need, show a Printable on a screen
            during a lesson, put it in your own class&rsquo;s password-protected learning system for
            that class only, and share a link to the page where we offer it. To the extent the law allows us
            to set these limits, you may not:
          </p>
          <ul>
            <li>sell or resell Printables, or include them in anything sold, such as books, bundles, courses or products;</li>
            <li>give them out to promote or advertise a business, product or service;</li>
            <li>republish, post or host the files anywhere else, including websites, public folders, file-sharing services and teaching marketplaces;</li>
            <li>remove our name, website address or any notice on them;</li>
            <li>change the artwork or use it to make new artwork, logos or products (coloring in and completing a page is of course fine); or</li>
            <li>use the artwork to train or build artificial intelligence systems.</li>
          </ul>
          <p>
            A child&rsquo;s finished work belongs to the child&rsquo;s family. You may share photos of
            it, as long as the blank Printable cannot be downloaded from them. Little Kidz Academy
            keeps whatever rights it has in the Printables. Printing or downloading one does not give you
            those rights. These rules apply to your use of our website and files, and do not limit
            anything the law allows you to do. To ask about any other use, please write to us.
          </p>
        </section>

        <section id="submissions">
          <h2>8. Ideas and submissions</h2>
          <p>
            We welcome messages from families, educators and businesses. To avoid
            misunderstandings, please do not send confidential information, or detailed creative
            work such as stories, artwork, music or scripts, unless we have first agreed in writing
            how it will be handled.
          </p>
          <p>
            We create our own original content and may already be developing, or may later develop,
            ideas that are similar to ideas we receive. Sending us a message or idea does not by
            itself create a partnership, a confidential relationship or any other obligation on
            either side. Any use of materials you submit, and any compensation, will be agreed
            separately in writing. Discussions about partnerships, licensing or collaborations do
            not create a contract until both parties sign a written agreement.
          </p>
        </section>

        <section id="books">
          <h2>9. Books and Amazon</h2>
          <p>
            The website describes Little Kidz Academy books and links to their product pages on
            Amazon. All purchases are made on Amazon and are governed by Amazon&rsquo;s applicable
            terms, policies, pricing, shipping and return rules. We do not sell products, take orders
            or process payments on this website. Prices, formats and availability are set on Amazon
            and may change.
          </p>
        </section>

        <section id="external-links">
          <h2>10. External links</h2>
          <p>
            The website links to third-party websites and services, including Amazon and social
            media platforms. We provide these links for convenience. We do not control these
            websites and are not responsible for their content, availability, policies or
            practices. Your use of third-party websites is subject to their own terms.
          </p>
        </section>

        <section id="disclaimers">
          <h2>11. Disclaimers</h2>
          <p>
            The website and its content are provided &ldquo;as is&rdquo; and &ldquo;as
            available.&rdquo; To the fullest extent permitted by law, we make no warranties of any
            kind, express or implied, including warranties of merchantability, fitness for a
            particular purpose, accuracy and non-infringement. We do not guarantee that the website
            will always be available, uninterrupted or error-free.
          </p>
        </section>

        <section id="liability">
          <h2>12. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, Little Kidz Academy will not be liable for any
            indirect, incidental, special, consequential or punitive damages, or for any loss of
            data, profits or goodwill, arising from or related to your use of, or inability to use,
            the website or any linked third-party website.
          </p>
          <p>
            To the fullest extent permitted by law, our total liability for any claim arising from
            or related to the website will not exceed one hundred U.S. dollars (US$100). Nothing in
            these Terms limits liability that cannot be limited under applicable law, and some
            jurisdictions do not allow certain limitations, so some of them may not apply to you.
          </p>
        </section>

        <section id="indemnification">
          <h2>13. Indemnification</h2>
          <p>
            To the extent permitted by law, you agree to indemnify and hold harmless Little Kidz
            Academy from reasonable claims, losses and expenses, including reasonable legal fees,
            that arise from your misuse of the website, your violation of these Terms or your
            infringement of anyone else&rsquo;s rights. This does not apply to the extent a claim is
            caused by our own wrongful conduct.
          </p>
        </section>

        <section id="governing-law">
          <h2>14. Governing law and disputes</h2>
          <p>
            These Terms are governed by the laws of the State of Georgia, United States, without
            regard to its conflict-of-law rules. Subject to applicable law, any dispute arising from
            or related to these Terms or the website will be brought in the state or federal courts
            located in Fulton County, Georgia. These Terms do not require arbitration.
          </p>
          <p>
            If you live outside Georgia, this section does not take away any protections you have
            under the mandatory laws of the place where you live. Before starting a formal dispute,
            we encourage you to email us so we can try to resolve the matter informally.
          </p>
        </section>

        <section id="changes">
          <h2>15. Changes to the website and these Terms</h2>
          <p>
            We may update, change or discontinue any part of the website at any time. We may also
            revise these Terms from time to time. When we do, we will post the updated Terms on this
            page and update the effective date shown at the top. Your continued use of the website
            after changes are posted means you accept the revised Terms.
          </p>
        </section>

        <section id="general">
          <h2>16. General</h2>
          <p>
            If any part of these Terms is found to be unenforceable, the rest will remain in effect.
            Our failure to enforce any part of these Terms is not a waiver of our right to do so
            later. These Terms, together with our Privacy Policy, are the entire agreement between
            you and us about your use of the website.
          </p>
        </section>

        <section id="contact">
          <h2>17. Contact us</h2>
          <p>
            Questions about these Terms? Email us at{' '}
            <a href={mailto('Terms of Use Question')}>{site.email}</a>.
          </p>
        </section>
      </LegalLayout>
    </>
  )
}
