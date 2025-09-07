import Pointer from "../models/PointerModel.js";

const DeletePointer = async (req, res) => {
  const { id } = req.params;

  try {
    const pointer = await Pointer.findByIdAndDelete(id);

    if (!pointer) {
      return res.status(404).send({ status: "error", message: "Pointer not found" });
    }

    return res.send({ status: "ok", message: "Pointer Deleted" });
  } catch (error) {
    console.error(error);
    return res.send({ status: "error", message: error.message });
  }
};
export default DeletePointer
