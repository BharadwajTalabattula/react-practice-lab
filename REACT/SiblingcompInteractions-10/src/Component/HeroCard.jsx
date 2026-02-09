export function HeroCard({selectCard}){

    let { name, place,imgUrl}= selectCard;

    return(
        <>
        <div className="card w-50 m-auto">
            <div className="card-head">
                <img className="card-img-top" src = {imgUrl} alt = {name} height = {200}>
                </img>
            </div>
            <div className="card-body text-center text-warning">
                <h2>{name}</h2>
                <h5>{place}</h5>

            </div>

        </div>
        </>
    )
}