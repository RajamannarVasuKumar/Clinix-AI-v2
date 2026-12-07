// Clinix-AI - chat.js
// Handles chat UI, quick replies, typing effect and symptom flow
// TODO: Connect to backend / AI API later

let chatHistory = [];
let isTyping = false;

// Quick reply buttons data
const QUICK_REPLIES = [
  "Fever undi",
  "Headache undi",
  "Cough / Cold",
  "Stomach pain",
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

  if (q.includes("fever") || q.includes("jwaram")) {
    return "Fever unda? Enni rojula nundi undi? Paracetamol veyakunda, ekkuva neellu thagu. 102F kanna ekkuva unte, daggarlo hospital ki velladam better. Nenu hospital suggest cheyala?";
  }
  if (q.includes("headache") || q.includes("tala")) {
    return "Headache ki rest theesuko, light thakkuva chesuko. Ekkuva sepu phone chudaku. Migraine la anipisthe, General doctor ni kalavadam better.";
  }
  if (q.includes("cough") || q.includes("cold") || q.includes("dagg")) {
    return "Cough / Cold ki warm water, steam theesuko. 3 rojula kanna ekkuva unte, General / Pulmonology doctor ni kalavandi.";
  }
  if (q.includes("stomach") || q.includes("kadupu")) {
    return "Stomach pain ki light food theesuko, spicy avoid chey. Vomiting / loose motions unte, dehydration avvakunda ORS theesuko.";
  }
  if (q.includes("hospital") || q.includes("doctor")) {
    return "Nenu neeku daggarlo unna hospitals chupistha. Painunna Hospitals page lo city search chey, ledha city peru cheppu - nenu suggest chestha.";
  }
  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return "Hi! Nenu Clinix-AI ni. Neeku em problem undi? Fever, Headache, Cough - edaina cheppu, nenu help chestha.";
  }

  return "Ardham ayyindi. Konchem detail ga cheppava? Eppati nundi problem undi? Fever / Pain / Cough emaina unda? Danini batti nenu hospital suggest chestha.";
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
  addMessage("Hi! Nenu Clinix-AI ni. Neeku em health problem undi? Kindha button noku ledha type chey.", "ai");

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
