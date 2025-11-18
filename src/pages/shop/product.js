const product =(props)=>{
    const {id, productName, productImage, price} =props.data;
    
    return (
        <dive className="col-2 container">
            <img src={productImage} className="w-75 h-25 rounded-4"/>
            <p>id: {id}</p>
            <h5>{productName}</h5>
            <p>price: {price} Afg</p>
            <button className="btn btn-info "> + </button>
            <span className="mx-1" > 0 </span>
            <button className="btn btn-info"> - </button>
        </dive>
        
    )
}
export default product
  