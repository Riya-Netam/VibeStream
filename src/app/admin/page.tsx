import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Video from "@/models/Video";
import Comment from "@/models/Comment";

export default async function AdminPage() {

    const session = await getServerSession();

    if (!session) {

        redirect("/login");

    }

    await connectDB();

    const user = await User.findOne({

        email: session.user?.email

    });

    if (!user || user.role !== "admin") {

        redirect("/");

    }

    const totalUsers = await User.countDocuments();

    const totalVideos = await Video.countDocuments();

    const totalComments = await Comment.countDocuments();

    const premiumUsers = await User.countDocuments({

        plan: { $ne: "Free" }

    });

    return (

        <div className="min-h-screen bg-black text-white p-10">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-5xl font-bold mb-10">

                    👑 Admin Dashboard

                </h1>

                <div className="grid md:grid-cols-4 gap-6">

                    <div className="bg-gray-900 rounded-xl p-6">

                        <h2 className="text-gray-400">
                            Users
                        </h2>

                        <p className="text-4xl font-bold mt-3">
                            {totalUsers}
                        </p>

                    </div>

                    <div className="bg-gray-900 rounded-xl p-6">

                        <h2 className="text-gray-400">
                            Videos
                        </h2>

                        <p className="text-4xl font-bold mt-3">
                            {totalVideos}
                        </p>

                    </div>

                    <div className="bg-gray-900 rounded-xl p-6">

                        <h2 className="text-gray-400">
                            Comments
                        </h2>

                        <p className="text-4xl font-bold mt-3">
                            {totalComments}
                        </p>

                    </div>

                    <div className="bg-gray-900 rounded-xl p-6">

                        <h2 className="text-gray-400">
                            Premium Users
                        </h2>

                        <p className="text-4xl font-bold mt-3">
                            {premiumUsers}
                        </p>

                    </div>

                </div>

                <div className="mt-10">

                    <a

                        href="/admin/upload"

                        className="bg-cyan-500 px-6 py-3 rounded-xl font-bold"

                    >

                        📤 Upload New Video

                    </a>

                </div>

            </div>

        </div>

    );

}