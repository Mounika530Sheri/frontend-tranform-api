import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [sentence, setSentence] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    try {
      const res = await axios.post("https://transform-api.onrender.com/api/transform", { sentence });
      setResult(res.data);
    } catch (err) {
      setError("Error processing your sentence. Please try again.");
    }
  };

  return (
    <div className="container">
      <h1>Sentence Transformer</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={sentence}
          onChange={(e) => setSentence(e.target.value)}
          placeholder="Enter a sentence"
          required
        />
        <button type="submit">Transform</button>
      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="result">
          <h3>Result:</h3>
          <p><strong>Word Count:</strong> {result.word_count}</p>
          <p><strong>Unique Words:</strong> {result.unique_words.join(", ")}</p>
          <p><strong>Reversed Sentence:</strong> {result.reversed_sentence}</p>
        </div>
      )}
    </div>
  );
}

export default App;
