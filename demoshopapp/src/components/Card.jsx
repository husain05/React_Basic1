import './Card.css'

function Card(props){
    return(
        <div className='card'>
             <p>{props.children}</p>
        </div>
    )
}
export default Card

//learn about props.className