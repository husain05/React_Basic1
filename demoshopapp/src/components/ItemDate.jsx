import './ItemDate.css'

function ItemDate(props){
// hmne component reuse krlia but sb hardcoded hai so we have to do dynamically but hmne abhi bhi hardcode kiya hai data lekin hmne dynamically data show krne ka way dekh lia hai in curly braces bcz data toh API se ayega na
    let newDay=props.day;
    let newMonth=props.month;
    let newYear=props.year
    return(
        <div className='mfg-date'>
       <span>{newDay} </span> {/*Using of place holder */}
       <span>{newMonth} </span>
       <span>{newYear}</span>
        </div>
    )
}

export default ItemDate