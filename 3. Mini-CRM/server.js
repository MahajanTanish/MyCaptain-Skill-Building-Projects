const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // Serves our HTML/CSS/JS files

// Mock Data (Acting as our Database)
let leads = [
    { id: 1, name: "Tanish Mahajan", email: "tanishmahajan@shoolini.com", phone: "8090705060", status: "New"},
    { id: 2, name: "Krishan Kahniya", email: "krishan@shoolini.com", phone: "808005040", status: "In Progress" },
    { id: 3, name: "Praveen Sarkar", email: "praveen@shoolini.com", phone: "9798949650", status: "New" }
];

// 1. GET Request: Fetch all leads
app.get('/api/leads', (req, res) => {
    res.json(leads);
});

// 2. PUT Request: Update a lead's status
app.put('/api/leads/:id', (req, res) => {
    const leadId = parseInt(req.params.id);
    const { status } = req.body;

    const leadIndex = leads.findIndex(l => l.id === leadId);
    
    if (leadIndex !== -1) {
        leads[leadIndex].status = status;
        res.json({ message: "Status updated", lead: leads[leadIndex] });
    } else {
        res.status(404).json({ message: "Lead not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

