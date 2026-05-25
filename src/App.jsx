import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Inputbox from "./components/Inputbox";
import Outputbox from "./components/Outputbox";

import { summarizeText } from "./services/geminiService";

function App() {
  const [inputText, setInputText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    const textToSummarize = inputText.trim();

    if (!textToSummarize) {
      setSummary("Please enter text first.");
      return;
    }

    setLoading(true);
    setSummary("");

    try {
      const result = await summarizeText(textToSummarize);
      setSummary(result);
    } catch (error) {
      console.error("Gemini API Error:", error);
      setSummary(error.message || "Failed to summarize text. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        <Inputbox
          inputText={inputText}
          setInputText={setInputText}
          handleSummarize={handleSummarize}
        />

        <Outputbox summary={summary} loading={loading} />
      </main>
    </div>
  );
}

export default App;
