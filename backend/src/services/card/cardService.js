import { createCardSchema } from "../../schema/card/cardSchema.js";
import Card from "../../models/Cards.js";
import Account from "../../models/Account.js";

export const createCardService = async (
  userId,
  accountId,
  type,
  holderName,
  holderEmail,
  holderPhone,
  dayLimit,
) => {
  try {
    const validated = createCardSchema.parse({
      accountId,
      type,
      dayLimit,
    });
    const account = await Account.findOne({ _id: validated.accountId, userId });
    if (!account) {
      throw new Error("Account not found");
    }
    const cardNumber = Array.from({ length: 16 }, () =>
      Math.floor(Math.random() * 10),
    ).join("");
    const expirationDate = new Date(
      new Date().setFullYear(new Date().getFullYear() + 5),
    );
    const cvv = Math.random().toString(36).substring(2, 15);
    const status = "active";
    const card = await Card.create({
      userId,
      accountId: account._id,
      type: validated.type,
      dayLimit: validated.dayLimit,
      cardNumber,
      expirationDate,
      status,
      cvv,
    });
    return {
      success: true,
      message: "Card created successfully",
      card: card,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      card: null,
    };
  }
};

export const getCardService = async (userId) => {
  try {
    const card = await Card.find({ userId });
    return {
      success: true,
      message: "Card fetched successfully",
      card: card,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      card: null,
    };
  }
};

export const updateCardService = async (cardId, userId) => {
  try {
    const card = await Card.findOneAndUpdate(
      { _id: cardId, userId },
      { status: "blocked" },
      { new: true },
    );
    if (!card) {
      throw new Error("Card not found");
    }
    return {
      success: true,
      message: "Card updated successfully",
      card: card,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      card: null,
    };
  }
};
