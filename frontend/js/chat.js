// Clinix-AI - chat.js
// Handles chat UI, quick replies, typing effect and symptom flow
// TODO: Connect to backend / AI API later

let chatHistory = [];
let isTyping = false;

// Quick reply buttons data
const QUICK_REPLIES = [
  "I have Fever",
  "I have Headache",
  "Cough / Cold",
  "Stomach Pain",
  "Find Hospital"
];

function addMessage(text, sender) {
  const chatBox = document.getElementById("chatBox");
  if (!chatBox) return;

  const div = document.createElement("div");
  div.className = sender === "user" ? "msg user-msg" : "msg ai-msg";
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;

  chatHistory.push({ sender: sender, text: text });
}

function showTyping() {
  if (isTyping) return;
  isTyping = true;
  const chatBox = document.getElementById("chatBox");
  if (!chatBox) return;

  const div = document.createElement("div");
  div.className = "msg ai-msg typing";
  div.id = "typingMsg";
  div.innerText = "Clinix-AI typing...";
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function hideTyping() {
  isTyping = false;
  const t = document.getElementById("typingMsg");
  if (t) t.remove();
}

function getAIReply(userText) {
  let q = userText.toLowerCase();

  if (q.includes("fever")) {
    return "Do you have fever? Since how many days? Drink plenty of water and take rest. If fever is above 102F, please visit a nearby hospital. Shall I suggest a hospital for you?";
  }
  if (q.includes("headache")) {
    return "For headache, please take rest and avoid bright light and mobile screen for some time. If it feels like migraine, it is better to consult a General doctor.";
  }
  if (q.includes("cough") || q.includes("cold")) {
    return "For Cough / Cold, drink warm water and take steam. If it continues for more than 3 days, please consult a General / Pulmonology doctor.";
  }
  if (q.includes("stomach")) {
    return "For stomach pain, take light food and avoid spicy food. If you have vomiting or loose motions, take ORS to avoid dehydration.";
  }
  if (q.includes("hospital") || q.includes("doctor")) {
    return "I can show you nearby hospitals. Please search by city on the Hospitals page, or tell me your city name and I will suggest.";
  }
  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return "Hi! I am Clinix-AI. What is your health problem? You can tell me Fever, Headache, Cough or anything, I will help you.";
  }

  return "Got it. Can you tell me in a little more detail? Since when do you have this problem? Do you have Fever / Pain / Cough? Based on that I will suggest a hospital.";
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  if (!input) return;
  let text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  showTyping();
  setTimeout(() => {
    hideTyping();
    let reply = getAIReply(text);
    addMessage(reply, "ai");
  }, 800);
}

function sendQuickReply(text) {
  addMessage(text, "user");
  showTyping();
  setTimeout(() => {
    hideTyping();
    let reply = getAIReply(text);
    addMessage(reply, "ai");
  }, 800);
}

function renderQuickReplies() {
  const box = document.getElementById("quickReplies");
  if (!box) return;
  box.innerHTML = "";
  QUICK_REPLIES.forEach(q => {
    const btn = document.createElement("button");
    btn.className = "quick-btn";
    btn.innerText = q;
    btn.onclick = () => sendQuickReply(q);
    box.appendChild(btn);
  });
}

// Enter key to send
document.addEventListener("DOMContentLoaded", () => {
  renderQuickReplies();
  addMessage("Hi! I am Clinix-AI. What is your health problem? Tap a button below or type here.", "ai");

  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");
  if (input) {
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") sendMessage();
    });
  }
  if (sendBtn) {
    sendBtn.addEventListener("click", sendMessage);
  }
});
