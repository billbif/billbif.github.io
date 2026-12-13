**Isaac Sim Docker installation ([Isaac Sim 5.0.0](https://docs.isaacsim.omniverse.nvidia.com/5.1.0/installation/install_container.html))**

First make sure Docker is installed on the host. Use **docker run hello-world** to verify it, then install the Isaac Sim container in the order below. Commands can differ across Isaac Sim releases, so consult the official page for the current version.

```bash
# Configure the repository
curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | sudo gpg --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg \
  && curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | \
  sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' | \
  sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list \
  && sudo apt-get update

# Install the NVIDIA Container Toolkit packages
sudo apt-get install -y nvidia-container-toolkit
sudo systemctl restart docker

# Configure the container runtime
sudo nvidia-ctk runtime configure --runtime=docker
sudo systemctl restart docker

# Verify NVIDIA Container Toolkit
docker run --rm --runtime=nvidia --gpus all ubuntu nvidia-smi
```

```bash
curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | \
```

This downloads NVIDIA's package-signing GPG key. Linux apt verifies that packages originate from a trusted source; without this key, NVIDIA packages are treated as an untrusted source. `curl` transfers data over protocols such as HTTP/HTTPS. The common `-fsSL` option group fails on HTTP errors without printing an error page, suppresses progress output while retaining error messages, and follows redirects.

```bash
sudo gpg --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg
```

This converts NVIDIA's ASCII-armored GPG key into apt's binary keyring format and writes it to `/usr/share/keyrings/`. `sudo` is needed because this is a system directory; `--dearmor` performs the ASCII-to-binary conversion and `-o` chooses the output file.

```bash
curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | \
sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' | \
sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list
sudo apt-get update
```

These commands download the NVIDIA Container Toolkit apt list, add an explicit `signed-by` keyring rule with `sed`, write the result to apt's source-list directory through `tee`, and refresh the local package index.

```bash
sudo apt-get install -y nvidia-container-toolkit
sudo systemctl restart docker
sudo nvidia-ctk runtime configure --runtime=docker
sudo systemctl restart docker
```

The toolkit allows Docker containers to access the host NVIDIA GPU by exposing required drivers, CUDA libraries, and device nodes. Restart Docker after both installation and runtime configuration so the new configuration is loaded. `nvidia-ctk` registers the NVIDIA runtime that Docker must use for GPU containers.

```bash
docker run --rm --runtime=nvidia --gpus all ubuntu nvidia-smi
```

Run this verification command before downloading Isaac Sim. It launches a temporary Ubuntu container with all GPUs and executes `nvidia-smi` inside it.

```bash
docker pull nvcr.io/nvidia/isaac-sim:5.1.0
```

This downloads the official Isaac Sim 5.1.0 Docker image from NVIDIA Container Registry. The image is a packaged runtime containing Isaac Sim, Omniverse Kit, RTX rendering, and related dependencies. The previous commands enable GPU access; this command downloads Isaac Sim itself.

**Create the Isaac Sim folders on the host**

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

`mkdir -p` creates missing parent folders and does not fail if they already exist. The ownership change gives the directories to UID/GID `1234:1234`, the non-root user used by the official container, so it can write cache, data, and logs.

---

**Launch Isaac Sim**

Mount the host folders and start the Docker container to run Isaac Sim with its GUI.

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
./runapp.sh
```

The first command grants local X clients access to the host X server. The container command opens an interactive Bash shell; after mounting succeeds, run `./runapp.sh` to open the Isaac Sim GUI.

**Possible launch errors**

**(1) A remaining container prevents startup**

This often occurs when a previous container failed during startup or was not closed. Docker reports that the name `/isaac-sim` is already in use. List running containers and stop the relevant ID:

```bash
docker ps
docker stop <ID>
```

**(2) Docker does not select nvidia-container-runtime**

When the default GPU runtime is not set correctly, Docker can fail with an `nvidia-container-cli` initialization error such as `libnvidia-ml.so.1: cannot open shared object file`. Editing `/etc/docker/daemon.json` can address this, but the following command explicitly uses `--runtime=nvidia` and is also a working solution:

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

Then run:

```bash
./runapp.sh
```

`--runtime=nvidia` forces Docker to use the NVIDIA runtime, `--gpus all` exposes all GPUs, and `--rm` removes the container when it exits. `-it` keeps standard input open and allocates a terminal; `--entrypoint bash` replaces the image's default entrypoint so you can prepare ROS and environment variables before launching Isaac Sim.

`--network=host` makes the container share the host network namespace, so ROS 2 DDS participants inside and outside the container can communicate directly. `--ipc=host` shares IPC resources; this is important for Fast DDS shared memory, especially for high-rate Image and PointCloud topics. `--shm-size=2g` increases `/dev/shm` from Docker's small default, avoiding shared-memory exhaustion during RTX rendering, Omniverse work, and sensor simulation.

`ACCEPT_EULA` and `PRIVACY_CONSENT` record the required NVIDIA image agreement. `DISPLAY`, `XAUTHORITY`, `/tmp/.X11-unix`, and `.Xauthority` allow GUI clients inside the container to find and authenticate to the host X server. The `FASTRTPS_DEFAULT_PROFILES_FILE` mount supplies a Fast DDS configuration without modifying the image. Each `-v HOST:CONTAINER:OPTIONS` mount persists cache, ComputeCache, logs, configuration, data, and packages; `rw` is read/write and `ro` is read-only.

---

### Data storage

With the official setup, host folders are owned by UID/GID `1234:1234` and the container runs with `-u 1234:1234`. This works inside the container, but a host login user can have a different UID/GID. Switch ownership depending on which side needs to write the data.

```bash
# Host user needs direct read/write access; replace UID:GID with the values from id
sudo chown -R UID:GID ~/docker/isaac-sim/data
sudo chmod -R u+rwX,go+rX ~/docker/isaac-sim/data

# Data is mainly created and used by the Isaac Sim container
sudo chown -R 1234:1234 ~/docker/isaac-sim/data
sudo chmod -R u+rwX,go+rX ~/docker/isaac-sim/data
```

`chown -R` changes ownership recursively. `chmod -R u+rwX,go+rX` gives the owner read/write access and gives group/others read access; `X` only adds execute permission to directories and files that were already executable.

---

### ROS bridge

Isaac Sim commonly uses ROS Domain ID 0. Every terminal that needs to receive topics from the container should use the same ROS 2/DDS environment:

```bash
export ROS_DOMAIN_ID=0
export RMW_IMPLEMENTATION=rmw_fastrtps_cpp
export FASTRTPS_DEFAULT_PROFILES_FILE=$HOME/fastdds_udp.xml
export FASTDDS_DEFAULT_PROFILES_FILE=$HOME/fastdds_udp.xml
unset RMW_FASTRTPS_USE_QOS_FROM_XML
export ROS_DOMAIN_ID=0
```

`ROS_DOMAIN_ID=0` avoids a mismatched or leftover domain value. `rmw_fastrtps_cpp` explicitly selects Fast DDS. The two profile variables cover old and new Fast DDS names and can point to the same XML. Unsetting `RMW_FASTRTPS_USE_QOS_FROM_XML` prevents XML from overriding QoS declared by ROS nodes.

The XML file is user-provided. It can tune QoS, enforce UDP, control shared memory/data sharing and buffers, or address DDS problems across Docker hosts. One UDP-only example is:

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
      <userTransports><transport_id>udp_only</transport_id></userTransports>
      <useBuiltinTransports>false</useBuiltinTransports>
    </rtps>
  </participant>
</profiles>
```

---

## Isaac Sim

This note uses Isaac Sim 5.0.0 as an example. After a successful startup, choose **START** to enter the GUI when no special launch option is needed. Some systems show an IOMMU warning; disable IOMMU in the machine BIOS when required. BIOS access and the precise option name differ by machine. See the [Isaac Sim IOMMU issue discussion](https://forums.developer.nvidia.com/t/isaac-sim-issue-with-iommu-on-bare-metal-despite-having-turned-it-off/278711).

After Isaac Sim opens, the FPS shown at the top right is an important basis for ROS publishing. More sensors increase computation and can significantly lower FPS; reducing rendering work or using a headless mode can help.

```bash
conda activate env_isaacsim
isaacsim
conda deactivate

cd ~/isaacsim
./Isaac-sim.selector.sh
```
