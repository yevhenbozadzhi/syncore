import {
  loginService,
  signupService,
} from "../../services/auth/authService.js";

export const signupController = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    const result = await signupService({
      name,
      email,
      password,
      confirmPassword,
      deviceInfo: req.body.deviceInfo || req.headers["user-agent"] || "unknown",
      ipAddress: req.ip,
    });
    if (!result.success) {
      return res.status(400).json({ message: result.message });
    }
    return res.status(201).json({
      message: result.message,
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await loginService({
      email,
      password,
      deviceInfo: req.body.deviceInfo || req.headers["user-agent"] || "unknown",
      ipAddress: req.ip,
    });
    if (!result.success) {
      return res.status(400).json({ message: result.message });
    }
    return res.status(200).json({
      message: result.message,
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
