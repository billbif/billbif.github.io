import { askAssistant } from "./assistant-api.js?v=20261213.1";

const translations = {
  en: {
    title: "AI Assistant",
    open: "Open AI chat",
    minimize: "Minimize chat",
    expand: "Expand chat",
    close: "Close chat",
    welcome: "Welcome",
    introduction: "Ask about the projects, technical notes, and AI infrastructure in this portfolio.",
    conversation: "Conversation",
    question: "Your question",
    placeholder: "Type a question…",
    send: "Send",
    you: "You",
    offline: "AI service not connected",
    ready: "Ready to answer",
    pending: "Waiting for a reply…",
    failed: "The request failed. Please try again."
  },
  zh: {
    title: "AI 助手",
    open: "開啟 AI 聊天",
    minimize: "收合聊天",
    expand: "展開聊天",
    close: "關閉聊天",
    welcome: "歡迎使用",
    introduction: "你可以在這裡詢問作品集中的研究計畫、技術筆記及 AI 基礎設施。",
    conversation: "聊天訊息",
    question: "你的問題",
    placeholder: "輸入想問的問題…",
    send: "傳送",
    you: "你",
    offline: "AI 服務尚未連線",
    ready: "可以開始提問",
    pending: "正在等待回覆…",
    failed: "無法取得回覆，請再試一次。"
  }
};

const widget = document.createElement("div");
widget.className = "portfolio-assistant";
widget.innerHTML = `
  <button class="assistant-launcher" type="button" aria-controls="portfolio-assistant-panel" aria-expanded="false">
    <span class="assistant-bulb" aria-hidden="true"></span>
  </button>
  <section class="assistant-panel" id="portfolio-assistant-panel" aria-labelledby="portfolio-assistant-title" hidden>
    <header class="assistant-header">
      <span class="assistant-avatar" aria-hidden="true"><span class="assistant-bulb"></span></span>
      <div class="assistant-heading">
        <h2 id="portfolio-assistant-title" data-assistant-text="title" tabindex="-1"></h2>
        <p class="assistant-status" id="portfolio-assistant-status" role="status"></p>
      </div>
      <div class="assistant-controls">
        <button class="assistant-icon-button assistant-minimize" type="button" aria-controls="portfolio-assistant-body" aria-expanded="true">
          <span aria-hidden="true">−</span>
        </button>
        <button class="assistant-icon-button assistant-close" type="button">
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </header>
    <div class="assistant-body" id="portfolio-assistant-body">
      <div class="assistant-conversation" role="log" tabindex="0">
        <div class="assistant-welcome">
          <strong data-assistant-text="welcome"></strong>
          <p data-assistant-text="introduction"></p>
        </div>
      </div>
      <form class="assistant-composer">
        <label for="portfolio-assistant-question" data-assistant-text="question"></label>
        <div class="assistant-compose-row">
          <textarea id="portfolio-assistant-question" rows="2" required autocomplete="off" aria-describedby="portfolio-assistant-status"></textarea>
          <button class="assistant-send" type="submit" data-assistant-text="send" disabled></button>
        </div>
      </form>
    </div>
  </section>`;

const launcher = widget.querySelector(".assistant-launcher");
const panel = widget.querySelector(".assistant-panel");
const heading = widget.querySelector("#portfolio-assistant-title");
const minimize = widget.querySelector(".assistant-minimize");
const close = widget.querySelector(".assistant-close");
const body = widget.querySelector(".assistant-body");
const conversation = widget.querySelector(".assistant-conversation");
const form = widget.querySelector(".assistant-composer");
const input = widget.querySelector("textarea");
const send = widget.querySelector(".assistant-send");
const status = widget.querySelector(".assistant-status");

const connected = typeof askAssistant === "function";
let language = document.documentElement.lang === "zh-Hant" ? "zh" : "en";
let view = "closed";
let connectionState = connected ? "ready" : "offline";

const labelButton = (button, text) => {
  button.setAttribute("aria-label", text);
  button.title = text;
};

const labelDisclosure = () => {
  const copy = translations[language];
  labelButton(minimize, view === "minimized" ? copy.expand : copy.minimize);
  minimize.firstElementChild.textContent = view === "minimized" ? "+" : "−";
};

const renderConnection = () => {
  status.textContent = translations[language][connectionState];
  status.dataset.state = connectionState;
  input.readOnly = connectionState === "pending";
  send.disabled = !connected || input.readOnly || !input.value.trim();
};

const renderLanguage = () => {
  const copy = translations[language];
  widget.querySelectorAll("[data-assistant-text]").forEach(element => {
    element.textContent = copy[element.dataset.assistantText];
  });
  labelButton(launcher, copy.open);
  labelButton(close, copy.close);
  labelDisclosure();
  conversation.setAttribute("aria-label", copy.conversation);
  input.placeholder = copy.placeholder;
  renderConnection();
};

const setView = nextView => {
  view = nextView;
  const closed = view === "closed";
  const open = view === "open";
  widget.dataset.view = view;
  launcher.hidden = !closed;
  launcher.setAttribute("aria-expanded", String(!closed));
  panel.hidden = closed;
  body.hidden = !open;
  minimize.setAttribute("aria-expanded", String(open));
  labelDisclosure();

  const focusTarget = closed ? launcher : open ? heading : minimize;
  focusTarget.focus({ preventScroll: true });
  if (open) conversation.scrollTop = conversation.scrollHeight;
};

const appendMessage = (speaker, text) => {
  const message = document.createElement("div");
  message.className = "assistant-message";
  message.dataset.speaker = speaker;
  const author = document.createElement("strong");
  author.dataset.assistantText = speaker === "visitor" ? "you" : "title";
  author.textContent = translations[language][author.dataset.assistantText];
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  message.append(author, paragraph);
  conversation.append(message);
  conversation.scrollTop = conversation.scrollHeight;
  return message;
};

launcher.addEventListener("click", () => setView("open"));
minimize.addEventListener("click", () => setView(view === "open" ? "minimized" : "open"));
close.addEventListener("click", () => setView("closed"));
panel.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.stopPropagation();
    setView("closed");
  }
});

input.addEventListener("input", () => {
  send.disabled = !connected || input.readOnly || !input.value.trim();
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  const question = input.value.trim();
  if (!connected || send.disabled || !question) return;

  const message = appendMessage("visitor", question);
  const draft = input.value;
  input.value = "";
  connectionState = "pending";
  renderConnection();
  try {
    const answer = await askAssistant({ question, language });
    if (typeof answer !== "string" || !answer.trim()) throw new Error("Empty assistant response");
    appendMessage("assistant", answer);
    connectionState = "ready";
  } catch {
    message.remove();
    input.value = draft;
    connectionState = "failed";
  }
  renderConnection();
});

document.addEventListener("billbif-languagechange", event => {
  language = event.detail.language === "zh" ? "zh" : "en";
  renderLanguage();
});

const viewport = window.visualViewport;
if (viewport) {
  const syncViewport = () => {
    const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
    widget.style.setProperty("--assistant-viewport-inset", `${inset}px`);
    widget.style.setProperty("--assistant-viewport-height", `${viewport.height}px`);
  };
  viewport.addEventListener("resize", syncViewport);
  viewport.addEventListener("scroll", syncViewport);
  syncViewport();
}

widget.dataset.view = view;
renderLanguage();
document.body.append(widget);
