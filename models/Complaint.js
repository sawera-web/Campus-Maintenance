
const mongoose = require("mongoose");

// Complaint Schema
const complaintSchema = new mongoose.Schema({

name: {
type: String,
required: true
},

category: {
type: String,
required: true
},

location: {
type: String,
required: true
},

description: {
type: String,
required: true
},

priority: {
type: String,
required: true,
enum: ["Low", "Medium", "High"]
},

status: {
type: String,
enum: ["Pending", "In Progress", "Resolved"],
default: "Pending"
}

}, {
timestamps: true
});

// Create Complaint Model
const Complaint = mongoose.model("Complaint", complaintSchema);

// Export Model
module.exports = Complaint;
