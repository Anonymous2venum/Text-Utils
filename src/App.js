
import react ,{ useState } from 'react';
import './App.css';
import About from './components/About.js';
import Navbar from'./components/Navbar.js';
import TextForm from'./components/TextForm.js';
import Alert from './components/Alert.js';

function App() {
        const [mode, setmode]= useState('light');
        const [alert, setalert]= useState (null);
        const [txt, settxt]= useState ("Enable Dark Mode");
        const showalert=(message, type)=>{
            setalert({
              msg: message,
              type:type
            })
            setTimeout(() => {
              setalert(null);
            }, 1500);
        }
        const togglemod =()=>{
          if(mode === 'light'){
            setmode('dark');
            document.body.style.backgroundColor='#2f2e2eff';
           showalert("dark mode has been enables","success");
           settxt("Enable Light Mode");

          }
          else{
            setmode('light');
            document.body.style.backgroundColor='white';
            showalert("Light mode has been enabled","success");
           settxt("Enable Dark Mode");



          }
        }
  return (
    //here we are using props
<>
 <Navbar title="Text Utils" txt={txt} About="About us"mode={mode} togglemod={togglemod}/>
 <Alert alert={alert}/>
 <div className="container my-3 " >
<TextForm showalert={showalert} heading="enter text below" mode={mode}/>
<About togglemod={togglemod} mode={mode} headingabout="About Us"/>
 </div>
 
</>
);
  
}

export default App;

