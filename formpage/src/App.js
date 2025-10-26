import logo from "./logo.svg";
import "./App.css";

function App() {
const handleSubmit = (e) => {
  e.preventDefault();
  alert("Form submitted!");
  const data = Object.fromEntries(formData.entries());
  const formData = new FormData(e.target.form);
  console.log(data);
}
  return <>
  <h1>Context Api</h1>
  </>;
}

export default App;
