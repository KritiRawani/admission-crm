import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";


function CreateProgram() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        department: "",
        intake: "",
        KCET: "",
        COMEDK: "",
        Management: ""
    });

    const handleSubmit = async () => {
        try {
            const res = await API.post("/program/create", {
                name: form.name,
                department: form.department,
                intake: Number(form.intake),
                quotas: {
                    KCET: Number(form.KCET),
                    COMEDK: Number(form.COMEDK),
                    Management: Number(form.Management)
                }
            });

            alert("Program Created");
            navigate("/");
        } catch (err) {
            alert(err.response?.data?.message || "Error");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="bg-white p-6 rounded-xl shadow w-96">
                <h2 className="text-xl font-bold mb-4">Create Program</h2>

                <input
                    className="w-full border p-2 mb-2 rounded"
                    placeholder="Name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                    className="w-full border p-2 mb-2 rounded"
                    placeholder="Department"
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                />

                <input
                    className="w-full border p-2 mb-2 rounded"
                    placeholder="Intake"
                    onChange={(e) => setForm({ ...form, intake: e.target.value })}
                />

                <input
                    className="w-full border p-2 mb-2 rounded"
                    placeholder="KCET"
                    onChange={(e) => setForm({ ...form, KCET: e.target.value })}
                />

                <input
                    className="w-full border p-2 mb-2 rounded"
                    placeholder="COMEDK"
                    onChange={(e) => setForm({ ...form, COMEDK: e.target.value })}
                />

                <input
                    className="w-full border p-2 mb-2 rounded"
                    placeholder="Management"
                    onChange={(e) => setForm({ ...form, Management: e.target.value })}
                />

                <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-500 text-white py-2 rounded mt-2 hover:bg-blue-600"
                >
                    Create
                </button>
            </div>
        </div>
    );
}

export default CreateProgram;