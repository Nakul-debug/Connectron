// 🔐 Protect page
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
  }
  
  // 🎤 Show question
  document.getElementById("questionText").innerText =
    localStorage.getItem("currentQuestion") || "No question found";
  
  // 🎥 Elements
  const video = document.getElementById("video");
  const playback = document.getElementById("playback");
  const startBtn = document.getElementById("startBtn");
  const stopBtn = document.getElementById("stopBtn");
  const statusText = document.getElementById("status");
  const goDashboardBtn = document.getElementById("goDashboard");
  
  let mediaRecorder;
  let recordedChunks = [];
  
  // 🎬 Access camera + mic
  navigator.mediaDevices.getUserMedia({ video: true, audio: true })
    .then(stream => {
      video.srcObject = stream;
  
      mediaRecorder = new MediaRecorder(stream);
  
      mediaRecorder.ondataavailable = event => {
        if (event.data.size > 0) {
          recordedChunks.push(event.data);
        }
      };
  
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: "video/webm" });
        const videoURL = URL.createObjectURL(blob);
  
        playback.src = videoURL;
        playback.style.display = "block";
  
        statusText.innerText = "Recording complete ✔";
  
        // Store blob temporarily (for backend later)
        localStorage.setItem("recordedVideo", videoURL);
  
        goDashboardBtn.style.display = "block";
      };
    })
    .catch(err => {
      alert("Camera or microphone access denied");
      console.error(err);
    });
  
  // ▶ Start recording
  startBtn.onclick = () => {
    recordedChunks = [];
    mediaRecorder.start();
    statusText.innerText = "Recording...";
    startBtn.disabled = true;
    stopBtn.disabled = false;
  };
  
  // ⏹ Stop recording
  stopBtn.onclick = () => {
    mediaRecorder.stop();
    startBtn.disabled = false;
    stopBtn.disabled = true;
  };
  
  // 📊 Go to dashboard (Streamlit later)
  goDashboardBtn.onclick = () => {
    // For now, redirect to dashboard placeholder
    window.location.href = "dashboard.html"; // streamlit later
  };
  