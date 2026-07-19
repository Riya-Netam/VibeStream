import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    // Subscription Plan
    plan: {
      type: String,
      enum: ["Free", "Bronze", "Silver", "Gold"],
      default: "Free",
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    },

    theme: {
      type: String,
      default: "dark",
    },

    // Downloads Today
    downloadCount: {
      type: Number,
      default: 0,
    },

    // Date when downloadCount was last updated
    lastDownloadDate: {
      type: Date,
      default: null,
    },

    // Download History
    downloads: [
      {
        title: {
          type: String,
        },

        videoUrl: {
          type: String,
        },

        downloadDate: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.User ||
  mongoose.model("User", UserSchema);