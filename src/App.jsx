import "./App.css";
import TheFooter from "./components/TheFooter/TheFooter";
import TheHeader from "./components/TheHeader/TheHeader";

function App() {
  return (
    <div>
      <TheHeader />
      <main>
        <section>
          <h2>About React</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Perferendis odio sit iusto corrupti quae culpa.
          </p>
        </section>
      </main>
      <TheFooter />
    </div>
  );
}

export default App;
