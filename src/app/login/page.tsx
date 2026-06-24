"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        const result = await signIn(
            "credentials",
            {
                email,
                password,
                redirect: false
            }
        );

        if (result?.ok) {

            window.location.href = "/dashboard";

        }
        else {

            alert("Invalid credentials");

        }

    }

    return (

        <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center gap-4">

            <h1 className="text-3xl">
                Login
            </h1>

            <input
                className="bg-gray-900 border border-cyan-500 p-3 rounded-lg w-72 text-white"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                className="bg-gray-900 border border-cyan-500 p-3 rounded-lg w-72 text-white"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                onClick={handleLogin}
                className="bg-cyan-500 px-4 py-2 rounded"
            >
                Login
            </button>

        </div>

    )

}