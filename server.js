
// Import packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import complaint routes
const complaintRoutes = require("./routes/complaintRoutes");

// Use complaint routes
app.use("/api/complaints", complaintRoutes);

// Home route
app.get("/", (req, res) => {
res.send("Campus Maintenance Server is Running");
});

// Port number
const PORT = process.env.PORT || 5000;

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
.then(() => {
console.log("MongoDB Connected Successfully");

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
})
.catch((error) => {
console.log("MongoDB Connection Error:", error);
});
