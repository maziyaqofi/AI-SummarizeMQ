function Outputbox({ summary, loading }) {
  return (
    <div className="output-box">
      <h3>Summary Result</h3>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Summarizing your text...</p>
        </div>
      ) : (
        <p>{summary || "Your summary will appear here..."}</p>
      )}
    </div>
  );
}

export default Outputbox;