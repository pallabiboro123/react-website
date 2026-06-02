import { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h2>Home</h2>

      <p>
        Hello! I am Pallabi Boro, a student of Computer Science and Engineering at Dhemaji Engineering College.
      </p>

      <button onClick={() => setCount(count + 1)}>
        Clicked {count}
      </button>
    </div>
  );
}

export default Home;