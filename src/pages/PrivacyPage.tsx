import { Link } from '@tanstack/react-router'
import LegalPageLayout, { type LegalTocItem, type LegalMetaItem } from '../components/legal/LegalPageLayout'
import LegalSection from '../components/legal/LegalSection'
import LegalCallout from '../components/legal/LegalCallout'
import { SITE } from '../data/site'

const TOC_ITEMS: LegalTocItem[] = [
    { id: 'introduction', label: 'Introduction' },
    { id: 'information-we-collect', label: 'Information We Collect' },
    { id: 'how-we-use-information', label: 'How We Use Information' },
    { id: 'cookies', label: 'Cookies & Tracking' },
    { id: 'data-security', label: 'Data Storage & Security' },
    { id: 'third-parties', label: 'Third Parties' },
    { id: 'user-rights', label: 'Your Rights' },
    { id: 'changes', label: 'Changes to This Policy' },
    { id: 'contact', label: 'Contact Us' },
]

const META: LegalMetaItem[] = [
    { icon: 'ph:calendar-blank-duotone', label: 'Last Updated', value: 'September 27, 2026' },
    { icon: 'ph:seal-check-duotone', label: 'Effective Date', value: 'September 27, 2026' },
    { icon: 'ph:git-commit-duotone', label: 'Version', value: '1.0' },
    { icon: 'ph:buildings-duotone', label: 'Data Controller', value: 'Andri Creative' },
]

const SIDEBAR_META = [
    { label: 'Last updated', value: 'September 27, 2026' },
    { label: 'Version', value: '1.0' },
]

export default function PrivacyPage() {
    return (
        <LegalPageLayout
            badge="Privacy Policy"
            badgeIcon="ph:shield-check-duotone"
            breadcrumb="Privacy Policy"
            title="Privacy Policy"
            subtitle="This Privacy Policy explains how Andri Creative collects, uses, stores, and protects your personal information when you visit and use this website."
            meta={META}
            toc={TOC_ITEMS}
            sidebarMeta={SIDEBAR_META}
            contact={{
                title: 'Privacy Inquiries',
                description:
                    'To exercise your data rights or ask a question about this Privacy Policy, please contact us at andri.dev.code@gmail.com. We aim to respond within 30 calendar days.',
            }}
        >
            <LegalSection id="introduction" index={1} title="Introduction">
                <p>
                    Welcome to <strong>Andri Creative</strong>. This Privacy Policy describes how we collect,
                    store, use, and protect your personal information whenever you visit and use this portfolio
                    website.
                </p>
                <p>
                    By accessing and using this website, you agree to the practices described in this policy. If
                    you do not agree with any part of this document, please discontinue use of our services
                    immediately.
                </p>
            </LegalSection>

            <LegalSection id="information-we-collect" index={2} title="Information We Collect">
                <h3>2.1 Information You Voluntarily Provide</h3>
                <ul>
                    <li><strong>Contact Form:</strong> Your name, email address, subject, and message content when you reach out via the <em>Contact</em> page.</li>
                    <li><strong>Visitor Rating:</strong> The website rating (star score) you choose to submit.</li>
                </ul>
                <h3>2.2 Information Collected Automatically</h3>
                <ul>
                    <li><strong>Device Data:</strong> Device type, operating system, browser type, and version.</li>
                    <li><strong>Access Data:</strong> Anonymized IP address, pages visited, access time, session duration, and referral sources.</li>
                    <li><strong>Theme Preference:</strong> Your light or dark mode choice, persisted in your browser's <code>localStorage</code>.</li>
                </ul>
            </LegalSection>

            <LegalSection id="how-we-use-information" index={3} title="How We Use This Information">
                <p>Collected information is used solely for the following purposes:</p>
                <ol>
                    <li>Providing, operating, and <strong>improving the portfolio website experience</strong>.</li>
                    <li>Responding to questions, project inquiries, and <strong>communication</strong> submitted through the contact form.</li>
                    <li>Monitoring and <strong>analyzing usage trends</strong> to understand performance and enhance the user experience.</li>
                    <li>Detecting, preventing, and addressing <strong>technical or security incidents</strong>.</li>
                    <li>Displaying the <strong>public average rating</strong> score (without any personally identifying information).</li>
                </ol>
                <LegalCallout title="Our Commitment">
                    <p>
                        We <strong>never</strong> use your personal data for advertising, marketing, or
                        unsolicited newsletters without your explicit, written, opt-in consent.
                    </p>
                </LegalCallout>
            </LegalSection>

            <LegalSection id="cookies" index={4} title="Cookies and Tracking Technologies">
                <p>
                    This website uses <em>local storage</em> (<code>localStorage</code>) and{' '}
                    <strong>essential session cookies</strong> strictly required for technical functionality and
                    a smooth browsing experience:
                </p>
                <ul>
                    <li><code>theme</code> — Remembers your light or dark mode choice.</li>
                    <li><code>rating_voted</code> — Prevents duplicate rating votes during a session.</li>
                </ul>
                <p>
                    We do <strong>not use</strong> any third-party tracking cookies, Google Analytics, Facebook
                    Pixel, or similar marketing or tracking tools.
                </p>
            </LegalSection>

            <LegalSection id="data-security" index={5} title="Data Storage and Security">
                <p>
                    We apply reasonable and appropriate security measures to protect your personal information:
                </p>
                <ul>
                    <li>Encrypted communication over <strong>HTTPS/TLS</strong>.</li>
                    <li>Data stored on servers protected by firewalls and <strong>restricted access controls</strong>.</li>
                    <li><em>Rate limiting</em> and strict input validation on every form and API endpoint.</li>
                </ul>
                <p>
                    Nevertheless, no method of transmission or storage over the Internet is completely secure.
                    We are committed to using commercially reasonable best efforts aligned with industry
                    standards to protect your data.
                </p>
            </LegalSection>

            <LegalSection id="third-parties" index={6} title="Third Parties">
                <p>
                    We do <strong>not sell, rent, barter, or trade</strong> your personal data with any third
                    party. We only share information under the following limited circumstances:
                </p>
                <ol>
                    <li><strong>Hosting and Infrastructure Providers:</strong> Vercel, Supabase, and other cloud vendors powering the website. They process data only per our written instructions and are obligated to maintain confidentiality.</li>
                    <li><strong>Legal Obligations:</strong> When required to comply with applicable laws, regulations, valid legal processes, or to protect the rights, property, or safety of Andri Creative, users, or the general public.</li>
                </ol>
            </LegalSection>

            <LegalSection id="user-rights" index={7} title="Your Rights Over Personal Data">
                <p>
                    In line with fair data protection principles, you are entitled to the following rights:
                </p>
                <ul>
                    <li><strong>Right of Access:</strong> Request a copy of the personal data we hold about you.</li>
                    <li><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete information.</li>
                    <li><strong>Right to Erasure ("Right to be Forgotten"):</strong> Request deletion of your personal data, where we do not have an overriding legal obligation to retain it.</li>
                    <li><strong>Right to Withdraw Consent:</strong> Withdraw any previously given consent at any time, for processing based on consent.</li>
                </ul>
                <p>
                    To exercise any of the above rights, please send a formal, verifiable request to the email
                    address listed in the Contact section. We will respond within{' '}
                    <strong>30 calendar days</strong> of receipt.
                </p>
            </LegalSection>

            <LegalSection id="changes" index={8} title="Changes to This Privacy Policy">
                <p>
                    We may update this Privacy Policy from time to time. Any material change will be
                    communicated by:
                </p>
                <ol>
                    <li>Updating the <strong>"Last updated"</strong> date at the top of this page.</li>
                    <li>For highly impactful changes, we may also post a temporary notice on the homepage for a reasonable period.</li>
                </ol>
                <p>
                    You are encouraged to review this policy periodically to remain informed of the latest
                    information.
                </p>
            </LegalSection>

            <LegalSection id="contact" index={9} title="Contact Us">
                <p>
                    If you have any questions, requests, or concerns regarding this Privacy Policy or our data
                    processing practices, please contact us via:
                </p>
                <ul>
                    <li><strong>Email:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                    <li><strong>Contact Form:</strong> Visit the <Link to="/contact" className="no-underline">Contact Page</Link></li>
                    <li><strong>Location:</strong> {SITE.location}</li>
                </ul>
                <p>Thank you for your trust in Andri Creative.</p>
            </LegalSection>
        </LegalPageLayout>
    )
}
