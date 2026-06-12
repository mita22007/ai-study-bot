class UI {
  constructor() {
    this.chatWindow = document.getElementById("chat-window");
  }

  addMessage(text, sender = "bot") {
    const row = document.createElement("div");
    row.className = `msg-row ${sender}`;

    row.innerHTML = `
      <div class="msg-avatar">
        ${sender === "bot" ? "🤖" : "👤"}
      </div>
      <div class="msg-bubble">${text}</div>
    `;

    this.chatWindow.appendChild(row);
    this.chatWindow.scrollTop = this.chatWindow.scrollHeight;
  }

  clearChat() {
    this.chatWindow.innerHTML = "";
  }
}