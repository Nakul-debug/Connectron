from fastapi import FastAPI, UploadFile, File
import shutil
import os
from datetime import datetime

app = FastAPI()

os.makedirs("chunks", exist_ok=True)

@app.post("/upload")
async def upload_chunk(file: UploadFile = File(...)):
    timestamp = datetime.now().strftime("%H%M%S%f")
    filename = f"chunks/chunk_{timestamp}.webm"

    with open(filename, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {"status": "received"}
