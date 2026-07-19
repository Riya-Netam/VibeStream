import { Server } from "socket.io";
import { Socket } from "socket.io";

let io: Server | null = null;

export async function GET() {

    if (!io) {

        console.log("Socket server started");

        io = new Server({
            path: "/api/socket",
        });

        io.on("connection", (socket: Socket) => {

            console.log("User connected:", socket.id);

            // ======================
            // Join Room
            // ======================

            socket.on("join-room", (data: any) => {

                console.log("Join event:", data);

                socket.join(data.roomCode);

                if (!io) return;

                io.to(data.roomCode).emit("user-joined", {
                    username: data.username,
                });

                console.log(`${data.username} joined ${data.roomCode}`);
            });

            // ======================
            // Video Sync
            // ======================

            socket.on("video-sync", (data: any) => {

                socket.to(data.roomCode).emit("receive-sync", data);

            });

            // ======================
            // WebRTC Offer
            // ======================

            socket.on("offer", (data: any) => {

                socket.to(data.roomCode).emit("offer", {
                    offer: data.offer,
                });

            });

            // ======================
            // WebRTC Answer
            // ======================

            socket.on("answer", (data: any) => {

                socket.to(data.roomCode).emit("answer", {
                    answer: data.answer,
                });

            });

            // ======================
            // ICE Candidate
            // ======================

            socket.on("ice-candidate", (data: any) => {

                socket.to(data.roomCode).emit("ice-candidate", {
                    candidate: data.candidate,
                });

            });

            // ======================
            // Chat
            // ======================

            socket.on("send-message", (data: any) => {

                if (!io) return;

                io.to(data.roomCode).emit("receive-message", {
                    username: data.username,
                    message: data.message,
                    roomCode: data.roomCode,
                });

            });

            socket.on("disconnect", () => {

                console.log("User disconnected");

            });

        });

    }

    return Response.json({
        success: true,
    });

}