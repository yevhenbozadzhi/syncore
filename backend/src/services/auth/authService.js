import {
  accessToken as accessTokenHelper,
  refreshToken as refreshTokenHelper,
} from "../../helper/helper.js";
import { loginSchema, signupSchema } from "../../schema/auth/authSchema.js";
import bcrypt from "bcrypt";
import User from "../../models/User.js";
import { createSessionService } from "../sessions/sessionsService.js";
import { createAccountService } from "../account/accountService.js";

const toPublicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

export const signupService = async (data) => {
  try {
    const validatedData = signupSchema.parse(data);
    const { name, email, password } = validatedData;
    const passwordHash = await bcrypt.hash(password, 10);
    const { deviceInfo, ipAddress } = data;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return { success: false, message: "User already exists" };
    }
    const user = await User.create({
      name,
      email,
      password: passwordHash,
    });
    const accessToken = accessTokenHelper(user._id);
    const refreshToken = refreshTokenHelper(user._id);
    await createSessionService(
      user._id.toString(),
      refreshToken.token,
      deviceInfo,
      ipAddress,
    );
    const account = await createAccountService({
      userId: user._id.toString(),
      type: "savings",
      currency: "USD",
    });
    return {
      success: true,
      message: "User created successfully",
      user: toPublicUser(user),
      account: account.account,
      accessToken: accessToken.token,
      refreshToken: refreshToken.token,
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const loginService = async (data) => {
  try {
    const { email, password } = loginSchema.parse(data);
    const { deviceInfo, ipAddress } = data;
    const user = await User.findOne({ email });
    if (!user) {
      return { success: false, message: "User not found" };
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return { success: false, message: "Invalid password" };
    }
    const accessToken = accessTokenHelper(user._id);
    const refreshToken = refreshTokenHelper(user._id);
    await createSessionService(
      user._id.toString(),
      refreshToken.token,
      deviceInfo,
      ipAddress,
    );
    return {
      success: true,
      message: "User logged in successfully",
      user: toPublicUser(user),
      accessToken: accessToken.token,
      refreshToken: refreshToken.token,
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
