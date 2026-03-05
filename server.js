const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory storage
let tickets = [];
let idCounter = 1;

// Home route
app.get('/', (req, res) => {
    res.send("Ticket Booking API Running 🚀");
});

// Get all tickets
app.get('/tickets', (req, res) => {
    res.json(tickets);
});

// Create ticket
app.post('/tickets', (req, res) => {
    const { name, movie } = req.body;

    if (!name || !movie) {
        return res.status(400).json({ message: "Name and movie required" });
    }

    const newTicket = {
        id: idCounter++,
        name,
        movie
    };

    tickets.push(newTicket);

    res.status(201).json(newTicket);
});

// Get ticket by ID
app.get('/tickets/:id', (req, res) => {
    const ticket = tickets.find(t => t.id == req.params.id);

    if (!ticket) {
        return res.status(404).json({ message: "Not found" });
    }

    res.json(ticket);
});

// Update ticket
app.put('/tickets/:id', (req, res) => {
    const ticket = tickets.find(t => t.id == req.params.id);

    if (!ticket) {
        return res.status(404).json({ message: "Not found" });
    }

    const { name, movie } = req.body;

    if (name) ticket.name = name;
    if (movie) ticket.movie = movie;

    res.json(ticket);
});

// Delete ticket
app.delete('/tickets/:id', (req, res) => {
    const index = tickets.findIndex(t => t.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Not found" });
    }

    tickets.splice(index, 1);

    res.json({ message: "Deleted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});