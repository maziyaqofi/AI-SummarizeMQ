function Inputbox({ inputText, setInputText, handleSummarize }) {
  return (
    <div>
      <textarea
        className="input-box"
        placeholder="Enter your text here..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      ></textarea>

      <button className="summarize-btn" onClick={handleSummarize}>
        Summarize
      </button>
    </div>
  );
}

export default Inputbox;
