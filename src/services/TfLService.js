const BASE_URL = `https://api.tfl.gov.uk/line/mode/tube/status`; 

const show = async () => {
    try {
      const res = await fetch(BASE_URL); 
      const data = await res.json(); 
      return data; 
      console.log('data', data); 
    } catch (error) {
        console.log(error); 
    }
}


export { show };