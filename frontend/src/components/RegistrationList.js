import { useState } from "react";

export default function RegistrationList() {
  const [event, setEvent] = useState("");
  const [registrations, setRegistrations] = useState([]);
  const [message, setMessage] = useState("");

  const fetchRegistrations = async () => {
    if (!event) {
      setMessage("Please enter an event name");
      setRegistrations([]);
      return;
    }

    const res = await fetch(`http://localhost:3000/api/registrations/${encodeURIComponent(event)}`);
    const data = await res.json();

    if (data.registrations) {
      setRegistrations(data.registrations);
      setMessage("");
    } else {
      setRegistrations([]);
      setMessage(data.message);
    }
  };

  return (
    <div className="list-container">
      <h2>View Registrations</h2>
      <div className="input-row">
        <input 
          type="text" 
          placeholder="Event Name" 
          value={event} 
          onChange={(e) => setEvent(e.target.value)} 
        />
        <button onClick={fetchRegistrations}>Fetch</button>
      </div>

      {message && <p className="message">{message}</p>}

      <ul>
        {registrations.map((r, index) => (
          <li key={index}>
            <strong>{r.name}</strong> - {r.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
