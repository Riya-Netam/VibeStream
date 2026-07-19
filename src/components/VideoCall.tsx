"use client";

import { useEffect, useRef, useState } from "react";
import socket from "@/lib/socket";
import { createPeerConnection } from "@/lib/peer";

export default function VideoCall({
    roomCode,
    isHost,
}: {
    roomCode: string;
    isHost: boolean;
}) {

    const localVideoRef = useRef<HTMLVideoElement>(null);
    const remoteVideoRef = useRef<HTMLVideoElement>(null);

    const peerRef = useRef<RTCPeerConnection | null>(null);
    const localStreamRef = useRef<MediaStream | null>(null);

    const [micOn, setMicOn] = useState(true);
    const [cameraOn, setCameraOn] = useState(true);

    useEffect(() => {

    console.log("VideoCall Mounted");
    console.log("Room Code =", roomCode);

    if (!roomCode) {
        console.log("Room code empty");
        return;
    }

    console.log("Calling startCall()");

    startCall();

    socket.on("offer", handleOffer);
    socket.on("answer", handleAnswer);
    socket.on("ice-candidate", handleIceCandidate);

    return () => {

        socket.off("offer", handleOffer);
        socket.off("answer", handleAnswer);
        socket.off("ice-candidate", handleIceCandidate);

    };

}, [roomCode]);

    async function startCall() {

        let stream: MediaStream;

        try {

            console.log("Available Devices:");

            const devices = await navigator.mediaDevices.enumerateDevices();
            console.table(devices);

            // Try normal camera first
            try {

                stream = await navigator.mediaDevices.getUserMedia({

                    video: true,
                    audio: false

                });

            }

            // If normal selection fails, try Integrated Camera manually
            catch {

                const cameras = devices.filter(
                    d => d.kind === "videoinput"
                );

                if (cameras.length === 0) {
                    throw new Error("No camera found");
                }

                stream = await navigator.mediaDevices.getUserMedia({

                    video: {
                        deviceId: {
                            exact: cameras[0].deviceId
                        }
                    },

                    audio: true

                });

            }

            console.log("Camera Started");

        }

        catch (err) {

            console.error("Camera Error:", err);
            return;

        }

        localStreamRef.current = stream;

        if (localVideoRef.current) {

            localVideoRef.current.srcObject = stream;

        }

        const peer = createPeerConnection();
        peerRef.current = peer;

        stream.getTracks().forEach(track => {

            peer.addTrack(track, stream);

        });

        peer.ontrack = (event) => {
            console.log("Remote stream received", event.streams);

            if (remoteVideoRef.current) {

                remoteVideoRef.current.srcObject = event.streams[0];

            }

        };

        peer.onicecandidate = (event) => {

            if (!event.candidate) return;
            console.log("ICE Candidate generated");

            socket.emit("ice-candidate", {

                roomCode,
                candidate: event.candidate

            });

        };

        if (isHost) {

            const offer = await peer.createOffer();

            console.log("Offer created");

            await peer.setLocalDescription(offer);

            socket.emit("offer", {

                roomCode,
                offer

            });

        }

    }

    async function handleOffer(data: any) {

        if (isHost) return;

        const peer = peerRef.current;

        if (!peer) return;

        console.log("offer received");


        await peer.setRemoteDescription(

            new RTCSessionDescription(
                data.offer
            )

        );

        const answer =
            await peer.createAnswer();
            console.log("Answer created");


        await peer.setLocalDescription(
            answer
        );

        socket.emit("answer", {

            roomCode,
            answer

        });

        console.log("Answer sent");


    }

    async function handleAnswer(data: any) {

        const peer = peerRef.current;

        if (!peer) return;
        console.log("Answer received");


        await peer.setRemoteDescription(

            new RTCSessionDescription(
                data.answer
            )

        );

    }

    async function handleIceCandidate(data: any) {
        console.log("ICE Candidate received");

        const peer = peerRef.current;

        if (!peer) return;

        try {

            await peer.addIceCandidate(

                new RTCIceCandidate(
                    data.candidate
                )

            );

        }

        catch (err) {

            console.log(err);

        }

    }

    return (

        <div className="mt-8">

            <h2 className="text-2xl font-bold mb-4">

                Video Call

            </h2>

            <div className="flex flex-wrap gap-8">

                <div>

                    <p className="mb-2 font-semibold">

                        You

                    </p>

                    <video

                        ref={localVideoRef}

                        autoPlay

                        muted

                        playsInline

                        className="w-80 h-56 rounded-xl border-2 border-cyan-500 bg-black"

                    />

                </div>

                <div>

                    <p className="mb-2 font-semibold">

                        Friend

                    </p>

                    <video

                        ref={remoteVideoRef}

                        autoPlay

                        playsInline

                        className="w-80 h-56 rounded-xl border-2 border-green-500 bg-black"

                    />

                </div>

            </div>

            <div className="flex gap-4 mt-6">

                <button

                    onClick={() => {

                        if (!localStreamRef.current) return;

                        const track =
                            localStreamRef.current
                                .getAudioTracks()[0];

                        if (!track) return;

                        track.enabled = !track.enabled;

                        setMicOn(track.enabled);

                    }}

                    className="bg-blue-600 px-5 py-2 rounded-lg"

                >

                    {micOn ? "🎤 Mute" : "🎤 Unmute"}

                </button>

                <button

                    onClick={() => {

                        if (!localStreamRef.current) return;

                        const track =
                            localStreamRef.current
                                .getVideoTracks()[0];

                        if (!track) return;

                        track.enabled = !track.enabled;

                        setCameraOn(track.enabled);

                    }}

                    className="bg-purple-600 px-5 py-2 rounded-lg"

                >

                    {cameraOn ? "📷 Camera Off" : "📷 Camera On"}

                </button>

                <button

                    onClick={async () => {

                        try {

                            const screen =
                                await navigator.mediaDevices.getDisplayMedia({

                                    video: true

                                });

                            const screenTrack =
                                screen.getVideoTracks()[0];

                            const sender =
                                peerRef.current
                                    ?.getSenders()
                                    .find(sender =>
                                        sender.track?.kind === "video"
                                    );

                            sender?.replaceTrack(screenTrack);

                            screenTrack.onended = () => {

                                const cameraTrack =
                                    localStreamRef.current
                                        ?.getVideoTracks()[0];

                                sender?.replaceTrack(cameraTrack || null);

                            };

                        }

                        catch (err) {

                            console.log(err);

                        }

                    }}

                    className="bg-orange-600 px-5 py-2 rounded-lg"

                >

                    🖥 Share Screen

                </button>

                <button

                    onClick={() => {

                        peerRef.current?.close();

                        localStreamRef.current
                            ?.getTracks()
                            .forEach(track => track.stop());

                        if (localVideoRef.current)
                            localVideoRef.current.srcObject = null;

                        if (remoteVideoRef.current)
                            remoteVideoRef.current.srcObject = null;

                    }}

                    className="bg-red-600 px-5 py-2 rounded-lg"

                >

                    🚪 Leave Call

                </button>

            </div>

        </div>

    )
}