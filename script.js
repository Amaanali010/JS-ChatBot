// ═══════════════════════════════════════════════════════
//  OLLAMA LOCAL AI CHATBOT — llama3.2
//  100% FREE — runs on your own computer, no API key!
// ═══════════════════════════════════════════════════════
//
//  SETUP (one time only):
//  1. Download Ollama → https://ollama.com/download
//  2. Open terminal and run: ollama pull llama3.2
//  3. Ollama starts automatically on: http://localhost:11434
//  4. Serve this chatbot: python -m http.server 8000
//  5. Open browser → http://localhost:8000
// ═══════════════════════════════════════════════════════

const OLLAMA_URL = "http://localhost:11434/api/chat";
const MODEL      = "llama3.2";

const conversationHistory = [];
let isLoading = false;

const chatBox = document.getElementById("chat-box");
const inputEl = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Auto-resize textarea
inputEl.addEventListener("input", () => {
  inputEl.style.height = "auto";
  inputEl.style.height = Math.min(inputEl.scrollHeight, 130) + "px";
});

// Enter to send, Shift+Enter for new line
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

async function sendMessage() {
  const text = inputEl.value.trim();
  if (!text || isLoading) return;

  removeWelcome();
  appendMessage("user", text);
  inputEl.value = "";
  inputEl.style.height = "auto";

  conversationHistory.push({ role: "user", content: text });

  isLoading = true;
  sendBtn.disabled = true;

  // Create bot bubble for streaming output
  const botRow = createBotRow();
  const botBubble = botRow.querySelector(".bubble");
  chatBox.appendChild(botRow);
  scrollToBottom();

  try {
    const response = await fetch(OLLAMA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        messages: conversationHistory,
        stream: true   // stream tokens as they arrive
      })
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(err || `HTTP ${response.status}`);
    }

    // Read the streamed response line by line
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullReply = "";
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop(); // keep incomplete line in buffer

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const json = JSON.parse(line);
          const token = json?.message?.content || "";
          fullReply += token;
          botBubble.textContent = fullReply;
          scrollToBottom();
        } catch (_) {
          // skip malformed lines
        }
      }
    }

    // Save full reply to history
    conversationHistory.push({ role: "assistant", content: fullReply });

  } catch (err) {
    botRow.remove();
    appendMessage("bot", formatError(err.message), true);
  } finally {
    isLoading = false;
    sendBtn.disabled = false;
    inputEl.focus();
  }
}

// ── Create an empty bot message row (for streaming) ──
function createBotRow() {
  const row = document.createElement("div");
  row.className = "message-row bot";

  const icon = document.createElement("div");
  icon.className = "msg-icon";
  icon.textContent = "AI";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = "";

  row.appendChild(icon);
  row.appendChild(bubble);
  return row;
}

// ── Append a message bubble ──
function appendMessage(role, text, isError = false) {
  const row = document.createElement("div");
  row.className = `message-row ${role}`;

  const icon = document.createElement("div");
  icon.className = "msg-icon";
  icon.textContent = role === "user" ? "U" : "AI";

  const bubble = document.createElement("div");
  bubble.className = `bubble${isError ? " error" : ""}`;
  bubble.textContent = text;

  row.appendChild(icon);
  row.appendChild(bubble);
  chatBox.appendChild(row);
  scrollToBottom();
  return row;
}

// ── Clear chat ──
function clearChat() {
  conversationHistory.length = 0;
  chatBox.innerHTML = `
    <div class="welcome-msg">
      <div class="welcome-icon">💬</div>
      <p>Hi! I'm your AI assistant.<br>Ask me anything to get started.</p>
    </div>`;
}

function removeWelcome() {
  const w = chatBox.querySelector(".welcome-msg");
  if (w) w.remove();
}

function scrollToBottom() {
  chatBox.scrollTop = chatBox.scrollHeight;
}

function formatError(msg) {
  if (msg.includes("Failed to fetch") || msg.includes("NetworkError") || msg.includes("ERR_CONNECTION_REFUSED")) {
    return "❌ Cannot connect to Ollama.\n\nMake sure Ollama is running:\n1. Download → https://ollama.com/download\n2. Run in terminal: ollama serve\n3. Pull model: ollama pull llama3.2\n4. Then refresh this page.";
  }
  if (msg.includes("model") && msg.includes("not found")) {
    return "❌ Model not found.\n\nRun this in your terminal:\n  ollama pull llama3.2\n\nThen try again.";
  }
  return `❌ Error: ${msg}`;
}
