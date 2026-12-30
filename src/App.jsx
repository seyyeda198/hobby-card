import "./App.css";

function App() {
  const name = "Alex";
  const age = 20;
  const isStudent = true;
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];
  const headingColor = "lightblue";

  // List using a for loop
  const hobbyItems = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyItems.push(<li key={i}>{favoriteHobbies[i]}</li>);
  }

  function showEnthusiasm() {
    document.getElementById("message").textContent =
      "Hello from React! I love my hobbies!";
    document.getElementById("heading").style.backgroundColor = headingColor;
  }

  return (
    <div className="container mt-4" style={{ maxWidth: "500px" }}>
      <h1 id="heading" className="text-center p-2 rounded">My Hobbies</h1>

      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <h5 className="card-title">Personal Details</h5>
          <p className="card-text">Name: {name}</p>
          <p className="card-text">Age: {age}</p>
          <p className="card-text">Student: {String(isStudent)}</p>
        </div>
      </div>

      <h4>Hobbies</h4>
      <ul>{hobbyItems}</ul>

      <h4>Hobbies</h4>
      <ul>
        {favoriteHobbies.map((hobby) => (
          <li key={hobby}>{hobby}</li>
        ))}
      </ul>

      <button className="btn btn-primary" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>
      <p id="message" className="mt-3">Click the button to see my enthusiasm!</p>
    </div>
  );
}

export default App;