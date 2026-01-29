import { useState } from 'react'; 


const TubeLines = (props) => {
    const [isVisible, setIsVisible] = useState(false); 

    const toggleStatus = (event) => {
        event.preventDefault(); 
        setIsVisible(!isVisible); 
    }

    return (
        <section>
            <button onClick={toggleStatus} className="dropdown-btn"> 
                {props.line.name}   
            </button>
        
        {isVisible && (
            <p className="status-info">
                Status: {props.line.lineStatuses[0].statusSeverityDescription}
            </p>
        )}
        </section>
    )
}

export default TubeLines; 