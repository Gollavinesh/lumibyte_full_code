import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ChatInput from "./ChatInput";
import TableResponse from "./TableResponse";
import AnswerFeedback from "./AnswerFeedback";

export default function ChatWindow() {
  const { sessionId } = useParams();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/session/${sessionId}`)
      .then(res => res.json())
      .then(data => setHistory(data));
  }, [sessionId]);

  const sendMessage = async (msg) => {
    const res = await fetch(`http://localhost:5000/api/chat/${sessionId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg })
    });

    const data = await res.json();

    setHistory(prev => [...prev, { role: "user", message: msg }, data]);
  };

  return (
    <div className="flex flex-col h-full p-6 space-y-4 overflow-y-auto">
      <div className="flex-1 space-y-4">
        {history.map((msg, i) => (
          <div key={i}>
            <p className={`${msg.role === "user" ? "text-blue-600" : "text-green-600"}`}>{msg.message}</p>
            {msg.table && <TableResponse data={msg.table} />}
            {msg.role === "assistant" && <AnswerFeedback />}
          </div>
        ))}
      </div>

      <ChatInput onSend={sendMessage} />
    </div>
  );
}
