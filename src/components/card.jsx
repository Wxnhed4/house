import "./card.css";
import houseImg from './house.jpeg'
function Card({title , meaning}){
    return(
        <div className="card">
        <div className="card-image-container">
            <img src={houseImg} alt="House" className="card-image" />
        </div>
        <h1>{title}</h1>
        <h4>{meaning}</h4>
        </div>
    )
}
export default Card;