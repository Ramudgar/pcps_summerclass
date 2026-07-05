function Welcome(
    { name }
    
    // props
){
    // console.log(props);
    return (
        <>

        <div>
            <p>
                {/* Hello, {props.name}, welcome to the React world! */}
                Hello, {name}, welcome to the React world!
            </p>
        </div>
        
        </>
    )
}

export default Welcome;