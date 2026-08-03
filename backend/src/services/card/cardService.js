import { createCardSchema } from "../../schema/card/cardSchema.js";
import Card from "../../models/Cards.js";
import Account from "../../models/Account.js";
import Transaction from "../../models/Transactions.js";

export const createCardService = async (
  userId,
  accountId,
  type,
  dayLimit,
  currency,
) => {
  try {
    const validated = createCardSchema.parse({
      accountId,
      type,
      dayLimit,
      currency,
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
    const status = "active";
    const cvv = Array.from({ length: 3 }, () =>
      Math.floor(Math.random() * 10),
    ).join("");
    const card = await Card.create({
      userId,
      accountId: account._id,
      type: validated.type,
      dayLimit: validated.dayLimit,
      cardNumber,
      expirationDate,
      status,
      currency: validated.currency,
      balance: 0,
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

export const getCardTransactionsService = async (cardId, userId) => {
  try {
    const card = await Card.findOne({ _id: cardId, userId });
    if (!card) {
      return {
        success: false,
        message: "Card not found",
        transactions: null,
      };
    }
    const transactions = await Transaction.find({
      $or: [
        { fromCardNumber: card.cardNumber },
        { toCardNumber: card.cardNumber },
      ],
    });
    return {
      success: true,
      message: "Transactions fetched successfully",
      transactions: transactions,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      transactions: null,
    };
  }
};

export const deleteCardService = async (cardId) => {
  try {
    const card = await Card.findOneAndDelete({ _id: cardId });
    if (!card) {
      return {
        success: false,
        message: "Card not found",
      };
    }
    return {
      success: true,
      message: "Card deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};
