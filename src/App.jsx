import { useState } from "react";
import "./App.css";

function App() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(0);
  const [people, setPeople] = useState("");
  const [customTip, setCustomTip] = useState("");
  const [result, setResult] = useState(null);

  const tipOptions = [5, 10, 15, 25, 50, 75];

  const handleGenerate = () => {
    const billValue = parseFloat(bill);
    const peopleCount = parseInt(people);

    if (!billValue || !peopleCount) {
      alert("Please enter valid bill and number of people.");
      return;
    }

    const tipPercent = customTip ? parseFloat(customTip) : tip;
    const tipAmount = (billValue * tipPercent) / 100;
    const total = billValue + tipAmount;
    const perPerson = total / peopleCount;

    setResult({
      tipAmount,
      total,
      perPerson,
    });
  };

  const handleReset = () => {
    setBill("");
    setTip(0);
    setPeople("");
    setCustomTip("");
    setResult(null);
  };

  return (
    <div className="container">
      <h1>Bill Splitter</h1>
      <div className="bill-splitter">
        <div className="left">
          <label>Bill</label>
          <input
            type="number"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            placeholder="Enter Bill Amount"
          />

          <label>Select Tip</label>
          <div className="tip-buttons">
            {tipOptions.map((value) => (
              <button
                key={value}
                className={tip === value ? "active" : ""}
                onClick={() => {
                  setTip(value);
                  setCustomTip("");
                }}
              >
                {value}%
              </button>
            ))}
          </div>

          <input
            type="number"
            placeholder="Custom Tip"
            value={customTip}
            onChange={(e) => {
              setCustomTip(e.target.value);
              setTip(0);
            }}
          />

          <label>Number Of People</label>
          <input
            type="number"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            placeholder="Enter No. of People"
          />

          <button className="generate" onClick={handleGenerate}>
            Generate Bill
          </button>
        </div>

        <div className="right">
          {result ? (
            <>
              <p>
                Tip amount <span>₹{result.tipAmount.toFixed(2)}</span>
              </p>
              <p>
                Total <span>₹{result.total.toFixed(2)}</span>
              </p>
              <p>
                Each Person Bill <span>₹{result.perPerson.toFixed(2)}</span>
              </p>
              <button className="reset" onClick={handleReset}>
                Reset
              </button>
            </>
          ) : (
            <p className="placeholder">Enter details to calculate</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
