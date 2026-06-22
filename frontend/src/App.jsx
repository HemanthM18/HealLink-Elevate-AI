import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL =
  "https://heallink-elevate-ai.onrender.com";

function App() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const analyzeSymptoms = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/api/health/analyze`,
        {
          symptoms,
        }
      );

      try {
        let cleanData = res.data.analysis
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        const parsed = JSON.parse(cleanData);

        setResult(parsed);
      } catch (err) {
        console.log("JSON Parse Error:", err);
        console.log(res.data.analysis);

        setResult(null);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/api/health/history`
      );

      setHistory(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center" }}>
        <h1>HealLink AI</h1>

        <p>
          Personalized Healthcare Guidance Using
          Generative AI
        </p>
      </div>

      {/* Input Section */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
          marginTop: "30px",
        }}
      >
        <textarea
          rows="5"
          cols="50"
          placeholder="Enter symptoms..."
          value={symptoms}
          onChange={(e) =>
            setSymptoms(e.target.value)
          }
        />

        <div>
          <button onClick={analyzeSymptoms}>
            {loading
              ? "Analyzing..."
              : "Analyze Symptoms"}
          </button>

          <button
            onClick={fetchHistory}
            style={{
              marginLeft: "10px",
            }}
          >
            View History
          </button>
        </div>
      </div>

      {/* Analysis Result */}
      {result && (
        <div
          style={{
            marginTop: "40px",
            display: "grid",
            gap: "20px",
          }}
        >
          <h2
            style={{
              textAlign: "center",
            }}
          >
            Health Analysis Report
          </h2>

          {/* Conditions */}
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              color: "#000",
            }}
          >
            <h3>Possible Conditions</h3>

            <ul>
              {result.possibleConditions?.map(
                (item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Severity */}
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              color: "#000",
            }}
          >
            <h3>Severity</h3>

            <p>{result.severity}</p>
          </div>

          {/* Remedies */}
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              color: "#000",
            }}
          >
            <h3>Home Remedies</h3>

            <ul>
              {result.homeRemedies?.map(
                (item, index) => (
                  <li key={index}>
                    ✓ {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Specialist */}
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              color: "#000",
            }}
          >
            <h3>
              Recommended Specialist
            </h3>

            <p>
              {
                result.recommendedSpecialist
              }
            </p>
          </div>

          {/* Disclaimer */}
          <div
            style={{
              background: "#fff8e1",
              padding: "20px",
              borderRadius: "12px",
              color: "#000",
            }}
          >
            <h3>Disclaimer</h3>

            <p>{result.disclaimer}</p>
          </div>
        </div>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div
          style={{
            marginTop: "40px",
          }}
        >
          <h2
            style={{
              textAlign: "center",
            }}
          >
            Recent Searches
          </h2>

          {history.map((item) => (
            <div
              key={item._id}
              style={{
                background: "#fff",
                color: "#000",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "12px",
              }}
            >
              <strong>
                🩺 Symptoms
              </strong>

              <p>{item.symptoms}</p>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div
        style={{
          marginTop: "50px",
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.8,
        }}
      >
        HealLink AI © 2026
      </div>
    </div>
  );
}

export default App;