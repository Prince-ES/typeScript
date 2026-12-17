interface ChaiCardProp {
    name:string,
    price:number,
    isSpecial?:boolean,
}

export function ChaiCard(values : ChaiCardProp){
    return (
        <>
            <article>
                <h2>{values.name} {values.isSpecial &&  <span>star</span>}
                </h2>
                <p>{values.price}</p>
            </article>
        </>
    )
}