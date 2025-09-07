import Pointer from "../models/PointerModel.js";

const UpdatePointer = async (req, res) => {
  const { id } = req.params;
  const { latitude, longitude, type } = req.body;

  try {
    const pointer = await Pointer.findByIdAndUpdate(
      id,
      { latitude, longitude, type },
      { new: true } // Return the updated document
    );

    if (!pointer) {
      return res.status(404).send({ status: "error", message: "Pointer not found" });
    }

    return res.send({ status: "ok", message: "Pointer Updated", data: pointer });
  } catch (error) {
    console.error(error);
    return res.send({ status: "error", message: error.message });
  }
};
export default UpdatePointer