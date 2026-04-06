import { useState } from "react";

function App() {
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Validation logic
    if (!name || !email || !message) {
      setError("All fields are required");
    } else {
      setError("");
      alert("Form submitted successfully ✅");
    }
  };

  return (
    <main>
      <h1>Contact Form</h1>

      <form onSubmit={handleSubmit}>
        {/* STEP 7: Accessible error */}
        <p role="alert" aria-live="assertive">
          {error}
        </p>

        {/* Name */}
        <label htmlFor="name">Name</label><br />
        <input id="name" type="text" /><br /><br />

        {/* Email (STEP 8 applied here) */}
        <label htmlFor="email">Email</label><br />
        <input
          id="email"
          type="email"
          aria-describedby="email-help"
        />
        <br />
        <small id="email-help">
          We will not share your email
        </small>
        <br /><br />

        {/* Message */}
        <label htmlFor="message">Message</label><br />
        <textarea id="message"></textarea><br /><br />

        <button type="submit">Submit</button>
      </form>
    </main>
  );
}

export default App;