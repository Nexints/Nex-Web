<script lang="ts">
    import { getContext } from "svelte";

    const theme = getContext<{
        isDarkMode: boolean;
    }>("theme");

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
        copyright: {
            name: "Copyright Notice",
            version: "Version 2.1.0",
            lastUpdated: "December 8, 2026",
            content: [
                {
                    "name": "AI Disclosure",
                    "content": [
                        "I'm an independent creator and developer, not a lawyer. I used generative AI to help draft this notice and the associated legal terms because I do not have legal drafting expertise. Neither document has been professionally reviewed by a lawyer."
                    ]
                },
                {
                    "name": "Copyright and Reservation of Rights",
                    "content": [
                        "All rights in original material owned or controlled by Nexint are reserved except to the extent expressly granted by an applicable licence, the Nexint Terms and Conditions, written authorization or applicable law.",
                        "Public availability, free access, attribution or the absence of a copyright notice does not by itself grant permission to reproduce, redistribute, modify or commercially exploit protected material. Copyright protection is not dependent on active monitoring or enforcement.",
                        "Software is governed by its applicable project-specific licence. Nothing in this notice restricts rights granted under an open-source licence or applicable statutory exceptions."
                    ]
                },
                {
                    "name": "Third-Party Rights and Affiliation",
                    "content": [
                        "Third-party music, game assets, software, trademarks and collaborative contributions remain subject to their respective rights holders. Nexint grants permission only to the extent of the rights Nexint owns or controls.",
                        "Permission to use Nexint material does not constitute clearance of third-party rights or authorization to imply official affiliation, endorsement or sponsorship. Users are responsible for obtaining any additional permissions required for their intended use."
                    ]
                },
                {
                    "name": "Copyright Complaints and Platform Procedures",
                    "content": [
                        "Copyright concerns may be submitted to business@nexint.ca. Please identify the protected work, the material in question, its location, your relationship to the rights holder and a means of contacting you. Provide accurate information and identify any relevant authorization or licence.",
                        "Nexint may investigate complaints, seek clarification, correct attribution, restrict access or remove material as appropriate. Nexint does not guarantee a particular outcome or response time except where required by law.",
                        "Content hosted on Discord or other third-party platforms is also subject to their applicable rules and copyright reporting procedures. This notice does not replace those procedures or limit any statutory notice, response or dispute rights."
                    ]
                },
                {
                    "name": "Enforcement and Non-Waiver",
                    "content": [
                        "Nexint reserves the right to enforce its intellectual property rights and seek remedies available under applicable law. A decision not to investigate or pursue a particular use does not, by itself, constitute permission or a waiver of rights.",
                        "Enforcement remains subject to applicable law, controlling licences and the notice and correction procedures in the Nexint Terms and Conditions. Nothing in this notice authorizes knowingly inaccurate copyright complaints or restricts lawful uses."
                    ]
                },
                {
                    "name": "Legal Disclaimer and Applicable Terms",
                    "content": [
                        "Products and services are provided as is and as available, subject to the warranty and liability provisions in the Nexint Terms and Conditions and mandatory applicable law. Nexint does not warrant that third-party rights have been cleared for every intended use.",
                        "For permitted uses, attribution, commercial eligibility, enforcement and amendments, see https://nexint.ca/tos. This notice does not override those terms, applicable project-specific licences, written agreements or mandatory law.",
                        "For copyright, licensing or permission inquiries, contact business@nexint.ca."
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
        <div class="flex flex-row md:flex-row items-center gap-12 relative mt-5">
            <div class="w-full md:text-left text-center z-10 delay-100 ">
                <p class="text-black dark:text-cyan-100 mt-2 text-4xl ">
                    {CONFIG.copyright.name}
                </p>
            </div>
        </div>

        <div class="flex flex-row md:flex-row items-center gap-12 relative mb-5">
            <div class="w-full md:text-left text-center z-10 delay-100 ">
                <p class="text-black dark:text-cyan-200 mt-2 text-2xl ">
                    {CONFIG.copyright.version} - Last Updated {CONFIG.copyright.lastUpdated}
                </p>
            </div>
        </div>

        <div class="mt-4 w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full md:mx-0 mx-auto"></div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {#each CONFIG.copyright.content as term, idx (idx)}
                <div
                    class={`flex flex-col md:text-left z-10 animate-fade-in-up delay-${idx} hover:animate-fade-in-up bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group min-w-0 [overflow-wrap:anywhere] rounded-3xl px-4 sm:px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden`}
                >
                    <p class="text-black text-center dark:text-cyan-200 text-xl ">
                        {term.name}
                    </p>

                    {#each term.content as text, textIdx (textIdx)}
                        <p class="text-center text-gray-500 dark:text-cyan-300 mt-2 text-sm ">
                            {text}
                        </p>
                    {/each}
                </div>
            {/each}
        </div>
    </div>
</section>
