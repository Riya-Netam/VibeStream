"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function Comments({
    videoId,
}: {
    videoId: string;
}) {

    const { data: session } = useSession();

    const [comments, setComments] = useState<any[]>([]);
    const [text, setText] = useState("");



    async function loadComments() {

        const res = await fetch(
            `/api/comments?videoId=${videoId}`
        );

        const data = await res.json();

        setComments(data);

    }

    useEffect(() => {

        loadComments();

    }, []);

    async function postComment() {

        if (!text.trim()) return;

        const res = await fetch("/api/comments", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({

                videoId,

                username:
                    session?.user?.name || "Anonymous",

                email:
                    session?.user?.email || "",

                comment: text,

            }),

        });

        const data = await res.json();

        if (data.success) {

            setText("");

            loadComments();

        } else {

            alert(data.message);

        }

    }

    async function deleteComment(id: string) {

        const res = await fetch("/api/comments", {

            method: "DELETE",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({

                id,

                email: session?.user?.email,

            }),

        });

        const data = await res.json();

        if (data.success) {

            loadComments();

        } else {

            alert(data.message);

        }

    }

    async function reactToComment(
        id: string,
        action: "like" | "dislike" | "report"
    ) {

        await fetch("/api/comments", {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                id,
                action,
            }),

        });

        loadComments();

    }



    return (

        <div className="w-full mt-10 bg-gray-900 rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-6">
                💬 Comments
            </h2>

            <div className="flex gap-3">

                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Write a comment..."
                    className="flex-1 bg-black p-3 rounded-lg"
                />

                <button
                    onClick={postComment}
                    className="bg-cyan-500 px-5 rounded-lg"
                >
                    Post
                </button>

            </div>

            <div className="mt-8 space-y-5">

                {comments.map((c) => (

                    <div
                        key={c._id}
                        className="bg-black rounded-lg p-4"
                    >

                        <h3 className="font-bold text-cyan-400">
                            {c.username}
                        </h3>

                        <p className="mt-2">
                            {c.comment}
                        </p>



                        <div className="flex gap-6 mt-4">

                            <button
                                onClick={() => reactToComment(c._id, "like")}
                                className="text-green-400"
                            >
                                👍 {c.likes}
                            </button>

                            <button
                                onClick={() => reactToComment(c._id, "dislike")}
                                className="text-red-400"
                            >
                                👎 {c.dislikes}
                            </button>

                            <button
                                onClick={() => reactToComment(c._id, "report")}
                                className="text-yellow-400"
                            >
                                🚩 Report
                            </button>

                            {session?.user?.email === c.email && (

                                <button
                                    onClick={() => deleteComment(c._id)}
                                    className="text-red-500 mt-2 ml-4"
                                >
                                    🗑 Delete
                                </button>

                            )}

                        </div>

                        <p className="text-gray-500 text-sm mt-2">

                            {new Date(
                                c.createdAt
                            ).toLocaleString()}

                        </p>

                    </div>

                ))}

            </div>

        </div>

    );

}