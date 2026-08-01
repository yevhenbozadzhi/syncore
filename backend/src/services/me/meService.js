import User from "../../models/User.js";
import {
  updateMeSchema,
  updatePasswordSchema,
} from "../../schema/me/meSchema.js";
import bcrypt from "bcrypt";

export const meService = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      return {
        success: false,
        message: "User not found",
        status: 404,
      };
    }
    return {
      success: true,
      message: "User found",
      status: 200,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      status: 400,
    };
  }
};

export const updateMeService = async (userId, data) => {
  try {
    const validatedData = updateMeSchema.parse(data);
    const { name, email } = validatedData;
    const user = await User.findById(userId);
    if (!user) {
      return {
        success: false,
        message: "User not found",
        status: 404,
      };
    }
    if (email) {
      const existingEmail = await User.findOne({
        email,
        _id: { $ne: userId },
      });
      if (existingEmail) {
        return {
          success: false,
          message: "Email already in use",
          status: 400,
        };
      }
    }

    const update = await User.findByIdAndUpdate(
      userId,
      { name, email },
      { new: true },
    );
    if (!update) {
      return {
        success: false,
        message: "User not updated",
        status: 400,
      };
    }
    return {
      success: true,
      message: "User updated",
      status: 200,
      user: {
        id: update._id,
        name: update.name,
        email: update.email,
        avatar: update.avatar,
        createdAt: update.createdAt,
        updatedAt: update.updatedAt,
      },
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      status: 400,
    };
  }
};

export const updatePasswordService = async (userId, data) => {
  try {
    const validatedData = updatePasswordSchema.parse(data);
    const { password, newPassword } = validatedData;
    const user = await User.findById(userId);
    if (!user) {
      return {
        success: false,
        message: "User not found",
        status: 404,
      };
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return {
        success: false,
        message: "Invalid password",
        status: 400,
      };
    }
    const isNewPasswordCorrect = await bcrypt.compare(
      newPassword,
      user.password,
    );
    if (isNewPasswordCorrect) {
      return {
        success: false,
        message: "New password cannot be the same as the old password",
        status: 400,
      };
    }
    const newPasswordHash = await bcrypt.hash(newPassword, 10);
    user.password = newPasswordHash;

    await user.save();
    return {
      success: true,
      message: "Password updated",
      status: 200,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      status: 400,
    };
  }
};

export const avatarUserService = async () => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      return {
        success: false,
        message: "User not found",
        status: 404,
      };
    }
    return {
      success: true,
      message: "Avatar updated",
      status: 200,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      status: 400,
    };
  }
};
