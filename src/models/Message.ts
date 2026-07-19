import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({

    roomCode: {
        type: String,
        required: true
    },

    username: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    }

},
    {
        timestamps: true
    }
);

export default mongoose.models.Message ||
    mongoose.model(
        "Message",
        MessageSchema
    );