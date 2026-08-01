import Transaction from "../../models/Transactions.js";
import { createTransactionSchema } from "../../schema/transactions/transactionSchema.js";
import Account from "../../models/Account.js";
import { createNotificationService } from "../notifications/notificationsService.js";
import { sendTransactionToSocket } from "./socketTransactions.js";
import Card from "../../models/Cards.js";

export const createTransactionService = async (transactionData) => {
  try {
    const validatedData = createTransactionSchema.parse(transactionData);

    switch (validatedData.type) {
      case "transfer": {
        const fromCard = await Card.findOne({
          cardNumber: validatedData.fromCardNumber,
          userId: validatedData.userId,
        });
        if (!fromCard) {
          throw new Error("Card not found");
        }
        const toCard = await Card.findOne({
          cardNumber: validatedData.toCardNumber,
        });
        if (!toCard) {
          throw new Error("Card not found");
        }
        if (fromCard.cardNumber === toCard.cardNumber) {
          throw new Error("Cannot transfer to the same card");
        }
        if (fromCard.status !== "active" || toCard.status !== "active") {
          throw new Error("Card is not active");
        }
        if (
          fromCard.currency !== toCard.currency ||
          fromCard.currency !== validatedData.currency
        ) {
          throw new Error("Cards must have the same currency");
        }
        if (fromCard.balance < validatedData.amount) {
          throw new Error("Insufficient balance");
        }
        fromCard.balance -= validatedData.amount;
        toCard.balance += validatedData.amount;
        await fromCard.save();
        await toCard.save();
        const transaction = await Transaction.create({
          userId: validatedData.userId,
          type: validatedData.type,
          amount: validatedData.amount,
          currency: validatedData.currency,
          fromCardNumber: fromCard.cardNumber,
          toCardNumber: toCard.cardNumber,
          status: "completed",
        });
        await createNotificationService(
          validatedData.userId,
          "success",
          "Transfer successful",
          `You have transferred ${validatedData.amount} ${validatedData.currency} to ${toCard.cardNumber}`,
        );
        if (toCard.userId.toString() !== validatedData.userId.toString()) {
          await createNotificationService(
            toCard.userId,
            "success",
            "Transfer received",
            `You have received ${validatedData.amount} ${validatedData.currency} from ${fromCard.cardNumber}`,
          );
        }
        sendTransactionToSocket({
          toUserId: toCard.userId,
          fromUserId: validatedData.userId,
          transaction: transaction,
        });
        return {
          success: true,
          message: "Transaction created successfully",
          transaction: transaction,
        };
      }
      case "deposit": {
        const toCard = await Card.findOne({
          cardNumber: validatedData.toCardNumber,
          userId: validatedData.userId,
        });
        if (!toCard) {
          throw new Error("Card not found");
        }
        if (toCard.status !== "active") {
          throw new Error("Card is not active");
        }
        if (toCard.currency !== validatedData.currency) {
          throw new Error("Card must have the same currency");
        }
        toCard.balance += validatedData.amount;
        await toCard.save();
        const transaction = await Transaction.create({
          userId: validatedData.userId,
          type: validatedData.type,
          amount: validatedData.amount,
          currency: validatedData.currency,
          toCardNumber: toCard.cardNumber,
          status: "completed",
        });
        await createNotificationService(
          validatedData.userId,
          "success",
          "Deposit successful",
          `You have deposited ${validatedData.amount} ${validatedData.currency} to ${toCard.cardNumber}`,
        );
        return {
          success: true,
          message: "Transaction created successfully",
          transaction: transaction,
        };
      }
      case "withdraw": {
        const fromCard = await Card.findOne({
          cardNumber: validatedData.fromCardNumber,
          userId: validatedData.userId,
        });
        if (!fromCard) {
          throw new Error("Card not found");
        }
        if (fromCard.status !== "active") {
          throw new Error("Card is not active");
        }
        if (fromCard.currency !== validatedData.currency) {
          throw new Error("Card must have the same currency");
        }
        if (fromCard.balance < validatedData.amount) {
          throw new Error("Insufficient balance");
        }
        fromCard.balance -= validatedData.amount;
        await fromCard.save();
        const transaction = await Transaction.create({
          userId: validatedData.userId,
          type: validatedData.type,
          amount: validatedData.amount,
          currency: validatedData.currency,
          fromCardNumber: fromCard.cardNumber,
          status: "completed",
        });
        await createNotificationService(
          validatedData.userId,
          "success",
          "Withdraw successful",
          `You have withdrawn ${validatedData.amount} ${validatedData.currency} from ${fromCard.cardNumber}`,
        );
        sendTransactionToSocket({
          toUserId: validatedData.userId,
          fromUserId: fromCard.userId,
          transaction: transaction,
        });
        return {
          success: true,
          message: "Transaction created successfully",
          transaction: transaction,
        };
      }
      default:
        throw new Error("Invalid transaction type");
    }
  } catch (error) {
    console.error(error);
    return { success: false, message: error.message };
  }
};

export const getTransactionByIdService = async (id, userId) => {
  try {
    const transaction = await Transaction.findById(id);
    if (!transaction) {
      throw new Error("Transaction not found");
    }
    if (transaction.userId.toString() !== userId.toString()) {
      throw new Error("You are not authorized to access this transaction");
    }
    return {
      success: true,
      message: "Transaction found successfully",
      transaction: transaction,
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const getAllTransactionsService = async (userId) => {
  try {
    const transactions = await Transaction.find({ userId: userId });
    return {
      success: true,
      message: "Transactions found successfully",
      transactions: transactions,
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
