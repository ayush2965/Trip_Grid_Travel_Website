const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

//MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

//Schemas and Models
const userSchema = new mongoose.Schema({
  fullName: String,
  email: { type: String, unique: true },
  password: String,
});
const User = mongoose.model("User", userSchema, "users");

const bookingSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  startDate: String,
  endDate: String,
  visaDate: String,
  travelers: Number,
  insurance: Boolean,
  specialRequests: String,
  paymentMethod: String,
  tripTitle: String,
  tripDescription: String,
  totalPrice: Number,
  bookingDate: { type: Date, default: Date.now },
});
const Booking = mongoose.model("Booking", bookingSchema, "bookings");

//Routes

app.post("/api/signup", async (req, res) => {
  const { fullName, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ fullName, email, password: hashedPassword });
    await user.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, "your_jwt_secret", {
      expiresIn: "1h",
    });
    res.json({ token, user: { fullName: user.fullName, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/api/bookings", async (req, res) => {
  try {
    const bookingData = req.body;

    if (!bookingData.email || !bookingData.tripTitle) {
      return res
        .status(400)
        .json({ message: "Missing required booking details." });
    }

    const booking = new Booking(bookingData);
    await booking.save();

    res.status(201).json({
      message: "Booking saved successfully",
      bookingId: booking._id,
      booking,
    });
  } catch (err) {
    console.error("Booking Save Error:", err);
    res.status(500).json({ message: "Failed to save booking." });
  }
});

// Fetch bookings by email
app.get("/api/bookings/:email", async (req, res) => {
  try {
    const userEmail = req.params.email;
    const bookings = await Booking.find({ email: userEmail });
    res.status(200).json(bookings);
  } catch (err) {
    console.error("Fetch Bookings Error:", err);
    res.status(500).json({ message: "Failed to fetch bookings." });
  }
});

//  Fetch all bookings (for admin view or full display)
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
