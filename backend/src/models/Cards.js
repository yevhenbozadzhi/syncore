import mongoose from "mongoose";
export const cardSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    accountId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true,
    },
    cardNumber: {
      type: String,
      required: true,
      unique: true,
    },
    expirationDate: {
      type: Date,
      required: true,
    },
    cvv: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 3,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
    },
    type: {
      type: String,
      enum: ["debit", "credit"],
      required: true,
    },
    dayLimit: {
      type: Number,
      required: true,
    },
    balance: {
      type: Number,
      default: 0,
    },
    currency: {
      type: String,
      enum: ["USD", "EUR"],
      default: "USD",
    },
  },
  { timestamps: true },
);

const Card = mongoose.model("Card", cardSchema);
export default Card;
