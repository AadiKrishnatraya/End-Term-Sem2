import React, { useState } from 'react';
import './App.css';

function App() {
  const [resultHTML, setResultHTML] = useState('');

  const calculateResult = () => {
    
    const n = document.getElementById("subjects").value;
    let total = 0;
    let i;

    
    for (i = 0; i < n; i++) {
      let x = parseFloat(prompt("Enter the Subject number " + (i + 1)));
      total += x;
    }

    
    const avg = total / n;
    let grade;
    if (avg > 90) {
      grade = "A+";
    } else if (avg > 80) {
      grade = "A";
    } else if (avg > 70) {
      grade = "B";
    } else if (avg > 60) {
      grade = "C";
    } else if (avg > 50) {
      grade = "D";
    } else if (avg > 40) {
      grade = "E";
    } else {
      grade = "F";
    }

    
    let res;
    if (avg > 40) {
      res = "Pass";
    } else {
      res = "Fail";
    }

   
    const output = "Total Marks:" + total + "<br>" + 
                   "Average:" + avg + "<br>" + 
                   "Grade:" + grade + "<br>" + 
                   "Result:" + res;

    
    setResultHTML(output);
  };

  return (
    <div className="container">
      <h1>Student Result Calculator</h1>
      <h3>Enter the number of Subjects:</h3>
      
      <form action="#" onSubmit={(e) => e.preventDefault()}>
        <input type="number" id="subjects" />
      </form>
      <br />
      
      <button onClick={calculateResult}>Calculate Result</button>

     
      <div 
        id="result" 
        dangerouslySetInnerHTML={{ __html: resultHTML }} 
      />
    </div>
  );
}

export default App;