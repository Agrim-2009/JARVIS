
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, LoaderCircle, Trash2 } from "lucide-react";
import "./Chat.css";

function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Good day, Sir. JARVIS systems are online. How may I assist you?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(e) {
    e.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    setInput("");
    setError("");

    const updatedMessages = [
      ...messages,
      { role: "user", content: message },
    ];

    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error(`Server returned error ${response.status}`);
      }

      const data = await response.json();

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.response },
      ]);
    } catch {
      setError(
        "Unable to connect to JARVIS. Please check that the backend and Ollama are running."
      );
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setMessages([
      {
        role: "assistant",
        content: "Conversation cleared, Sir. I'm ready for your next instruction.",
      },
    ]);
    setError("");
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-title">
          <div className="chat-avatar">
            <Bot size={23} />
          </div>

          <div>
            <h3>JARVIS</h3>
            <span>
              <i /> AI SYSTEM ONLINE
            </span>
          </div>
        </div>

        <button className="clear-chat" onClick={clearChat} title="Clear conversation">
          <Trash2 size={17} />
          <span>Clear chat</span>
        </button>
      </div>

      <div className="chat-messages">
        {messages.map((message, index) => (
          <div
            className={`message-row ${message.role}`}
            key={index}
          >
            <div className="message-avatar">
              {message.role === "assistant" ? (
                <Bot size={18} />
              ) : (
                <User size={18} />
              )}
            </div>

            <div className="message-content">
              <span className="message-author">
                {message.role === "assistant" ? "JARVIS" : "YOU"}
              </span>

              <div className="message-bubble">
                {message.content}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="message-row assistant">
            <div className="message-avatar">
              <Bot size={18} />
            </div>

            <div className="message-content">
              <span className="message-author">JARVIS</span>
              <div className="message-bubble thinking">
                <LoaderCircle size={15} className="spinner" />
                Processing your request, Sir...
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {error && <div className="chat-error">{error}</div>}

      <form className="chat-input-area" onSubmit={sendMessage}>
        <input
          type="text"
          placeholder="Transmit a message to JARVIS..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />

        <button type="submit" disabled={!input.trim() || loading}>
          {loading ? (
            <LoaderCircle size={19} className="spinner" />
          ) : (
            <Send size={19} />
          )}
        </button>
      </form>

      <div className="chat-footer">
        <span>POWERED BY QWEN 3 · 1.7B</span>
        <span>LOCAL AI PROCESSING</span>
      </div>
    </div>
  );
}

export default Chat;