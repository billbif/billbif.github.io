**Isaac sim docke安裝（[**Isaac Sim 5.0.0**](https://docs.isaacsim.omniverse.nvidia.com/5.1.0/installation/install_container.html)）**

**首先要先確保該電腦已安裝好 dock**，可用**docker run hello-world**指令進行驗證，而後依照以下指令依序安裝isaac sim容器（不同版本指令可能會有所不同，建議去以上網址查看最新版的安裝指令）
```bash
＃Configure the repository  

curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | sudo gpg --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg \

    && curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | \

    sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' | \

    sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list \
    && \
    sudo apt-get update

＃Install the NVIDIA Container Toolkit packages
sudo apt-get install -y nvidia-container-toolkit
sudo systemctl restart docker

＃Configure the container runtime
sudo nvidia-ctk runtime configure --runtime=docker
sudo systemctl restart docker

＃Verify NVIDIA Container Toolkit
docker run --rm --runtime=nvidia --gpus all ubuntu nvidia-smi
```

```bash
curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | \
```

這段指令是透過curl從NVIDIA官方網站下載套件簽章金鑰（GPG key），Linux套件系統（apt）會驗證套件來源是否可信，沒有這個key，之後安裝NVIDIA套件會被視為不安全來源。
在指令中curl 是一個用來透過各種網路協定（如HTTP、HTTPS）下載或傳送資料的指令列工具，常用來從網路取得檔案或API回傳內容，而-fsSL為常見的下載參數組，-f代表fail silently，也就是若請求失敗不要輸出錯誤頁內容，-s代表 silent，關閉進度條與非必要輸出，-S代表 show error，搭配-s使用，若發生錯誤仍顯示錯誤訊息，-L代表follow redirects，自動跟隨HTTP重新導向，整體來說-fsSL用於請求失敗時顯示錯誤訊息，避免輸出錯誤頁內容，並自動跟隨重新導向，確保後續管線僅處理正確的金鑰資料。

```bash
sudo gpg --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg
```

這段指令是指使用gpg將NVIDIA提供的ASCII文字格式GPG金鑰，轉換成系統可使用的二進位keyring格式（.gpg），並以root權限寫入/usr/share/keyrings/目錄。
sudo代表以root權限執行指令，因為/usr/share/keyrings/是系統目錄，一般使用者沒有寫入權限，gpg（GNU Privacy Guard）用於處理GPG金鑰的簽章、加密與驗證，--dearmor用來將ASCII文字格式的GPG key轉換為apt偏好使用的二進位格式，而 -o（output）則用於指定輸出的檔案路徑與檔名，將轉換後的金鑰儲存至/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg
```bash
curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | \
```

這段指令是在下載NVIDIA Container Toolkit的apt套件清單，與前述一樣是使用curl下載，-s用於關閉多餘輸出以利後續管線處理，-L則用於自動跟隨 HTTP 重新導向。

```bash
sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' | \
```
這一段sed指令用於即時修改下載的apt套件來源清單內容，將每一行原本以deb https://... 開頭的設定，改寫為deb [signed-by=...] https://...，以明確指定該套件來源需使用剛剛加入的GPG key進行驗證。

sed（stream editor）是一種串流文字處理工具，會從標準輸入讀取文字，進行修改後直接輸出到標準輸出，再透過 | 傳遞給下一個指令，而不會直接修改原始檔案，s#...#...#g 為sed的取代語法，其中左側表示要被取代的字串，右側表示取代後的內容，g則代表在每一行中進行全域取代，例如deb https://nvidia.github.io/libnvidia-container/stable/deb/ amd64經過sed處理後，會變成deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://nvidia.github.io/libnvidia-container/stable/deb/ amd64。

```bash
sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list
```

這段令是使用tee將前一個指令輸出的內容寫入系統的apt套件來源設定目錄。
tee會從標準輸入讀取資料並將其寫入指定檔案，同樣由於寫入位置位於系統目錄，因此需透過sudo以root權限執行。

```bash
sudo apt-get update
```

這段指令主要用於重新整理本機的套件索引清單，讓系統重新讀取所有已設定的apt套件來源，其中包含剛加入的NVIDIA套件來源，以便後續能正確安裝對應套件，若未執行apt-get update，後續在安裝新加入來源的套件時，可能會出現找不到套件或版本錯誤的情況。

```bash
sudo apt-get install -y nvidia-container-toolkit
```

這段指令用於安裝NVIDIA Container Toolkit，這是一組讓Docker container能存取主機NVIDIA GPU的工具，負責在 container啟動時將必要的GPU driver、CUDA相關函式庫與裝置節點映射至container中，若未安裝此工具Docker container將無法辨識或使用主機上的GPU。

```bash
sudo systemctl restart docker
```

這段指令用於重新啟動Docker daemon，讓Docker載入剛安裝的NVIDIA Container Toolkit相關設定，確保GPU支援功能生效，若未重新啟動Docker daemon，先前的設定將不會生效，可能導致container無法使用GPU。
其中systemctl是用來控制由systemd管理之系統服務的指令工具，負責系統服務的啟動、停止與狀態管理，restart表示對指定服務執行重新啟動的動作，docker則是systemd底下定義的一個服務名稱，代表Docker daemon。

```bash
sudo nvidia-ctk runtime configure --runtime=docker
```

這段指令是指使用NVIDIA提供的設定工具nvidia-ctk（NVIDIA Container Toolkit CLI），該設定會修改Docker NVIDIA container的runtime組態，使Docker知道系統中存在一個名為nvidia的runtime，並定義在container啟動時如何正確掛載GPU裝置、NVIDIA driver與CUDA相關函式庫，從而啟用GPU支援，但若此步驟沒有生效，後續也有相關解決辦法。

```bash
sudo systemctl restart docker
```

同理這段也是在重新啟動Docker daemon，使Docker重載相關runtime設定。

```bash
docker run --rm --runtime=nvidia --gpus all ubuntu nvidia-smi
```

這段指令主要在驗證容器是否建制成功，相關意含後續會再補充說明。


```bash
docker pull nvcr.io/nvidia/isaac-sim:5.1.0
```
之後利用指令將 isaac sim 容器拉出，這段指令用於從NVIDIA Container Registry下載官方提供的Isaac Sim 5.1.0 Docker image至本機，Docker image為一個已打包完成的執行環境模板，內含Isaac Sim本體、Omniverse Kit、RTX 渲染與相關相依套件，整體來說，前面那一整串是在讓Docker具備使用GPU的能力，而這段指令才是真正下載 Isaac Sim image 。

**在主機 (host) 建立 isaac sim 資料夾**
```bash
mkdir -p ~/docker/isaac-sim/cache/main/ov
mkdir -p ~/docker/isaac-sim/cache/main/warp
mkdir -p ~/docker/isaac-sim/cache/computecache
mkdir -p ~/docker/isaac-sim/config
mkdir -p ~/docker/isaac-sim/data/documents
mkdir -p ~/docker/isaac-sim/data/Kit
mkdir -p ~/docker/isaac-sim/logs
mkdir -p ~/docker/isaac-sim/pkg
sudo chown -R 1234:1234 ~/docker/isaac-sim
```

```bash
mkdir -p ~/docker/isaac-sim/cache/main/ov
```

這段指令用於建立Isaac Sim相關的資料夾結構，其中mkdir代表建立資料夾，-p（parents）代表若中間的父資料夾不存在會一併建立，並且當目標資料夾已存在時不會產生錯誤。

```bash
sudo chown -R 1234:1234 ~/docker/isaac-sim
```

這段指令是指將整個~/docker/isaac-sim目錄及其底下的所有檔案與子目錄之擁有者設為UID=1234、GID=1234，以確保Docker container能正常讀寫相關資料，詳細的權限轉換將於後續章節說明。

---

**Isaac sim 啟動**
**依照官方指令掛載資料夾即可在 docker 啟動 isaac sim （具 GUI 界面）**

```bash
xhost +local:
docker run --name isaac-sim --entrypoint bash -it --gpus all -e "ACCEPT_EULA=Y" --rm --network=host \
    -e "PRIVACY_CONSENT=Y" \
    -v $HOME/.Xauthority:/isaac-sim/.Xauthority \
    -e DISPLAY \
    -v ~/docker/isaac-sim/cache/main:/isaac-sim/.cache:rw \
    -v ~/docker/isaac-sim/cache/computecache:/isaac-sim/.nv/ComputeCache:rw \
    -v ~/docker/isaac-sim/logs:/isaac-sim/.nvidia-omniverse/logs:rw \
    -v ~/docker/isaac-sim/config:/isaac-sim/.nvidia-omniverse/config:rw \
    -v ~/docker/isaac-sim/data:/isaac-sim/.local/share/ov/data:rw \
    -v ~/docker/isaac-sim/pkg:/isaac-sim/.local/share/ov/pkg:rw \
    -u 1234:1234 \
    nvcr.io/nvidia/isaac-sim:5.1.0
```

```bash
./runapp.sh
```

**但利用上述指令運行可能會出現以下錯誤:**

**(1) 容器殘存造成啟動失敗，這種錯誤常見於容器未正常啟動中途失敗，或是容器啟動後未關閉，範例如下**

```bash
xhost +local:
docker run --name isaac-sim --entrypoint bash -it --gpus all -e "ACCEPT_EULA=Y" --rm --network=host \
    -e "PRIVACY_CONSENT=Y" \
    -v $HOME/.Xauthority:/isaac-sim/.Xauthority \
    -e DISPLAY \
    -v ~/docker/isaac-sim/cache/main:/isaac-sim/.cache:rw \
    -v ~/docker/isaac-sim/cache/computecache:/isaac-sim/.nv/ComputeCache:rw \
    -v ~/docker/isaac-sim/logs:/isaac-sim/.nvidia-omniverse/logs:rw \
    -v ~/docker/isaac-sim/config:/isaac-sim/.nvidia-omniverse/config:rw \
    -v ~/docker/isaac-sim/data:/isaac-sim/.local/share/ov/data:rw \
    -v ~/docker/isaac-sim/pkg:/isaac-sim/.local/share/ov/pkg:rw \
    -u 1234:1234 \
    nvcr.io/nvidia/isaac-sim:5.1.0
```

```txt
docker: Error response from daemon: Conflict. The container name "/isaac-sim" is already in use by container "7ef022a952eb69b940e886f873c4973446d084f4465ab6c857b1b043ac1b1f77". You have to remove (or rename) that container to be able to reuse that name.
```

Run 'docker run --help' for more information

**此時可藉由以下程式列出目前還在運行的容器，並使其停止運行**

```bash
docker ps
docker stop <<ID>>
```

**(2) docker 在啟動時系統上預設 GPU runtime 沒有正確指到 nvidia-container-runtime，此時會出現以下錯誤**
```bash
xhost +local:
docker run --name isaac-sim --entrypoint bash -it --gpus all -e "ACCEPT_EULA=Y" --rm --network=host \
    -e "PRIVACY_CONSENT=Y" \
    -v $HOME/.Xauthority:/isaac-sim/.Xauthority \
    -e DISPLAY \
    -v ~/docker/isaac-sim/cache/main:/isaac-sim/.cache:rw \
    -v ~/docker/isaac-sim/cache/computecache:/isaac-sim/.nv/ComputeCache:rw \
    -v ~/docker/isaac-sim/logs:/isaac-sim/.nvidia-omniverse/logs:rw \
    -v ~/docker/isaac-sim/config:/isaac-sim/.nvidia-omniverse/config:rw \
    -v ~/docker/isaac-sim/data:/isaac-sim/.local/share/ov/data:rw \
    -v ~/docker/isaac-sim/pkg:/isaac-sim/.local/share/ov/pkg:rw \
    -u 1234:1234 \
    nvcr.io/nvidia/isaac-sim:5.1.0
```

```txt
non-network local connections being added to access control list
docker: Error response from daemon: failed to create task for container: failed to create shim task: OCI runtime create failed: runc create failed: unable to start container process: error during container init: error running prestart hook #0: exit status 1, stdout: , stderr: Auto-detected mode as 'legacy'
nvidia-container-cli: initialization error: load library failed: libnvidia-ml.so.1: cannot open shared object file: no such file or directory: unknown
Run 'docker run --help' for more information
```


**此時可藉由編輯/etc/docker/daemon.json**來改善，但也可以藉由以下指令解決，這段指令與前述指令主要差別在**--runtime=nvidia**，--runtime=nvidia 為指定 Docker 走 NVIDIA runtime 而非走預設值，使其能成功掛上 GPU ，簡單來說這條指令是在 Docker 裡用 NVIDIA GPU 跑 Isaac Sim GUI，並強制 Fast DDS 用 UDP，ROS 2 QoS 不被 XML 控制，以及網路與 PC 對齊 host

```bash
xhost +local:
docker run --rm --runtime=nvidia --gpus all --name isaac-sim -it \
  --network=host \
  --entrypoint bash \
  --ipc=host \
  --shm-size=2g \
  -e ACCEPT_EULA=Y \
  -e PRIVACY_CONSENT=Y \
  -e DISPLAY=$DISPLAY \
  -e XAUTHORITY=/isaac-sim/.Xauthority \
  -e FASTRTPS_DEFAULT_PROFILES_FILE=/fastdds_udp.xml \
  -e RMW_FASTRTPS_USE_QOS_FROM_XML=0 \
  -v /tmp/.X11-unix:/tmp/.X11-unix:rw \
  -v $HOME/fastdds_udp.xml:/fastdds_udp.xml:ro \
  -v $HOME/.Xauthority:/isaac-sim/.Xauthority:rw \
  -v ~/docker/isaac-sim/cache/main:/isaac-sim/.cache:rw \
  -v ~/docker/isaac-sim/cache/computecache:/isaac-sim/.nv/ComputeCache:rw \
  -v ~/docker/isaac-sim/logs:/isaac-sim/.nvidia-omniverse/logs:rw \
  -v ~/docker/isaac-sim/config:/isaac-sim/.nvidia-omniverse/config:rw \
  -v ~/docker/isaac-sim/data:/isaac-sim/.local/share/ov/data:rw \
  -v ~/docker/isaac-sim/pkg:/isaac-sim/.local/share/ov/pkg:rw \
  -u 1234:1234 \
  nvcr.io/nvidia/isaac-sim:5.1.0
```

掛載成功後再運行以下指令開啟isaac sim的GUI介面
```bash
./runapp.sh
```

```bash
xhost +local:
```

代表允許本機（local）的非網路程式連線到主機的X Server。
X Server是控制螢幕、鍵盤、滑鼠的顯示系統，所有GUI 程式都是築基於它，藉由X Server才得以顯示，因此若要讓Docker容器裡的GUI可以顯示在主機螢幕中，就需要這條指令。

```bash
docker run --rm --runtime=nvidia --gpus all --name isaac-sim -it
```

這條指令中--rm代表容器結束就自動刪掉，可避免前述容器殘存造成啟動失敗，--runtime=nvidia則是強制使用NVIDIA runtime，避免docker在啟動時使用系統預設GPU runtime，而沒有正確指向nvidia-container-runtime，--gpus all代表將所有GPU掛進容器，--name isaac-sim為容器名稱，-it代表互動模式，i為保持輸入管道打開，而t為建立一個假的終端機（Terminal），簡單來說就是不馬上啟動Isaac sim，而是開一個bash讓使用者操作，若缺少它可能會使容器運行失敗，或是只能由image預設程式接，也就是說只能在背景運作無法互動，。
Terminal跟Bash和shell大致關係如下，Terminal為視窗或說UI，其功能為顯示文字或把文字送出去，Shell為接收 Terminal傳來的文字並進行解析，決定是內建指令還是要執行程式，而Bash是Shell的一種，除了Bash之外常見的 Shell還有sh、zsh、fish、dash。

```bash
--network=host \
```

這段指令是指讓容器直接使用主機的network namespace，通常容器會有自己的虛擬網路介面與IP，--network=host可以讓container與主機共用同一套網路介面、路由與連接埠視角，使得容器內ROS 2節點建立的DDS Participant可以直接與主機上的DDS Participant進行通訊。
在ROS 2中，應用程式的 publish、subscribe 指令會先進到ROS的通用介面（rclcpp、rclpy），再交由中介層選擇器 （RMW）呼叫實際的通訊引擎（例如 Fast DDS），之後由實際DDS建立DDS Participant，最後再透過底層傳輸（如 UDP或shared memory）傳送資料。

```bash
--ipc=host \
```

這段指令代表 container與host共用同一個IPC namespace，使container與host能存取相同的IPC資源，例如共享記憶體（shared memory）。

IPC（Inter-Process Communication）泛指行程間的資料交換機制，其中shared memory代表行程之間資料互傳不走網路，而是讓多個行程直接在同一塊記憶體來交換資料，由於Fast DDS主要使用shared memory進行高頻與大資料量 topic（如Image、PointCloud等感測資料）的傳輸來避免網路序列化成本，但Docker預設會把IPC隔離，導致Fast DDS的shared memory無法在container與host之間建立或存取，進而造成topic傳輸不穩定，甚至出現時有時無的情況，因此在ROS 2搭配Fast DDS的高頻感測應用中，--ipc=host對系統穩定性相當重要。

```bash
--shm-size=2g \
```

這段指令用於指定Docker container中/dev/shm（shared memory, tmpfs）的大小，多數情況Docker預設僅提供 64MB shared memory，因此在執行Isaac Sim、Omniverse、RTX等高度依賴共享記憶體的應用時，容易造成shared memory耗盡，當shared memory空間不足時，可能導致渲染阻塞、程序卡死，因此透過--shm-size=2g擴大shared memory容量，有助於提升Isaac Sim、Omniverse、RTX在Docker環境下穩定性。
RTX是NVIDIA提供的即時光線追蹤以及GPU加速計算架構，支援Path Tracing、Ray Tracing、RTX Sensor（如 Camera、Lidar），是高真實感感測器模擬的基礎。
Omniverse是NVIDIA的模擬、協作與渲染平台，負責管理USD scene graph、多模組協同（如physics、render、sensor）、RTX pipeline的調度，以及GPU、CPU與應用程式之間的資料流，簡單來說Omniverse類似整個模擬系統的引擎與平台。
Isaac Sim是建立在Omniverse之上的機器人模擬應用，整合了機器人模型、物理引擎、感測器、ROS 2 Bridge，以及 Navigation和Manipulation等範例。
/dev/shm本身是一塊位於記憶體中的高速暫存空間，Isaac Sim在進行RTX渲染、感測器模擬（如多相機影像、深度圖）以及GPU與CPU之間的資料交換過程中，會大量使用這塊空間來交換中介資料，因此shared memory的大小對整體穩定性具有關鍵影響。

```bash
--entrypoint bash \
```


這段指令主要用於覆蓋Docker image中預設的啟動程式（entrypoint），使container啟動後不會直接執行，而是先進入互動式的bash shell，透過此設定使用者可以在container內手動執行指令，例如source ROS 2環境、設定相關環境變數，並依需求控制Isaac Sim的啟動方式。
前述提到的-it用於啟用啟用互動式終端，讓使用者能與container內的程式進行互動，而--entrypoint bash則用來覆蓋image的預設啟動行為，使container啟動後先進入shell，兩者搭配使用，能在啟動Isaac Sim前手動設定ROS與相關環境並控制Isaac Sim的啟動流程。簡單來說若未使用-it，container仍會執行預設程式，但使用者無法進入互動式操作，而沒有--entrypoint bash，container會直接依照image的預設entrypoint執行，而不會先進入shell。

```bash
-e ACCEPT_EULA=Y \、-e PRIVACY_CONSENT=Y \
```


這段指令用於表示使用者同意NVIDIA官方Docker image所要求的授權條款（EULA）與隱私政策。
由於Isaac Sim屬於需明確授權同意的軟體，若未設定這些環境變數，container會在啟動時直接中止或拒絕執行，因此必須透過這些環境變數事先完成授權同意，像Isaac Sim這類產品可能涉及RTX技術、專有SDK以及使用統計或診斷資料的蒐集，因此NVIDIA需要使用者明確表示同意相關條款，不同NVIDIA官方image所需的同意項目可能略有差異，需設定的環境變數以該image的官方文件與啟動檢查為準，換言之是否需要設定ACCEPT_EULA或PRIVACY_CONSENT是由各個image的啟動腳本決定。

```bash
-e DISPLAY=$DISPLAY \
```


這段指令用於告訴container內的GUI程式應該將畫面輸出到哪一個顯示設備X Server。
在X11（X Window System）中，顯示畫面的並不是應用程式本身，而是由X Server負責，應用程式則以X Client的角色，透過通訊協定向X Server發送繪圖指令，由X Server將畫面實際顯示在螢幕上，而DISPLAY是X11定義的一個環境變數名稱，用來指定要連接的X Server與其顯示資源，其格式為[host]:display.screen，其中host表示X Server所在的機器，若為本機則可省略，display代表第幾個X Server，而screen則表示該X Server底下的顯示資源集合，在一般情況下，通常只會啟動一個X Server，因此display幾乎固定為0，而screen多半也為 0，且常被省略。
需要注意的是，X11中的display number與實體螢幕數量無關，多螢幕配置通常仍由同一個X Server管理，只有在動啟動多個X Server、透過ssh -X / ssh -Y進行遠端圖形登入、使用無實體顯示的虛擬X Server（如Xvfb）或同一台主機上有多位使用者同時進行圖形登入時，才可能出現不同的display number。
通常來說display number是啟動 X Server 的那一刻就決定了，因此DISPLAY=$DISPLAY的作用是將該預設的顯示目標傳遞給container，使container內的GUI程式能夠連接到正確的X Server，若未設定DISPLAY，container內的X Client 將無法得知應連接的X Server，通常會直接報錯或無法顯示視窗，總結而言，X11是一套讓程式透過client–server機制將畫面畫到螢幕上的通訊協定，而 DISPLAY 環境變數則是其中用來指定顯示目標的關鍵設定。

```bash
-e XAUTHORITY=/isaac-sim/.Xauthority \
```


這段指令用於指定container內X Client所使用的X11認證檔位置，也就是告訴container應該使用哪一個認證檔，才能被允許連上主機的X Server並顯示畫面。
XAUTHORITY是X11使用的環境變數，用來指定X Client在連線X Server時要讀取的認證檔路徑，由於X Server不會允許任意程式直接顯示畫面，因此會透過.Xauthority 檔案來驗證連線端是否具備顯示權限，通常來說若掛載進去認證檔是在預設位置，此指令可以省略。
.Xauthority 內保存的是針對特定X Server（display）的授權cookie（如 MIT-MAGIC-COOKIE-1），X Server會驗證連線端是否提供正確cookie，也就是說允許的不是特定程式或容器，而是能提出正確cookie的，因此通常會搭配volume mount將主機的.Xauthority掛載至container中，否則即使前面已設定DISPLAY，也可能會造成X Client找得到 X Server，但GUI程式因權限不足而無法顯示畫面的情況。

```bash
-e FASTRTPS_DEFAULT_PROFILES_FILE=/fastdds_udp.xml  Fast DDS
```

這段指令用來指定Fast DDS啟動時要讀取的設定檔（fastdds_udp.xm），透過此環境變數，可以覆蓋預設的Fast DDS 傳輸行為明確控制底層傳輸機制，例如是否使用UDP、shared memory等設定。
由於ROS 2的QoS設定僅能影響通訊語意，如reliability、history，無法決定實際的DDS傳輸方式，因此若想要避免在Docker環境下shared memory不穩定或想要強制使用特定傳輸機制時，可以透過Fast DDS的XML設定檔來進行控制。

```bash
-e RMW_FASTRTPS_USE_QOS_FROM_XML=0 \
```

這段指令用於指定是否允許Fast DDS的XML設定檔覆蓋ROS 2 node在程式碼中宣告的QoS設定，當設為0時，系統會以ROS node程式碼中所指定的QoS為依據，反之當設為1時，則允許XML中定義的QoS覆蓋程式碼中的設定。

```bash
-v /tmp/.X11-unix:/tmp/.X11-unix:rw \
```


這段指令用於將主機的X11 Unix domain socket掛載進container，讓container內的GUI程式能夠實際連線到主機的X Server。
在X11的本機顯示模式下，X Client會透過/tmp/.X11-unix與X Server建立連線並傳送繪圖指令，簡單來說/tmp/.X11-unix是一個目錄，裡面包含socket檔案，這些socket就是X Server對外提供服務的連線入口，一般來說container有自己的/tmp，預設看不到主機的/tmp/.X11-unix，因此往往需要將主機的socket目錄掛載到container的相同路徑，才能讓container內的GUI程式成功連上主機X Server，在Isaac sim運行中此指令並非必要，但在某些情況下會出現錯誤，因此可以補充，此外Isaac Sim也支援headless等非X11本機顯示模式，所以若不打算將視窗顯示在主機桌面，則不一定需要掛載/tmp/.X11-unix，。

```bash
-v $HOME/fastdds_udp.xml:/fastdds_udp.xml:ro \
```

這段指令用於將主機上的Fast DDS設定檔掛載進container，並以唯讀方式提供給Fast DDS使用，透過此方式可在不修改image內容的情況下，自行定義Fast DDS的底層通訊行為。
左側為主機上的DDS XML設定檔位置，右側為container內對應的檔案路徑，實際使用時需確保後續程式所指定的設定檔路徑與此掛載位置一致，否則就算掛載成功也找不到檔案。

```bash
-v $HOME/.Xauthority:/isaac-sim/.Xauthority:rw \
```

此指令用於將主機的X11認證檔掛載進container，使container內的GUI程式在連線至主機X Server時，能提供正確的授權cookie並通過顯示存取驗證，若未掛載此檔案或掛載位置不正確，即使已設定DISPLAY，X Client仍可能因找不到或無法讀取授權檔而無法顯示畫面。

```bash
-v ~/docker/isaac-sim/cache/main:/isaac-sim/.cache:rw \
-v ~/docker/isaac-sim/cache/computecache:/isaac-sim/.nv/ComputeCache:rw \
-v ~/docker/isaac-sim/logs:/isaac-sim/.nvidia-omniverse/logs:rw \
-v ~/docker/isaac-sim/config:/isaac-sim/.nvidia-omniverse/config:rw \
-v ~/docker/isaac-sim/data:/isaac-sim/.local/share/ov/data:rw \
-v ~/docker/isaac-sim/pkg:/isaac-sim/.local/share/ov/pkg:rw \
```

這幾段指令是用於將主機上的資料夾掛載（映射）進container的指定位置，使container內的程式能夠存取相關資料，由於Docker container可視為一個獨立於主機的執行環境，其內部的檔案系統在container結束後預設不會保留，因此需要透過資料夾掛載，讓主機與container之間的資料能夠互通。
Docker的資料夾掛載格式為-v <HOST_PATH>:<CONTAINER_PATH>[:OPTIONS]，其中HOST_PATH為主機上的實體資料夾路徑，CONTAINER_PATH為容器內看到的對應資料夾路徑，OPTIONS則用於指定存取模式，rw代表 read–write，表示容器可以對這個資料夾讀寫，常見的另一種為ro（read-only），表示僅允許讀取。
在Isaac Sim中，這些掛載路徑主要用於保存快取（cache）、GPU 計算快取（ComputeCache）、設定檔（config）、執行紀錄（logs）以及模擬資料與套件（data / pkg），透過將其掛載可避免container重啟後資料遺失，同時提升後續啟動與執行的效率。

```bash
-u 1234:1234
```

這段指令主要用於指定container內執行程式所使用的使用者ID（UID）與群組ID（GID），通常來說可以可將container內的UID、GID設為與主機使用者一致（可用指令id查詢），以避免檔案權限問題，但在實際使用Isaac Sim官方 Docker image時，部分主機UID、GID可能因image內部目錄權限與啟動流程設計，導致程式在啟動或執行時發生權限錯誤，因此也可以使用官方文件所採用的固定非root UID執行，並將主機端掛載資料夾的擁有者調整為相同UID 、 GID，以確保cache、log 與Omniverse相關資料能正常寫入，後續將進一步說明對應的資料夾權限設定方式。

```txt
nvcr.io/nvidia/isaac-sim:5.1.0
```

這段是NVIDIA官方提供的Isaac Sim 5.1.0 Docker image，Docker image可視為一個執行環境模板，其中包含作業系統基礎、Isaac Sim 本體、Omniverse 與相關相依套件，實際執行時Docker會依此image啟動一個container作為獨立的執行環境。

---

### 資料儲存
若完全依照 Isaac Sim 官方文件進行設定，於主機端建立資料夾並賦予UID=1234、GID=1234權限，同時在啟動 Docker container 時也使用 -u 1234:1234 作為執行身份，則 container 內對掛載資料夾的存取通常不會有問題，然而由於此時 container 內使用者與主機登入使用者的 UID、GID 不一致，因此當同一份資料需由主機與 container 交替存取時，可能會出現權限相關問題，此時可以藉由下列方法解決：

 (1) 若需要在主機端直接讀寫該資料夾，可將資料夾擁有者改為主機使用者的 UID、GID，其中**UID:GID**須依該主機實際**id**調整：

```bash
sudo chown -R UID:GID ~/docker/isaac-sim/data
sudo chmod -R u+rwX,go+rX ~/docker/isaac-sim/data
```


(2) 若資料主要由 Isaac Sim container 內部產生與使用，則須將資料夾擁有者改回UID=1234、GID=1234，以確保 container 內程式可正常寫入：

```bash
sudo chown -R 1234:1234 ~/docker/isaac-sim/data
sudo chmod -R u+rwX,go+rX ~/docker/isaac-sim/data
```

上述兩種設定方式本質上是在主機使用者與 container 使用者之間切換資料夾的擁有權，因此若容器啟動能與主機使用者的 UID、GID 相同，則可以固定使用主機使用者的UID、GID，不需要再做轉換。

```bash
sudo chown -R UID:GID ~/docker/isaac-sim/data
```

這段指令中sudo代表使用管理員權限，chown為改檔案資料夾的擁有者，-R是指連同子資料夾與檔案一起改，UID:GID為指定新的使用者ID與群組ID，通常來說若未填入數字，則是預設使用主機使用者，最後~/docker/isaac-sim/data代表目標資料夾

```bash
sudo chmod -R u+rwX,go+rX ~/docker/isaac-sim/data
```

這段指令代表擁有者有完整控制權，其它人只能查閱無法修改，其中u代表擁有者（owner）、g代表群組（group）、o 代表其他人（others）、r代表讀取（read）、w代表寫入（write）、X代表只對特定資料夾加執行權限。

---

### ROS bridge

一般來說 Isaac sim 預設的 domain ID 為 0，因此開啟新 terminal 時往往需要加 export ROS_DOMAIN_ID=0，或是在 bash 中直接將 domain ID 設為 0，藉此能解決大部分topic 的問題，若依舊失敗則可嘗試以下指令，要注意的是所有想要接容器中 Isaac sim 發出 topic 皆須運行
```baasg
export ROS_DOMAIN_ID=0
export RMW_IMPLEMENTATION=rmw_fastrtps_cpp
export FASTRTPS_DEFAULT_PROFILES_FILE=$HOME/fastdds_udp.xml
export FASTDDS_DEFAULT_PROFILES_FILE=$HOME/fastdds_udp.xml
unset RMW_FASTRTPS_USE_QOS_FROM_XML
export ROS_DOMAIN_ID=0
```

指定使用Domain ID = 0，避免預設或殘留值

```bash
export RMW_IMPLEMENTATION=rmw_fastrtps_cpp
```

明確要求ROS2使用Fast DDS這一個DDS實作

```bash
export FASTRTPS_DEFAULT_PROFILES_FILE=$HOME/fastdds_udp.xml
export FASTDDS_DEFAULT_PROFILES_FILE=$HOME/fastdds_udp.xml
```

指定Fast DDS的XML設定檔，一般來說只需要運行一個，但因為有新舊檔名的差異，因此在這裡同時設定兩者

```bash
unset RMW_FASTRTPS_USE_QOS_FROM_XML
```

這段指令則是指定不要讓XML覆蓋ROS node的QoS設定，也就是說QoS讓Isaac sim設定。

---

通常來說**rmw_fastrtps_cpp**會與 ROS 2 一起載下來，因此不需要自己撰寫，而 .xml 則是自己設定的，常用來調 QoS 、指定 UDP、shared memory、關閉 data sharing、控制 buffer size 或是處理 DDS 在 Docker 多機爆炸的問題，以下是其中一個範例 **(fastdds_udp.xml)**

```conf
<?xml version="1.0" encoding="UTF-8" ?>
<profiles xmlns="http://www.eprosima.com/XMLSchemas/fastRTPS_Profiles">
  <transport_descriptors>
    <transport_descriptor>
      <transport_id>udp_only</transport_id>
      <type>UDPv4</type>
    </transport_descriptor>
  </transport_descriptors>

  <participant profile_name="udp_participant" is_default_profile="true">
    <rtps>
      <userTransports>
        <transport_id>udp_only</transport_id>
      </userTransports>
      <useBuiltinTransports>false</useBuiltinTransports>
    </rtps>
  </participant>
</profiles>
```

---
## Isaac sim

這裡我以5.0.0的版本為例，成功啟動後會出現以下畫面，若無特殊需求可以直接選START進到GUI介面，少數啟動Isaac sim時可能會遇到IOMMU警告，此時須進到該電腦的BIOS系統將IOMMU關閉，詳細情祥可以參閱以下網址[(isaac-sim-issue)](https://forums.developer.nvidia.com/t/isaac-sim-issue-with-iommu-on-bare-metal-despite-having-turned-it-off/278711)，不同機型可能會有差異，如何進到BIOS以及IOMMU具體名稱須以個人機型為主
![[Pasted image 20260705185534.png]]

Isaac sim進入後畫面如下，其中右上角的FPS為ROS發布的依據，大多數情況下感測器的發布頻率是以此為基準，當感測器越多運算量越大，FPS將會顯著降低，此時可藉由關閉渲染或利用無視窗的方式進行改善。


conda開啟方法
```bash
conda activate env_isaacsim
```
進入子環境
```bash
isaacsim
```

```bash
conda deactive
```
 退出子環境

```bash
cd ~/isaacsim
```

```bash
./Isaac-sim.selector.sh
```
