import Message from "../models/messageModel.js";
import User from "../models/userModel.js";

const GetLastMessageForAllUsers = async (req, res) => {
    try {
        // Fetch all users from the database
        const users = await User.find(); // Replace with your user model

        const lastMessages = await Promise.all(users.map(async (user) => {
            const lastMessage = await Message.findOne({
                $or: [
                    { senderId: user._id },
                    { receiverId: user._id }
                ]
            })
            .sort({ timeStamp: -1 }) // Sort by timeStamp in descending order
            .populate('senderId', 'name') // Optional: populate sender's name
            .populate('receiverId', 'name'); // Optional: populate receiver's name

            return {
                userId: user._id,
                lastMessage: lastMessage ? lastMessage.message : null,
                timeStamp: lastMessage ? lastMessage.timeStamp : null,
                sender: lastMessage && lastMessage.senderId ? lastMessage.senderId.name : null,
                receiver: lastMessage && lastMessage.receiverId ? lastMessage.receiverId.name : null,
            };
        }));

        res.json({
            data: lastMessages,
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

export default GetLastMessageForAllUsers;