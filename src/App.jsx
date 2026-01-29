import './App.css'

import * as TfLService from './services/TfLService'; 
import { useState, useEffect } from 'react'; 

const App = () => {
  const [status, setStatus] = useState([]); 

  const fetchData = async () => {
    const data = await TfLService.show();
    // const newStatus = {
    //   status: data.
    // }
    
    console.log('Data', data);  
  }; 

  useEffect(() => {
  // define a fetch function for our default data
  const fetchDefaultData = async () => {
    const data = await TfLService.show(); 
    const newTubeStatus = {
      
    }, 
    setStatus(newTubeStatus); 
    console.log('what is the data', data); 
  }, []); 


  useEffect(() => {
  fetchData();
  const timer = setInterval(() => {
    fetchData();
  }, 300000); 
  return () => clearInterval(timer);
}, []); 

  return (
    <section> 
      <h1>Current TFL line statuses:</h1>
      <button onClick={fetchData}>Fetch Tube Data</button>
    </section> 
  ); 
}; 

export default App; 


/* 
 Lists the London Underground lines sorted alphabetically
• Shows the current status of each line
• Updates the status every 5 minutes */