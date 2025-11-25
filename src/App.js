import React, {useState} from 'react';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import About from './components/About';
//import State from './components/State';
import Alert from './components/Alert'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import './App.css';

function App() {
  const[mode, setMode] = useState('light');
  const[alert, setAlert] = useState(null);
  const showAlert = (message, type)=>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(()=> {
      setAlert(null)
    }, 1500)
  }
  const toggleMode = ()=>{
    if(mode==='light'){
      setMode('dark');
      document.body.style.backgroundColor = '#2c434aff';
      showAlert("Dark Mode Enabled", "success")
    }
    else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light Mode Enabled", "success")
    }
  }
  return (
    <>
    <div>
    <Router>
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />
      <div className="container my-3">
      <Routes>
          <Route exact path="about" element={<About  mode={mode}/>}>
          </Route>
          <Route exact path="/" element = {<Textform  heading="Enter the text to analyze" mode={mode} showAlert={showAlert}/>}>
          </Route>
        </Routes>
      </div>
    </Router>
    </div>
    </>
  );
}

export default App;
