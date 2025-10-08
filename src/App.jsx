import { useState } from "react";

import TheFooter from "./components/TheFooter/TheFooter";
import TheHeader from "./components/TheHeader/TheHeader";

import "./App.css";

const headerLinks = [
  { title: "Shop", path: "/shop" },
  { title: "Brands", path: "/brands" },
  { title: "Offers", path: "/offers" },
  { title: "Categories", path: "/categories" },
];

function App() {
  const [counter, setCounter] = useState(0);
  const [showHeader, setShowHeader] = useState(true);
  // console.log(counter);

  const handleCounterButtons = (type) => {
    if (type === "increase") setCounter((preValue) => ++preValue);
    else if (type === "decrease") setCounter((preValue) => --preValue);
    else setCounter(0);
  };

  return (
    <div>
      {showHeader && <TheHeader headerLinks={headerLinks} />}
      <button onClick={() => setShowHeader((preValue) => !preValue)}>
        toggle header
      </button>
      <main>
        <section>
          <h2>About React</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Perferendis odio sit iusto corrupti quae culpa.
          </p>
        </section>
        <section>
          <h2>Counter Practice</h2>
          <p>{counter}</p>
          <button onClick={() => handleCounterButtons("increase")}>
            increase
          </button>
          <button onClick={() => handleCounterButtons("decrease")}>
            decrease
          </button>
          <button onClick={() => handleCounterButtons("reset")}>reset</button>
        </section>
      </main>
      <TheFooter />
    </div>
  );
}

export default App;
