"use client";

import CloudinaryUploader from "@/components/admin/CloudinaryUploader";

import { useState } from "react";

export default function UploadVideo() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [thumbnail, setThumbnail] = useState("");
    const [videoUrl, setVideoUrl] = useState("");
    const [category, setCategory] = useState("");
    const [premium, setPremium] = useState(false);

    async function uploadVideo() {

        if (!thumbnail || !videoUrl) {

            alert("Upload thumbnail and video first.");

            return;

        }

        const res = await fetch("/api/admin/upload", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({

                title,
                description,
                thumbnail,
                videoUrl,
                category,
                premium,

            }),

        });

        const data = await res.json();

        alert(data.message);

        if (data.success) {

            setTitle("");
            setDescription("");
            setCategory("");
            setPremium(false);

            setThumbnail("");
            setVideoUrl("");

        }

        // API call comes next
    }

    return (

        <div className="min-h-screen bg-black text-white flex justify-center py-12">

            <div className="bg-gray-900 rounded-2xl p-10 w-full max-w-2xl">

                <h1 className="text-4xl font-bold mb-8">
                    📤 Upload Video
                </h1>

                <div className="space-y-5">

                    <input
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full p-3 rounded bg-black"
                    />

                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full p-3 rounded bg-black"
                    />

                    <div>

                        <label className="block mb-2 font-semibold">
                            Thumbnail
                        </label>

                        <CloudinaryUploader
                            resourceType="image"
                            buttonText="Upload Thumbnail"
                            onUpload={(url) => setThumbnail(url)}
                        />

                        {thumbnail && (
                            <p className="text-green-400 mt-2">
                                ✅ Thumbnail Uploaded
                            </p>
                        )}

                    </div>

                    <div>

                        <label className="block mb-2 font-semibold">
                            Video
                        </label>

                        <CloudinaryUploader
                            resourceType="video"
                            buttonText="Upload Video"
                            onUpload={(url) => setVideoUrl(url)}
                        />

                        {videoUrl && (
                            <p className="text-green-400 mt-2">
                                ✅ Video Uploaded
                            </p>
                        )}

                    </div>

                    <input
                        placeholder="Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full p-3 rounded bg-black"
                    />

                    <label className="flex items-center gap-3">

                        <input
                            type="checkbox"
                            checked={premium}
                            onChange={(e) => setPremium(e.target.checked)}
                        />

                        Premium Video

                    </label>

                    <button

                        onClick={uploadVideo}

                        className="bg-cyan-500 w-full py-3 rounded-xl font-bold"

                    >

                        Upload Video

                    </button>

                </div>

            </div>

        </div>

    );

}