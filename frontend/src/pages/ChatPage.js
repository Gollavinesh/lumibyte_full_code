import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ThemeToggle from "../components/ThemeToggle";

export default function ChatPage() {
  return (
    <div className="flex h-screen dark:bg-gray-900">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b dark:border-gray-700 flex justify-end">
          <ThemeToggle />
        </div>

        <ChatWindow />
      </div>
    </div>
  );
}
