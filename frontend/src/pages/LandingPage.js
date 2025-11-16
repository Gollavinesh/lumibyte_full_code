import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  const startChat = async () => {
    const res = await fetch("http://localhost:5000/api/new-chat");
    const data = await res.json();
    navigate(`/chat/${data.sessionId}`);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <button
        onClick={startChat}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow"
      >
        Start New Chat
      </button>
    </div>
  );
}
