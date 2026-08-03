import { createAccountSchema } from "../../schema/account/accountSchema.js";
import Account from "../../models/Account.js";
export const createAccountService = async (data) => {
  try {
    const validatedData = createAccountSchema.parse(data);
    const existingAccount = await Account.findOne({
      userId: data.userId,
      type: validatedData.type,
      currency: validatedData.currency,
    });
    if (existingAccount) {
      throw new Error("Account already exists");
    }

    const account = await Account.create({
      userId: data.userId,
      type: validatedData.type,
      currency: validatedData.currency,
      balance: validatedData.balance ?? 0,
      accountNumber:
        validatedData.currency +
        Math.floor(1000000000 + Math.random() * 9000000000),
    });
    return {
      success: true,
      message: "Account created successfully",
      account,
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

export const getAllAccountsService = async (userId) => {
  try {
    const accounts = await Account.find({ userId: userId });
    return {
      success: true,
      message: "Accounts fetched successfully",
      accounts,
    };
  } catch (error) {
    throw new Error(error);
  }
};
