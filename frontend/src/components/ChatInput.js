import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [msg, setMsg] = useState("");

  return (
    <div className="flex">
      <input
        className="flex-1 border p-2 rounded"
        placeholder="Ask something..."
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />

      <button
        onClick={() => { onSend(msg); setMsg(""); }}
        className="ml-2 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Send
      </button>
    </div>
  );
}
