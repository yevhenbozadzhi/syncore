import { createAccountSchema } from "../../schema/account/accountSchema.js";
import Account from "../../models/Account.js";
export const createAccountService = async (data) => {
  try {
    const validatedData = createAccountSchema.parse(data);
    const account = await Account.create({
      userId: data.userId,
      type: validatedData.type,
      currency: validatedData.currency,
      balance: validatedData.balance,
      accountNumber:
        validatedData.currency +
        Math.floor(1000000000 + Math.random() * 9000000000),
    });
    const existingAccount = await Account.findOne({
      accountNumber: account.accountNumber,
    });
    if (existingAccount) {
      throw new Error("Account already exists");
    }
    return {
      success: true,
      message: "Account created successfully",
      userId: account.userId,
      accountNumber: account.accountNumber,
      balance: account.balance,
    };
  } catch (error) {
    throw new Error(error);
  }
};

export const getAccountService = async (id) => {
  try {
    const account = await Account.findOne({ _id: id });
    if (!account) {
      throw new Error("Account not found");
    }
    return {
      success: true,
      message: "Account fetched successfully",
      account,
    };
  } catch (error) {
    throw new Error(error);
  }
};

export const getAllAccountsService = async () => {
  try {
    const accounts = await Account.find();
    return {
      success: true,
      message: "Accounts fetched successfully",
      accounts,
    };
  } catch (error) {
    throw new Error(error);
  }
};
