import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { webPageSchema } from '../data/schema'
import './LegalPage.css'

const CONTACT_EMAIL = 'team@digitallegendsagency.com'
const WEBSITE_URL = 'https://ramadan.autophagytools.com'

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.privacy.title}
        description={pageMeta.privacy.description}
        path={pageMeta.privacy.path}
        jsonLd={webPageSchema({
          path: pageMeta.privacy.path,
          name: 'Privacy Policy',
          description: pageMeta.privacy.description,
        })}
      />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Privacy Policy</h1>
            <p className="legal-updated">Updated: August 7, 2026</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <h2>Who We Are</h2>
            <p>
              This Privacy Policy applies to the mobile applications and website
              operated by <strong>Digital Legends</strong> (&ldquo;we,&rdquo;
              &ldquo;us,&rdquo; or &ldquo;our&rdquo;), including:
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
              Together, these products are referred to in this policy as the
              &ldquo;App&rdquo; or &ldquo;Service.&rdquo;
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

            <h2>Scope</h2>
            <p>
              This policy explains how we access, collect, use, store, share, and
              delete information when you use the App on Google Play, the App
              Store, or our website. By using the Service, you agree to this
              Privacy Policy.
            </p>

            <h2>Information We Collect</h2>
            <p>
              Depending on how you use the Service, we may process the following
              categories of information:
            </p>

            <h3>Information you provide</h3>
            <ul>
              <li>
                Fasting logs, Suhoor and Iftar records, prayer or dhikr tracking,
                hydration notes, duas, reflections, goals, and similar content you
                enter in the App
              </li>
              <li>
                Optional account or profile details (such as a name or email) if
                you choose to create or use an account feature
              </li>
              <li>
                Messages you send us for support, including via our{' '}
                <Link to="/contact">Contact Us</Link> page, Facebook, or email
              </li>
            </ul>

            <h3>Information used to provide core features</h3>
            <ul>
              <li>
                Approximate or precise location (when you allow it) to calculate
                local prayer times, Suhoor, and Iftar windows on your device
              </li>
              <li>
                Device settings needed for reminders and notifications you enable
              </li>
            </ul>

            <h3>Technical and usage information</h3>
            <ul>
              <li>
                Basic device and app information used to keep the App stable
                (such as device type, OS version, crash diagnostics, and
                performance signals)
              </li>
              <li>
                Website analytics or similar technical data when you visit our
                site
              </li>
            </ul>

            <h3>Purchases and advertising</h3>
            <ul>
              <li>
                Subscription and in-app purchase status processed by Google Play
                or the Apple App Store (we do not receive your full payment card
                details)
              </li>
              <li>
                Advertising-related identifiers or interactions when ads are
                shown in the App, subject to your device and store privacy
                settings
              </li>
            </ul>
            <p>
              Much of your fasting, prayer, and journal content is stored on your
              device so you can use the App offline. Some technical, support,
              purchase, or advertising data may be processed off-device as
              described above.
            </p>

            <h2>How We Use Information</h2>
            <p>We use information to:</p>
            <ul>
              <li>Provide fasting, prayer, reminder, and tracking features</li>
              <li>Calculate local timing windows based on your location settings</li>
              <li>Process subscriptions and restore purchases</li>
              <li>Improve reliability, fix bugs, and develop new features</li>
              <li>Respond to support requests and important service notices</li>
              <li>Show ads where the App includes advertising</li>
              <li>Comply with legal obligations and protect our rights</li>
            </ul>
            <p>
              We do not sell your personal information.
            </p>

            <h2>How We Share Information</h2>
            <p>
              We may share information only as needed to operate the Service:
            </p>
            <ul>
              <li>
                <strong>Service providers</strong> that help with hosting,
                analytics, customer support, crash reporting, or similar
                operations, under appropriate confidentiality obligations
              </li>
              <li>
                <strong>Platform partners</strong> such as Google Play and Apple
                for distribution, payments, and store services
              </li>
              <li>
                <strong>Advertising partners</strong> when ads are displayed,
                according to their own privacy policies and your privacy controls
              </li>
              <li>
                <strong>Legal authorities</strong> when required by law, or to
                protect users, Digital Legends, or the public
              </li>
            </ul>

            <h2>Data Retention</h2>
            <p>
              We retain information only as long as needed for the purposes
              described in this policy:
            </p>
            <ul>
              <li>
                <strong>On-device App data</strong> (fasting logs, notes,
                preferences, and similar content) remains on your device until
                you delete it in the App, clear app storage, or uninstall the App
              </li>
              <li>
                <strong>Support communications</strong> are retained for up to 24
                months after the last message, unless a longer period is required
                to resolve a dispute or comply with law
              </li>
              <li>
                <strong>Purchase and subscription records</strong> are retained
                as required for accounting, tax, fraud prevention, and store
                platform rules
              </li>
              <li>
                <strong>Technical logs and diagnostics</strong> are typically
                retained for up to 12 months, then deleted or anonymized
              </li>
            </ul>
            <p>
              If we do not store a particular category of personal data on our
              servers, that data is not retained by Digital Legends beyond what
              remains on your device or with the relevant platform partner.
            </p>

            <h2>Data Deletion</h2>
            <p>
              You can request deletion of personal data associated with your use
              of the Service at any time.
            </p>
            <h3>How to delete data yourself</h3>
            <ul>
              <li>
                Delete or clear entries inside the App where available (logs,
                notes, reminders, and similar content)
              </li>
              <li>
                Uninstall the App or clear the App&apos;s local storage to remove
                on-device data from that device
              </li>
              <li>
                Manage or cancel subscriptions in your Google Play or Apple ID
                account settings
              </li>
            </ul>
            <h3>How to submit a deletion request to us</h3>
            <p>
              Email{' '}
              <a href={`mailto:${CONTACT_EMAIL}?subject=Data%20Deletion%20Request`}>
                {CONTACT_EMAIL}
              </a>{' '}
              with the subject line &ldquo;Data Deletion Request.&rdquo; Please
              include:
            </p>
            <ul>
              <li>The app name you use (Muslim Fasting Tracker or Ramadan Fasting Tracker)</li>
              <li>The email address or account identifier associated with your use of the App, if any</li>
              <li>Your store platform (Google Play or App Store)</li>
              <li>A clear request to delete your personal data</li>
            </ul>
            <p>
              We will verify the request and delete personal data we control
              within 30 days, unless we must retain limited information for legal,
              security, accounting, or fraud-prevention reasons. We will confirm
              when the deletion is complete or explain if something cannot be
              deleted.
            </p>
            <p>
              You may also reach us through our{' '}
              <Link to="/contact">Contact Us</Link> page.
            </p>

            <h2>Your Choices and Controls</h2>
            <ul>
              <li>You can deny or revoke location and notification permissions in your device settings</li>
              <li>You can limit ad personalization through Google Play, Apple, or device privacy settings</li>
              <li>You can stop using the Service and uninstall the App at any time</li>
            </ul>

            <h2>Children&apos;s Privacy</h2>
            <p>
              The Service is not directed to children under 13 (or the minimum
              age required in your country). We do not knowingly collect personal
              information from children. If you believe a child has provided us
              personal information, contact us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will
              take appropriate steps to delete it.
            </p>

            <h2>Security</h2>
            <p>
              We use reasonable administrative, technical, and organizational
              measures to protect information. No method of transmission or
              storage is completely secure, so we cannot guarantee absolute
              security.
            </p>

            <h2>International Users</h2>
            <p>
              Digital Legends is based in the United States. If you use the
              Service from another country, your information may be processed in
              the United States or other locations where we or our service
              providers operate.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The
              &ldquo;Updated&rdquo; date at the top will change when we do.
              Continued use of the Service after an update means you accept the
              revised policy. Material changes may also be noted in the App or
              on our website.
            </p>

            <h2>Contact Us</h2>
            <p>
              For privacy questions, retention questions, or deletion requests,
              contact Digital Legends:
            </p>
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
                Contact page: <Link to="/contact">ramadan.autophagytools.com/contact</Link>
              </li>
              <li>
                Mail: 2451 La Salle Ave, Niagara Falls, NY 14301-1417, United
                States
              </li>
            </ul>

            <p>
              <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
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
