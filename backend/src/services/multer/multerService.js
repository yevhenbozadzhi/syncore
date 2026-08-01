import User from "../../models/User.js";
export const uploadAvatarService = async (userId, file) => {
  if (!file) {
    return {
      success: false,
      message: "File not found",
      status: 404,
    };
  }
  const user = await User.findByIdAndUpdate(
    userId,
    {
      avatar: file.path,
    },
    { new: true },
  );
  if (!user) {
    return {
      success: false,
      message: "User not found",
      status: 404,
    };
  }
  return {
    success: true,
    message: "Avatar uploaded successfully",
    status: 200,
    avatar: user.avatar,
  };
};
