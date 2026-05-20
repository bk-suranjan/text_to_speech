import React, { useState } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

function App() {
  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } =
    useSpeechRecognition();
  // language state
  const [language, setLanguage] = useState("en-US");

  if (!browserSupportsSpeechRecognition) {
    return <span>Browser doesn't support speech recognition.</span>;
  }

  const startListening = () => {
    SpeechRecognition.startListening({
      continuous: true,
      language: language,
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Speech Recognition</h2>

      // here select the language
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="en-US">English</option>
        <option value="hi-IN">Hindi</option>
        <option value="ne-NP">Nepali</option>
      </select>

      <br /><br />

      <button onClick={startListening}>Start</button>
      <button onClick={SpeechRecognition.stopListening}>Stop</button>
      <button onClick={resetTranscript}>Reset</button>

      <p><b>Listening:</b> {listening ? "Yes" : "No"}</p>
      <p><b>Text:</b> {transcript}</p>
    </div>
  );
}

export default App;
