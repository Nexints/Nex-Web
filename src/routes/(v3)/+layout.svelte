<script lang="ts">
    import Navbar from "../../lib/Navbar.svelte";
    import "../../app.css";
    import { setContext } from "svelte";

    let { children } = $props();

    import { onMount } from "svelte";
    let darkMode = $state(false);
    setContext("theme", {
        get isDarkMode() {
            return darkMode;
        },
        get darkMode() {
            return darkMode;
        },
        set darkMode(value: boolean) {
            darkMode = value;
        },
    });
    onMount(() => {
        const savedTheme = localStorage.getItem("theme") ?? localStorage.getItem("todo-theme");

        if (savedTheme) {
            darkMode = savedTheme === "dark";
        } else {
            darkMode = window.matchMedia(
                "(prefers-color-scheme: dark)",
            ).matches;
        }

        document.documentElement.classList.toggle("dark", darkMode);
    });

    const currentYear = new Date().getFullYear();

    function toggleDarkMode() {
        darkMode = !darkMode;

        document.documentElement.classList.toggle("dark", darkMode);
        localStorage.setItem("theme", darkMode ? "dark" : "light");
    }

    // Adjust some text on the website!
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
            bioParagraph2: "I suck at a lot of things :P",
        },
        backgrounds: {
            light: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
            dark: "/background.png",
        },
    };
</script>

<!--
Background div!
-->

<div class="relative min-h-screen overflow-hidden">
    <!-- Light background -->
    <div
        class="pointer-events-none fixed inset-0 z-0
           bg-cover bg-center bg-no-repeat
           transition-opacity duration-700"
        class:opacity-0={darkMode}
        class:opacity-100={!darkMode}
        style:background-image={`url('${CONFIG.backgrounds.light}')`}
    ></div>

    <!-- Dark background -->
    <div
        class="pointer-events-none fixed inset-0 z-0
           bg-cover bg-center bg-no-repeat
           transition-opacity duration-700"
        class:opacity-100={darkMode}
        class:opacity-0={!darkMode}
        style:background-image={`url('${CONFIG.backgrounds.dark}')`}
    ></div>

    <!-- Tint -->
    <div
        class="pointer-events-none fixed inset-0 z-0
           bg-blue-100/75 transition-colors duration-500
           dark:bg-black/75"
    ></div>

    <!-- Actual site -->
    <div class="relative z-10 flex min-h-screen flex-col">
        <Navbar {darkMode} {toggleDarkMode} />

        <div class="mx-auto my-2 w-[calc(100%-1.5rem)] max-w-6xl rounded-2xl bg-amber-100/90 px-4 py-2 text-center text-sm text-amber-900 dark:bg-amber-950/80 dark:text-amber-200">
            This website is a work in progress!
        </div>

        <main class="flex min-w-0 flex-1">
            {@render children()}
        </main>

        <!--
        footer lol
        -->
        <footer
            class={`sticky bg-blue-200/75 dark:bg-blue-900/25 backdrop-blur-md mt-12 py-2 mb-2 ${darkMode ? "customDarkCSS" : "customCSS"} transition-all duration-300 ease-in-out rounded-full mx-auto`}
        >
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p
                    class="text-gray-900 dark:text-cyan-200 font-medium text-sm transition-colors"
                >
                    © {currentYear}
                    {CONFIG.personal.name}. All rights reserved.
                </p>
            </div>
        </footer>
    </div>
</div>
