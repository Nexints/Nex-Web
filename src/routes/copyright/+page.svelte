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
            version: "Version 2.0.0",
            lastUpdated: "December 8, 2026",
            content: [
                {
                    "name": "Copyright and Permissions",
                    "content": [
                        "Nexint reserves all rights in material it owns, except where permission is granted under the Nexint Terms and Conditions, an applicable asset-specific licence, written authorization or applicable law.",
                        "Third-party and collaborative material remains subject to the rights of its respective owners. Do not imply affiliation or endorsement without authorization.",
                        "For permitted uses, attribution, commercial eligibility, enforcement and changes, see https://nexint.ca/tos. This notice does not override those terms or separate licences."
                    ]
                },
                {
                    "name": "Legal Disclaimer",
                    "content": [
                        "Products and services are provided as is and as available, subject to the warranty and liability provisions in the Nexint Terms and Conditions and mandatory applicable law.",
                        "For copyright or licensing inquiries, contact business@nexint.ca."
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
                    class={`flex flex-col md:text-left z-10 animate-fade-in-up delay-${idx} hover:animate-fade-in-up bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group rounded-3xl px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden`}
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
