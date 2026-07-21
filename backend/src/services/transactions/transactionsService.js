import Transaction from "../../models/Transactions.js";
import { createTransactionSchema } from "../../schema/transactions/transactionSchema.js";
import Account from "../../models/Account.js";
import { createNotificationService } from "../notifications/notificationsService.js";

export const createTransactionService = async (transactionData) => {
  try {
    const validatedData = createTransactionSchema.parse(transactionData);

    switch (validatedData.type) {
      case "transfer": {
        const fromAccount = await Account.findOne({
          _id: validatedData.fromAccountId,
          userId: validatedData.userId,
        });
        const toAccount = await Account.findOne({
          _id: validatedData.toAccountId,
        });
        if (!fromAccount || !toAccount) {
          throw new Error("Account not found");
        }
        if (fromAccount._id.toString() === toAccount._id.toString()) {
          throw new Error("From and to account cannot be the same");
        }
        if (fromAccount.status !== "active" || toAccount.status !== "active") {
          throw new Error("Account is not active");
        }
        if (
          fromAccount.currency !== validatedData.currency ||
          toAccount.currency !== validatedData.currency
        ) {
          throw new Error("From and to account must have the same currency");
        }
        if (fromAccount.balance < validatedData.amount) {
          throw new Error("Insufficient balance");
        }
        fromAccount.balance -= validatedData.amount;
        toAccount.balance += validatedData.amount;
        await fromAccount.save();
        await toAccount.save();
        const transaction = await Transaction.create({
          userId: validatedData.userId,
          type: validatedData.type,
          amount: validatedData.amount,
          currency: validatedData.currency,
          fromAccountId: fromAccount._id,
          toAccountId: toAccount._id,
          status: "completed",
        });
        await createNotificationService(
          validatedData.userId,
          "success",
          "Transfer successful",
          `You have transferred ${validatedData.amount} ${validatedData.currency} to ${toAccount.accountNumber}`,
        );
        if (toAccount.userId.toString() !== validatedData.userId.toString()) {
          await createNotificationService(
            toAccount.userId,
            "success",
            "Transfer received",
            `You have received ${validatedData.amount} ${validatedData.currency} from ${fromAccount.accountNumber}`,
          );
        }
        return {
          success: true,
          message: "Transaction created successfully",
          transaction: transaction,
        };
      }
      case "deposit": {
        const toAccount = await Account.findOne({
          _id: validatedData.toAccountId,
          userId: validatedData.userId,
        });
        if (!toAccount) {
          throw new Error("Account not found");
        }
        if (toAccount.status !== "active") {
          throw new Error("Account is not active");
        }
        if (toAccount.currency !== validatedData.currency) {
          throw new Error("Account must have the same currency");
        }
        toAccount.balance += validatedData.amount;
        await toAccount.save();
        const transaction = await Transaction.create({
          userId: validatedData.userId,
          type: validatedData.type,
          amount: validatedData.amount,
          currency: validatedData.currency,
          toAccountId: toAccount._id,
          status: "completed",
        });
        await createNotificationService(
          validatedData.userId,
          "success",
          "Deposit successful",
          `You have deposited ${validatedData.amount} ${validatedData.currency} to ${toAccount.accountNumber}`,
        );
        return {
          success: true,
          message: "Transaction created successfully",
          transaction: transaction,
        };
      }
      case "withdraw": {
        const fromAccount = await Account.findOne({
          _id: validatedData.fromAccountId,
          userId: validatedData.userId,
        });
        if (!fromAccount) {
          throw new Error("Account not found");
        }
        if (fromAccount.status !== "active") {
          throw new Error("Account is not active");
        }
        if (fromAccount.currency !== validatedData.currency) {
          throw new Error("Account must have the same currency");
        }
        if (fromAccount.balance < validatedData.amount) {
          throw new Error("Insufficient balance");
        }
        fromAccount.balance -= validatedData.amount;
        await fromAccount.save();
        const transaction = await Transaction.create({
          userId: validatedData.userId,
          type: validatedData.type,
          amount: validatedData.amount,
          currency: validatedData.currency,
          fromAccountId: fromAccount._id,
          status: "completed",
        });
        await createNotificationService(
          validatedData.userId,
          "success",
          "Withdraw successful",
          `You have withdrawn ${validatedData.amount} ${validatedData.currency} from ${fromAccount.accountNumber}`,
        );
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
