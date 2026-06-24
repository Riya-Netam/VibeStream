import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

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

                if (!user) {

                    throw new Error(
                        "User not found"
                    );

                }

                const passwordMatch =
                    await bcrypt.compare(

                        credentials!.password,
                        user.password

                    );

                if (!passwordMatch) {

                    throw new Error(
                        "Wrong password"
                    );

                }

                return {

                    id: user._id.toString(),
                    name: user.username,
                    email: user.email

                };

            }

        })

    ],

    secret: process.env.NEXTAUTH_SECRET,

    session: {
        strategy: "jwt"
    }

});

export {
    handler as GET,
    handler as POST
};