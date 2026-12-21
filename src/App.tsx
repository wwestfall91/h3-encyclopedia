import "./App.css";
import shutdownImage from "./assets/images/bye.png";

function App() {
  return (
    <main id="App">
      <img src={shutdownImage} alt="" draggable="false" />
    </main>
  );
}

export default App;
