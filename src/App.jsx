import './App.css'
import * as TfLService from './services/TfLService'; 
import { useState, useEffect } from 'react'; 
import TubeLines from './components/TubeLines'; 

const App = () => {
  const [status, setStatus] = useState([]); 

  const fetchData = async () => {
    const data = await TfLService.show();
    const sortedData = data.sort((a, b) => a.name.localeCompare(b.name)); 
    setStatus(sortedData); 

    console.log('Data', data);  
  }; 

  useEffect(() => {
    fetchData(); 
    const timer = setInterval(fetchData, 300000); 
    return () => clearInterval(timer); 
  }, []);   
 
  return (
    <section> 
      <h1>Current TFL line statuses:</h1>
      <div className="line-list">
        {status.map((line)=> (
          <TubeLines key={line.id} line={line} />
        ))}
      </div>
    </section> 
  ); 
}; 

export default App; 


/* 
 Lists the London Underground lines sorted alphabetically
• Shows the current status of each line
• Updates the status every 5 minutes */