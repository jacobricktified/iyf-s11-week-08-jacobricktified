import './App.css'

function App() {
  const name = "Jacob Mbuco";

  // Get the current date
  const currentDate = new Date().toLocaleDateString();

  // Get the current hour
  const currentHour = new Date().getHours();

  // Conditional message based on time of day
  let timeMessage;

  if (currentHour < 12) {
    timeMessage = "Good morning, Jacob!";
  } else if (currentHour < 18) {
    timeMessage = "Good afternoon, Jacob!";
  } else {
    timeMessage = "Good evening, Jacob!";
  }

  return (
    <div>
      <h1>Hello, I'm {name}!</h1>

      <p>
        I am an Information Technology student interested in software
        development and cybersecurity.
      </p>

      <p>
        I enjoy learning JavaScript, React, web development, and other
        programming technologies.
      </p>

      <p>
        In my free time, I enjoy gaming, photography, cycling, swimming,
        watching movies, and exploring technology.
      </p>

      <p>Today's date is: {currentDate}</p>

      <p>{timeMessage}</p>
    </div>
  );
}

export default App;
