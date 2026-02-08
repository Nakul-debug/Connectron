// 🔐 Protect page (no direct access)
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
  }
  
  // 👤 Show username
  document.getElementById("username").innerText =
    localStorage.getItem("userName");
  
  // 🎤 Sample interview questions
  const questions = [
    "Tell me about yourself.",
    "What are your strengths and weaknesses?",
    "Why should we hire you?",
    "Describe a challenge you faced and how you overcame it.",
    "Where do you see yourself in 5 years?"
  ];
  
  const questionBox = document.getElementById("question");
  const getQuestionBtn = document.getElementById("getQuestionBtn");
  const startRecordingBtn = document.getElementById("startRecordingBtn");
  
  // 🎲 Get random question
  getQuestionBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * questions.length);
    const selectedQuestion = questions[randomIndex];
  
    questionBox.innerText = selectedQuestion;
  
    // Save question for recording page / backend
    localStorage.setItem("currentQuestion", selectedQuestion);
  
    // Enable recording
    startRecordingBtn.disabled = false;
  });
  
  // 🎥 Go to recording page
  startRecordingBtn.addEventListener("click", () => {
    window.location.href = "record.html"; // next step
  });
  
  // 🚪 Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
  });
  