const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

const USERS_FILE = './users.json';

// Read users
function getUsers() {
    return JSON.parse(fs.readFileSync(USERS_FILE));
}

// Save users
function saveUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Register API
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    let users = getUsers();

    if (users.find(u => u.username === username)) {
        return res.json({ message: "User already exists" });
    }

    users.push({ username, password });
    saveUsers(users);

    res.json({ message: "Registered successfully" });
});

// Login API
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    let users = getUsers();

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

// Start server
app.listen(5000, () => console.log("Server running on http://localhost:5000"));