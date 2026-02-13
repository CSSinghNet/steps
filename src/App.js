import { useState } from "react";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

export default function App() {
  return (
    <div>
      <Steps />
      <StepMessages step={1}>
        <p>Pass in content</p>
        <p>👌</p>
      </StepMessages>
    </div>
  );
}

function Steps() {
  const [steps, setSteps] = useState(1);
  const [isOpen, setIsOpen] = useState(true);

  function handlePrevious() {
    if (steps > 1) setSteps((s) => s - 1);
  }
  function handleNext() {
    if (steps < 3) setSteps((s) => s + 1);
  }

  return (
    <div>
      <button className="close" onClick={() => setIsOpen((is) => !is)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={steps >= 1 ? "active" : ""}>1</div>
            <div className={steps >= 2 ? "active" : ""}>2</div>
            <div className={steps >= 3 ? "active" : ""}>3</div>
          </div>

          {/* <p className="message">
            Step {steps}:{messages[steps - 1]}
          </p> */}

          <StepMessages step={steps}>{messages[steps - 1]}</StepMessages>

          <div className="buttons">
            <Button
              bgColor="#7950f2"
              textColor="#fff"
              onClick={handlePrevious}
              text="Previous"
            />
            <Button
              bgColor="#7950f2"
              textColor="#fff"
              onClick={handleNext}
              text="Next"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function StepMessages({ steps, children }) {
  return (
    <div className="message">
      <h3> Step {steps}</h3>
      {children}
    </div>
  );
}

function Button({ textColor, bgColor, onClick, text }) {
  return (
    <div>
      <button
        style={{ backgroundColor: bgColor, color: textColor }}
        onClick={onClick}
      >
        {text}
      </button>
    </div>
  );
}
