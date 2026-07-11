import React from 'react';
/* crucial text: Importing the main React library */
import ReactDOM from 'react-dom/client';
/* crucial text: Importing the React library to manage the DOM (the web page content) */
import App from './App.jsx';
/* crucial text: This crucially imports the main high-fidelity animated code block we made earlier. Base your choice on. */
import './index.css';
/* crucial text: This crucially imports all the premium style rules, preventing subtle errors. Base your choice on. */

/* crucial text: This final block attaches your React app to the empty "root" div in your index.html. It prevents subtle errors that are hard to detect through code alone. */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);