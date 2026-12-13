(() => {
  const translations = { zh: {
    "brand.role":"工程作品集","nav.home":"首頁","nav.projects":"計畫","nav.systems":"系統與技術開發","infra.title":"AI 服務與安全基礎設施","nav.projectSections":"展開或收合專案子頁","infra.architecture":"系統架構","infra.defense":"縱深防禦","infra.network":"內外網路隔離","infra.applications":"AI 應用服務","infra.validation":"實作與驗證","nav.notes":"技術筆記","notes.all":"所有筆記","notes.isaac.title":"Isaac Sim","notes.overview":"概覽","notes.installation.title":"安裝","notes.actionGraph.title":"Action Graph 與 ROS 2 Bridge","nav.outputs":"研究成果","nav.videos":"展示影片","nav.documents":"論文／文件","nav.about":"關於我",
    "home.eyebrow": "工程作品集",
    "home.title": "自主系統與安全 AI",
    "home.intro": "專注於移動機器人、多機器人協調、數位孿生，以及由本機模型支援的 AI 網頁服務。",
    "home.browse": "瀏覽研究計畫 ↓",
    "home.edge": "公開 HTTPS 入口",
    "home.gateway": "雙 KVM 閘道",
    "home.inference": "本機模型推論",
    "home.caseLink": "查看工程案例 →",
    "home.featured": "精選計畫",
    "home.demo": "展示影片",
    "home.demoText": "各計畫的展示影片可於對應的計畫頁面觀看。",
    "home.documents": "論文／文件",
    "home.documentsText": "研究成果與相關文件將於此處補充。",
    "home.about": "關於我",
    "home.aboutText": "個人簡介與聯絡資訊將於此處補充。",
    "card.explore": "查看計畫 →",
    "p1.topic": "LiDAR · ROS 2 · Nav2",
    "p2.topic": "地面與空中機器人",
    "p3.topic": "CARLA · 定位 · 營運控制中心",
    "p1.title":"無地圖自主導航系統","p1.short":"為沒有預先建立地圖的環境打造穩健的導航工作流程。","p1.lead":"一套不依賴預建地圖即可運作的自主導航系統。","p1.overview":"概述","p1.architecture":"系統架構","p1.implementation":"實作","p1.experiments":"實驗","p1.results":"成果","p1.overviewText":"計畫概述與研究背景將於此處補充。","p1.architectureText":"系統元件、資料流程與執行架構將於此處補充。","p1.implementationText":"實作細節、軟體堆疊與硬體整合將於此處補充。","p1.experimentsText":"實驗設計與評估方法將於此處補充。","p1.demo1":"導航展示 01","p1.demo2":"導航展示 02",
    "p2.title":"多機器人任務分配與決策協調框架","p2.short":"用於跨機器人團隊分配任務與協調決策的框架。","p2.lead":"一套支援多台自主機器人進行協調式任務分配與決策的框架。","p2.overview":"概述","p2.architecture":"系統架構","p2.task":"任務分配","p2.decision":"決策協調","p2.results":"模擬成果","p2.overviewText":"計畫動機、範圍與目標將於此處補充。","p2.architectureText":"協調架構與通訊模型將於此處補充。","p2.taskText":"任務表示、分配策略與限制條件將於此處補充。","p2.decisionText":"決策協調方法與團隊層級策略將於此處補充。","p2.demo":"模擬展示",
    "p3.title":"數位孿生與港區重型自主載具","p3.short":"面向港區自動化的數位孿生、定位、建圖與自主系統研究。","p3.lead":"整合定位、建圖、導航與 OCC 協同控制的港區自動化系統","p3.overview":"概述","p3.twin":"數位孿生","p3.mapping":"定位／建圖","p3.platform":"自主平台","p3.port":"港口自動化","p3.results":"成果","p3.overviewText":"計畫背景、目標與研究範圍將於此處補充。","p3.twinText":"數位孿生模型、模擬流程與系統整合將於此處補充。","p3.mappingText":"作業環境的定位與建圖方法將於此處補充。","p3.platformText":"平台架構、感測、控制與協調細節將於此處補充。","p3.portText":"港口自動化的應用情境與協調機制將於此處補充。","p3.demo":"建圖展示"
  }};
  Object.assign(translations.zh, window.BILLBIF_PROJECT_ZH || {}, window.BILLBIF_NOTES_ZH || {});
  Object.assign(translations.zh, window.BILLBIF_SYSTEMS_ZH || {});
  const key = "billbif-language";
  const pageMetadata = {
    home: { number: null, en: "billbif | Engineering Portfolio", zh: "billbif｜工程作品集" },
    mapless: { number: "01", en: "Map-less Navigation | billbif", zh: "無地圖自主導航系統｜billbif" },
    "multi-robot": { number: "02", en: "Multi-Robot Coordination | billbif", zh: "多機器人協調系統｜billbif" },
    "digital-twin": { number: "03", en: "Digital Twin & Heavy-Duty Autonomous Platforms for Port Automation | billbif", zh: "數位孿生與港區重型自主載具｜billbif" },
    notes: { number: null, en: "Technical Notes | billbif", zh: "技術筆記｜billbif" },
    "notes-isaac": { number: null, en: "Isaac Sim Notes | billbif", zh: "Isaac Sim 技術筆記｜billbif" },
    "notes-isaac-installation": { number: null, en: "Isaac Sim Installation | billbif", zh: "Isaac Sim 安裝｜billbif" },
    "notes-isaac-action-graph": { number: null, en: "Isaac Sim Action Graph & ROS 2 Bridge | billbif", zh: "Isaac Sim Action Graph 與 ROS 2 Bridge｜billbif" }
  };
  const setLanguage = language => {
    const lang = language === "zh" ? "zh" : "en";
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = lang === "zh" ? translations.zh[element.dataset.i18n] || element.dataset.en : element.dataset.en;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(element => {
      element.innerHTML = lang === "zh" ? translations.zh[element.dataset.i18nHtml] || element.dataset.enHtml : element.dataset.enHtml;
    });
    document.querySelectorAll("[data-lang]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === lang)));
    const metadata = pageMetadata[document.body.dataset.page];
    if (metadata) {
      document.title = lang === "zh" ? metadata.zh : metadata.en;
      const projectLabel = document.querySelector(".page-header .eyebrow");
      if (projectLabel && metadata.number) projectLabel.textContent = lang === "zh" ? `計畫 ${metadata.number}` : `Project ${metadata.number}`;
    }
    const menu = document.querySelector(".menu-toggle");
    if (menu) menu.setAttribute("aria-label", lang === "zh" ? "切換導覽選單" : "Toggle navigation");
    document.querySelector("#site-sidebar")?.setAttribute("aria-label", lang === "zh" ? "主要導覽" : "Primary navigation");
    document.querySelector(".language-switcher")?.setAttribute("aria-label", lang === "zh" ? "語言" : "Language");
    if (document.body.dataset.page.startsWith("notes-isaac-")) {
      const back = document.querySelector(".note-back");
      if (back) back.textContent = lang === "zh" ? translations.zh["notes.backIsaac"] : "← Back to Isaac Sim";
    }
    try {
      localStorage.setItem(key, lang);
    } catch {
      // The current page can still switch languages when storage is disabled.
    }
    document.dispatchEvent(new CustomEvent("billbif-languagechange", { detail: { language: lang } }));
  };
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-i18n]").forEach(element => { element.dataset.en = element.textContent; });
    document.querySelectorAll("[data-i18n-html]").forEach(element => { element.dataset.enHtml = element.innerHTML; });
    document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
    let savedLanguage;
    try {
      savedLanguage = localStorage.getItem(key);
    } catch {
      // Some browsers restrict storage for pages opened from local files.
    }
    setLanguage(savedLanguage || "en");
  });
})();
