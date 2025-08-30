import { Params } from 'next/dist/server/request/params'
import React from 'react'



type Props = { params :Promise<{productId:string}>};

const ProductDetails = ({ params }: { params: Params }) => {
  const { productId } = params;

  return (
    <div>
  <h1>Details about Product {productId}</h1>
  
   </div>
  );
}

export default ProductDetails