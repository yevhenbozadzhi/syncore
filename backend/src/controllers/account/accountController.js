import { createAccountService } from "../../services/account/accountService.js";
import { getAccountService } from "../../services/account/accountService.js";
import { getAllAccountsService } from "../../services/account/accountService.js";

export const createAccountController = async (req, res) => {
  try {
    const { id } = req.user;
    const { id: accountId } = req.params;
    const { type, currency } = req.body;
    const account = await createAccountService({
      userId: id,
      type,
      currency,
      accountId,
    });
    if (!account.success) {
      return res.status(400).json({ message: account.message });
    }
    return res
      .status(200)
      .json({ message: account.message, account: account.account });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAccountController = async (req, res) => {
  try {
    const { id } = req.params;
    const account = await getAccountService(id);
    if (!account.success) {
      return res.status(400).json({ message: account.message });
    }
    return res
      .status(200)
      .json({ message: account.message, account: account.account });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllAccountsController = async (req, res) => {
  try {
    const accounts = await getAllAccountsService(req.user.id);
    if (!accounts.success) {
      return res.status(400).json({ message: accounts.message });
    }
    return res
      .status(200)
      .json({ message: accounts.message, accounts: accounts.accounts });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
