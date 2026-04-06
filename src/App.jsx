import Greeting from "./components/greeting";

function App() {
  return (
    <div className="App">
      <Greeting name="Maurice" message="Welcome To My Vite - React Exercise!"/>
      <Greeting name="World" message="This is a simple React application built with Vite."/>
    </div>
  );
}

export default App;