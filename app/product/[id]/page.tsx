import React from "react";

interface SingleProduct{
    params:{
        id:string;
    };
}



const NestedProduct = ({params}:SingleProduct)=>{
    const {id} = params;
    return(
        <div>NestedProduct{id}</div>
    );
};
export default NestedProduct;