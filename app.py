import streamlit as st
import numpy as np
import pandas as pd
import time

st.set_page_config(
    page_title="SkillMirror AI Dashboard",
    layout="wide"
)

# ---------- HEADER ----------
st.title("🎥 SkillMirror – AI Interview Analysis Dashboard")
st.subheader("Analyze confidence, stress, and communication skills")

st.markdown("---")

# ---------- VIDEO UPLOAD ----------
st.sidebar.header("Upload Interview Recording")
video_file = st.sidebar.file_uploader(
    "Upload recorded video",
    type=["mp4", "webm", "mov"]
)

if video_file:
    st.sidebar.success("Video uploaded successfully!")

# ---------- SIMULATED AI PROCESSING ----------
if video_file:
    with st.spinner("Analyzing video using AI models..."):
        time.sleep(2)

    # Fake AI outputs (replace later)
    confidence = np.random.randint(65, 90)
    anxiety = np.random.randint(20, 60)
    stress = np.random.randint(25, 70)
    fluency = np.random.randint(60, 95)

    # ---------- METRICS ----------
    col1, col2, col3, col4 = st.columns(4)

    col1.metric("🎯 Confidence", f"{confidence}%")
    col2.metric("😰 Anxiety", f"{anxiety}%")
    col3.metric("🧠 Stress", f"{stress}%")
    col4.metric("🗣️ Fluency", f"{fluency}%")

    st.markdown("---")

    # ---------- CHARTS ----------
    st.subheader("📊 Performance Analysis")

    col5, col6 = st.columns(2)

    # Confidence over time
    time_series = pd.DataFrame({
        "Time (sec)": range(0, 60, 5),
        "Confidence": np.random.randint(confidence - 10, confidence + 5, size=12)
    })

    col5.line_chart(time_series.set_index("Time (sec)"))

    # Emotion distribution
    emotions = pd.DataFrame({
        "Emotion": ["Calm", "Nervous", "Confident", "Distracted"],
        "Score": [
            np.random.randint(20, 40),
            np.random.randint(10, 30),
            np.random.randint(30, 50),
            np.random.randint(5, 20)
        ]
    })

    col6.bar_chart(emotions.set_index("Emotion"))

    st.markdown("---")

    # ---------- AI FEEDBACK ----------
    st.subheader("🤖 AI Feedback Summary")

    feedback = f"""
    - Overall confidence level is **{confidence}%**, which is good.
    - Slight signs of nervousness detected.
    - Speech fluency is strong with minimal pauses.
    - Recommendation: Improve eye contact and reduce filler words.
    """

    st.success(feedback)

else:
    st.info("👈 Upload a video to begin analysis.")

