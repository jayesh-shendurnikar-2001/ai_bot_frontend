import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newChat = [...chat, { role: "user", text: message }];
    setChat(newChat);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("https://aibot-production-e552.up.railway.app/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      setChat([
        ...newChat,
        { role: "bot", text: data.reply },
      ]);
    } catch (error) {
      setChat([
        ...newChat,
        { role: "bot", text: "Error: " + error.message },
      ]);
    }

    setLoading(false);
  };

  return (
    <div style={styles.app}>
      <div style={styles.header}>AI Chat Assistant 🤖</div>

      <div style={styles.chatContainer}>
        {chat.length === 0 && (
          <div style={styles.empty}>
            Ask anything to get started...
          </div>
        )}

        {chat.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.messageRow,
              justifyContent:
                msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div
              style={{
                ...styles.message,
                background:
                  msg.role === "user"
                    ? "linear-gradient(135deg, #4facfe, #00f2fe)"
                    : "#2c2c2c",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div style={styles.typing}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </div>

      <div style={styles.inputContainer}>
        <input
          style={styles.input}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button style={styles.button} onClick={sendMessage}>
          ➤
        </button>
      </div>
    </div>
  );
}

const styles = {
  app: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#121212",
    color: "#fff",
    fontFamily: "Segoe UI, sans-serif",
  },
  header: {
    padding: "15px",
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "bold",
    borderBottom: "1px solid #333",
    background: "#1e1e1e",
  },
  chatContainer: {
    flex: 1,
    overflowY: "auto",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
  },
  empty: {
    textAlign: "center",
    color: "#888",
    marginTop: "50px",
  },
  messageRow: {
    display: "flex",
    marginBottom: "10px",
  },
  message: {
    padding: "12px 16px",
    borderRadius: "20px",
    maxWidth: "60%",
    fontSize: "14px",
    lineHeight: "1.4",
  },
  typing: {
    display: "flex",
    gap: "5px",
    marginTop: "10px",
  },
  inputContainer: {
    display: "flex",
    padding: "10px",
    borderTop: "1px solid #333",
    background: "#1e1e1e",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "20px",
    border: "none",
    outline: "none",
    background: "#2c2c2c",
    color: "#fff",
  },
  button: {
    marginLeft: "10px",
    padding: "10px 15px",
    borderRadius: "50%",
    border: "none",
    background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
  },
};

export default App;