import { ChatInbox } from "@/components/chat/ChatInbox";
import { Header } from "@/components/layout/Header";

export default function ChatPage() {
  return (
    <>
      <Header title="Live Chat" />
      <main className="flex-1 overflow-hidden p-4">
        <ChatInbox />
      </main>
    </>
  );
}
