const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Pickleball Court Booking API is running!" });
});

// API Routes (to be expanded)
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// app.get("/api/today/:courtId/:bookingId", (req, res) => {
//   const courtId = req.params.courtId;
//   const bookingId = req.params.bookingId;

//   res.json({
//     message: "Court is available " + courtId + " Bookign Id" + bookingId,
//     timestamp: new Date().toISOString(),
//   });
// });

// Court availability endpoint (mock data)
app.get("/api/courts/availability", (req, res) => {
  const { date } = req.query;
  console.log(date);
  // Mock availability data
  const mockAvailability = [
    { time: "09:00", available: true },
    { time: "10:00", available: false },
    { time: "11:00", available: true },
    { time: "12:00", available: true },
    { time: "13:00", available: false },
    { time: "14:00", available: true },
    { time: "15:00", available: true },
    { time: "16:00", available: false },
    { time: "17:00", available: true },
    { time: "18:00", available: true },
  ];

  res.json({
    date: date || new Date().toISOString().split("T")[0],
    slots: mockAvailability,
    message: "Court availability retrieved successfully",
  });
});

// Booking endpoint (mock)
app.post("/api/bookings", (req, res) => {
  const { date, time, userEmail } = req.body;

  if (!date || !time || !userEmail) {
    return res.status(400).json({
      error: "Missing required fields: date, time, userEmail",
    });
  }

  // Mock booking response
  res.json({
    bookingId: "BK" + Date.now(),
    date,
    time,
    userEmail,
    status: "confirmed",
    message: "Booking confirmed successfully!",
  });
});

// API Routes (to be expanded)
app.get(
  "api/projects/:projectName/environments/:environmentName/packages",
  (req, res) => {
    const { projectName, environmentName } = req.params;

    console.log(`Project: ${projectName}, Environment: ${environmentName}`);

    //Login to get the project detail for environment from DB - to be implemented
    
    res.json({
      message: [ { "packageName": "1.0.0", "status": "Deployed" }, { "packageName": "1.0.1", "status": "Ready" } ],
      timestamp: new Date().toISOString(),
    });
  }
);

// Start server
app
  .listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  })
  .on("error", (err) => {
    console.error("Server error:", err);
  });
