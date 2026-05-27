import { useState } from "react";
import { FaUpload, FaCode, FaProjectDiagram } from "react-icons/fa";

import API from "../services/api";

function Upload() {

    const [file, setFile] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const uploadFile = async () => {

        if (!file) {
            alert("Please select a source code file");
            return;
        }

        const formData = new FormData();

        formData.append("file", file);

        try {

            setLoading(true);

            const response = await API.post(
                "/analyze",
                formData
            );
            setResult(response.data);

        } catch (error) {

            console.error(error);
            alert("Analysis failed");

        } finally {

            setLoading(false);
        }
    };

    return (
        <div className="upload-card">

            <div className="upload-header">
                <FaCode className="header-icon" />
                <h2>Analyze Source Code</h2>
            </div>

            <div className="upload-box">

                <input
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                />

                <button
                    className="analyze-btn"
                    onClick={uploadFile}
                >
                    <FaUpload />
                    {loading ? " Analyzing..." : " Analyze File"}
                </button>

            </div>

            {result && (
                <div className="results-section">

                    <div className="result-card">

                        <div className="result-title">
                            <FaProjectDiagram />
                            <h3>Dependencies</h3>
                        </div>

                        <ul>
                            {result.dependencies.map((dep, index) => (
                                <li key={index}>{dep}</li>
                            ))}
                        </ul>

                    </div>

                    <div className="result-card">

                        <div className="result-title">
                            <FaCode />
                            <h3>Impact Analysis</h3>
                        </div>

                        <p>
                            Total Dependencies:
                            <strong>
                                {" "}
                                {result.impact.total_dependencies}
                            </strong>
                        </p>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Upload;