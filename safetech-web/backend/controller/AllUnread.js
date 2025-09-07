import Message from "../models/messageModel.js";
import User from "../models/userModel.js";

const CountUnreadMessagesForAllUsers = async (req, res) => {
    try {
        const userId = req.userId; // Not used in this context, but kept for reference

        // Fetch all users from the database
        const users = await User.find();

        // Fetch unread message counts for each user
        const counts = await Promise.all(users.map(async (user) => {
            const count = await Message.countDocuments({
                senderId: user._id,
                isRead: false
            });
            return { 
                unreadCount: count,
                userId: user._id
            };
        }));

        // Calculate the total unread count
        const totalUnreadCount = counts.reduce((sum, user) => sum + user.unreadCount, 0);

        res.json({
            data: counts,
            totalUnreadCount, // Include the total count in the response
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

export default CountUnreadMessagesForAllUsers;