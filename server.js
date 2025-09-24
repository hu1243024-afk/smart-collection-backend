import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

// Schema
const donationSchema = new mongoose.Schema({
  student: String,
  item: String,
  date: { type: Date, default: Date.now }
});
const Donation = mongoose.model("Donation", donationSchema);

// Routes
app.get("/", (req, res) => {
  res.send("🌍 Smart Collection Backend Running");
});

// Add donation
app.post("/api/donations", async (req, res) => {
  const { student, item } = req.body;
  const donation = new Donation({ student, item });
  await donation.save();
  res.json({ message: "Donation saved", donation });
});

// Get all donations
app.get("/api/donations", async (req, res) => {
  const donations = await Donation.find();
  res.json(donations);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
