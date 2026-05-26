require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const axios = require("axios");

const { ElevenLabsClient } = require("elevenlabs");

const app = express();

app.use(cors());

const upload = multer({ dest: "uploads/" });

const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY,
});

app.post("/upload", upload.single("audio"), async (req, res) => {
  try {
    console.log("Audio file received:", req.file);

    // Read uploaded audio
    const audioBuffer = fs.readFileSync(req.file.path);

    // Send audio to Deepgram
    const deepgramResponse = await axios.post(
      "https://api.deepgram.com/v1/listen?model=nova-2&smart_format=true",
      audioBuffer,
      {
        headers: {
          Authorization: `Token ${process.env.DEEPGRAM_API_KEY}`,
          "Content-Type": "audio/webm",
        },
      }
    );

    // Extract transcript
    const transcript =
      deepgramResponse.data.results.channels[0].alternatives[0].transcript;

    console.log("Transcript:", transcript);
    console.log("Reached TTS section");

    // =========================
    // ELEVENLABS TTS
    // =========================

    try {
      console.log("Starting ElevenLabs TTS...");

      const audioStream = await elevenlabs.textToSpeech.convert(
        process.env.ELEVENLABS_VOICE_ID,
        {
          text: transcript,
          model_id: "eleven_multilingual_v2",
        }
      );

      const chunks = [];

      for await (const chunk of audioStream) {
        chunks.push(chunk);
      }

      const audioBufferOutput = Buffer.concat(chunks);

      console.log(
        "Audio buffer size:",
        audioBufferOutput.length
      );

      const audioBase64 =
        audioBufferOutput.toString("base64");

      res.json({
        transcript: transcript,
        audio: audioBase64,
      });

    } catch (ttsError) {

      console.error(
        "ElevenLabs TTS Error:",
        ttsError
      );

      res.json({
        transcript: transcript,
      });
    }

  } catch (error) {

    console.error(
      "Backend Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      error: "Processing failed",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});