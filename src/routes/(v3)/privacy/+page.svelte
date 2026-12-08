<script lang="ts">
    import { getContext } from "svelte";

    const theme = getContext<{
        isDarkMode: boolean;
    }>("theme");

    const CONFIG = {
        privacy: {
            name: "Privacy Policy",
            desc: "Version 2.0.0 - Last updated 12/8/2026",
            lastUpdated: "12/8/2026",
            content: [
                {
                    name: "Scope and accountability",
                    content: [
                        "Nexint is an independent creator and developer based in Ontario, Canada. This policy covers Nexint-operated websites, Discord applications, APIs, Sonolus services and related community features. The operator of Nexint is responsible for privacy inquiries and the personal information under its control. Contact business@nexint.ca.",
                        "Independent Discord servers, third-party Sonolus servers and self-hosted copies of our software may have their own operators and privacy practices.",
                    ],
                },
                {
                    name: "Information we collect",
                    content: [
                        "Depending on the service, we receive account identifiers, usernames, display names, avatars, server and channel identifiers, commands, feature usage, timestamps, technical errors and performance information from Discord, Sonolus, your interactions and service infrastructure.",
                        "We may retain virtual currency balances, inventory, experience, preferences, interactions and other game or community records. Virtual currency records are not bank account or payment card information.",
                        "Community features may store comments, likes, account associations, moderation records and session information. Messages processed for moderation or submitted voluntarily may contain sensitive information; please avoid providing unnecessary sensitive details.",
                    ],
                },
                {
                    name: "Discord moderation and logging",
                    content: [
                        "Where enabled by server administrators, our bots may inspect messages for spam, prohibited words, links and other rule violations, and automatically delete messages, warn users or restrict access. Moderation cases may include user and moderator identifiers, reasons and timestamps.",
                        "Edited or deleted message content and associated account details may be forwarded to configured Discord moderation channels. Server administrators and authorized members may retain or access these messages independently of Nexint. Contact the relevant server administrator for records under their control.",
                        "Contact us to challenge an automated restriction imposed by Nexint or request human review. Server-specific decisions may need to be addressed by that server's administrators.",
                    ],
                },
                {
                    name: "Why we process information",
                    content: [
                        "We use information to provide requested features, authenticate accounts, maintain virtual profiles, operate community functions, enforce rules, prevent abuse, diagnose errors, measure service reliability and usage, respond to inquiries and meet legal obligations.",
                        "Where consent is required, we rely on meaningful consent and provide choices where applicable. Where European data protection law applies, processing necessary to provide requested services may rely on contractual necessity; proportionate security, moderation and operational analytics may rely on legitimate interests, subject to individual rights; legal obligations and consent apply where appropriate.",
                        "Some information is necessary to provide particular features. Withholding or deleting it may prevent those features from working. We do not sell personal information, use it for targeted advertising, or use personal information collected through these services to train AI models or send it to AI providers for processing.",
                    ],
                },
                {
                    name: "Cookies and authentication",
                    content: [
                        "Authenticated website features may use essential cookies to maintain sessions and protect sign-in flows. Discord sign-in receives account profile information from Discord. The Nexint dashboard session is normally valid for up to 24 hours; Sonolus community sessions may remain valid for up to 30 days.",
                        "Signing out removes the relevant local session where supported. You can also manage cookies in your browser, although disabling essential cookies may prevent authentication.",
                    ],
                },
                {
                    name: "Sharing and public information",
                    content: [
                        "Information may be processed by hosting, storage, backup and communications providers supporting the services, including OVHcloud and netcup where used. Discord and Sonolus receive information necessary for their integrations. Public comments and display names may be visible to other users; moderation information may be visible to authorized server staff.",
                        "We may disclose information when legally required or otherwise lawfully necessary to protect rights, safety or security. Third-party services have their own privacy policies.",
                    ],
                },
                {
                    name: "International processing",
                    content: [
                        "Nexint operates from Canada and uses infrastructure that may be located in other countries. Information may therefore be stored or accessed outside your country and be subject to local laws and lawful government access.",
                        "Contact us for information about relevant processing locations and applicable transfer safeguards. Where required, international transfers must use a lawful transfer mechanism.",
                    ],
                },
                {
                    name: "Retention and backups",
                    content: [
                        "Account, virtual economy and community records may remain while features are used or until deletion is requested. Moderation and abuse-prevention records may be retained where necessary for safety, dispute resolution or legal obligations. Identifiable analytics and technical logs are retained according to operational needs; aggregate statistics that no longer identify individuals may be retained longer.",
                        "Database backups are generally created hourly. Retention varies by service and backup configuration; deleted records may remain in restricted recovery copies until those copies expire. Restoring a backup may require reapplying deletion requests. We do not guarantee immediate removal from every backup.",
                        "We aim to remove or anonymize information when it is no longer needed for its stated purposes, subject to applicable legal requirements.",
                    ],
                },
                {
                    name: "Security and incidents",
                    content: [
                        "We use safeguards including access restrictions and authenticated sessions where applicable. No system is completely secure. Encryption at rest has not been verified across all storage and backup systems; we do not represent that every stored record is encrypted.",
                        "If a personal information breach occurs, we will assess it and notify affected individuals and authorities, and maintain incident records, as required by applicable law.",
                    ],
                },
                {
                    name: "Opt-out and deletion",
                    content: [
                        "Supported Discord bots offer /data-opt-out, which requests removal of supported personal profiles and identifiable usage records and may reset virtual currency, inventory and other progress across connected bots. A minimal account identifier may be retained to remember your opt-out choice.",
                        "This command does not necessarily remove moderation records, public content, independent server logs, backups or information held by separate services. Contact us for additional deletion requests, including if you cannot access the command.",
                        "We will assess deletion requests under applicable law and platform requirements. Information may be retained only where a valid basis permits or requires retention.",
                    ],
                },
                {
                    name: "Your privacy rights and requests",
                    content: [
                        "Depending on applicable law, you may request access, correction, deletion, restriction, portability, withdrawal of consent or objection to processing. Withdrawal does not invalidate earlier lawful processing. You may also challenge our privacy practices.",
                        "Email business@nexint.ca with the subject Privacy Request, the relevant service, your account identifier and the action requested. We may ask for proportionate proof of account ownership. Do not send passwords, session tokens or unnecessary identity documents. No special form is required.",
                        "We will respond within applicable statutory deadlines and explain any lawful refusal or limitation. You may complain to the Office of the Privacy Commissioner of Canada (priv.gc.ca) or your applicable local data protection authority.",
                    ],
                },
                {
                    name: "Children and young users",
                    content: [
                        "Services are not intended for children below the minimum age required by the relevant platform or applicable law. Where parental or guardian consent is legally required, it must be obtained before processing that requires it. Contact us if you believe a child has provided information unlawfully so we can assess and address the situation.",
                    ],
                },
                {
                    name: "Changes to this policy",
                    content: [
                        "We may update this policy to reflect changes to services, processing practices or legal requirements. Material changes will be communicated as required by law, and new consent will be sought where necessary. The version and update date appear above.",
                    ],
                },
            ],
            disclaimer: [
                {
                    name: "Drafting disclosure",
                    content: [
                        "I am an independent creator and developer, not a lawyer. I used generative AI to assist with drafting this policy. It has not been professionally reviewed by a lawyer. This disclosure does not limit your statutory privacy rights or Nexint's legal obligations.",
                    ],
                },
            ],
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
                    {CONFIG.privacy.name}
                </p>
            </div>
        </div>

        <div
            class="flex flex-row md:flex-row items-center gap-12 relative mb-5"
        >
            <div class="w-full md:text-left text-center z-10 delay-100">
                <p class="text-black dark:text-cyan-200 mt-2 text-2xl">
                    {CONFIG.privacy.desc}
                </p>
            </div>
        </div>

        <div
            class="mt-4 w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full md:mx-0 mx-auto"
        ></div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {#each CONFIG.privacy.content as term, idx (idx)}
                <div
                    class={`flex flex-col md:text-left z-10 animate-fade-in-up delay-${idx} hover:animate-fade-in-up bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group min-w-0 [overflow-wrap:anywhere] rounded-3xl px-4 sm:px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden`}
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

        <div class="grid grid-cols-1 gap-8 mt-10">
            {#each CONFIG.privacy.disclaimer as term, idx (idx)}
                <div
                    class={`flex flex-col md:text-left z-10 animate-fade-in-up delay-${idx} hover:animate-fade-in-up bg-white/75 hover:bg-white dark:bg-black/25 dark:hover:bg-black/50 dark:hover:backdrop-blur-md group min-w-0 [overflow-wrap:anywhere] rounded-3xl px-4 sm:px-6 py-6 ring ring-gray-900/5 transition duration-500 hover:shadow-xl relative overflow-hidden`}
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
