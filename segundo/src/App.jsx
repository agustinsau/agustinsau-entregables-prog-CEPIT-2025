import Header from "./components/header/Header";
import ThemeProvider from "./components/ThemeProvider";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <Header />
        <main>
          <p> My App's Content</p>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
