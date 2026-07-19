import mongoose, { Schema } from "mongoose";

const videoSchema = new Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    videoUrl: {
        type: String,
        required: true
    },

    thumbnail: {
        type: String
    },

    category: {
        type: String,
        default: "General"
    },

    premium: {
        type: Boolean,
        default: false
    },

    duration: {
        type: Number
    }

},
    {
        timestamps: true
    }
)

export default mongoose.models.Video ||
    mongoose.model(
        "Video",
        videoSchema
    );