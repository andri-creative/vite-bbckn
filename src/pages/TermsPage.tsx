import { Link } from '@tanstack/react-router'
import LegalPageLayout, { type LegalTocItem, type LegalMetaItem } from '../components/legal/LegalPageLayout'
import LegalSection from '../components/legal/LegalSection'
import LegalCallout from '../components/legal/LegalCallout'
import { SITE } from '../data/site'

const TOC_ITEMS: LegalTocItem[] = [
    { id: 'acceptance', label: 'Acceptance of Terms' },
    { id: 'services', label: 'Services Provided' },
    { id: 'obligations', label: 'User Obligations' },
    { id: 'ip-rights', label: 'Intellectual Property' },
    { id: 'collaboration', label: 'Projects & Collaboration' },
    { id: 'warranty', label: 'Disclaimer of Warranty' },
    { id: 'liability', label: 'Limitation of Liability' },
    { id: 'modifications', label: 'Modifications' },
    { id: 'governing-law', label: 'Governing Law' },
    { id: 'contact', label: 'Contact' },
]

const META: LegalMetaItem[] = [
    { icon: 'ph:calendar-blank-duotone', label: 'Last Updated', value: 'September 27, 2026' },
    { icon: 'ph:seal-check-duotone', label: 'Effective Date', value: 'September 27, 2026' },
    { icon: 'ph:git-commit-duotone', label: 'Version', value: '1.0' },
    { icon: 'ph:map-pin-duotone', label: 'Governing Law', value: 'Republic of Indonesia' },
]

const SIDEBAR_META = [
    { label: 'Last updated', value: 'September 27, 2026' },
    { label: 'Version', value: '1.0' },
]

export default function TermsPage() {
    return (
        <LegalPageLayout
            badge="Terms of Service"
            badgeIcon="ph:scroll-duotone"
            breadcrumb="Terms of Service"
            title="Terms of Service"
            subtitle="These Terms govern your access to and use of the Andri Creative website, including all content, features, and services made available through it. Please read them carefully before use."
            meta={META}
            toc={TOC_ITEMS}
            sidebarMeta={SIDEBAR_META}
            contact={{
                title: 'Questions Regarding These Terms',
                description:
                    'For questions, clarifications, or formal notices concerning these Terms of Service, please contact us at andri.dev.code@gmail.com. We aim to respond within 30 calendar days.',
            }}
        >
            <LegalSection id="acceptance" index={1} title="Acceptance of Terms">
                <p>
                    By accessing, browsing, or otherwise using the <strong>Andri Creative</strong> website —
                    including any content, features, and services made available on or through it — you
                    acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                </p>
                <LegalCallout variant="important">
                    <p>
                        If you do not agree with any part of these Terms, you must discontinue use of this
                        website immediately.
                    </p>
                </LegalCallout>
            </LegalSection>

            <LegalSection id="services" index={2} title="Services Provided">
                <p>
                    This website is a personal portfolio platform that provides the following services:
                </p>
                <ul>
                    <li>Displaying <strong>personal profile, work experience, education, and journal publications</strong>.</li>
                    <li>Publishing <strong>project documentation, work samples, skills, and certificates</strong> as portfolio evidence.</li>
                    <li>Hosting a <strong>photo gallery album</strong> for personal documentation purposes.</li>
                    <li>Providing a <strong>contact form</strong> for project inquiries, collaboration, freelance work, and general questions.</li>
                    <li>Offering a <strong>visitor rating feature</strong> for submitting feedback about the website experience.</li>
                </ul>
                <p>
                    All portfolio content is <strong>informative and demonstrative</strong> in nature and is
                    provided for professional introduction purposes.
                </p>
            </LegalSection>

            <LegalSection id="obligations" index={3} title="User Obligations">
                <p>As a condition of use, you agree that you shall <strong>not</strong>:</p>
                <ol>
                    <li>Use the website for any purpose that <strong>violates applicable law</strong>, regulation, or the rights of any third party.</li>
                    <li>Engage in <strong>scraping, crawling, bot traffic, automated attacks</strong>, or similar activity against the servers, API, or assets of this website without explicit written permission.</li>
                    <li>Attempt to gain <strong>unauthorized access</strong> to the administration area, database, other users' accounts, or any internal systems.</li>
                    <li>Upload, transmit, or distribute <strong>malicious content</strong> (including malware, viruses, phishing, or spam) through any channel on the website.</li>
                    <li>Copy, reproduce, or modify the <strong>source code, user interface design, custom illustrations, or creative assets</strong> for commercial purposes without explicit written consent.</li>
                    <li>Engage in <strong>identity impersonation</strong> or falsely misrepresent any affiliation with a person or entity.</li>
                </ol>
            </LegalSection>

            <LegalSection id="ip-rights" index={4} title="Intellectual Property Rights">
                <p>
                    All copyright and intellectual property rights in this website vest exclusively in{' '}
                    <strong>Andrianto (trading as Andri Creative)</strong>.
                </p>
                <p>This includes, without limitation:</p>
                <ul>
                    <li><strong>Programming code, application architecture, and feature implementations</strong> across the entire frontend and backend stack.</li>
                    <li><strong>User interface design, custom illustrations, and interactive animations</strong> (including but not limited to the 3D Card, Grid Beams, and ASCII Art components).</li>
                    <li><strong>Textual content</strong> such as project descriptions, biography, experience write-ups, and skill statements.</li>
                    <li><strong>Photographs, images, and visual media</strong> in the gallery, certificate section, and project showcase (unless explicitly stated as open-licensed or credited to a third party with permission).</li>
                    <li><strong>Trademarks, logos, and visual identity</strong> of Andri Creative.</li>
                </ul>
                <LegalCallout variant="important">
                    <p>
                        Any <strong>plagiarism, reverse engineering, redistribution, or commercial use</strong> of
                        the above-listed assets without express written permission from the copyright holder is
                        strictly prohibited and may result in legal action under applicable copyright law.
                    </p>
                </LegalCallout>
            </LegalSection>

            <LegalSection id="collaboration" index={5} title="Projects and Collaboration">
                <p>
                    Project requests, freelance work, and partnership inquiries submitted through the contact
                    form are subject to the following terms:
                </p>
                <ul>
                    <li><strong>Non-Binding Proposals:</strong> All incoming messages constitute an initial offer and do not create a binding work agreement until both parties sign a formal <em>Letter of Agreement (LoA)</em> or a written work contract.</li>
                    <li><strong>Scope and Pricing:</strong> Cost structure, timeline, and deliverables are negotiated separately on a per-project basis.</li>
                    <li><strong>Confidentiality:</strong> Sensitive information shared during discussions will be held in strict confidence; both parties may sign a <em>Non-Disclosure Agreement (NDA)</em> if required.</li>
                    <li><strong>Deliverable Ownership:</strong> Upon full payment in accordance with the agreed terms, the client acquires usage rights over the deliverables as specified in the per-project contract.</li>
                </ul>
            </LegalSection>

            <LegalSection id="warranty" index={6} title="Disclaimer of Warranty">
                <p>
                    The service is provided on an <strong>"AS IS" and "AS AVAILABLE"</strong> basis without
                    warranties of any kind, whether express or implied.
                </p>
                <p>We do not warrant that:</p>
                <ol>
                    <li>The service will <strong>run uninterrupted, on time, securely, or free of errors</strong>.</li>
                    <li>Results obtained from the use of the service will be <strong>accurate or reliable</strong>.</li>
                    <li>The quality of any product, service, information, or other material obtained will meet any <strong>particular expectation or standard</strong>.</li>
                </ol>
                <p>
                    We reserve the right to perform <strong>scheduled or unscheduled maintenance</strong>,
                    feature updates, or bug fixes that may temporarily render the service unavailable.
                </p>
            </LegalSection>

            <LegalSection id="liability" index={7} title="Limitation of Liability">
                <p>
                    To the fullest extent permitted by applicable law, <strong>under no circumstances</strong>{' '}
                    shall Andri Creative, its owner, developers, or affiliates be liable for:
                </p>
                <ul>
                    <li>Any <strong>direct, indirect, incidental, special, consequential, or punitive damages</strong> whatsoever (including, without limitation, loss of profits, data, goodwill, or business opportunity).</li>
                    <li>Any act, message, or conduct of <strong>any third party</strong> in connection with or relating to the website.</li>
                    <li>Content displayed on any <strong>externally linked website</strong> referenced throughout the site. Andri Creative exercises no control over third-party destinations.</li>
                </ul>
                <p>
                    Our total, aggregate liability to you for any claim relating to the services{' '}
                    <strong>shall be limited to a maximum of USD 0 (zero dollars)</strong>, unless otherwise
                    expressly stated in a separate per-project written agreement.
                </p>
            </LegalSection>

            <LegalSection id="modifications" index={8} title="Modifications to Service and Terms">
                <p>
                    We reserve the right, at our sole discretion and <strong>without prior notice</strong>, at
                    any time to:
                </p>
                <ol>
                    <li><strong>Modify or discontinue</strong> (temporarily or permanently) the whole or any part of the service and its features.</li>
                    <li><strong>Update or amend</strong> these Terms of Service. Amendments take effect immediately upon the "Last updated" date shown at the top of this page.</li>
                </ol>
                <p>
                    Your continued use of the website after changes are published constitutes your{' '}
                    <strong>acceptance</strong> of the revised Terms.
                </p>
            </LegalSection>

            <LegalSection id="governing-law" index={9} title="Governing Law">
                <p>
                    The interpretation, performance, and any dispute arising from or related to the use of this
                    website shall be <strong>governed by and construed in accordance with the laws of the
                    Republic of Indonesia</strong>.
                </p>
                <LegalCallout title="Jurisdiction">
                    <p>
                        Both parties irrevocably agree that the <strong>South Jakarta State Court (Pengadilan
                        Negeri Jakarta Selatan)</strong> shall have exclusive jurisdiction to settle any dispute
                        that cannot be resolved amicably through good-faith negotiation.
                    </p>
                </LegalCallout>
                <p>
                    Any failure by us to enforce any provision of these Terms shall <strong>not constitute a
                    waiver</strong> of such provision or of the right to enforce it at a later date.
                </p>
            </LegalSection>

            <LegalSection id="contact" index={10} title="Contact">
                <p>
                    For questions, clarifications, or formal notices regarding these Terms of Service, please
                    contact:
                </p>
                <ul>
                    <li><strong>Official Email:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                    <li><strong>Communication Form:</strong> <Link to="/contact" className="no-underline">Contact Page</Link></li>
                    <li><strong>Domicile Address:</strong> South Jakarta, DKI Jakarta, Indonesia</li>
                </ul>
                <p>
                    Thank you for your attention and for your trust in Andri Creative.
                </p>
            </LegalSection>
        </LegalPageLayout>
    )
}
