import Pointer from "../models/PointerModel.js";



const MapPointer =  async (req, res) => {
  const { latitude, longitude, type } = req.body; // Destructure from req.body

  try {
  const pointer=  await Pointer.create({
      latitude,
      longitude,
      type,
    });
    return res.send({ status: "ok", data: "Pointer Created", data:pointer ,   message:"Pointer Added Successfully",
 });
  } catch (error) {
    console.error(error); // Log the error for debugging
    res.send({ status: "error", data: error.message });
  }
}
export default MapPointer