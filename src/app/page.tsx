import { connectDB } from "@/lib/db";
import Video from "@/models/Video";

import Image from "next/image";

import Link from "next/link";

export default async function Home() {

  await connectDB();

  const videos = await Video.find().limit(8);
  const featuredVideo = videos[0];


  return (
    <div className="bg-black text-white">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-20 flex flex-col lg:flex-row items-center justify-between">

        <div className="max-w-2xl">

          <h1 className="text-6xl font-extrabold leading-tight">

            {featuredVideo.title}

          </h1>

          <p className="mt-8 text-xl text-gray-300">

            {featuredVideo.description}

          </p>

          <div className="flex gap-5 mt-10">

            <Link
              href="/dashboard"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl text-lg font-bold transition"
            >
              Explore Videos
            </Link>

            <Link
              href="/subscription"
              className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-8 py-4 rounded-xl text-lg font-bold transition"
            >
              Upgrade Premium
            </Link>

          </div>

        </div>

        <div className="mt-16 lg:mt-0">

          <Link href={`/player/${featuredVideo._id}`}>

            <div className="relative group">

              <Image
                src={featuredVideo.thumbnail}
                alt={featuredVideo.title}
                width={650}
                height={400}
                className="rounded-3xl shadow-2xl h-[380px] object-cover"
              />

              <div className="absolute inset-0 bg-black/40 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition">

                <div className="bg-cyan-500 px-8 py-4 rounded-full text-black font-bold text-xl">

                  ▶ Watch Now

                </div>

              </div>

            </div>

          </Link>

        </div>

      </section>

      {/* Trending */}

      <section className="max-w-7xl mx-auto px-8 py-10">

        <h2 className="text-3xl font-bold mb-8">
          🔥 Trending Now
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {videos.map((video: any) => (

            <Link
              key={video._id}
              href={`/player/${video._id}`}
            >

              <div
                className="bg-gray-900 rounded-2xl overflow-hidden hover:scale-105 transition duration-300 cursor-pointer shadow-lg"
              >

                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  width={400}
                  height={250}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">

                  <h3 className="font-bold text-xl">
                    {video.title}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    {video.category}
                  </p>

                </div>

              </div>
            </Link>

          ))}

        </div>

      </section>

      {/* Premium */}

      <section className="max-w-7xl mx-auto px-8 py-10">

        <h2 className="text-3xl font-bold mb-8">
          ⭐ Premium Picks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {[5, 6, 7].map((item) => (

            <div
              key={item}
              className="bg-gradient-to-r from-cyan-600 to-purple-700 rounded-2xl p-10 hover:scale-105 transition"
            >

              <h2 className="text-2xl font-bold">
                Premium Video {item}
              </h2>

              <p className="mt-4">
                Exclusive content available for Premium Members.
              </p>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}