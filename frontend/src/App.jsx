import Upload from "./components/Upload";
import "./App.css";

function App() {

    return (
        <div className="app-container">

            <div className="hero-section">

                <h1>Software Analysis Tool</h1>

                <p>
                    Analyze source code dependencies and impact analysis
                    using a modern lightweight analysis platform.
                </p>

            </div>

            <Upload />

        </div>
    );
}

export default App;