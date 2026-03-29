import { useState } from "react";
import API from "../api/api";

function AllocateSeat() {
  const [data, setData] = useState({
    applicantId: "",
    programId: "",
    quota: ""
  });

  const handleSubmit = async () => {
    await API.post("/applicant/allocate", data);
    alert("Seat Allocated");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow w-96">
        <h2 className="text-xl font-bold mb-4">Allocate Seat</h2>

        <input
          className="w-full border p-2 mb-2 rounded"
          placeholder="Applicant ID"
          onChange={e => setData({...data, applicantId: e.target.value})}
        />

        <input
          className="w-full border p-2 mb-2 rounded"
          placeholder="Program ID"
          onChange={e => setData({...data, programId: e.target.value})}
        />

        <select
          className="w-full border p-2 mb-2 rounded"
          onChange={e => setData({...data, quota: e.target.value})}
        >
          <option value="">Select Quota</option>
          <option value="KCET">KCET</option>
          <option value="COMEDK">COMEDK</option>
          <option value="Management">Management</option>
        </select>

        <button
          onClick={handleSubmit}
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          Allocate
        </button>
      </div>
    </div>
  );
}

export default AllocateSeat;