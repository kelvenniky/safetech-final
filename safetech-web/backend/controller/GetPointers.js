import Pointer from "../models/PointerModel.js";

const GetPointers= async (req, res) => {
  try {
    const pointers = await Pointer.find(); 
    return res.send({ status: "ok", data: pointers });
  } catch (error) {
    console.error("Error fetching pointers:", error);
    return res.send({ status: "error", data: error.message });
  }
}
export default GetPointers
