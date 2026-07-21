import {
  createSessionService,
  revokeSessionService,
  validateSessionService,
} from "../../services/sessions/sessionsService.js";
export const createSessionController = async (req, res) => {
  try {
    const userId = req.user.id.toString();
    const { refreshToken, deviceInfo } = req.body;
    const ipAddress = req.ip;
    const result = await createSessionService(
      userId,
      refreshToken,
      deviceInfo,
      ipAddress,
    );
    if (!result.success) {
      return res
        .status(result.status)
        .json({ message: result.message, status: result.status });
    }
    return res.status(201).json({
      message: result.message,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message, status: 400 });
  }
};

export const revokeSessionController = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const result = await revokeSessionService(refreshToken);
    if (!result.success) {
      return res
        .status(result.status)
        .json({ message: result.message, status: result.status });
    }
    return res
      .status(200)
      .json({ message: result.message, status: result.status });
  } catch (error) {
    return res.status(400).json({ message: error.message, status: 400 });
  }
};

export const validateSessionController = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const result = await validateSessionService(refreshToken);
    if (!result.success) {
      return res
        .status(result.status)
        .json({ message: result.message, status: result.status });
    }

    return res.status(200).json({
      message: result.message,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      status: result.status,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message, status: 400 });
  }
};
