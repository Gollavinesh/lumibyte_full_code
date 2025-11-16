import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/sessions")
      .then(res => res.json())
      .then(data => setSessions(data));
  }, []);

  return (
    <div className="w-64 bg-gray-200 dark:bg-gray-800 h-full p-4">
      <Link to="/">
        <button className="w-full bg-blue-600 text-white p-2 rounded">New Chat</button>
      </Link>

      <h2 className="mt-4 text-gray-600 dark:text-gray-300 font-semibold">Sessions</h2>
      <ul className="space-y-2 mt-2">
        {sessions.map(s => (
          <li key={s.id}>
            <Link
              to={`/chat/${s.id}`}
              className="text-blue-700 dark:text-blue-300 hover:underline"
            >
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
