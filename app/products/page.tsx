import Link from 'next/link';
import React from 'react'

interface Params {
  productId: string;
}

const ProductList = ({ params }: { params: Params }) => {
  const { productId } = params; // Define productId here
  return (
    <div>

      <Link href='/'>Home</Link>
        <h1>Product list</h1>
        <h2>Product {productId}</h2>
        <h2>Product 2</h2>
        <h2>Product 3</h2>
        <h2>Product 4</h2>
        <h2>PLa</h2>
        <h2>Computer</h2>
        <h2>Product 4</h2>


    
    
    </div>
  )
}

export default ProductList