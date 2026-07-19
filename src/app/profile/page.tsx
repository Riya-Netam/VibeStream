import ThemeSwitcher from "@/components/profile/ThemeSwitcher";

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { connectDB } from "@/lib/db";
import User from "@/models/User";

export default async function ProfilePage() {

    const session = await getServerSession();

    if (!session) {
        redirect("/login");
    }

    await connectDB();

    const user = await User.findOne({
        email: session.user?.email
    }).lean();

    if (!user) {
        redirect("/login");
    }

    return (

        <div className="min-h-screen bg-black text-white p-10">

            <div className="max-w-4xl mx-auto bg-gray-900 rounded-2xl p-8">

                <h1 className="text-4xl font-bold mb-8">
                    My Profile
                </h1>

                <div className="space-y-4">

                    <p>
                        <span className="font-bold">
                            Username:
                        </span>{" "}
                        {user.username}
                    </p>

                    <p>
                        <span className="font-bold">
                            Email:
                        </span>{" "}
                        {user.email}
                    </p>

                    <p>
                        <span className="font-bold">
                            Current Plan:
                        </span>{" "}
                        {user.plan}
                    </p>

                    <p>
                        <span className="font-bold">
                            Theme:
                        </span>{" "}
                        {user.theme}
                    </p>
                    <ThemeSwitcher />

                    <p>
                        <span className="font-bold">
                            Downloads Today:
                        </span>{" "}
                        {user.downloadCount}
                    </p>

                </div>

                <hr className="my-8 border-gray-700" />

                <h2 className="text-2xl font-bold mb-4">
                    Download History
                </h2>

                {
                    user.downloads.length === 0 ? (

                        <p>No downloads yet.</p>

                    ) : (

                        <div className="space-y-4">

                            {
                                user.downloads.map((video: any, index: number) => (
                                    <div
                                        key={index}
                                        className="bg-gray-800 rounded-xl p-4"
                                    >

                                        <p className="font-bold">
                                            {video.title}
                                        </p>

                                        <p className="text-gray-400">
                                            {new Date(
                                                video.downloadDate
                                            ).toLocaleString()}
                                        </p>

                                    </div>
                                ))
                            }

                        </div>

                    )
                }

                <div className="mt-10">

                    <a
                        href="/subscription"
                        className="bg-cyan-500 px-6 py-3 rounded-xl font-bold"
                    >
                        Upgrade Plan
                    </a>

                </div>

            </div>

        </div>

    );

}