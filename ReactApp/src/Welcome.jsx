
const Welcome = (props) => {
    console.log(props);
  return (
    <div>Welcome, {props.name} and whose age is {props.age}</div>
    
  )
}

export default Welcome;