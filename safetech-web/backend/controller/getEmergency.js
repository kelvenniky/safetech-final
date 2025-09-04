import emergencyModel from '../models/emergencyModel.js';

const getEmergency = async (req, res) => {
    try {
        const { id: emergencyId } = req.params; // Correctly destructure the ID
        if (!emergencyId) {
            console.log("No ID present.");
            return res.status(400).json({
                data: null,
                error: true,
                success: false,
                message: "Emergency ID is required.",
            });
        }

        console.log("Fetching emergency with ID:", emergencyId); // Log the ID

        const emergency = await emergencyModel.findById(emergencyId); // Use emergencyId here
        console.log("Fetched emergency:", emergency); // Log the fetched emergency

        if (!emergency) {
            return res.status(404).json({
                data: null,
                error: true,
                success: false,
                message: "Emergency not found.",
            });
        }

        res.status(200).json({
            data: emergency,
            error: false,
            success: true,
            message: "Emergency details retrieved successfully.",
        });

    } catch (err) {
        console.error("Error fetching emergency:", err); // Log the error
        res.status(500).json({
            message: err.message || "Internal server error.",
            error: true,
            success: false,
        });
    }
};

export default getEmergency;