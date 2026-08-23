window.BILLBIF_PROJECT_ZH = {
  "p2.archFigureCaption":"AMR、UAV 與融合系統架構圖。",
  "p3.mappingFigureCaption":"跨運車定位融合系統架構圖。",
  "p3.selectionTitle":"為什麼選擇這個定位融合架構？",
  "p3.mappingRationale":"港口場域同時面臨 GNSS 遮蔽、多路徑效應，以及重複或特徵不足的地圖區域：SBG GNSS 在訊號品質良好時提供可靠的全球約束；NDT 以 LiDAR 與既有地圖匹配，但需要穩定的初始估計，否則可能發散。系統因此以依品質調整權重的 EKF 降低單一來源失效風險，並將全域修正與 KISS-ICP 的局部連續里程計分開，讓導航在修正長期漂移時仍維持平順的 odom → base_link 位姿。",
  "home.status":"網站正在建置中。",
  "p1.overviewText":"本計畫以自主移動機器人（AMR）驗證在缺乏先驗高精地圖的環境中，透過即時感知、建圖與探索逐步接近指定目標。系統將 LiDAR 環境掃描與 IMU 位姿資訊整合，持續更新可行駛區域與動態障礙資訊。",
  "p1.architectureText":"系統以 ROS 2 串接感知、定位、建圖、導航與底盤控制。目標位於已知區域時由 Nav2 規劃路徑；位於未知區域時，Frontier Exploration 選擇最接近最終目標的已知／未知邊界，產生中繼航點並逐步擴張地圖。",
  "p1.implementationText":"模擬端使用 Isaac Sim 與 ROS 2 Bridge 傳遞感測與控制資料，並以 RTAB-Map、Nav2 驗證流程；實車端採用 2D LiDAR、IMU、Cartographer SLAM、EKF 與差速底盤控制，將全域與局部成本地圖分層用於規劃與避障。",
  "p1.experimentsText":"實車回環實驗以相同 rosbag 重複五次：平均 x／y 位移約 0.016 m／0.039 m，平面位置平均偏移約 0.043 m，yaw 平均偏移約 0.11°。未知走廊測試中，系統先原地旋轉使定位收斂，再由前沿引導重規劃路徑。",
  "p1.resultsText":"在目標初始位於未知區域的室內走廊場景中，AMR 能持續建圖、更新前沿與成本地圖，最後安全抵達目標容許誤差內；過程未出現碰撞或明顯振盪。",
  "p2.overviewText":"本計畫建立以操作控制中心（OCC）為核心的 AMR–UAV 異質載具協同架構，目標支援智慧物流配送、公共空間目標追蹤與突發事件應變。AMR 負責地面運輸、建圖、導航與區域管制；UAV 用於空中觀察及受限區域的接續追蹤。",
  "p2.architectureText":"架構由 OCC、AMR 與 UAV 三個子系統組成。OCC 位於高階任務與監控層，整合載具狀態、位置、任務與目標資訊；AMR 維持自身導航控制，UAV 由 PX4 處理姿態與飛行安全，降低高階協調與底層控制的耦合。",
  "p2.taskText":"目前的任務分配由 OCC 統一派送與監控：依情境指派 AMR 執行追蹤、封鎖、支援或運輸，並於需要時由 UAV 接續空中觀察。自動化分配演算法尚未列為已完成成果，而是建立在此任務與狀態介面的後續工作。",
  "p2.decisionText":"OCC 彙整 AMR、UAV 與目標追蹤資訊，提供任務派送、狀態回傳與應變決策所需的共同視圖。未來的決策模組將可考量任務時間、路徑長度、電量、載具可用性、安全風險與優先權，實現自動切換與協同。",
  "p2.resultsText":"已完成 OCC、AMR 與 UAV 的基本整合：AMR 可於實驗環境建圖與導航，UAV 完成 PX4 通訊及任務指令接收，OCC 可統一監控與派送。全自動任務切換、AMR–UAV 接力追蹤與智慧決策仍為未來工作。",
  "p3.overviewText":"本整合型研究聚焦於重型自主平台在建築與港口場域的數位化轉型、定位、導航、感知與 OCC 協調。港口自動化設計比較車端自主感知與基礎設施輔助兩種路徑，並以可動態調整的系統架構因應施工、事故與交通管制。",
  "p3.twinText":"數位孿生導向的系統設計以場域、車輛、感知與任務狀態的共同模型為基礎，支援在部署前驗證定位與導航流程，並讓 OCC 可依作業條件更新路網與任務規則，而不必重新建立整張地圖。",
  "p3.mappingText":"定位採 Global Pose 與 Local Odometry 分層：SBG GNSS 與 NDT 提供全域約束，EKF 依訊號品質融合來源；KISS-ICP 維持 odom → base_link 的短期連續性，map → odom 則負責全域修正。",
  "p3.platformText":"導航以 Nav2 為核心，Route Server 表達場域主要通行關係，Global Planner 與 Local Controller 處理路徑規劃與追蹤，LiDAR 障礙資訊輸入 Costmap。Nav2 Waypoint Bridge 可將導航結果轉為既有下控系統使用的 waypoint 格式。",
  "p3.constructionText":"建築應用是此重型自主平台研究的目標場域之一。模組化的定位、路網與 OCC 架構可支援施工進度、封閉區域與作業規則變動下的任務調度；詳細的現場驗證將隨後續研究階段補充。",
  "p3.portText":"台中港感知規劃以安全與遠端接管為目標：高速直行的有效偵測距離設定為至少 35 m、低速轉彎路徑覆蓋至少 5–6 m、側向掃掠外擴至少 1.5 m，並要求 360° 車體周邊視野與近場低盲區解析度。",
  "p3.resultsText":"已提出定位融合、拓撲路網與動態 Route Graph 的系統設計；OCC 可依施工、事故或交通管制更新路網而不需重新建圖。下方影片展示建圖成果。"
};
Object.assign(window.BILLBIF_PROJECT_ZH, {
  "p3.selectionTitle":"定位融合設計",
  "p3.mappingRationale":"此定位層的設計目標是在大型戶外與半室內港口場域中，同時維持全域位置一致性與導航所需的連續局部位姿。港口常有 GNSS 遮蔽、多路徑效應，以及重複或特徵不足的地圖區域：SBG GNSS 在訊號品質良好時提供可靠的全球約束；NDT 以 LiDAR 與既有地圖匹配，但需要穩定的初始估計，否則可能發散。系統因此以依品質調整權重的 EKF 降低單一來源失效風險，並將全域修正與 KISS-ICP 的局部連續里程計分開，讓導航在修正長期漂移時仍維持平順的 odom → base_link 位姿。",
  "p3.carlaCaption":"CARLA 模擬建立的高精點雲。",
  "p3.realCaption":"實體平台建立的高精點雲。",
  "p3.navigationTitle":"Route 引導的自由規劃導航",
  "p3.navigationText":"導航設計以 Route Server 表達場域的主要通行關係，提供巡檢與運輸任務可預期的拓撲骨架；同時保留 Nav2 的 Global Planner、Local Controller 與 Costmap，讓系統能在起點或目標不位於 Route Graph 節點時自由銜接首末段路徑，並依 LiDAR 即時處理局部障礙物與繞行需求。此分工讓 OCC 可因施工、事故或交通管制動態更新路網，而車端仍保有對環境變化的即時規劃能力。",
  "p3.nav2Caption":"實體平台的 Nav2 路徑規劃與追蹤成果。",
  "p3.confidentiality":"本計畫與合作廠商共同進行；為尊重場域、作業流程與資料保密需求，網站僅展示經整理後的技術架構、點雲與導航成果，不公開可辨識的場域細節。"
});
