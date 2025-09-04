import Message from "../models/messageModel.js";
import User from "../models/userModel.js";

const CountUnreadMessagesForAllUsers = async (req, res) => {
    try {

        const userId =req.userId;
        // Fetch all users from the database
        const users = await User.find(); // Replace with your user model

        const counts = await Promise.all(users.map(async (user) => {
            const count = await Message.countDocuments({
                senderId:user._id,
                isRead: false
            });
            return { 
                unreadCount: count,
                userId:user._id
            };
        }));

        res.json({
            data: counts,
            message: "ok",
            error: false,
            success: true
        });
    } catch (error) {
        res.json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
};

export default CountUnreadMessagesForAllUsers