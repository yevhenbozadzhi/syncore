import {
  meService,
  updateMeService,
  updatePasswordService,
} from "../../services/me/meService.js";

export const meController = async (req, res) => {
  try {
    const userId = req.user.id.toString();
    const result = await meService(userId);
    if (!result.success) {
      return res
        .status(result.status)
        .json({ message: result.message, status: result.status });
    }
    return res.status(200).json({
      message: result.message,
      status: result.status,
      user: result.user,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message, status: 400 });
  }
};

export const updateMeController = async (req, res) => {
  try {
    const userId = req.user.id.toString();
    const result = await updateMeService(userId, req.body);
    if (!result.success) {
      return res
        .status(result.status)
        .json({ message: result.message, status: result.status });
    }
    return res.status(200).json({
      message: result.message,
      status: result.status,
      user: result.user,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message, status: 400 });
  }
};

export const updatePasswordController = async (req, res) => {
  try {
    const userId = req.user.id.toString();
    const result = await updatePasswordService(userId, req.body);
    if (!result.success) {
      return res
        .status(result.status)
        .json({ message: result.message, status: result.status });
    }
    return res.status(200).json({
      message: result.message,
      status: result.status,
      user: result.user,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message, status: 400 });
  }
};
