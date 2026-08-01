import { uploadAvatarService } from "../../services/multer/multerService.js";
export const uploadAvatarController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { file } = req;
    const avatar = await uploadAvatarService(userId, file);
    if (!avatar.success) {
      return res.status(avatar.status).json({
        success: avatar.success,
        message: avatar.message,
        status: avatar.status,
      });
    }
    return res.status(avatar.status).json({
      success: avatar.success,
      message: avatar.message,
      avatar: avatar.avatar,
      status: avatar.status,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
      status: 500,
      error: error.message,
    });
  }
};
