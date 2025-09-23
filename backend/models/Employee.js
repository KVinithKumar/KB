import mongoose from "mongoose";

// ✅ Project subdocument
const projectSubSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  timeline: String,
  status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
  files: [String], // store file names or URLs
});

const employeeSchema = new mongoose.Schema({
  employeeId: { type: String, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ["employee", "project managers", "hr", "director"], default: "employee" },
  assignedPm: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", default: null },
  assignedHr: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", default: null },
  projects: [projectSubSchema], // ✅ array of subdocuments
}, { timestamps: true });

export default mongoose.model("Employee", employeeSchema);
