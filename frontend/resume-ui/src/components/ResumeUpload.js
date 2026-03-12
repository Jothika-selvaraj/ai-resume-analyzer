import React, { useState } from "react";
import axios from "axios";

const ResumeUpload = () => {
  const [file, setFile] = useState(null);
  const [jobRole, setJobRole] = useState("frontend");
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    const formData = new FormData();

    formData.append("resume", file);
    formData.append("jobRole", jobRole);

    const res = await axios.post(
      "http://localhost:5000/api/resume/upload",
      formData,
    );

    setResult(res.data);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>AI Resume Analyzer</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <br />
      <br />

      <select onChange={(e) => setJobRole(e.target.value)}>
        <option value="frontend">Frontend</option>
        <option value="backend">Backend</option>
        <option value="fullstack">Full Stack</option>
      </select>

      <br />
      <br />

      <button onClick={handleUpload}>Analyze Resume</button>

      {result && (
        <div>
          <h3>Score: {result.score}</h3>

          <p>Skill Match: {result.skillMatchPercentage}%</p>

          <p>
            Missing Skills:
            {result.missingSkills?.join(", ") || "None"}
          </p>

          <p>
            Suggestions:
            {result.suggestions?.join(", ") || "Improve Your skills More"}
          </p>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
