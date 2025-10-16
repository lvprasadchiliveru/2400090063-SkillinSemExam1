import React from 'react';

// Functional component that receives name as a prop
function Welcome({ name }) {
  return (
    <h2>Welcome, {name}!</h2>
  );
}

// Example of rendering dynamically with different names
function App() {
  return (
    <div>
      <Welcome name="Deepak" />
      <Welcome name="Ananya" />
      <Welcome name="Ravi" />
    </div>
  );
}

export default App;
