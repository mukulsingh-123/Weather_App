import "./Product.css";
import Price from "./Price";

function Product ({title, idx}) {
    let oldPrices = ["12,495" , "11,990" , "1,599" , "1000"];
    let newPrices = ["8,999", "10000" , "12000" , "900"];
   let Description = [
    ["80,000DPI" , "designed"],
    ["intitutive surface" , "designed for iPad Pro"],
    ["wireless" , "intitutive Surface"],
    ["Battery" , "optical orientation"],
   ];
    return(
        <div className="Product"> 
             <h4>{title}</h4>
             <p>{Description[idx][0]}</p>
             <p>{Description[idx][1]}</p>
             <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
             
        </div>
       );
}

export default Product;