import {
  createCardService,
  getCardService,
  updateCardService,
  getCardTransactionsService,
  deleteCardService,
} from "../../services/card/cardService.js";

export const createCardController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { accountId, type, dayLimit, currency } = req.body;
    const card = await createCardService(
      userId,
      accountId,
      type,
      dayLimit,
      currency,
    );
    if (!card.success) {
      return res.status(400).json({
        success: false,
        message: card.message,
      });
    }
    res.status(201).json({
      success: true,
      message: "Card created successfully",
      card: card.card,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCardController = async (req, res) => {
  try {
    const userId = req.user.id;
    const card = await getCardService(userId);
    if (!card.success) {
      return res.status(400).json({
        success: false,
        message: card.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Card fetched successfully",
      card: card.card,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateCardController = async (req, res) => {
  try {
    const cardId = req.params.cardId;
    const userId = req.user.id;
    const card = await updateCardService(cardId, userId);
    if (!card.success) {
      return res.status(400).json({
        success: false,
        message: card.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Card updated successfully",
      card: card.card,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCardTransactionsController = async (req, res) => {
  try {
    const cardId = req.params.cardId;
    const userId = req.user.id;
    const transactions = await getCardTransactionsService(cardId, userId);
    if (!transactions.success) {
      return res.status(400).json({
        success: false,
        message: transactions.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Transactions fetched successfully",
      transactions: transactions.transactions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteCardController = async (req, res) => {
  try {
    const cardId = req.params.cardId;
    const card = await deleteCardService(cardId);
    if (!card.success) {
      return res.status(400).json({
        success: false,
        message: card.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Card deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
