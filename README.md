# 🦙 Local AI Chatbot — llama3.2 + Ollama

A fully local, private AI chatbot that runs entirely on your computer. No API key, no internet connection required after setup, and your conversations never leave your machine.

![AI Chatbot](https://img.shields.io/badge/AI-llama3.2-blue?style=flat-square)
![Ollama](https://img.shields.io/badge/Powered%20by-Ollama-black?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![HTML](https://img.shields.io/badge/HTML-CSS-JS-orange?style=flat-square)

---

## ✨ Features

- 🔒 **100% Private** — runs locally, no data sent to any server
- 🆓 **Completely Free** — no API key, no subscription
- ⚡ **Streaming Replies** — text appears word-by-word like ChatGPT
- 🧠 **Conversation Memory** — remembers full chat context
- 📱 **Responsive Design** — works on desktop and mobile
- 🗑️ **Clear Chat** — reset conversation anytime
- ↩️ **Enter to Send** — Shift+Enter for new line

---

## 📸 Preview

```
┌─────────────────────────────────────┐
│  🤖 AI Assistant          🗑         │
│  ● Online                           │
├─────────────────────────────────────┤
│                                     │
│        💬                           │
│  Hi! I'm your AI assistant.         │
│  Ask me anything to get started.    │
│                                     │
│  ┌─────────────────────────────┐    │
│  │ Hello! How are you?      U  │    │
│  └─────────────────────────────┘    │
│                                     │
│  AI ┌──────────────────────────┐    │
│     │ I'm doing great! How     │    │
│     │ can I help you today?    │    │
│     └──────────────────────────┘    │
│                                     │
├─────────────────────────────────────┤
│  [ Type a message...        ] [➤]   │
└─────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling & animations |
| Vanilla JavaScript | Logic & API calls |
| [Ollama](https://ollama.com) | Local AI model runner |
| [llama3.2](https://ollama.com/library/llama3.2) | AI language model (2GB) |

---

## 🚀 Getting Started

### Prerequisites

- Windows / macOS / Linux
- Python 3.x (for local server)
- ~3GB free disk space (for the model)

---

### Step 1 — Install Ollama

Download and install Ollama for your operating system:

👉 **[https://ollama.com/download](https://ollama.com/download)**

> Ollama runs as a background service automatically after installation.

---

### Step 2 — Download the llama3.2 Model

Open your terminal (Command Prompt / PowerShell / Terminal) and run:

```bash
ollama pull llama3.2
```

This downloads the model (~2GB). Wait for it to complete:

```
pulling dde5aa3fc5ff: 100% ██████████ 2.0 GB
pulling 966de95ca8a6: 100% ██████████ 1.4 KB
verifying sha256 digest
writing manifest
success
```

---

### Step 3 — Fix CORS (Windows only)

Browsers block requests to localhost by default. Fix this by running **PowerShell as Administrator**:

```powershell
[System.Environment]::SetEnvironmentVariable("OLLAMA_ORIGINS", "*", "Machine")
```

Then **restart your PC** to apply the change.

> **macOS/Linux:** Set the environment variable in your shell config:
> ```bash
> echo 'export OLLAMA_ORIGINS="*"' >> ~/.bashrc
> source ~/.bashrc
> ```

---

### Step 4 — Clone This Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

---

### Step 5 — Start the Local Server

```bash
python -m http.server 8000
```

---

### Step 6 — Open the Chatbot

Open your browser and go to:

```
http://localhost:8000
```

🎉 **You're ready to chat!**

---

## 📁 Project Structure

```
📦 your-repo/
├── 📄 index.html      # Main HTML structure
├── 🎨 style.css       # All styles & animations
├── ⚙️  script.js       # Chat logic & Ollama API calls
└── 📖 README.md       # This file
```

---

## ⚙️ Configuration

You can change the model or Ollama URL in `script.js`:

```js
const OLLAMA_URL = "http://localhost:11434/api/chat";
const MODEL      = "llama3.2";   // change model here
```

### Other models you can use

| Model | Command | Size | Best For |
|---|---|---|---|
| llama3.2 | `ollama pull llama3.2` | 2GB | General chat (default) |
| llama3.2:1b | `ollama pull llama3.2:1b` | 1.3GB | Low RAM devices |
| mistral | `ollama pull mistral` | 4.1GB | Instruction following |
| phi3 | `ollama pull phi3` | 2.3GB | Fast & lightweight |
| gemma2 | `ollama pull gemma2` | 5.4GB | Google's model |

Just change `const MODEL = "llama3.2"` in `script.js` to whichever model you pull.

---

## ❗ Troubleshooting

### ❌ Cannot connect to Ollama

**Cause:** CORS not configured or Ollama not running.

**Fix:**
1. Run PowerShell as Administrator:
   ```powershell
   [System.Environment]::SetEnvironmentVariable("OLLAMA_ORIGINS", "*", "Machine")
   ```
2. Restart your PC
3. Verify Ollama is running:
   ```bash
   curl http://localhost:11434
   # Should return: Ollama is running
   ```

---

### ❌ `ollama serve` gives port error

```
Error: listen tcp 127.0.0.1:11434: bind: Only one usage of each socket address
```

**This is NOT an error.** It means Ollama is already running in the background. You don't need to run `ollama serve` manually.

---

### ❌ Model not found

```bash
ollama pull llama3.2
```

---

### ❌ `file://` network error

You must use a local server. Never open `index.html` by double-clicking it.

```bash
python -m http.server 8000
# Then open: http://localhost:8000
```

---

### ❌ Python not found

Try:
```bash
python3 -m http.server 8000
```

Or install Python from [https://python.org/downloads](https://python.org/downloads).

---

## 🔄 How It Works

```
User types message
       │
       ▼
script.js sends POST request
to http://localhost:11434/api/chat
       │
       ▼
Ollama receives request
& runs llama3.2 locally
       │
       ▼
Streams tokens back
one by one (like ChatGPT)
       │
       ▼
Browser displays reply
in real-time
```

- The full conversation history is sent every time so the AI remembers context
- Streaming is enabled so replies appear instantly as they're generated
- Everything stays on your machine — zero data sent externally

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

1. Fork the repo
2. Create your branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- [Ollama](https://ollama.com) — for making local LLMs incredibly easy to run
- [Meta](https://ai.meta.com) — for the open-source llama3.2 model

---

<p align="center">Made with ❤️ — runs 100% on your machine</p>
