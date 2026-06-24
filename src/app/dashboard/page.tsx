import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { connectDB } from "@/lib/db";
import Video from "@/models/Video";

export default async function Dashboard() {

    const session = await getServerSession();

    if (!session) {
        redirect("/login");
    }

    await connectDB();

    const videos = await Video.find();

    return (

        <div className="bg-black min-h-screen text-white p-10">

            <h1 className="text-3xl mb-8">
                Welcome {session.user?.name}
            </h1>

            <div className="grid grid-cols-3 gap-6">

                {videos.map((video: any) => (

                    <a
                        href={`/player/${video._id}`}
                        key={video._id.toString()}
                        className="bg-gray-900 rounded-xl p-4 hover:scale-105 transition block"
                    >

                        <img
                            src={video.thumbnail}
                            className="rounded-lg w-full h-40 object-cover"
                            alt={video.title}
                        />

                        <h2 className="mt-3 font-bold">
                            {video.title}
                        </h2>

                        <p className="text-gray-400">
                            {video.description}
                        </p>

                    </a>

                ))}

            </div>

        </div>

    )

}