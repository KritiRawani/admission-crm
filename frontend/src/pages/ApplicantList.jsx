import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../api/api";

function ApplicantList() {
    const [applicants, setApplicants] = useState([]);
    const [search, setSearch] = useState("");
    const [quota, setQuota] = useState("");
    const [page, setPage] = useState(1);
    const [sortBy, setSortBy] = useState("createdAt");
    const [order, setOrder] = useState("desc");
    const [loading, setLoading] = useState(false);

    const limit = 5;

    useEffect(() => {
        fetchApplicants();
    }, [search, quota, page, sortBy, order]);

    const fetchApplicants = async () => {
        try {
            setLoading(true);

            const res = await API.get("/applicant/all", {
                params: { search, quota, page, limit, sortBy, order }
            });

            setApplicants(res.data);

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSort = (field) => {
        if (sortBy === field) {
            setOrder(order === "asc" ? "desc" : "asc");
        } else {
            setSortBy(field);
            setOrder("asc");
        }
    };

    const handleVerifyDocs = async (id) => {
        try {
            await API.patch(`/applicant/docs/${id}`);
            toast.success("Documents Verified");
            fetchApplicants();
        } catch (err) {
            toast.error("Failed to verify docs");
        }
    };

    const handlePayFee = async (id) => {
        try {
            await API.patch(`/applicant/fee/${id}`);
            toast.success("Fee Paid");
            fetchApplicants();
        } catch (err) {
            toast.error("Payment failed");
        }
    };

    const handleConfirm = async (id) => {
        try {
            await API.post(`/applicant/confirm`, { applicantId: id });
            toast.success("Admission Confirmed");
            fetchApplicants();
        } catch (err) {
            toast.error("Failed to confirm");
        }
    };

    return (
        <div className="p-6 min-h-screen bg-gray-100">

            <h2 className="text-3xl font-bold mb-6 text-center">
                Applicants List
            </h2>

            {/* SEARCH + FILTER */}
            <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between">
                <input
                    className="border p-2 rounded w-full md:w-1/3 focus:ring-2 focus:ring-blue-400 outline-none"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    className="border p-2 rounded w-full md:w-1/4 focus:ring-2 focus:ring-blue-400 outline-none"
                    value={quota}
                    onChange={(e) => setQuota(e.target.value)}
                >
                    <option value="">All Quotas</option>
                    <option value="KCET">KCET</option>
                    <option value="COMEDK">COMEDK</option>
                    <option value="Management">Management</option>
                </select>
            </div>

            {/* TABLE CARD */}
            <div className="bg-white shadow-xl rounded-xl overflow-hidden">

                {loading && (
                    <p className="text-center p-4 text-blue-500 font-semibold">
                        Loading...
                    </p>
                )}

                <table className="min-w-full">

                    {/* HEADER */}
                    <thead className="bg-gray-900 text-white">
                        <tr>
                            <th className="p-3 cursor-pointer" onClick={() => handleSort("name")}>
                                Name {sortBy === "name" ? (order === "asc" ? "↑" : "↓") : ""}
                            </th>

                            <th className="p-3">Email</th>
                            <th className="p-3">Category</th>

                            <th className="p-3 cursor-pointer" onClick={() => handleSort("quotaType")}>
                                Quota {sortBy === "quotaType" ? (order === "asc" ? "↑" : "↓") : ""}
                            </th>

                            <th className="p-3 cursor-pointer" onClick={() => handleSort("marks")}>
                                Marks {sortBy === "marks" ? (order === "asc" ? "↑" : "↓") : ""}
                            </th>

                            <th className="p-3">Seat</th>
                            <th className="p-3">Docs</th>
                            <th className="p-3">Fee</th>
                            <th className="p-3">Admission No</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>

                    {/* BODY */}
                    <tbody>
                        {applicants.length === 0 ? (
                            <tr>
                                <td colSpan="9" className="text-center p-6 text-gray-500">
                                    No Applicants Found
                                </td>
                            </tr>
                        ) : (
                            applicants.map((a) => (
                                <tr key={a._id} className="border-t hover:bg-blue-50 transition">

                                    <td className="p-3 font-medium">{a.name}</td>
                                    <td className="p-3 text-gray-600">{a.email}</td>
                                    <td className="p-3">{a.category}</td>

                                    {/* QUOTA BADGE */}
                                    <td className="p-3">
                                        <span className={`px-3 py-1 rounded-full text-white text-xs font-semibold
                      ${a.quotaType === "KCET" ? "bg-blue-500" :
                                                a.quotaType === "COMEDK" ? "bg-purple-500" :
                                                    a.quotaType === "Management" ? "bg-orange-500" :
                                                        "bg-gray-400"}`}>
                                            {a.quotaType || "N/A"}
                                        </span>
                                    </td>

                                    {/* MARKS */}
                                    <td className="p-3 font-bold text-blue-600">{a.marks}</td>

                                    {/* SEAT */}
                                    <td className="p-3">
                                        <span className={`px-3 py-1 rounded-full text-white text-xs
                      ${a.programId ? "bg-green-500" : "bg-gray-400"}`}>
                                            {a.programId ? "Allocated" : "Pending"}
                                        </span>
                                    </td>

                                    {/* DOCS */}
                                    <td className="p-3">
                                        <span className={`px-3 py-1 rounded-full text-white text-xs
                      ${a.documents?.status === "Verified" && "bg-green-500"}
                      ${a.documents?.status === "Submitted" && "bg-yellow-500"}
                      ${a.documents?.status === "Pending" && "bg-red-500"}
                    `}>
                                            {a.documents?.status}
                                        </span>
                                    </td>

                                    {/* FEE */}
                                    <td className="p-3">
                                        <span className={`px-3 py-1 rounded-full text-white text-xs
                      ${a.feeStatus === "Paid" ? "bg-green-600" : "bg-red-500"}`}>
                                            {a.feeStatus}
                                        </span>
                                    </td>

                                    {/* ADMISSION */}
                                    <td className="p-3 text-xs text-gray-700">
                                        {a.admissionNumber || "—"}
                                    </td>

                                    <td className="p-3 flex gap-2">

                                        {/* VERIFY DOCS */}
                                        <button
                                            onClick={() => handleVerifyDocs(a._id)}
                                            disabled={a.documents?.status === "Verified"}
                                            className={`px-2 py-1 rounded text-xs text-white
      ${a.documents?.status === "Verified"
                                                    ? "bg-gray-400 cursor-not-allowed"
                                                    : "bg-yellow-500 hover:bg-yellow-600"}
    `}
                                        >
                                            {a.documents?.status === "Verified" ? "Verified" : "Verify Docs"}
                                        </button>

                                        {/* PAY FEE */}
                                        <button
                                            onClick={() => handlePayFee(a._id)}
                                            disabled={a.feeStatus === "Paid"}
                                            className={`px-2 py-1 rounded text-xs text-white
      ${a.feeStatus === "Paid"
                                                    ? "bg-gray-400 cursor-not-allowed"
                                                    : "bg-green-600 hover:bg-green-700"}
    `}
                                        >
                                            {a.feeStatus === "Paid" ? "Paid" : "Pay Fee"}
                                        </button>

                                        {/* CONFIRM ADMISSION */}
                                        <button
                                            onClick={() => handleConfirm(a._id)}
                                            disabled={!a.programId || a.feeStatus !== "Paid" || a.admissionNumber}
                                            className={`px-2 py-1 rounded text-xs text-white
      ${!a.programId || a.feeStatus !== "Paid" || a.admissionNumber
                                                    ? "bg-gray-400 cursor-not-allowed"
                                                    : "bg-blue-600 hover:bg-blue-700"}
    `}
                                        >
                                            {a.admissionNumber ? "Confirmed" : "Confirm"}
                                        </button>

                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            <div className="flex justify-center items-center gap-4 mt-6">

                <button
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                >
                    Prev
                </button>

                <span className="px-4 py-2 bg-white shadow rounded font-semibold">
                    Page {page}
                </span>

                <button
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>
            </div>

        </div>
    );
}

export default ApplicantList;