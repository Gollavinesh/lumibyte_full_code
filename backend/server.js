const express = require("express");
const cors = require("cors");
const { sessions, newSession, chatResponse, getSessionHistory } = require("./mockData");

const app = express();
app.use(cors());
app.use(express.json());

// Get all sessions
app.get("/api/sessions", (req, res) => {
    res.json(sessions);
});

// Create new session
app.get("/api/new-chat", (req, res) => {
    const id = newSession();
    res.json({ sessionId: id });
});

// Get chat history
app.get("/api/session/:id", (req, res) => {
    const id = req.params.id;
    const history = getSessionHistory(id);
    res.json(history);
});

// Chat endpoint
app.post("/api/chat/:id", (req, res) => {
    const id = req.params.id;
    const userMsg = req.body.message;

    const response = chatResponse(id, userMsg);
    res.json(response);
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
