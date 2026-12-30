
import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey! 👋 I'm Gemini AI. Ask me anything — I'm here to help you!",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (e) => {
    e?.preventDefault();

    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    console.log("1. Sending request to backend...");

    try {
      const response = await fetch(
        "https://gemini-ai-chatbot-5sm4.vercel.app/api/chat/ask",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: userQuestion,
          }),
        }
      );

      console.log("2. Backend response received:", response.status);

      const data = await response.json();

      console.log("3. Response data:", data);

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Something went wrong"
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.Answer || "I couldn't generate a response.",
        },
      ]);

    } catch (error) {
      console.error("Frontend Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `Sorry, something went wrong: ${error.message}. Please check whether your backend is running.`,
          error: true,
        },
      ]);

    } finally {
      console.log("4. Loading completed");

      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        text: "New conversation started! What would you like to know? ✨",
      },
    ]);
  };

  return (
    <div className="app">
      <div className="chat-container">

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">✦</div>
            <span>Nova AI</span>
          </div>

          <button className="new-chat-btn" onClick={clearChat}>
            <span>＋</span> New conversation
          </button>

          <div className="sidebar-info">
            <div className="sidebar-label">YOUR ASSISTANT</div>

            <div className="assistant-card">
              <div className="assistant-avatar">✦</div>
              <div>
                <h4>Gemini AI</h4>
                <p>AI Assistant</p>
              </div>
              <span className="online-dot"></span>
            </div>
          </div>

          <div className="sidebar-bottom">
            <div className="status-dot"></div>
            <span>Powered by Google Gemini</span>
          </div>
        </aside>

        {/* Main Chat */}
        <main className="main-chat">

          <header className="topbar">
            <div className="mobile-brand">
              <div className="brand-icon">✦</div>
              <span>Nova AI</span>
            </div>

            <div className="chat-heading">
              <h3>AI Assistant</h3>
              <p>
                <span className="online-dot"></span>
                Online and ready
              </p>
            </div>

            <button className="clear-btn" onClick={clearChat}>
              <span>↻</span> Clear chat
            </button>
          </header>

          <section className="messages-area">
            <div className="welcome-section">
              <div className="welcome-icon">✦</div>
              <h1>What can I help you with?</h1>
              <p>
                Ask questions, explore ideas, or get help with anything.
              </p>
            </div>

            <div className="messages">

              {messages.map((message, index) => (
                <div
                  className={`message-row ${message.role}`}
                  key={index}
                >
                  <div className="message-avatar">
                    {message.role === "user" ? "Y" : "✦"}
                  </div>

                  <div className="message-content">
                    <span className="message-name">
                      {message.role === "user" ? "You" : "Gemini AI"}
                    </span>

                    <div
                      className={`message-bubble ${
                        message.error ? "error-message" : ""
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                </div>
              ))}

              {/* Loading animation */}
              {loading && (
                <div className="message-row assistant">
                  <div className="message-avatar">✦</div>

                  <div className="message-content">
                    <span className="message-name">Gemini AI</span>

                    <div className="message-bubble typing-bubble">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef}></div>
            </div>
          </section>

          {/* Input */}
          <div className="input-section">
            <form className="input-box" onSubmit={sendMessage}>
              <textarea
                ref={inputRef}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Message Gemini AI..."
                rows="1"
                disabled={loading}
              />

              <button
                type="submit"
                className="send-btn"
                disabled={!question.trim() || loading}
                aria-label="Send message"
              >
                ↑
              </button>
            </form>

            <p className="input-note">
              Gemini AI can make mistakes. Verify important information.
            </p>
          </div>

        </main>
      </div>
    </div>
  );
}

export default App;
