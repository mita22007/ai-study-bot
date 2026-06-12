// =========================================
// StudyBot AI – Gemini Version
// =========================================

class StudyBot {
  constructor() {
    this.history = [];
    this.currentMode = "general";
    this.isLoading = false;
  }

  setMode(mode) {
    this.currentMode = mode;
    this.history = [];
  }

  clearHistory() {
    this.history = [];
  }

  async sendMessage(userText) {
    if (this.isLoading) return null;
    if (!userText.trim()) return null;

    this.isLoading = true;

    try {
      const systemPrompt = MODES[this.currentMode].system;

      const conversation = [
        {
          role: "user",
          parts: [
            {
              text: `${systemPrompt}\n\nUser Question: ${userText}`
            }
          ]
        }
      ];

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents: conversation,
            generationConfig: {
              temperature: 0.7,
              topP: 0.9,
              maxOutputTokens: 1000
            }
          })
        }
      );

      if (!response.ok) {
        const responseText = await response.text();

if (!response.ok) {
  throw new Error(responseText);
}

const data = JSON.parse(responseText);
      }

      const data = await response.json();

      const replyText =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry, I couldn't generate a response.";

      this.history.push({
        role: "user",
        content: userText
      });

      this.history.push({
        role: "assistant",
        content: replyText
      });

      this.isLoading = false;

      return {
        success: true,
        text: replyText
      };

    } catch (error) {
  console.error(error);

  this.isLoading = false;

  return {
    success: false,
    text: error.message
  };
}
    }
  }
