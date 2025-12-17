import './App.css';
import RegistrationForm from "./components/RegistrationForm";
import RegistrationList from "./components/RegistrationList";

function App() {
  return (
    <div className="App">
      <h1>Mini Event Platform</h1>

      {/* Registration Form */}
      <RegistrationForm />

      <hr />

      {/* Event Registrations List */}
      <RegistrationList />
    </div>
  );
}

export default App;
