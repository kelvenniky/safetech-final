import React, { useEffect, useState } from 'react';
import SummaryApi from '../common';
import { toast } from 'react-toastify';

const Pointers = () => {
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [selectedValue, setSelectedValue] = useState("");
  const [pointers, setPointers] = useState([]);

  const handleSave = async (e) => {
    e.preventDefault(); // Prevents the default form submission

    if (!latitude || !longitude || !selectedValue) {
      alert("All fields are required!");
      return;
    }

    const data = {
      latitude,
      longitude,
      type: selectedValue,
    };

    try {
      const response = await fetch(SummaryApi.AddPointer.url, {
        method: SummaryApi.AddPointer.method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const mydata = await response.json();
      console.log("Pointers", mydata);

      if (mydata.status === "ok") {
        toast.success(mydata.message);
        console.log('Created pointer:', mydata.data); // Access the created pointer data
        setLatitude("");
        setLongitude("");
        setSelectedValue(""); // Clear the form fields
        // Optionally fetch pointers again to refresh the list
        GetPointers();
      } else if (mydata.status === "error") {
        toast.error(mydata.message);
      }
    } catch (error) {
      console.error("Error saving pointer:", error);
      toast.error("An error occurred while saving the pointer.");
    }
  };

  const GetPointers = async () => {
    try {
      const response = await fetch(SummaryApi.GetPointer.url);
      const dataResponse = await response.json();
      setPointers(dataResponse?.data || []);
      console.log('Pointers fetched:', dataResponse?.data);
    } catch (error) {
      console.error("Error fetching pointers:", error);
      toast.error("An error occurred while fetching pointers.");
    }
  };

  useEffect(() => {
    GetPointers();
  }, []);


  const handleEdit = async (id) => {
  const updatedPointer = {
    latitude: prompt("Enter new Latitude:"),
    longitude: prompt("Enter new Longitude:"),
    type: prompt("Enter new Type:"),
  };

  if (!updatedPointer.latitude || !updatedPointer.longitude || !updatedPointer.type) {
    alert("All fields are required!");
    return;
  }

  try {
    const response = await fetch(`${SummaryApi.EditPointer.url}/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedPointer),
    });

    const mydata = await response.json();
    if (mydata.status === "ok") {
      toast.success(mydata.message);
      GetPointers(); // Refresh the pointer list
    } else {
      toast.error(mydata.message);
    }
  } catch (error) {
    console.error("Error updating pointer:", error);
    toast.error("An error occurred while updating the pointer.");
  }
};
const handleDelete = async (id) => {
  if (window.confirm("Are you sure you want to delete this pointer?")) {
    try {
      const response = await fetch(`${SummaryApi.DeletePointer.url}/${id}`, {
        method: 'DELETE',
      });

      const mydata = await response.json();
      if (mydata.status === "ok") {
        toast.success(mydata.message);
        GetPointers(); // Refresh the pointer list
      } else {
        toast.error(mydata.message);
      }
    } catch (error) {
      console.error("Error deleting pointer:", error);
      toast.error("An error occurred while deleting the pointer.");
    }
  }
};

  return (
    <div className='flex  justify-center gap-20 mt-20'>
      <div className="p-6 max-w-lg bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-center mb-4">Add Map Pointer</h2>
        <div className="border border-gray-300 p-4 rounded-md bg-white">
          <form onSubmit={handleSave}>
            <div className="mb-4">
              <label className="block mb-2">
                Pointer Type:
                <select 
                  value={selectedValue} 
                  onChange={(e) => setSelectedValue(e.target.value)} 
                  required 
                  className="w-full p-2 border border-gray-300 rounded"
                >
                  <option value="">Select a type</option>
                  <option value="safe">Safe Zone</option>
                  <option value="danger">Danger Zone</option>
                  <option value="security">Security Post</option>
                </select>
              </label>
            </div>
            <div className="mb-4">
              <label className="block mb-2">
                Latitude:
                <input
                  type="number"
                  placeholder="Enter Latitude"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </label>
            </div>
            <div className="mb-4">
              <label className="block mb-2">
                Longitude:
                <input
                  type="number"
                  placeholder="Enter Longitude"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  required
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </label>
            </div>
            <button 
              type="submit" 
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
            >
              Save
            </button>
          </form>
        </div>
      </div>
      <div className="p-6 max-w-lg bg-gray-100 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-center mb-4">All Pointers</h3>
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr>
              <th className="py-2 px-4 border">Type</th>
              <th className="py-2 px-4 border">Latitude</th>
              <th className="py-2 px-4 border">Longitude</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pointers.map(pointer => (
              <tr key={pointer._id}>
                <td className="py-2 px-4 border">{pointer.type}</td>
                <td className="py-2 px-4 border">{pointer.latitude}</td>
                <td className="py-2 px-4 border">{pointer.longitude}</td>
                <td className="py-2 px-4 border flex  gap-3">
        <button onClick={() => handleEdit(pointer._id)} className="text-white rounded-lg bg-blue-500 px-4">Edit</button>
        <button onClick={() => handleDelete(pointer._id)} className="text-white rounded-lg bg-red-500 px-4">Delete</button>
      </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Pointers;