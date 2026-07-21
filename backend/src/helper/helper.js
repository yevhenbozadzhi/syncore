import jwt from "jsonwebtoken";

export const accessToken = (id) => {
  try {
    const token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    return { success: true, token };
  } catch (error) {
    throw new Error(error);
  }
};

export const refreshToken = (id) => {
  try {
    const token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return { success: true, token };
  } catch (error) {
    throw new Error(error);
  }
};
