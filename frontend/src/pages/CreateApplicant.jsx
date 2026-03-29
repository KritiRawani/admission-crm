import { useState } from "react";
import API from "../api/api";

function CreateApplicant() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    category: "",
    entryType: "",
    quotaType: "",
    marks: ""
  });

  const handleSubmit = async () => {
    try {
      await API.post("/applicant/create", form);
      alert("Applicant Created");
    } catch (err) {
      alert("Error creating applicant");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-start">
      
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl">
        
        <h2 className="text-2xl font-bold mb-6 text-center">
          Create Applicant
        </h2>

        {/* GRID FORM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="border p-3 rounded-lg"
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <select
            className="border p-3 rounded-lg"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="">Select Category</option>
            <option value="GM">GM</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>

          <select
            className="border p-3 rounded-lg"
            onChange={(e) => setForm({ ...form, entryType: e.target.value })}
          >
            <option value="">Entry Type</option>
            <option value="Regular">Regular</option>
            <option value="Lateral">Lateral</option>
          </select>

          <select
            className="border p-3 rounded-lg"
            onChange={(e) => setForm({ ...form, quotaType: e.target.value })}
          >
            <option value="">Quota Type</option>
            <option value="KCET">KCET</option>
            <option value="COMEDK">COMEDK</option>
            <option value="Management">Management</option>
          </select>

          <input
            type="number"
            className="border p-3 rounded-lg"
            placeholder="Marks"
            onChange={(e) => setForm({ ...form, marks: e.target.value })}
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Create Applicant
        </button>

      </div>
    </div>
  );
}

export default CreateApplicant;