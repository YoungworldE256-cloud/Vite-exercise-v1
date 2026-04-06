import "./greeting.css";

const Greeting = ({ name, message }) => {
  return (
    <div>
        <div className="greetings-container">
            <h1 className="greeting-text">Hello, {name}!</h1>
            <p className="greeting-subtext">{message}</p>
        </div>

    </div>
  );
}


export default Greeting;