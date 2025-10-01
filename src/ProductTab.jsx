import Product from "./Product.jsx";

function ProductTab () {
   let styles = {
      display:"flex",
      flexwrap:"wrap",
      justifyContent:"center",
      alignItems: "center",
 };
   return (
    <div  style={styles}>
    <Product title="Laptop" idx={0}/>
    <Product title="Mouse" idx={1}/>
    <Product title="Phone" idx={2}/>
    <Product title="Camera" idx={3}/>
    </div>
   ) ;
}

export default ProductTab;
