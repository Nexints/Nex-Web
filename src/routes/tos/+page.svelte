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
            version: "Version 5.0.0",
            lastUpdated: "December 8, 2026",
            content: [
                {
                    "name": "Allowed Use Cases",
                    "content": [
                        "Subject to these terms and any applicable asset-specific licence, Nexint grants you a non-exclusive, worldwide, royalty-free permission to use material that Nexint owns or is authorized to license, including in original monetized content if you meet the commercial eligibility requirements below.",
                        "Personal, non-commercial downloading and local playback are permitted where lawfully available. Public use requires attribution unless an applicable licence expressly provides otherwise.",
                        "You may record, upload and monetize your own gameplay of Nexint charts. You may also create genuinely transformative works incorporating licensed Nexint material. Have fun and make something of your own!"
                    ]
                },
                {
                    "name": "Forbidden Use Cases",
                    "content": [
                        "Do not redistribute or repost Nexint material substantially unchanged, including standalone asset uploads, unless separately authorized. Credit alone does not authorize redistribution.",
                        "Do not use licensed material or services to promote hatred, unlawful discrimination, harassment or unlawful activity under applicable law.",
                        "Do not use Nexint material for training, fine-tuning, evaluating or supplying inputs to generative AI systems without express written permission, except where applicable law or a controlling licence permits such use.",
                        "Do not falsely claim ownership, affiliation, sponsorship or endorsement. For collaborations, obtain permission from the relevant rights holders before reuse unless an applicable licence already authorizes it."
                    ]
                }
            ],
            legal: [
                {
                    "name": "Scope and Definitions",
                    "content": [
                        "Nexint means the operator and creator publishing under the Nexint name and associated brands. Products include charts, music, videos, software and other materials; services include websites, bots and hosted applications.",
                        "These terms govern permissions granted by Nexint and use of its services where these terms are brought to your attention and accepted as required by law. Separate product terms, written permissions and asset-specific licences control to the extent of any conflict within their scope.",
                        "Nexint retains rights in its own contributions. Third-party music, game assets, engines and collaborative contributions remain subject to their respective owners' rights. Nexint does not grant rights it does not hold. Nothing here limits statutory exceptions or other rights that cannot lawfully be restricted."
                    ]
                },
                {
                    "name": "Attribution and Transformative Use",
                    "content": [
                        "For public reuse, identify Nexint and provide a direct link to the original asset in the description, credits or another reasonably prominent location. For charts, https://sono.nexint.ca/levels is acceptable if an individual source link is unavailable.",
                        "A transformative work must add substantial original creative contribution in good faith, rather than merely repackaging the original. Your own chart gameplay is expressly permitted under these terms, subject to third-party rights.",
                        "Where a separate licence applies, follow its attribution and reuse requirements."
                    ]
                },
                {
                    "name": "Commercial Use and Brand Guidelines",
                    "content": [
                        "Commercial use and monetization under this general permission are limited to individuals and organizations with total annual gross revenue below USD $1,000,000. Those at or above that threshold must obtain prior written permission for commercial use not otherwise authorized by a separate licence.",
                        "Please consider waiting until the official chart preview or video is released before publishing gameplay, unless the chart is more than one month old. This is a voluntary courtesy, not a condition of permission.",
                        "Fan accounts must clearly identify themselves as unofficial. Do not imply official affiliation or endorsement. Software is proprietary unless expressly licensed otherwise; no permission to redistribute or modify proprietary software is granted except as expressly authorized or permitted by law."
                    ]
                },
                {
                    "name": "Enforcement and Changes",
                    "content": [
                        "If you breach these terms or applicable platform rules, Nexint may send notice by email or direct message describing the breach. You have seven days from sending of notice to correct it. Timely correction prevents termination for that breach.",
                        "Continued harassment is a breach subject to the same notice and cure process. Temporary protective restrictions may be imposed where reasonably necessary to address immediate security, safety or legal risks; this does not eliminate the cure period for ordinary breaches.",
                        "If a breach remains uncorrected, Nexint may terminate the affected permission or service access. Contact business@nexint.ca to dispute a restriction or request additional licensing.",
                        "Changes take effect no earlier than 14 days after publication, subject to any additional notice or consent required by law. Changes apply prospectively and do not retroactively invalidate previously authorized uses or override separate licences."
                    ]
                },
                {
                    "name": "Availability, Liability and Disputes",
                    "content": [
                        "Products and services are provided as is and as available, without warranties to the extent permitted by law. Availability, compatibility and uninterrupted operation are not guaranteed.",
                        "To the extent permitted by applicable law, Nexint is not liable for indirect, incidental, special or consequential losses, including lost profits or data. Nothing excludes liability or remedies that cannot lawfully be excluded.",
                        "Third-party copyright claims may occur even for uses permitted by Nexint. Dispute a claim only if you have a good-faith basis and the necessary rights.",
                        "These terms are governed by the laws of Ontario and applicable federal laws of Canada. Disputes may be brought before competent courts in Ontario, subject to mandatory consumer protections and jurisdictional rights. If a provision is unenforceable, the remaining provisions continue to apply."
                    ]
                },
                {
                    "name": "Privacy",
                    "content": [
                        "See https://www.nexint.ca/privacy/ for information about personal data handling. Acceptance of these terms does not substitute for consent where separate consent is required by law.",
                        "Analytics opt-outs are available in supported projects, including MikuBot. Contact business@nexint.ca for privacy or licensing inquiries."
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

<section class="animate-fade-in-up mx-auto w-full max-w-7xl px-6 py-10 md:px-10 lg:px-12">
	<div class="mx-auto max-w-screen-xl px-5 md:px-20">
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
                    class="flex flex-col md:text-left z-10 animate-fade-in-up hover:animate-fade-in-up bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group rounded-3xl px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden"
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
                    class="flex flex-col md:text-left z-10 animate-fade-in-up hover:animate-fade-in-up bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group rounded-3xl px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden"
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
