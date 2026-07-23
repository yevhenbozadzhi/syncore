import {
  accessToken as accessTokenHelper,
  refreshToken as refreshTokenHelper,
} from "../../helper/helper.js";
import Session from "../../models/Sessions.js";
import { createSessionSchema } from "../../schema/sessions/sessionsSchema.js";
import jwt from "jsonwebtoken";

export const createSessionService = async (
  userId,
  refreshToken,
  deviceInfo,
  ipAddress,
) => {
  try {
    const validated = createSessionSchema.parse({
      userId,
      refreshToken,
      deviceInfo,
      ipAddress,
    });
    const session = await Session.create({
      userId,
      refreshToken: validated.refreshToken,
      deviceInfo: validated.deviceInfo,
      ipAddress: validated.ipAddress,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days
      isRevoked: false,
    });
    return {
      success: true,
      message: "Session created successfully",
      session: session,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const revokeSessionService = async (refreshToken) => {
  try {
    const session = await Session.findOneAndUpdate(
      { refreshToken },
      { isRevoked: true },
      { new: true },
    );
    if (!session) {
      return {
        success: false,
        message: "Session not found",
        status: 404,
      };
    }
    return {
      success: true,
      message: "Session revoked successfully",
      status: 200,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      status: 400,
    };
  }
};

export const validateSessionService = async (refreshToken) => {
  try {
    const session = await Session.findOne({ refreshToken });
    if (!session) {
      return {
        success: false,
        message: "Session not found",
        status: 401,
      };
    }
    if (session.isRevoked) {
      return {
        success: false,
        message: "Session is revoked",
        status: 401,
      };
    }
    if (session.expiresAt < new Date()) {
      return {
        success: false,
        message: "Session is expired",
        status: 401,
      };
    }
    const payload = jwt.verify(refreshToken, process.env.JWT_SECRET);
    if (String(payload.id) !== String(session.userId)) {
      return {
        success: false,
        message: "Invalid session",
        status: 401,
      };
    }
    const newAccessToken = accessTokenHelper(session.userId).token;
    const newRefreshToken = refreshTokenHelper(session.userId).token;
    await Session.findOneAndUpdate(
      { refreshToken },
      {
        refreshToken: newRefreshToken,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
      },
      { new: true },
    );
    return {
      success: true,
      message: "Session validated successfully",
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      status: 400,
    };
  }
};
