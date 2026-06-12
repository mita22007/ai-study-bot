const bot = new StudyBot();
const ui = new UI();

const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

ui.addMessage(MODES.general.welcome, "bot");

async function sendMessage() {
  const text = input.value.trim();

  if (!text) return;

  ui.addMessage(text, "user");
  input.value = "";

  const reply = await bot.sendMessage(text);

  if (reply?.success) {
    ui.addMessage(reply.text, "bot");
  } else {
    ui.addMessage(reply?.text|| "Unknown Error", "bot");
  }
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-btn")
      .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");

    const mode = btn.dataset.mode;

    bot.setMode(mode);

    ui.clearChat();

    ui.addMessage(MODES[mode].welcome, "bot");

    document.getElementById("mode-title").textContent =
      MODES[mode].label;

    document.getElementById("mode-desc").textContent =
      MODES[mode].desc;
  });
});

document.getElementById("clear-btn")
  .addEventListener("click", () => {
    bot.clearHistory();
    ui.clearChat();
    ui.addMessage(MODES[bot.currentMode].welcome, "bot");
  });