let sessions = [
    { id: "s1", title: "Sample Chat 1" },
    { id: "s2", title: "Pricing Discussion" }
];

let sessionHistory = {
    s1: [
        { role: "user", message: "Hello!" },
        { role: "assistant", message: "Hi! How can I help you today?" }
    ],
    s2: [
        { role: "user", message: "Give me laptop prices" },
        {
            role: "assistant",
            message: "Here is the price list",
            table: [
                { product: "HP", price: "$500" },
                { product: "Dell", price: "$600" }
            ]
        }
    ]
};

function newSession() {
    const id = "s" + (sessions.length + 1);
    sessions.push({ id, title: "New Chat " + sessions.length });
    sessionHistory[id] = [];
    return id;
}

function chatResponse(id, message) {
    const reply = {
        role: "assistant",
        message: "Here is the table result:",
        table: [
            { column1: "A", column2: "Data 1" },
            { column1: "B", column2: "Data 2" }
        ]
    };

    sessionHistory[id].push({ role: "user", message });
    sessionHistory[id].push(reply);

    return reply;
}

function getSessionHistory(id) {
    return sessionHistory[id] || [];
}

module.exports = { sessions, newSession, chatResponse, getSessionHistory };
