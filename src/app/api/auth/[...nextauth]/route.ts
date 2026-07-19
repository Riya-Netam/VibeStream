console.log("NextAuth route loaded");

import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

import User from "@/models/User";
import { connectDB } from "@/lib/db";

const handler = NextAuth({

    providers: [

        CredentialsProvider({

            name: "credentials",

            credentials: {

                email: {},
                password: {}

            },

            async authorize(credentials) {

                await connectDB();

                const user = await User.findOne({

                    email: credentials?.email

                });
                console.log("User:", user);

                if (!user) {

                    return null;

                }

                const validPassword =
                    await bcrypt.compare(
                        credentials!.password,
                        user.password
                    );
                console.log("Password Match:", validPassword);

                if (!validPassword) {

                    return null;

                }

                // Automatic theme based on login time (IST)

                const now = new Date();

                const indiaTime = new Date(
                    now.toLocaleString("en-US", {
                        timeZone: "Asia/Kolkata",
                    })
                );

                const hour = indiaTime.getHours();

                if (hour >= 10 && hour < 12) {

                    user.theme = "light";

                } else {

                    user.theme = "dark";

                }

                await user.save();

                return {

                    id: user._id.toString(),
                    name: user.username,
                    email: user.email

                };

            }

        })

    ],

    session: {
        strategy: "jwt"
    },

    secret: process.env.NEXTAUTH_SECRET

});

export { handler as GET };
export { handler as POST };