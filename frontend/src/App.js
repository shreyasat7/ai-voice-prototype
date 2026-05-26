import React, { useRef, useState } from "react";

function App() {
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const [transcript, setTranscript] = useState("");
  const [history, setHistory] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const startRecording = async () => {
    try {
      setError("");
      setIsListening(true);

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        setIsListening(false);
        setIsLoading(true);

        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });

        const formData = new FormData();
        formData.append("audio", audioBlob, "recording.webm");

        try {
          const response = await fetch(
            "http://localhost:5000/upload",
            {
              method: "POST",
              body: formData,
            }
          );

          const data = await response.json();

          setTranscript(data.transcript);

          setHistory((prev) => [
            ...prev,
            data.transcript,
          ]);

          const utterance =
            new SpeechSynthesisUtterance(
              data.transcript
            );

          speechSynthesis.speak(utterance);

        } catch (err) {
          console.error(err);

          setError(
            "Something went wrong while processing audio."
          );
        }

        setIsLoading(false);
      };

      mediaRecorder.start();

    } catch (err) {
      console.error(err);

      setError(
        "Microphone access denied or unavailable."
      );

      setIsListening(false);
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f4f4",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h1>AI Voice Prototype</h1>

        <p>
          Speech-to-Text + Voice Interaction MVP
        </p>

        <div style={{ marginTop: "20px" }}>
          <button
            onClick={startRecording}
            disabled={isListening}
            style={{
              padding: "10px 20px",
              marginRight: "10px",
            }}
          >
            Start Recording
          </button>

          <button
            onClick={stopRecording}
            disabled={!isListening}
            style={{
              padding: "10px 20px",
            }}
          >
            Stop Recording
          </button>
        </div>

        {isListening && (
          <p style={{ color: "green", marginTop: "20px" }}>
            Listening...
          </p>
        )}

        {isLoading && (
          <p style={{ color: "orange", marginTop: "20px" }}>
            Processing audio...
          </p>
        )}

        {error && (
          <p style={{ color: "red", marginTop: "20px" }}>
            {error}
          </p>
        )}

        <div style={{ marginTop: "30px" }}>
          <h2>Latest Transcript</h2>

          <div
            style={{
              background: "#eee",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            {transcript || "No transcript yet"}
          </div>
        </div>

        <div style={{ marginTop: "30px" }}>
          <h2>Transcript History</h2>

          <div
            style={{
              background: "#fafafa",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            {history.length === 0 ? (
              <p>No history yet</p>
            ) : (
              history.map((item, index) => (
                <p key={index}>
                  {index + 1}. {item}
                </p>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;