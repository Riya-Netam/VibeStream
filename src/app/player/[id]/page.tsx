import { connectDB } from "@/lib/db";
import Video from "@/models/Video";
import CustomPlayer from "@/components/player/CustomPlayer";
import Comments from "@/components/player/Comments";

export default async function Player({
    params,
}: {
    params: Promise<{ id: string }>;
}) {

    await connectDB();

    const { id } = await params;

    const video = await Video.findById(id).lean();

    if (!video) {
        return (
            <div className="text-white p-10">
                Video not found
            </div>
        );
    }

    const nextVideo = await Video.findOne({
        _id: { $ne: id },
    }).lean();

    return (
        <div className="min-h-screen bg-black text-white px-4 py-8">

            <div className="max-w-6xl mx-auto flex flex-col items-center">

                <h1 className="text-2xl md:text-4xl font-bold mb-6 text-center">
                    {String(video.title)}
                </h1>

                <CustomPlayer
                    videoUrl={String(video.videoUrl)}
                    title={String(video.title)}
                    nextVideoId={nextVideo?._id?.toString()}
                />

                <p className="mt-6 text-gray-400 text-center max-w-3xl">
                    {String(video.description)}
                </p>

                <Comments
                    videoId={id}
                />

            </div>

        </div>
    );
}