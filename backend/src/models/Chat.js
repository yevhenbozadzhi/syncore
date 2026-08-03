import mongoose from "mongoose";

const participantSchema = new mongoose.Schema(
  {
    person: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "participants.personModel",
    },
    personModel: {
      type: String,
      required: true,
      enum: ["User", "Admin"],
    },
  },
  { _id: false },
);

const chatSchema = new mongoose.Schema(
  {
    participants: {
      type: [participantSchema],
      validate: {
        validator: (v) => Array.isArray(v) && v.length >= 2,
        message: "Chat must have at least 2 participants",
      },
    },
    messages: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "Message",
      default: [],
    },
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

export const Chat = mongoose.model("Chat", chatSchema);
