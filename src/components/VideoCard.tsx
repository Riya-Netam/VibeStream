"use client";

import Link from "next/link";

interface Props {
  id: string;
  title: string;
  thumbnail: string;
}

export default function VideoCard({
  id,
  title,
  thumbnail,
}: Props) {
  return (
    <Link href={`/player/${id}`}>
      <div className="cursor-pointer hover:scale-105 duration-300">

        <img
          src={thumbnail}
          alt={title}
          className="rounded-xl w-full h-48 object-cover"
        />

        <h2 className="text-white mt-3 font-semibold">
          {title}
        </h2>

      </div>
    </Link>
  );
}