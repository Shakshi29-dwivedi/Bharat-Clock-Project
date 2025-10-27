let CurrentTime = () =>{

  let time = new Date();

  return <p className="fw-medium">This is the Current time: {time.toLocaleDateString()} -
   {time.toLocaleTimeString()}</p>;
}

export default CurrentTime;