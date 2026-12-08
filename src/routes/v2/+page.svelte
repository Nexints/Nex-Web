<script>
    // state consts lol
    let aboutMe = $state(true);
    let padding = $state("pad");
    let aboutInfo = $state("");
    let info = $state("hidden");
    let social = $state("hidden");
    let disclaimer = $state("hidden");
    let latestEvent = $state("hidden");
    let stuff = $state("hidden");
    let eventURL = $state("https://seka.ing/assets/event_moment_2024");
    let eventName = $state("");
    let cssDisclaimer = $state("");
    async function parseLatestEvent() {
        try {
            const update = await fetch('https://raw.githubusercontent.com/Sekai-World/sekai-master-db-en-diff/refs/heads/main/events.json');
            const eventList = await update.json()
            const event = eventList[eventList.length - 1];
            eventURL = "https://seka.ing/assets/" + event.assetbundleName + ".png";
            eventName = event.name;
        } catch {
            eventURL = null;
        }
        latestEvent = "";
        stuff = "hidden";
        info = "hidden";
        social = "hidden";
        aboutInfo = "hidden";
        disclaimer = "hidden";
        cssDisclaimer = "";
    }
    async function aboutMeToggle() {
        if (aboutMe == false) {
            aboutMe = true;
            padding = "pad";
            if (info == "" || disclaimer == "") {
                cssDisclaimer = "disclaimer";
            }
        } else {
            aboutMe = false;
            padding = "";
            cssDisclaimer = "";
        }
        return;
    }
    async function infoToggle() {

        stuff = "hidden";
        latestEvent = "hidden";
        info = "";
        social = "hidden";
        aboutInfo = "hidden";
        disclaimer = "hidden";
        cssDisclaimer = "disclaimer";
        return;
    }
    async function stuffToggle() {
        stuff = "";
        latestEvent = "hidden";
        info = "hidden";
        social = "hidden";
        aboutInfo = "hidden";
        disclaimer = "hidden";
        cssDisclaimer = "";
        return;
    }
    async function socialToggle() {
        latestEvent = "hidden";
        stuff = "hidden";
        social = "";
        info = "hidden";
        aboutInfo = "hidden";
        disclaimer = "hidden";
        cssDisclaimer = "";
        return;
    }

    async function aboutMeNavBar() {
        aboutMe = true;
        latestEvent = "hidden";
        stuff = "hidden";
        padding = "pad";
        aboutInfo = "";
        info = "hidden";
        social = "hidden";
        disclaimer = "hidden";
        cssDisclaimer = "";
        return;
    }

    async function disclaimerToggle() {
        latestEvent = "hidden";
        stuff = "hidden";
        disclaimer = "";
        social = "hidden";
        info = "hidden";
        aboutInfo = "hidden";
        cssDisclaimer = "disclaimer";
        return;
    }
</script>

<svelte:head>
    <title>Nexint's Website</title>
    <link rel="stylesheet" href="/v2/legacy.css?v=3" />
</svelte:head>

<div class="legacy-v2">
        <div>
            <div class="bgimage">
                <div class={"container bg" + padding}>
                    <div class={"cardoutline" + padding}>
                        <div class="centered">
                            <button class={"button" + padding} onclick={aboutMeToggle}>
                                <p class="centeredText title">
                                    Nexint
                                </p>
                            </button>
                        </div>
                        <div class={"br" + padding}></div>
                        <div class={"content" + padding + " " + cssDisclaimer}>
                            <noscript>
                                <p class={"centeredText header " + aboutInfo}>
                                    Javascript Info
                                </p>
                                <p class={"centeredText text transition " + aboutInfo}>
                                    Javascript is required for website features to operate correctly. Please enable Javascript for this website if possible, and reload.
                                    <br /><br />
                                    If Javascript is unavailable, an outdated no-js version of this website can be found here:
                                </p>
                                <div class={"centeredLinks " + aboutInfo}>
                                    <a class={"centeredText centeredLink " + aboutInfo} href="/v1/">
                                        No JavaScript version (Buggy!)
                                    </a>
                                </div>
                                <p class={"centeredText text transition " + aboutInfo}>

                                </p>
                                <link rel="stylesheet" href="/v2/nojs.css" />
                            </noscript>
                            <p class={"nojs centeredText header " + aboutInfo}>
                                About Me!
                            </p>
                            <p class={"nojs centeredText text transition " + aboutInfo}>
                                Hi! I'm Nexint, a small Content Creator working to make the best videos for you!
                                <br /><br />
                                - Pronouns: He/him
                                <br />
                                - I play video games too much.
                                <br />
                                - NEXt Level INTer
                                <br />
                                - Video editor, coder and more!
                                <br />
                                - Dabbled in nearly everything!
                                <br />
                                - Needs grass.
                                <br /><br />
                                Poke around on this website, or alternatively, visit my other public profiles!
                            </p>
                            <div class={"centeredLinks " + aboutInfo}>
                                <a class={"centeredText centeredLink " + aboutInfo} href="https://the-gospel.xyz">
                                    Jesus Loves You.
                                </a>
                            </div>
                            <p class={"centeredText text transition " + aboutInfo}>
                                All Rights Reserved. Nexint © 2025-2026. V2.2
                            </p>
                            <p class={"centeredText header " + info}>
                                Nex T&C V3.2.1 / 3/1/2026
                            </p>
                            <p class={"centeredText text transition " + info}>
                                <b>These T&C are now invalidated, due to it being an older version.</b>
                                <br />
                                Kept for archival purposes. Do not use these.
                            </p>
                            <div class={"centeredLinks " + info}>
                                <a class={"centeredText centeredLink " + info} href="/tos">
                                    New Terms and Conditions
                                </a>
                            </div>
                            <p class={"centeredText text transition " + info}>
                                Simplified version:
                                <br /><br />
                                What you can do:
                                <br />
                                - Use my content freely and monetize!* (check notes section)
                                <br />
                                (Credit is optional, but requested!)
                                <br />
                                - Unlimited personal usage (downloadng, etc) of my content, for free!
                                <br /><br />
                                What you can't do:
                                <br />
                                - No AI usage.
                                <br />
                                - No gatekeeping* (read notes)
                                <br />
                                - No usage that goes against the Christian Bible (more specifically: Anti-christianity and religious debates).|
                                <br />
                                - No usage that breaks local and Canadian law.
                                <br />
                                - Do not use my content if you are a company, without contacting me.
                                <br />
                                - Do not try to claim anything I make as your own. <b>I retain all rights to everything I make, and will take legal action.</b>
                                <br />
                                - <b>Do not abuse these terms and conditions. I can and will send legal notices if you do not comply.</b>
                                <br /><br />
                                Suggestions (<b>Not required</b>):
                                <br />
                                - If you are going to use my content, it's a good idea to make sure your usage is transformative.
                                <br />
                                This is to avoid problems with YouTube's copyright system and partner programs. It's not mandatory to follow this - refer back to this TOS if you ever receive legal issues from your usage of my content.
                                <br />
                                For purposes of clarification: 1 second of talking before the clip does not count as "transformative usage".
                                <br />
                                - If you wish to use one of my charts, please upload your video after the official chart video has been released. This is not required, but requested as an act of good will, and does not apply if the chart is over 1 month old.
                                <br /><br />
                                Notes:
                                <br />
                                - Whenever you are using something that I make, you <b>must</b> keep it free for others to use as well (within reason). Do not gatekeep.
                                <br />
                                - For content creators: Make sure all / most of your other CURRENT public videos are ethically made before using anything I make (past / old videos are not affected).
                                <br />
                                Follow other people's TOS (within reason). This criteria is up to me to decide.
                                <br />
                                - If anything I make is not specifically open source, you are not allowed to use it - some examples are (but are not limited to): source available projects, unlicensed projects, closed source projects. This applies only to coding projects, like this website.
                                <br />
                                - If something that I make relies on another project (and that project requires credit), you must also credit that project. Examples are, but not limited to: TootieJin's Project Sekai Overlay.
                                <br />
                                - You may get a claim on your videos if you use my music. Feel free to dispute it, unless your usage goes against my Terms and Conditions.
                                <br />
                                - If said content that you want to use is a collaboration between me and other parties, do not use it without contacting either me or the other party.
                                <br />
                                - <b>I hold all rights to everything I make. This T&C is subject to change, and you must follow the new terms of service whenever its updated.</b>
                                <br />
                                - Check out our copyright notice!
                                <br />
                                - Have fun! I made these terms and conditions as lenient as possible (within reason), so that you can have as much creative freedom as possible.
                            </p>
                            <p class={"centeredText header " + disclaimer}>
                                Copyright Notice (1.1.0) / 2/16/2026
                            </p>
                            <p class={"centeredText text transition " + disclaimer}>
                                - My Terms and Conditions are a simplified document for sake of berevity that is not legally binding.
                                <br /><br />
                                - You may receive a claim for using my music from Distrokid or Routenote. If you do, please dispute the claim. <b>I will release any and all claims on my music, unless they break my T&C.</b>
                                <br /><br />
                                - You must not indicate, whether implied or otherwise, that you are affiliated with me, unless given explicit permission.
                                <br /><br />
                                - Unless otherwise specified, I still maintain all rights to all of my content.
                                <br /><br />
                                - These terms can be updated at any time, for any reason, and all use cases must fall under the new T&C.
                                <br /><br />
                                - I hold the right to revoke or allow any access to my content, for any reason, regardless of T&C.
                                <br /><br />
                                - I do not guararantee ANY liability, nor availability, of any piece of content I make on the internet.
                                <br /><br />
                                - Anything I own under the Nexint branding is protected by copyright law, and is not allowed to be used. This includes banners and other assets.
                                <br /><br />
                                - Notwithstanding any other term or condition of the Nexint T&C + the Nexint Copyright Notice, everything produced under "Nexint" and / or sub-brands is provided "AS IS" and there are no
                                warranties, representations, or conditions of any kind, oral or written, express of implied, in fact or in law, including the implied warranties or conditions of merchantable quality, fitness
                                for a particular purpose, enforceability, validity and non-infringement and those arising by statue or otherwise in law or from a course of dealing or usage of trade. In no event shall I be
                                liable, whether in contract (including fundamental breach and breach of a fundamental term), tort (including negligince) or otherwise, for damages (including direct, indirect, incidental,
                                consequential, special, puntiive, exemplary and aggrivated damages and damages for loss of use, profits or revenue or failure to realize expected outcomes) or any other remedy relating to
                                this agreement, including the termination of this agreement by Nexint. This condition also applies to every single product or service licensed under Nexint's sub brands, inclduing but not
                                limited to: CloudRay, OpenBot, MikuBot.
                                <br /><br />
                                Contact me through my socials if you want to discuss this!
                            </p>
                            <p class={"centeredText header " + social}>
                                My socials!
                            </p>
                            <div class={"centeredLinks " + social}>
                                <a class={"centeredText centeredLink " + social} href="https://odysee.com/@Nexint:4">
                                    Odysee (better YouTube): @Nexint:4
                                </a>
                                <a class={"centeredText centeredLink " + social} href="https://odysee.com/$/invite/@Nexint:4">
                                    Use my Odysee Invite:
                                </a>
                                <a class={"centeredText centeredLink " + social} href="https://nexint.org/stoat">
                                    Stoat Server (better Discord)
                                </a>
                                <a class={"centeredText centeredLink " + social} href="https://www.youtube.com/@Nexint">
                                    YouTube: @Nexint
                                </a>
                                <a class={"centeredText centeredLink " + social} href="https://discord.nexint.org/">
                                    Discord Server (alternative)
                                </a>
                                <a class={"centeredText centeredLink " + social} href="mailto:business@nexint.ca">
                                    E-mail: business@nexint.ca
                                </a>
                                <a class={"centeredText centeredLink " + social} href="https://x.com/@Nexints">
                                    Twitter: @Nexints
                                </a>
                                <p class={"centeredText centeredLink " + social}>
                                    Discord: @Nexint
                                </p>
                                <p class={"centeredText centeredLink " + social}>
                                    MC Username: Nexint
                                </p>
                            </div>
                            <p class={"centeredText text transition " + social}>
                                These are the places you can officially find me! Other profiles are not officially listed here.
                            </p>
                            <p class={"centeredText header " + stuff}>
                                Portfolio:
                            </p>
                            <p class={"centeredText text transition " + stuff}>
                                - Coder for 8+ years, started on Scratch back in 2017 (coded this website!)
                                <br />
                                - Music producer for 4+ years, started Oct. 2021
                                <br />
                                - Artist for 3 years, started July 2022.
                                <br />
                                - Video editor for 4+ years, started 2021
                                <br />
                                - YouTuber for 6-8+ years, started Oct 2018 (9.52K Subs / Last Updated 11/29/2025)
                            </p>
                            <p class={"centeredText header " + stuff}>
                                Favorite Songs!
                            </p>
                            <div class={"centeredLinks " + stuff}>
                                <a class={"centeredText centeredLink " + stuff} href="https://www.youtube.com/watch?v=4q8foR2AUQ4">
                                    Whats Up Pop! (TVZ Overcute Remix)
                                </a>
                                <a class={"centeredText centeredLink " + stuff} href="https://www.youtube.com/watch?v=gdmLEu5fVz4">
                                    Lustrous
                                </a>
                                <a class={"centeredText centeredLink " + stuff} href="https://www.youtube.com/watch?v=l36yKc43_9o">
                                    SAN値直葬
                                </a>
                                <a class={"centeredText centeredLink " + stuff} href="https://www.youtube.com/watch?v=4T2vDDY6qNw">
                                    Tokimeki Jet Coaster
                                </a>
                                <a class={"centeredText centeredLink " + stuff} href="https://www.youtube.com/watch?v=vg6pnvn1u10">
                                    Ochame Kinou / Fukkireta
                                </a>
                            </div>
                            <p class={"centeredText text transition " + stuff}>
                                Not in order :P
                            </p>
                            <p class={"centeredText header " + stuff}>
                                Shoutouts!
                            </p>
                            <div class={"centeredLinks " + stuff}>
                                <a class={"centeredText centeredLink " + stuff} href="https://uigala.xyz">
                                    uiGalaxy
                                </a>
                                <a class={"centeredText centeredLink " + stuff} href="https://moonlit.nexint.ca/">
                                    Moonlit Sky Fandub!
                                </a>
                            </div>
                            <p class={"centeredText text transition " + stuff}>
                                Check these people out sometime!
                            </p>
                            <p class={"centeredText header " + stuff}>
                                Websites!
                            </p>
                            <div class={"centeredLinks " + stuff}>
                                <a class={"centeredText centeredLink " + stuff} href="https://nexint.ca/">
                                    https://nexint.ca/ - Main Website
                                </a>
                                <a class={"centeredText centeredLink " + stuff} href="https://nexint.org/">
                                    https://nexint.org/ - Alt URL
                                </a>
                                <a class={"centeredText centeredLink " + stuff} href="https://spacelink.cc/">
                                    https://spacelink.cc/ - Dead MC Server
                                </a>
                                <a class={"centeredText centeredLink " + stuff} href="https://the-gospel.xyz/">
                                    https://the-gospel.xyz/ - Christian Gospel
                                </a>
                            </div>
                            <p class={"centeredText text transition " + stuff}>
                                These are the websites that I own. All others are likely not affiliated with me.
                            </p>
                            <p class={"centeredText header " + latestEvent}>
                                Latest PJSK Event! (EN)
                            </p>
                            <div class="centered">
                                <div class={latestEvent}>
                                    <img class={"buttonpad " + latestEvent}
                                        width={366}
                                        height={156}
                                        src={eventURL}
                                        alt="Latest PJSK Event - From seka.ing"
                                    />
                                </div>
                            </div>
                            <p class={"centeredText text transition " + latestEvent}>
                                Event Name: {eventName}
                            </p>
                            <p class={"centeredText text transition " + latestEvent}>
                                Image from <a class="centeredText" href="https://seka.ing">https://seka.ing</a>!
                                <br /><br />
                                Legal Disclosure: Contact me if you want this removed, through my business E-mail. I will aknowledge takedown requests from the owners of SEGA and Seka.ing.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div class={"nojs navbar" + padding}>
                <div class="centered">
                    <button class="button margin" onclick={stuffToggle}>
                        <p class="centeredText desc">
                            Stuff
                        </p>
                    </button>
                    <button class="button margin" onclick={infoToggle}>
                        <p class="centeredText desc">
                            Terms
                        </p>
                    </button>
                    <button class="button margin" onclick={aboutMeNavBar}>
                        <p class="centeredText desc">
                            About Me
                        </p>
                    </button>
                    <button class="button margin" onclick={socialToggle}>
                        <p class="centeredText desc">
                            Socials
                        </p>
                    </button>
                    <button class="button margin" onclick={parseLatestEvent}>
                        <p class="centeredText desc">
                            Event
                        </p>
                    </button>
                </div>
            </div>
            <div class={"nojs footer" + padding}>
                <div class="centered">
                    <button class="buttonpad margin" onclick={disclaimerToggle}>
                        <p class="centeredText desc">
                            Nexint © 2025-2026
                        </p>
                    </button>
                </div>
            </div>
        </div>
</div>
