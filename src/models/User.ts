import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema({

    username: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    plan: {
        type: String,
        enum: [
            "Free",
            "Bronze",
            "Silver",
            "Gold"
        ],
        default: "Free"
    },

    theme: {
        type: String,
        default: "dark"
    },

    downloadCount: {
        type: Number,
        default: 0
    },

    lastDownloadDate: {
        type: Date
    }

},
    {
        timestamps: true
    }
);

export default mongoose.models.User ||
    mongoose.model(
        "User",
        UserSchema
    );