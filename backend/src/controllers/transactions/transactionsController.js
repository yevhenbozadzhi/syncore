import {
  getAllTransactionsService,
  getTransactionByIdService,
  createTransactionService,
} from "../../services/transactions/transactionsService.js";

export const getTransactionsController = async (req, res) => {
  try {
    const userId = req.user.id;
    const transactions = await getAllTransactionsService(userId);
    if (!transactions.success) {
      return res.status(400).json({ message: transactions.message });
    }
    return res.status(200).json({
      message: transactions.message,
      transactions: transactions.transactions,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getTransactionByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const transaction = await getTransactionByIdService(id, userId);
    if (!transaction.success) {
      return res.status(400).json({ message: transaction.message });
    }
    return res.status(200).json({
      message: transaction.message,
      transaction: transaction.transaction,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const createTransactionController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { type, currency, amount, fromCardNumber, toCardNumber } = req.body;
    const result = await createTransactionService({
      userId,
      type,
      currency,
      amount,
      fromCardNumber,
      toCardNumber,
    });
    if (!result.success) {
      return res.status(400).json({ message: result.message });
    }
    return res.status(200).json({
      message: result.message,
      transaction: result.transaction,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
