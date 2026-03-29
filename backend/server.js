import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import programRoutes from "./routes/programRoutes.js";
import applicantRoutes from "./routes/applicantRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();

const app = express();
app.use(cors());

app.use(express.json());
app.use("/api/program", programRoutes);
app.use("/api/applicant", applicantRoutes);
app.use("/api/dashboard", dashboardRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on ${PORT}`));