import {
  getAllBeneficiariesService,
  createBeneficiaryService,
  deleteBeneficiaryService,
} from "../../services/benficiaries/beneficiariesService.js";

export const getAllBeneficiariesController = async (req, res) => {
  try {
    const result = await getAllBeneficiariesService(req.user.id);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Beneficiaries fetched successfully",
      beneficiaries: result.beneficiaries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch beneficiaries",
      error: error.message,
    });
  }
};

export const createBeneficiaryController = async (req, res) => {
  try {
    const { name, accountNumber, bankName } = req.body;
    const result = await createBeneficiaryService(
      name,
      accountNumber,
      bankName,
      req.user.id,
    );
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Beneficiary created successfully",
      beneficiary: result.beneficiary,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create beneficiary",
      error: error.message,
    });
  }
};

export const deleteBeneficiaryController = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteBeneficiaryService(id, req.user.id);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Beneficiary deleted successfully",
      beneficiary: result.beneficiary,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete beneficiary",
      error: error.message,
    });
  }
};
