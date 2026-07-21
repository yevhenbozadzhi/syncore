import Beneficiary from "../../models/Beneficiaries.js";
import { createBeneficiarySchema } from "../../schema/beneficiaries/beneficiariesSchema.js";

export const getAllBeneficiariesService = async (userId) => {
  try {
    const beneficiaries = await Beneficiary.find({ userId: userId });
    return {
      success: true,
      message: "Beneficiaries fetched successfully",
      beneficiaries: beneficiaries,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to fetch beneficiaries",
    };
  }
};

export const createBeneficiaryService = async (
  name,
  accountNumber,
  bankName,
  userId,
) => {
  try {
    const validatedData = createBeneficiarySchema.parse({
      name,
      accountNumber,
      bankName,
    });
    const existingBeneficiary = await Beneficiary.findOne({
      userId: userId,
      accountNumber: validatedData.accountNumber,
    });
    if (existingBeneficiary) {
      return {
        success: false,
        message: "Beneficiary already exists",
      };
    }
    const beneficiary = await Beneficiary.create({
      ...validatedData,
      userId: userId,
    });
    if (!beneficiary) {
      return {
        success: false,
        message: "Failed to create beneficiary",
      };
    }
    return {
      success: true,
      message: "Beneficiary created successfully",
      beneficiary: beneficiary,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to create beneficiary",
    };
  }
};

export const deleteBeneficiaryService = async (id, userId) => {
  try {
    const beneficiary = await Beneficiary.findOneAndDelete({
      _id: id,
      userId: userId,
    });
    if (!beneficiary) {
      return {
        success: false,
        message: "Beneficiary not found",
      };
    }
    return {
      success: true,
      message: "Beneficiary deleted successfully",
      beneficiary: beneficiary,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to delete beneficiary",
    };
  }
};
