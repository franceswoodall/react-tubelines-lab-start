


const TubeLines = (props) => {
    const [status, setStatus] = useState(''); 

    console.log('tube lines props', props);
    const handleSubmit=(event) => {
        event.preventDefault(); 

    }
    return (
        <section onSubmit={handleSubmit}>
            <button type="submit" className="dropdown-btn" id="dropdown-btn">Placeholder</button> 
            <p className="hidden">Status: {props.}</p>
    
        </section>
    )
}

export default WeatherDetails; 