import { useEffect, useState } from "react";
import API from "../api/api";

function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await API.get("/dashboard");
    setData(res.data);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h5 className="text-gray-500">Total Intake</h5>
          <h2 className="text-2xl font-bold">{data.totalIntake}</h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h5 className="text-gray-500">Total Filled</h5>
          <h2 className="text-2xl font-bold">{data.totalFilled}</h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h5 className="text-gray-500">Remaining Seats</h5>
          <h2 className="text-2xl font-bold text-green-600">
            {data.remainingSeats}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h5 className="text-gray-500">KCET Filled</h5>
          <h2 className="text-2xl font-bold text-blue-500">
            {data?.quotaStats?.KCET}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h5 className="text-gray-500">Pending Docs</h5>
          <h2 className="text-2xl font-bold text-red-500">
            {data.pendingDocs}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h5 className="text-gray-500">Fee Pending</h5>
          <h2 className="text-2xl font-bold text-yellow-500">
            {data.feePending}
          </h2>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;