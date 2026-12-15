
const express = require("express");
const router = express.Router();

// Import Complaint Model
const Complaint = require("../models/Complaint");


// 1. ADD NEW COMPLAINT
router.post("/", async (req, res) => {

try {
const newComplaint = new Complaint(req.body);

await newComplaint.save();

res.status(201).json({
message: "Complaint added successfully",
complaint: newComplaint
});

} catch (error) {
res.status(500).json({
message: error.message
});
}

});


// 2. GET ALL COMPLAINTS
router.get("/", async (req, res) => {

try {
const complaints = await Complaint.find();

res.status(200).json(complaints);

} catch (error) {
res.status(500).json({
message: error.message
});
}

});


// 3. UPDATE COMPLAINT STATUS
router.put("/:id", async (req, res) => {

try {
const updatedComplaint = await Complaint.findByIdAndUpdate(
req.params.id,
{ status: req.body.status },
{ new: true, runValidators: true }
);

if (!updatedComplaint) {
return res.status(404).json({
message: "Complaint not found"
});
}

res.status(200).json({
message: "Status updated successfully",
complaint: updatedComplaint
});

} catch (error) {
res.status(500).json({
message: error.message
});
}

});


// 4. DELETE COMPLAINT
router.delete("/:id", async (req, res) => {

try {
const deletedComplaint = await Complaint.findByIdAndDelete(
req.params.id
);

if (!deletedComplaint) {
return res.status(404).json({
message: "Complaint not found"
});
}

res.status(200).json({
message: "Complaint deleted successfully"
});

} catch (error) {
res.status(500).json({
message: error.message
});
}

});


// Export Router
module.exports = router;
