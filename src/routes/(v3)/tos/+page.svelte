<script lang="ts">
    import { getContext } from 'svelte';

    const theme = getContext<{
        isDarkMode: boolean;
    }>('theme');

    const CONFIG = {
        personal: {
            name: "Nexint",
            blurb: "Hi, I'm Nexint!",
            initials: "Nex.",
            title: "Composer / Content Creator",
            profileImage: "/pfp.png",
            paragraph: [
                "Working to make the best videos, code and projects for you!",
                "Check out the rest of this website!",
            ],
            bioParagraph:
                "Working to make the best videos and projects for you!",
            bioParagraph2: "I kind of suck at content.",
        },
        terms: {
            name: "Nexint Terms and Conditions",
            version: "Version 5.2.0",
            lastUpdated: "December 8, 2026",
            content: [
                {
                    name: "Allowed Use Cases",
                    content: [
                        "You may use and monetize your content that incorporates Nexint Products / Services, subject to all restrictions on this page.",
                        "Credit is required for all of Nexint Products / Services, unless otherwise stated.",
                        "Unlimited personal, non-commercial usage (downloading, local playback, etc.) of my content is explicitly allowed, unless you break my Terms and Conditions.",
                        "Mandatory attribution is required for all uses unless an explicit open-source or closed-source license states otherwise.",
                        "Have fun! I made the Nexint Terms and Conditions as lenient as possible (within reason), so that you can have as much creative freedom as possible.",
                    ],
                },
                {
                    name: "Forbidden Use Cases:",
                    content: [
                        "Non-transformative reposts of Nexint content is not allowed.",
                        "You must not use Nexint Products / Services within any material that promotes hate speech, discrimination, harassment, or breaks the law in Canada and in your country of origin.",
                        "Nexint Products / Services are not allowed to be used in any Generative AI model without express permission from Nexint.",
                        "All of Nexint Products / Services remain the sole property of Nexint. You may not claim any ownership or exclusive rights, unless this has been specified in private.",
                        "You may not claim to own Nexint Products / Services or claim to be affiliated with Nexint without prior authorization.",
                        "If said content that you want to use is a collaboration between me and other parties, do not use it without contacting either me or the other party.",
                    ],
                },
            ],
            legal: [
                {
                    "name": "AI Disclosure and Status of These Terms",
                    "content": [
                        "I am an independent creator, not a lawyer. The Community Guidelines above retain my original wording. The Legal Terms below were drafted with generative AI assistance to express my licensing intentions and have not been professionally reviewed by a lawyer.",
                        "The Community Guidelines are an informal summary. If they conflict with the Legal Terms, the Legal Terms govern. Mandatory law, applicable asset-specific licences and express written agreements take precedence within their respective scope.",
                        "These terms govern permissions granted by Nexint and service use where adequate notice and legally required acceptance have occurred. Contractual obligations apply only where validly incorporated and accepted. Electronic acceptance may be used in accordance with Ontario's Electronic Commerce Act, 2000. Merely visiting a website does not establish acceptance of every contractual provision. Where consumer legislation requires express acceptance, prescribed disclosures, a copy of the agreement or cancellation rights, those requirements prevail."
                    ]
                },
                {
                    "name": "Definitions and Ownership",
                    "content": [
                        "Nexint means the individual creator and operator publishing under the Nexint name and associated brands. Products include charts, music, recordings, videos, software and other materials; Services include websites, bots, APIs and hosted applications.",
                        "Nexint retains intellectual property rights in its own contributions. Third-party music, game assets, engines and collaborative contributions remain subject to their respective rights holders. No permission is granted over rights Nexint does not own or control. Moral rights remain with their respective holders and are not assigned or generally waived by this licence. Nexint consents to modifications reasonably necessary for the expressly permitted uses only to the extent Nexint holds the relevant moral rights.",
                        "The restrictions in this licence apply to uses relying on permission from Nexint. They do not prohibit independently lawful uses, including fair dealing under sections 29 to 29.2 of the Canadian Copyright Act, non-commercial user-generated content under section 29.21 where its conditions are satisfied, or other applicable statutory exceptions. Mandatory consumer rights remain unaffected."
                    ]
                },
                {
                    "name": "General Licence and Personal Use",
                    "content": [
                        "Subject to these terms, Nexint grants a non-exclusive, worldwide, royalty-free, non-transferable permission to download and use lawfully available Nexint material privately for non-commercial purposes and to incorporate authorized material into original public content, including eligible monetized content.",
                        "The permission does not transfer ownership, grant exclusive rights, authorize sublicensing of standalone assets or permit redistribution of substantially unchanged material. Ordinary platform permissions necessary to publish authorized content are permitted only to the extent Nexint controls the relevant rights.",
                        "Recording, publishing and monetizing your own gameplay of Nexint charts is expressly permitted, subject to commercial eligibility and third-party rights. Separate software and asset licences govern material distributed under those licences."
                    ]
                },
                {
                    "name": "Attribution and Reuse",
                    "content": [
                        "Public reuse requires clear attribution to Nexint and a direct link to the original asset in the title, description, credits or another reasonably prominent location. A link to https://sono.nexint.ca/levels or https://nexint.ca/charts is sufficient for charts. Private use does not require public attribution.",
                        "A transformative work must contribute substantial original expression in good faith rather than merely repackaging Nexint material. Original chart gameplay is expressly permitted regardless of this general test. For clarity, this contractual reuse standard is not a definition of fair dealing under Canadian law. Attribution alone does not authorize otherwise prohibited copying or redistribution.",
                        "Where a separate licence specifies different attribution or reuse conditions, follow that licence. For collaborations, contact Nexint or the collaborator and obtain authorization from the relevant rights holders unless existing permissions already cover the use."
                    ]
                },
                {
                    "name": "Commercial Eligibility",
                    "content": [
                        "Commercial use and monetization under this general licence are available to individuals and organizations whose total annual gross revenue is below USD $1,000,000. Revenue means gross revenue from all sources before expenses, not merely revenue from the particular work. Assess eligibility using the most recently completed financial year, or current annualized revenue if no completed year exists.",
                        "At or above the threshold, prior written permission is required for commercial use unless a separate licence authorizes it. If eligibility changes, obtain permission before undertaking new commercial uses; previously authorized uses are not retroactively invalidated solely by that change.",
                        "Nexint may grant additional permissions in writing. Contact business@nexint.ca."
                    ]
                },
                {
                    "name": "Prohibited Uses and Brand Guidelines",
                    "content": [
                        "Do not use Nexint material or services to promote hatred, unlawful discrimination, harassment or unlawful activity. Comply with applicable law and relevant platform rules. Do not falsely claim ownership, affiliation, endorsement or sponsorship.",
                        "Do not use Nexint material to train, fine-tune, evaluate or provide inputs to generative AI systems without express written permission, except where applicable law or a controlling licence permits the use.",
                        "Fan accounts must clearly identify themselves as unofficial. Software is proprietary unless expressly licensed otherwise; unauthorized redistribution or modification is prohibited, subject to applicable law and separate licences.",
                        "Please consider waiting until the official chart preview or video has been released before uploading gameplay, unless the chart is over one month old. This is a voluntary courtesy, not a condition of the licence."
                    ]
                },
                {
                    "name": "Service Security and Availability",
                    "content": [
                        "Do not attempt unauthorized access, interfere with service operation, bypass access restrictions, abuse service resources or knowingly compromise the privacy or security of other users. Authorized security testing and rights protected by law are not prohibited.",
                        "Services may be maintained, changed or discontinued for operational reasons. No guarantee of continued availability, compatibility, data retention or uninterrupted operation is made. Service discontinuation is distinct from disciplinary termination of a user's permission."
                    ]
                },
                {
                    "name": "Notice, Correction and Termination",
                    "content": [
                        "For violations of these terms or applicable platform rules, including continued harassment, Nexint may send a notice by email or direct message identifying the breach and reasonable corrective action. The seven-day correction period begins when notice is sent to a reasonably current contact address or account, provided the notice is not known to have failed delivery. Where delivery fails, Nexint will make reasonable efforts to resend it before disciplinary termination. Any longer period required by law prevails. Correction within that period prevents disciplinary termination for that breach.",
                        "If the breach remains uncorrected after seven days, Nexint may terminate the affected permission or access. Restrictions should be proportionate to the breach. Temporary protective measures may be taken earlier only where reasonably necessary to address immediate security, safety or legal risks; ordinary breaches retain the correction period.",
                        "Termination does not extinguish independent licences or statutory rights. Nothing prevents either party from seeking urgent relief or exercising statutory remedies where available. A contractual breach does not, by itself, establish copyright infringement. Following valid termination, cease uses dependent on the terminated permission to the extent required by law. Contact business@nexint.ca to challenge a restriction or seek reinstatement."
                    ]
                },
                {
                    "name": "Changes to These Terms",
                    "content": [
                        "Amendments take effect no earlier than 14 days after publication, subject to additional notice or consent required by law. Material changes will be identified by an updated version and publication date. Where legally required, Nexint will provide direct notice and obtain affirmative acceptance before applying changes to an existing agreement.",
                        "Amendments apply prospectively and do not retroactively invalidate previously authorized uses or override separate licences. Continued use constitutes acceptance only where legally sufficient; any separately required consent must be obtained."
                    ]
                },
                {
                    "name": "Warranties, Liability and Copyright Claims",
                    "content": [
                        "To the maximum extent permitted by applicable law, products and services are provided as is and as available, without express or implied warranties, including merchantability, fitness for a particular purpose and non-infringement. Nexint does not warrant that third-party rights have been cleared for your intended use.",
                        "To the extent permitted by law, Nexint is not liable for indirect, incidental, special or consequential damages, including loss of profits, revenue or data, arising from use, inability to use or lawful termination of products or services, whether in contract, tort or otherwise.",
                        "Nothing excludes liability for fraud, wilful misconduct or any liability, warranty or remedy that cannot lawfully be excluded. These exclusions do not override statutory consumer warranties or remedies and apply only to the extent that they are validly incorporated, applicable to the claim and enforceable under applicable law. You remain responsible for obtaining third-party permissions needed for your use. Dispute copyright claims only on a good-faith basis supported by the relevant rights."
                    ]
                },
                {
                    "name": "Governing Law and General Provisions",
                    "content": [
                        "These terms are governed by Ontario law and applicable federal Canadian law. Disputes may be brought before competent courts in Ontario, without limiting mandatory consumer protections or jurisdictional rights elsewhere. Nothing requires mandatory arbitration, waives access to courts or bars complaints to a competent regulator.",
                        "If a provision is held unenforceable, the remaining provisions continue to apply to the extent permitted by law. Failure to enforce a provision on one occasion does not waive the right to enforce it later. No partnership, agency or employment relationship is created by this licence.",
                        "For licensing, notices and disputes, contact business@nexint.ca."
                    ]
                },
                {
                    "name": "Privacy",
                    "content": [
                        "The privacy policy at https://www.nexint.ca/privacy/ explains personal data handling. Where the Personal Information Protection and Electronic Documents Act (PIPEDA) or other applicable privacy legislation applies, personal information must be handled in accordance with that legislation. Acceptance of these terms does not replace meaningful consent where required. Consent may be withdrawn subject to applicable legal or contractual restrictions and reasonable notice. Requests for access or correction and privacy complaints may be directed to the contact below. Analytics opt-outs are available in supported projects, including MikuBot. Privacy inquiries may be directed to business@nexint.ca."
                    ]
                }
            ],
        },
        backgrounds: {
            light: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
            dark: "/background.png",
        },
    };
</script>

<section class="animate-fade-in-up mx-auto w-full max-w-7xl min-w-0 px-3 py-6 sm:px-6 sm:py-10 md:px-10 lg:px-12">
	<div class="mx-auto max-w-screen-xl px-1 sm:px-5 md:px-20">
        <div
            class="flex flex-row md:flex-row items-center gap-12 relative mt-5"
        >
            <div class="w-full md:text-left text-center z-10 delay-100">
                <p class="text-black dark:text-cyan-100 mt-2 text-4xl">
                    {CONFIG.terms.name}
                </p>
            </div>
        </div>
        <div
            class="flex flex-row md:flex-row items-center gap-12 relative mb-5"
        >
            <div class="w-full md:text-left text-center z-10 delay-100">
                <p class="text-black dark:text-cyan-200 mt-2 text-2xl">
                    {CONFIG.terms.version} - Last Updated {CONFIG.terms
                        .lastUpdated}
                </p>
            </div>
        </div>
        <div
            class="flex flex-row md:flex-row items-center gap-12 relative mb-5"
        >
            <div class="w-full md:text-left text-center z-10 delay-100">
                <p class="text-black dark:text-cyan-200 mt-2 text-xl">
                    Community Guidelines:
                </p>
            </div>
        </div>
        <div
            class="mt-4 w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full md:mx-0 mx-auto"
        ></div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {#each CONFIG.terms.content as term, idx (idx)}
                <div
                    class="flex flex-col md:text-left z-10 animate-fade-in-up hover:animate-fade-in-up bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group min-w-0 [overflow-wrap:anywhere] rounded-3xl px-4 sm:px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden"
                    class:customDarkCSS={theme.isDarkMode}
                    class:delay-0={idx === 0}
                    class:delay-1={idx === 1}
                    class:delay-2={idx === 2}
                    class:delay-3={idx === 3}
                >
                    <p
                        class="text-black text-center dark:text-cyan-200 text-xl"
                    >
                        {term.name}
                    </p>

                    {#each term.content as text, textIdx (textIdx)}
                        <p
                            class="text-center text-gray-500 dark:text-cyan-300 mt-2 text-sm"
                        >
                            {text}
                        </p>
                    {/each}
                </div>
            {/each}
        </div>
        <div
            class="flex flex-row md:flex-row items-center gap-12 relative mb-5"
        >
            <div class="w-full md:text-left text-center z-10 delay-100">
                <p class="text-black dark:text-cyan-200 mt-2 text-xl">
                    Legal TOS:
                </p>
            </div>
        </div>
        <div
            class="mt-4 w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full md:mx-0 mx-auto"
        ></div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {#each CONFIG.terms.legal as term, idx (idx)}
                <div
                    class="flex flex-col md:text-left z-10 animate-fade-in-up hover:animate-fade-in-up bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group min-w-0 [overflow-wrap:anywhere] rounded-3xl px-4 sm:px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden"
                    class:customDarkCSS={theme.isDarkMode}
                    style:animation-delay={`${idx * 100}ms`}
                >
                    <p
                        class="text-black text-center dark:text-cyan-200 text-xl"
                    >
                        {term.name}
                    </p>

                    {#each term.content as text, textIdx (textIdx)}
                        <p
                            class="text-center text-gray-500 dark:text-cyan-300 mt-2 text-sm"
                        >
                            {text}
                        </p>
                    {/each}
                </div>
            {/each}
        </div>
    </div>
</section>
