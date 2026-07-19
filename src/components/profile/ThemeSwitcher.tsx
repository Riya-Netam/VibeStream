"use client";

import { useTheme } from "next-themes";

export default function ThemeSwitcher() {

    const {
        theme,
        setTheme,
    } = useTheme();

    return (

        <button

            onClick={() =>

                setTheme(
                    theme === "dark"
                        ? "light"
                        : "dark"
                )

            }

            className="bg-cyan-500 px-5 py-2 rounded-xl font-bold mt-4"

        >

            {

                theme === "dark"

                    ? "☀️ Switch to Light Theme"

                    : "🌙 Switch to Dark Theme"

            }

        </button>

    );

}