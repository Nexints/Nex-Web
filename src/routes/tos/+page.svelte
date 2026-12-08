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
            version: "Version 5.0.1",
            lastUpdated: "December 8, 2026",
            content: [
                {
                    name: "AI Disclosure",
                    content: [
                        "I am an independent creator, not a lawyer. These Terms and Conditions were drafted with the assistance of generative AI to help communicate my licensing intentions more clearly. They have not been professionally reviewed by a lawyer. I remain responsible for the policies and permissions outlined in this document.",
                    ],
                },
                {
                    "name": "Allowed Use Cases",
                    "content": [
                        "You are welcome to use my work in your own content, anywhere in the world, without paying royalties to me. This permission is non-exclusive, covers only material I own or can license, and is subject to these terms and any separate licence. Monetization is allowed within the commercial limits below.",
                        "Feel free to download and play my work privately for non-commercial purposes where it is lawfully available. If you use it publicly, please credit me unless the applicable licence says otherwise.",
                        "Yes, you can upload and monetize your own gameplay of my charts! You can also make original, transformative content using my work, subject to these terms. Have fun!"
                    ]
                },
                {
                    "name": "Forbidden Use Cases",
                    "content": [
                        "Please do not simply reupload my work or distribute the original assets without permission. Giving credit does not make an otherwise unauthorized repost acceptable.",
                        "Do not use my work or services to promote hatred, unlawful discrimination, harassment or illegal activity.",
                        "Do not use my work to train, fine-tune, evaluate or provide inputs to generative AI systems without my express written permission, unless the law or an applicable licence permits it.",
                        "Do not claim my work as your own or pretend to be affiliated with, sponsored or endorsed by me. For collaborations, ask the relevant rights holders for permission unless the applicable licence already allows your use."
                    ]
                }
            ],
            legal: [
                {
                    "name": "Scope and Definitions",
                    "content": [
                        "When I refer to Nexint, I mean myself as the creator and operator of Nexint and its associated brands. Products include my charts, music, videos, software and other materials. Services include my websites, bots and hosted applications.",
                        "These terms explain what I allow you to do with my work and how you may use my services, where the terms have been communicated and accepted as required by law. If a project has its own terms, licence or written permission, those take priority where they conflict.",
                        "I retain the rights to my own contributions. Music, game assets, engines and other people's contributions still belong to their respective rights holders. I cannot give you rights I do not have. Nothing in these terms takes away rights or exceptions protected by law."
                    ]
                },
                {
                    "name": "Attribution and Transformative Use",
                    "content": [
                        "When using my work publicly, credit Nexint and link to the original asset in your description, credits or another visible place. For charts, https://sono.nexint.ca/levels is fine if an individual source link is unavailable.",
                        "Add something substantial and original to my work in good faith, rather than just repackaging it. Your own chart gameplay is explicitly allowed, subject to third-party rights.",
                        "If a project has its own licence, follow that licence's credit and reuse requirements."
                    ]
                },
                {
                    "name": "Commercial Use and Brand Guidelines",
                    "content": [
                        "You may use and monetize my work commercially under these terms if your total annual gross revenue is below USD $1,000,000. If you or your organization meet or exceed that amount, please obtain written permission first, unless a separate licence already allows the use.",
                        "I'd appreciate it if you waited until my official chart preview or video is released before uploading gameplay, unless the chart is over a month old. This is a suggestion, not a requirement.",
                        "If you run a fan account, make it clear that it is unofficial. Please don't imply that I endorse or operate it. My software is proprietary unless explicitly licensed otherwise; redistribution and modification require permission unless allowed by law."
                    ]
                },
                {
                    "name": "Enforcement and Changes",
                    "content": [
                        "If you break these terms or applicable platform rules, I may contact you by email or DM explaining the issue. You have seven days from when I send the notice to fix it. If you fix it in time, I will not terminate your permission or access for that breach.",
                        "Continued harassment also breaks these terms and follows the same seven-day process. I may temporarily restrict access when reasonably necessary to address an immediate security, safety or legal risk. Ordinary violations still have the seven-day correction period.",
                        "If the issue is not fixed in time, I may revoke the affected permission or service access. If you think I made a mistake or need additional licensing, email business@nexint.ca.",
                        "I may update these terms, but changes will not take effect until at least 14 days after publication, or later if the law requires additional notice or consent. Updates do not retroactively invalidate previously authorized uses or override separate licences."
                    ]
                },
                {
                    "name": "Availability, Liability and Disputes",
                    "content": [
                        "I provide my products and services as is and as available, without warranties to the extent permitted by law. I cannot guarantee that everything will stay online, work with every device or operate without interruption.",
                        "To the extent permitted by law, I am not responsible for indirect, incidental, special or consequential losses, including lost profits or data. This does not exclude liability or remedies that the law protects.",
                        "You may still receive copyright claims from other rights holders even if I allow your use. Only dispute a claim if you have the necessary rights and a good-faith reason to do so.",
                        "These terms are governed by the laws of Ontario and applicable federal laws of Canada. Disputes may be brought before competent courts in Ontario, subject to mandatory consumer protections and jurisdictional rights. If a provision is unenforceable, the remaining provisions continue to apply."
                    ]
                },
                {
                    "name": "Privacy",
                    "content": [
                        "My privacy policy is available at https://www.nexint.ca/privacy/. It explains how I handle personal data. Agreeing to these terms does not replace separate consent where the law requires it.",
                        "You can opt out of analytics in supported projects, including MikuBot. For privacy or licensing questions, contact business@nexint.ca."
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
