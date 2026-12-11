import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { webPageSchema } from '../data/schema'
import { SITE_URL } from '../data/site'
import './LegalPage.css'

const CONTACT_EMAIL = 'team@digitallegendsagency.com'
const WEBSITE_URL = SITE_URL

export default function TermsConditionsPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.terms.title}
        description={pageMeta.terms.description}
        path={pageMeta.terms.path}
        jsonLd={webPageSchema({
          path: pageMeta.terms.path,
          name: 'Terms & Conditions',
          description: pageMeta.terms.description,
        })}
      />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Terms &amp; Conditions</h1>
            <p className="legal-updated">Updated: August 7, 2026</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <h2>Agreement to These Terms</h2>
            <p>
              These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your use
              of the mobile applications and website operated by{' '}
              <strong>Digital Legends</strong> (&ldquo;we,&rdquo; &ldquo;us,&rdquo;
              or &ldquo;our&rdquo;), including:
            </p>
            <ul>
              <li>
                <strong>Muslim Fasting Tracker</strong> on Google Play (package
                name: <code>com.digitallegends.autophagyramadan</code>)
              </li>
              <li>
                <strong>Ramadan Fasting Tracker</strong> on the Apple App Store
              </li>
              <li>
                The marketing website and brand known as{' '}
                <strong>RamadanFastTrack</strong> at{' '}
                <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer">
                  {WEBSITE_URL}
                </a>
              </li>
            </ul>
            <p>
              Together, these products are the &ldquo;App&rdquo; or
              &ldquo;Service.&rdquo; By downloading, accessing, or using the
              Service, you agree to these Terms. If you do not agree, do not use
              the Service.
            </p>
            <p>
              <strong>Legal entity / developer:</strong> Digital Legends
              <br />
              <strong>Contact email:</strong>{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <br />
              <strong>Mailing address:</strong> 2451 La Salle Ave, Niagara Falls,
              NY 14301-1417, United States
            </p>

            <h2>The Service</h2>
            <p>
              The App provides tools to help Muslims track fasting (including
              Ramadan and voluntary fasts), Suhoor and Iftar timing, prayer and
              spiritual habits, reminders, and educational autophagy or wellness
              estimates. Features may differ between Google Play and the App
              Store and may change over time.
            </p>

            <h2>Not Religious or Medical Authority</h2>
            <p>
              The App is a convenience companion only. It does not issue fatwas,
              replace scholarly guidance, or act as a religious authority. When
              your local mosque, timetable, or trusted scholar differs from the
              App, follow your local guidance.
            </p>
            <p>
              Prayer and fasting times are based on calculation methods and
              device location or settings you provide. Autophagy timelines and
              any health-related content are educational estimates, not medical
              advice. The App is not a medical device. If you are pregnant,
              nursing, underweight, under 18, have a medical condition, or have
              a history of eating disorders, speak with a qualified healthcare
              professional before fasting or changing your routine.
            </p>

            <h2>Eligibility and Accounts</h2>
            <p>
              You must be able to form a binding contract in your jurisdiction to
              use the Service. If account features are available, you are
              responsible for the accuracy of your information and for activity
              under your account. Keep any credentials confidential.
            </p>

            <h2>Acceptable Use</h2>
            <p>You agree to use the Service lawfully and respectfully. You may not:</p>
            <ul>
              <li>Attempt to disrupt, reverse engineer, or misuse the App</li>
              <li>Use the Service for unlawful, harmful, or fraudulent purposes</li>
              <li>Interfere with other users or with our infrastructure</li>
              <li>Misrepresent your identity when contacting support</li>
            </ul>

            <h2>Subscriptions, Purchases, and Ads</h2>
            <p>
              The App may be free to download with optional paid features,
              subscriptions, or in-app purchases. Prices vary by country and are
              shown in the store listing or in the App before you buy.
            </p>
            <ul>
              <li>
                Subscriptions renew automatically unless canceled before the end
                of the current billing period through your Google Play or Apple
                ID account settings
              </li>
              <li>
                Refunds are handled according to Google Play or Apple&apos;s
                applicable refund policies
              </li>
              <li>
                The App may display advertisements. Ad experience can depend on
                your device and privacy settings
              </li>
            </ul>

            <h2>Intellectual Property</h2>
            <p>
              The App, website, branding (including RamadanFastTrack), text,
              graphics, and related materials are owned by Digital Legends or its
              licensors. You receive a limited, non-exclusive, non-transferable
              license to use the Service for personal, non-commercial purposes in
              accordance with these Terms.
            </p>

            <h2>Privacy</h2>
            <p>
              Our collection and use of information is described in our{' '}
              <Link to="/privacy-policy">Privacy Policy</Link>, which is part of
              your agreement with us. That policy explains data retention and how
              to request deletion of your personal data.
            </p>

            <h2>Disclaimer of Warranties</h2>
            <p>
              The Service is provided &ldquo;as is&rdquo; and &ldquo;as
              available.&rdquo; To the fullest extent permitted by law, Digital
              Legends disclaims warranties of merchantability, fitness for a
              particular purpose, and non-infringement. We do not warrant that
              timings, estimates, reminders, or content will be uninterrupted,
              accurate in every location, or error-free.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Digital Legends and its
              officers, employees, and partners will not be liable for indirect,
              incidental, special, consequential, or punitive damages, or any
              loss of data, profits, or goodwill, arising from your use of the
              Service. Our total liability for any claim relating to the Service
              will not exceed the greater of (a) the amount you paid us for the
              Service in the 12 months before the claim or (b) USD $50.
            </p>

            <h2>Termination</h2>
            <p>
              You may stop using the Service at any time by uninstalling the App
              and canceling any active subscription through the applicable store.
              We may suspend or stop providing the Service, or restrict access,
              if you violate these Terms or if we discontinue the product.
            </p>

            <h2>Changes to These Terms</h2>
            <p>
              We may update these Terms as the product evolves. The
              &ldquo;Updated&rdquo; date at the top will change when we do.
              Continued use after an update means you accept the revised Terms.
              If you do not agree, stop using the Service.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms are governed by the laws of the State of New York,
              United States, without regard to conflict-of-law rules, except
              where mandatory consumer protections in your country require
              otherwise.
            </p>

            <h2>Contact Us</h2>
            <p>Questions about these Terms can be sent to Digital Legends:</p>
            <ul>
              <li>
                Email:{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
              <li>
                Website:{' '}
                <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer">
                  {WEBSITE_URL}
                </a>
              </li>
              <li>
                Contact page: <Link to="/contact">muslimfast.com/contact</Link>
              </li>
              <li>
                Mail: 2451 La Salle Ave, Niagara Falls, NY 14301-1417, United
                States
              </li>
            </ul>

            <p>
              <Link to="/privacy-policy">Privacy Policy</Link>
              {' · '}
              <Link to="/">Back to home</Link>
            </p>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
