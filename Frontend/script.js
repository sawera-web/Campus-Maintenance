
// Backend API URL
const apiURL = "http://localhost:5000/api/complaints";

// HTML elements
const complaintForm = document.getElementById("complaintForm");
const complaintsTable = document.getElementById("complaintsTable");
const formStatus = document.getElementById("formStatus");

// Get all complaints
async function getComplaints() {

try {
const response = await fetch(apiURL);
const complaints = await response.json();

complaintsTable.innerHTML = "";

if (complaints.length === 0) {
complaintsTable.innerHTML = `
<tr>
<td colspan="6" class="text-center">
No complaints found.
</td>
</tr>
`;
}

complaints.forEach(function(complaint) {

const row = document.createElement("tr");

const id = document.createElement("td");
id.textContent = complaint._id;

const category = document.createElement("td");
category.textContent = complaint.category;

const location = document.createElement("td");
location.textContent = complaint.location;

const status = document.createElement("td");
status.textContent = complaint.status;

const priority = document.createElement("td");
priority.textContent = complaint.priority;

const actions = document.createElement("td");

const statusSelect = document.createElement("select");
statusSelect.className = "form-select form-select-sm mb-2";

["Pending", "In Progress", "Resolved"].forEach(function(value) {
const option = document.createElement("option");
option.value = value;
option.textContent = value;

if (complaint.status === value) {
option.selected = true;
}

statusSelect.appendChild(option);
});

const updateBtn = document.createElement("button");
updateBtn.textContent = "Update";
updateBtn.className = "btn btn-primary btn-sm me-1";

updateBtn.onclick = function() {
updateComplaint(complaint._id, statusSelect.value);
};

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.className = "btn btn-danger btn-sm";

deleteBtn.onclick = function() {
deleteComplaint(complaint._id);
};

actions.appendChild(statusSelect);
actions.appendChild(updateBtn);
actions.appendChild(deleteBtn);

row.appendChild(id);
row.appendChild(category);
row.appendChild(location);
row.appendChild(status);
row.appendChild(priority);
row.appendChild(actions);

complaintsTable.appendChild(row);
});

// Dashboard counts
document.getElementById("totalComplaints").textContent =
complaints.length;

document.getElementById("pendingCount").textContent =
complaints.filter(c => c.status === "Pending").length;

document.getElementById("progressCount").textContent =
complaints.filter(c => c.status === "In Progress").length;

document.getElementById("resolvedCount").textContent =
complaints.filter(c => c.status === "Resolved").length;

} catch (error) {
console.log("Error loading complaints:", error);
}
}

// Add new complaint
complaintForm.addEventListener("submit", async function(event) {

event.preventDefault();

const complaint = {
name: document.getElementById("name").value,
category: document.getElementById("category").value,
location: document.getElementById("location").value,
description: document.getElementById("description").value,
priority: document.getElementById("priority").value
};

try {
const response = await fetch(apiURL, {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(complaint)
});

const result = await response.json();

if (!response.ok) {
throw new Error(result.message || "Complaint not submitted");
}

formStatus.textContent = "Complaint submitted successfully!";
formStatus.style.color = "green";

complaintForm.reset();

getComplaints();

} catch (error) {
formStatus.textContent = "Error: " + error.message;
formStatus.style.color = "red";
}
});

// Update complaint status
async function updateComplaint(id, newStatus) {

try {
const response = await fetch(apiURL + "/" + id, {
method: "PUT",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
status: newStatus
})
});

if (!response.ok) {
throw new Error("Status update failed");
}

alert("Complaint status updated!");

getComplaints();

} catch (error) {
alert(error.message);
}
}

// Delete complaint
async function deleteComplaint(id) {

const confirmDelete = confirm("Are you sure you want to delete this complaint?");

if (!confirmDelete) {
return;
}

try {
const response = await fetch(apiURL + "/" + id, {
method: "DELETE"
});

if (!response.ok) {
throw new Error("Complaint delete failed");
}

alert("Complaint deleted successfully!");

getComplaints();

} catch (error) {
alert(error.message);
}
}

// Load complaints when page opens
getComplaints();