window.BILLBIF_NOTES_ZH = {
  "notes.kicker":"技術筆記",
  "notes.title":"技術筆記",
  "notes.intro":"依技術領域整理的實作筆記、整合經驗與可持續擴充的教學索引。先選擇大分類，再深入各項主題。",
  "notes.isaac.title":"Isaac Sim",
  "notes.isaac.description":"模擬環境、ROS 2 整合與系統原型開發。",
  "notes.ros.title":"ROS 2",
  "notes.ros.description":"節點、通訊、TF 與導航整合筆記。",
  "notes.localization.title":"定位",
  "notes.localization.description":"GNSS、LiDAR、里程計與感測融合。",
  "notes.sensors.title":"感測器",
  "notes.sensors.description":"LiDAR、相機、IMU 與資料串接。",
  "notes.networking.title":"網路",
  "notes.networking.description":"跨裝置通訊、Bridge 與系統連線。",
  "notes.available":"進入分類 →",
  "notes.comingSoon":"內容持續整理中",
  "notes.back":"← 返回技術筆記",
  "notes.backIsaac":"← 返回 Isaac Sim",
  "notes.isaac.kicker":"分類：Isaac Sim",
  "notes.isaac.intro":"從基礎安裝開始，逐步整理與 ROS 2 連線、Action Graph 及模擬感測器整合相關的實作筆記。",
  "notes.installation.title":"安裝",
  "notes.installation.description":"建立可重現的 Isaac Sim、GPU 與 ROS 2 開發環境。",
  "notes.actionGraph.title":"Action Graph 與 ROS 2 Bridge",
  "notes.actionGraph.description":"將模擬感測器、時鐘、TF 與 ROS 2 topics 串接成可觀察的資料流。",
  "notes.read":"閱讀筆記 →",
  "notes.article.kicker":"Isaac Sim 技術筆記",
  "notes.installation.articleTitle":"安裝 Isaac Sim",
  "notes.installation.lead":"此筆記將整理建立可重現 Isaac Sim 開發環境的流程。",
  "notes.installation.pageLead":"以 Docker、NVIDIA Container Toolkit 與 ROS 2 為核心的 Isaac Sim 5.x 安裝、啟動與通訊設定流程。",
  "notes.installation.prerequisites":"先決條件",
  "notes.installation.prerequisitesTextHtml":"先確認主機已安裝 Docker；可用 <code>docker run hello-world</code> 驗證。本頁依 Isaac Sim Docker 安裝流程整理，實際 image、版本與相依套件仍應以 <a href=\"https://docs.isaacsim.omniverse.nvidia.com/5.1.0/installation/install_container.html\">NVIDIA 官方文件</a>為準。",
  "notes.installation.versionNoteHtml":"本筆記採用 <code>nvcr.io/nvidia/isaac-sim:5.1.0</code>；不同版本的容器指令、授權條款或相依套件可能不同。",
  "notes.actionGraph.articleTitle":"Action Graph 與 ROS 2 Bridge",
  "notes.actionGraph.lead":"此筆記將整理如何把 Isaac Sim 的資料流連接到 ROS 2。",
  "notes.coverage":"本筆記將涵蓋",
  "notes.installation.coverage":"系統與 GPU 需求、安裝方式、首次啟動檢查，以及 ROS 2 環境相容性。",
  "notes.actionGraph.coverage":"ROS 2 Bridge 啟用、Action Graph 節點、感測器 topic、TF 與時鐘同步。",
  "notes.placeholder":"示範內容已建立；後續可在此加入指令、圖片、設定檔與常見問題。"
};

(() => {
  if (document.body?.dataset.page !== "notes-isaac-action-graph") return;
  const copy = [
    [".note-body > .lead", "A reference collection of complete Isaac Sim-to-ROS 2 Action Graphs and the corresponding node-configuration steps.", "依主題整理 Isaac Sim 與 ROS 2 串接時使用的完整 Action Graph，以及對應的節點設定步驟。"],
    [".note-callout p", "Each topic starts with its complete primary architecture diagram, followed by the original setup screenshots for checking nodes, topics, and parameters step by step.", "每一節最上方皆為該主題最完整的主架構圖；下方保留原始操作截圖，方便逐步比對節點、topic 與參數設定。"],
    ["#clock > p", "Publishes /clock from simulation time so ROS 2 nodes operate on a shared time base.", "以模擬時間發布 /clock，讓 ROS 2 節點在同一個時間基準下運作。"],
    ["#lidar-2d > p", "2D LiDAR scan-data and ROS 2 topic-publication configuration.", "2D LiDAR 的掃描資料與 ROS 2 topic 發布設定。"],
    ["#lidar-3d > p", "Builds an RTX LiDAR point-cloud data flow and connects it to ROS 2.", "以 RTX LiDAR 建立點雲資料流，並串接至 ROS 2。"],
    ["#controller > p", "Converts ROS 2 control input into the simulated vehicle control data flow.", "將 ROS 2 控制輸入轉為模擬載具的控制資料流。"],
    ["#imu > p", "IMU sensor-data publication and coordinate-frame configuration.", "IMU 感測資料發布與座標框架相關設定。"],
    ["#odometry-tf > p", "Publishes odometry and TF to establish the simulated-vehicle pose data chain for ROS 2.", "發布 odometry 與 TF，建立模擬載具到 ROS 2 的位姿資料鏈。"],
    ["#camera > p", "Camera sensor image and related ROS 2 information Action Graph configuration.", "Camera 感測器影像與相關 ROS 2 資訊的 Action Graph 設定。"],
    ["#keyboard > p", "Connects keyboard input to vehicle control for testing manual operation in simulation.", "鍵盤輸入與載具控制的串接設定，可用於測試模擬中的手動操作。"]
  ];
  document.addEventListener("billbif-languagechange", event => {
    copy.forEach(([selector, en, zh]) => {
      const element = document.querySelector(selector);
      if (element) element.textContent = event.detail.language === "zh" ? zh : en;
    });
  });
})();
