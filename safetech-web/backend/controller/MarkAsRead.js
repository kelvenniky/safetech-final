import Message from "../models/messageModel.js";

export const MarkAsRead = async (req, res) => {

  const { receiverId } = req.body;

  try {
    await Message.updateMany(
      { isRead: false, receiverId: receiverId },
      { $set: { isRead: true } }
    );
    return res.send({ status: "ok" });
  } catch (error) {
    console.error("Error marking messages as read:", error);
    return res.send({ status: "error", data: error.message });
  }
}