import { useState } from "react";
import API from "../services/api";

function Upload() {

    const [file, setFile] = useState(null);
    const [result, setResult] = useState(null);

    const uploadFile = async () => {

        if (!file) {
            alert("Please select a file");
            return;
        }

        const formData = new FormData();

        formData.append("file", file);

        try {

            const response = await API.post(
                "/analyze",
                formData
            );

            setResult(response.data);

        } catch (error) {

            console.error(error);

            alert("Backend connection failed");
        }
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>Software Analysis Tool</h1>

            <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
            />

            <br /><br />

            <button onClick={uploadFile}>
                Analyze
            </button>

            {result && (
                <div>

                    <h2>Dependencies</h2>

                    <ul>
                        {result.dependencies.map((dep, index) => (
                            <li key={index}>{dep}</li>
                        ))}
                    </ul>

                    <h2>Impact Analysis</h2>

                    <p>
                        Total Dependencies:
                        {" "}
                        {result.impact.total_dependencies}
                    </p>

                </div>
            )}

        </div>
    );
}

export default Upload;