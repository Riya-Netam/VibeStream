"use client";

import { useRouter } from "next/navigation";
import SubscriptionModal from "@/components/SubscriptionModal";
import socket from "@/lib/socket";
import { useSession } from "next-auth/react";
import { useRef, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import VideoCall from "@/components/VideoCall";




import Link from "next/link";

export default function CustomPlayer({
    videoUrl,
    title,
    nextVideoId,
}: {
    videoUrl: string;
    title: string;
    nextVideoId?: string;
}) {

    const router = useRouter();

    const videoRef = useRef<HTMLVideoElement>(null);

    const remoteVideoRef = useRef<HTMLVideoElement>(null);


    const { data: session } = useSession();
    const searchParams = useSearchParams();

    const [showSubscription, setShowSubscription] = useState(false);
    const [processing, setProcessing] = useState(false);

    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [loading, setLoading] = useState(true);

    const [roomCode, setRoomCode] = useState("");
    const [inviteLink, setInviteLink] = useState("");
    const [isHost, setIsHost] = useState(false);

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState<any[]>([]);

    const [hostEmail, setHostEmail] = useState("");

    const [participants, setParticipants] = useState<any[]>([]);
    const [reaction, setReaction] = useState("");



    useEffect(() => {

        if (
            !roomCode ||
            !session?.user?.email
        ) return;

        const setupRoom = async () => {

            const response =
                await fetch(

                    "/api/watchparty",

                    {

                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({

                            roomCode,
                            host: session?.user?.email || "",
                            participant: session?.user?.email || ""

                        })

                    }

                );

            const data =
                await response.json();

            setIsHost(

                data.room?.host ===
                session?.user?.email

            );

            socket.emit(

                "join-room",

                {

                    roomCode,
                    username:
                        session?.user?.name || "User"

                }

            );

        };

        setupRoom();

        socket.on(

            "receive-message",

            (data) => {

                setMessages((prev) => {

                    const exists =
                        prev.some(
                            (msg) =>

                                msg.username === data.username &&
                                msg.message === data.message
                        );

                    if (exists) {
                        return prev;
                    }

                    return [
                        ...prev,
                        data
                    ];

                });

            }

        );
        return () => {

            socket.off(
                "receive-sync"
            );

        };

    }, [
        roomCode,
        session
    ]);

    useEffect(() => {

        if (!roomCode) return;

        const interval =
            setInterval(

                async () => {

                    const response =
                        await fetch(

                            `/api/watchparty?roomCode=${roomCode}`

                        );

                    const data =
                        await response.json();

                    setParticipants(
                        data.room?.participants || []
                    );
                    setHostEmail(
                        data.room?.host || ""
                    );
                    if (
                        data.room &&
                        videoRef.current
                    ) {

                        if (
                            data.room.playing &&
                            videoRef.current.paused
                        ) {

                            videoRef.current.play();

                        }

                        if (
                            !data.room.playing &&
                            !videoRef.current.paused
                        ) {

                            videoRef.current.pause();

                        }

                    }

                },
                2000
            );

        return () => clearInterval(
            interval
        );

    }, [roomCode]);

    useEffect(() => {

        if (
            !roomCode ||
            typeof window === "undefined"
        ) return;

        const currentUrl =
            window.location.href.split("?")[0];

        setInviteLink(

            `${currentUrl}?room=${roomCode}`

        );

    }, [roomCode]);

    useEffect(() => {

        const room =

            searchParams.get(
                "room"
            );

        if (room) {

            setRoomCode(
                room
            );

        }

    }, [searchParams]);

    useEffect(() => {

        if (!roomCode) return;

        const handleUserJoined = (data: any) => {

            setMessages((prev) => {

                const exists =
                    prev.some(
                        (msg) =>

                            msg.username === "System" &&
                            msg.message ===
                            `${data.username} joined the room`
                    );

                if (exists) {
                    return prev;
                }

                return [

                    ...prev,

                    {
                        username: "System",
                        message:
                            `${data.username} joined the room`
                    }

                ];

            });

        };

        socket.on(
            "user-joined",
            handleUserJoined
        );

        return () => {

            socket.off(
                "user-joined",
                handleUserJoined
            );

        };

    }, [roomCode]);

    useEffect(() => {

        socket.on(

            "receive-message",

            (data) => {

                setMessages(
                    (prev) => [
                        ...prev,
                        data
                    ]
                );

            }

        );

        return () => {

            socket.off(
                "receive-message"
            );

        };

    }, []);



    const playPause = async () => {

        if (
            !videoRef.current ||
            !isHost
        ) return;

        if (playing) {

            videoRef.current.pause();

        } else {

            videoRef.current.play();

        }

        if (roomCode) {

            socket.emit(

                "video-sync",

                {

                    roomCode,
                    playing: !playing,
                    currentTime:
                        videoRef.current.currentTime

                }

            );

            await fetch(

                "/api/watchparty",

                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        roomCode,
                        playing: !playing,
                        currentTime:
                            videoRef.current.currentTime

                    })

                }

            );

        }

    };

    useEffect(() => {

        if (!roomCode) return;

        const loadMessages = async () => {

            const response =
                await fetch(

                    `/api/chat?roomCode=${roomCode}`

                );

            const data =
                await response.json();

            setMessages((prev) => {

                const dbMessages =
                    data.messages || [];

                const systemMessages =
                    prev.filter(
                        (msg) =>
                            msg.username === "System"
                    );

                return [
                    ...systemMessages,
                    ...dbMessages
                ];

            });

        };

        loadMessages();

        const interval =
            setInterval(
                loadMessages,
                5000
            );

        return () => clearInterval(
            interval
        );

    }, [roomCode]);

    const forward = () => {

        if (
            !videoRef.current ||
            !isHost
        ) return;

        videoRef.current.currentTime += 10;

    };

    const backward = () => {

        if (
            !videoRef.current ||
            !isHost
        ) return;

        videoRef.current.currentTime -= 10;

    };

    const fullscreen = () => {

        if (videoRef.current) {

            videoRef.current.requestFullscreen();

        }

    };

    const changeVolume = (e: any) => {

        const value = e.target.value;

        setVolume(value);

        if (videoRef.current) {

            videoRef.current.volume = value;

        }

    };

    const downloadVideo = async () => {

        const response =
            await fetch(

                "/api/download",

                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        email:
                            session?.user?.email,

                        title,
                        videoUrl

                    })

                }

            );

        const data =
            await response.json();

        if (data.success) {

            const a =
                document.createElement("a");

            a.href = videoUrl;
            a.download = title + ".mp4";

            document.body.appendChild(a);

            a.click();

            document.body.removeChild(a);

        }

        alert(data.message);

    };

    const sendMessage = async () => {

        if (
            !message.trim() ||
            !session?.user?.name
        ) return;

        const chatData = {

            roomCode,
            username:
                session.user.name,
            message

        };

        socket.emit(
            "send-message",
            chatData
        );

        await fetch(

            "/api/chat",

            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(
                    chatData
                )

            }

        );

        setMessage("");

    };

    const sendReaction = async (
        emoji: string
    ) => {

        if (
            !session?.user?.name
        ) return;

        const reactionData = {

            roomCode,
            username: "Reaction",
            message:
                `${emoji} ${session.user.name} reacted`

        };

        socket.emit(
            "send-message",
            reactionData
        );

        await fetch(

            "/api/chat",

            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(
                    reactionData
                )

            }

        );

    };

    const copyInvite = () => {

        navigator.clipboard.writeText(
            inviteLink
        );

        alert(
            "Invite link copied!"
        );

    };

    const createRoom = () => {

        const code = Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase();

        setRoomCode(code);

        const url =
            `${window.location.origin}${window.location.pathname}?room=${code}`;

        setInviteLink(url);

        navigator.clipboard.writeText(url);

        alert("🎉 Room created!\nInvite link copied.");
    };

    const joinRoom = () => {

        if (!roomCode.trim()) {

            alert("Enter a Room Code");

            return;

        }

        window.location.href =
            `${window.location.pathname}?room=${roomCode}`;

    };



    return (

        <div className="w-full max-w-6xl mx-auto">

            <div className="bg-gray-900 rounded-xl p-6 mb-6">

                <h2 className="text-2xl font-bold mb-5 text-red-500">
                    THIS IS MY WATCH PARTY
                </h2>

                <div className="flex flex-wrap gap-4">

                    <button
                        onClick={createRoom}
                        className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-bold"
                    >
                        🎉 Create Room
                    </button>

                    <input
                        value={roomCode}
                        onChange={(e) => setRoomCode(e.target.value)}
                        placeholder="Enter Room Code"
                        className="bg-black px-4 py-3 rounded-xl flex-1"
                    />

                    <button
                        onClick={joinRoom}
                        className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl font-bold"
                    >
                        🚪 Join Room
                    </button>

                </div>

                {roomCode && (

                    <div className="mt-6">

                        <p className="text-cyan-400 font-bold">
                            Room Code:
                        </p>

                        <p className="mt-1">
                            {roomCode}
                        </p>

                        <button
                            onClick={copyInvite}
                            className="mt-4 bg-purple-600 px-5 py-2 rounded-xl"
                        >
                            📋 Copy Invite
                        </button>

                    </div>

                )}

            </div>

            <div
                className="
relative
aspect-video
rounded-2xl
overflow-hidden
bg-black
"
            >

                {loading && (

                    <div
                        className="
absolute
inset-0
flex
items-center
justify-center
bg-black
text-white
z-30
"
                    >

                        Loading...

                    </div>

                )}

                <div
                    className="
absolute
left-0
top-0
w-1/2
h-full
z-20
"
                    onDoubleClick={backward}
                />

                <div
                    className="
absolute
right-0
top-0
w-1/2
h-full
z-20
"
                    onDoubleClick={forward}
                />




                <video
                    ref={videoRef}

                    onClick={() => {
                        if (isHost) {
                            playPause();
                        }
                    }}
                    className="
w-full
h-full
object-contain
"
                    playsInline
                    preload="auto"
                    onLoadedMetadata={() => {

                        if (videoRef.current) {

                            setDuration(
                                videoRef.current.duration
                            );

                            setLoading(false);

                        }

                    }}
                    onTimeUpdate={() => {

                        setCurrentTime(
                            videoRef.current?.currentTime || 0
                        );

                    }}
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onEnded={() => {

                        if (nextVideoId) {

                            router.push(`/player/${nextVideoId}`);

                        }

                    }}
                >

                    <source
                        src={videoUrl}
                        type="video/mp4"
                    />

                </video>

            </div>


            <div
                className="
bg-gray-900
rounded-xl
p-4
mt-4
flex
flex-wrap
items-center
justify-center
gap-4
"
            >

                <input
                    placeholder="Room Code"
                    value={roomCode}
                    onChange={(e) =>
                        setRoomCode(
                            e.target.value
                        )
                    }
                    className="
bg-black
p-2
rounded
"
                />

                <button
                    onClick={playPause}
                    disabled={!isHost}
                    className="
bg-cyan-500
px-4
py-2
rounded-lg
disabled:bg-gray-700
"
                >
                    {playing ? "Pause" : "Play"}
                </button>

                <button
                    onClick={backward}
                    className="bg-gray-700 px-4 py-2 rounded-lg"
                >
                    -10s
                </button>

                <button
                    onClick={forward}
                    className="bg-gray-700 px-4 py-2 rounded-lg"
                >
                    +10s
                </button>

                <button
                    onClick={fullscreen}
                    className="bg-gray-700 px-4 py-2 rounded-lg"
                >
                    Fullscreen
                </button>

                <button
                    onClick={downloadVideo}
                    className="bg-green-600 px-4 py-2 rounded-lg"
                >
                    Download
                </button>

                <button
                    onClick={() => {

                        if (nextVideoId) {

                            router.push(`/player/${nextVideoId}`);

                        }

                    }}
                    disabled={!nextVideoId}
                    className="
bg-pink-600
px-4
py-2
rounded-lg
disabled:bg-gray-700
"
                >

                    ⏭ Next Video

                </button>

                <button
                    onClick={() => setShowSubscription(true)}
                    className="bg-yellow-500 px-4 py-2 rounded-lg"
                >
                    👑 Upgrade
                </button>

                <button
                    onClick={copyInvite}
                    disabled={!roomCode}
                    className="
bg-purple-600
px-4
py-2
rounded-lg
disabled:bg-gray-700
"
                >

                    Share Invite

                </button>

                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={changeVolume}
                />

                <p>
                    {Math.floor(currentTime)}
                    /
                    {Math.floor(duration)}
                    sec
                </p>

            </div>

            <div
                className="
bg-gray-900
rounded-xl
p-4
mt-6
"
            >

                <h2
                    className="
text-xl
font-bold
mb-4
"
                >

                    Watch Party Chat

                </h2>

                <div
                    className="
h-60
overflow-y-auto
bg-black
p-3
rounded
mb-4
"
                >

                    {messages.map(
                        (msg, index) => (

                            <div
                                key={index}
                                className="mb-2"
                            >

                                <span
                                    className="
font-bold
text-cyan-400
"
                                >

                                    {msg.username}

                                </span>

                                :

                                {" "}

                                {msg.message}

                            </div>

                        )
                    )}

                </div>

                <div
                    className="
flex
justify-center
gap-4
mb-4
"
                >

                    <button
                        onClick={() => sendReaction("❤️")}
                        className="text-2xl"
                    >
                        ❤️
                    </button>

                    <button
                        onClick={() => sendReaction("😂")}
                        className="text-2xl"
                    >
                        😂
                    </button>

                    <button
                        onClick={() => sendReaction("🔥")}
                        className="text-2xl"
                    >
                        🔥
                    </button>

                    <button
                        onClick={() => sendReaction("👍")}
                        className="text-2xl"
                    >
                        👍
                    </button>

                </div>

                <div
                    className="
flex
gap-2
"
                >

                    <input
                        value={message}
                        onChange={(e) =>
                            setMessage(
                                e.target.value
                            )
                        }
                        placeholder="Type message..."
                        className="
flex-1
bg-black
p-3
rounded
"
                    />

                    <button
                        onClick={sendMessage}
                        className="
bg-cyan-500
px-4
rounded
"
                    >

                        Send

                    </button>

                </div>

            </div>

            <div
                className="
bg-gray-900
rounded-xl
p-4
mt-6
"
            >

                <h2
                    className="
text-xl
font-bold
mb-4
"
                >

                    Participants

                </h2>

                {participants.map(
                    (user, index) => (

                        <div
                            key={index}
                            className="
mb-2
flex
items-center
justify-between
"
                        >

                            <span>

                                👤 {user}

                            </span>

                            {user === hostEmail && (

                                <span
                                    className="
text-yellow-400
font-bold
"
                                >

                                    👑 Host

                                </span>

                            )}

                        </div>

                    )
                )}

            </div>

            <SubscriptionModal
                open={showSubscription}
                onClose={() => setShowSubscription(false)}
                onSelect={async (plan) => {

                    setProcessing(true);

                    setTimeout(async () => {

                        const res = await fetch("/api/upgrade-plan", {

                            method: "POST",

                            headers: {
                                "Content-Type": "application/json",
                            },

                            body: JSON.stringify({

                                email: session?.user?.email,
                                plan

                            })

                        });

                        const data = await res.json();

                        setProcessing(false);
                        setShowSubscription(false);

                        alert(data.message);

                        location.reload();

                    }, 2500);

                }}
            />

            {
                processing && (

                    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

                        <div className="bg-gray-900 rounded-xl p-10">

                            <div className="animate-spin h-12 w-12 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto"></div>

                            <p className="mt-5 text-xl">
                                Processing Payment...
                            </p>

                        </div>

                    </div>

                )
            }

        </div>

    );

}