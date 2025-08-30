import { Params } from 'next/dist/server/request/params';
import React from 'react'
import { notFound } from 'next/navigation';

const ProductReview = async ({ params }: { params: { productId: string; reviewId: string } }) => {
  const { productId, reviewId } =  params;

  if (parseInt(reviewId) > 100) {
      notFound();
  } 
  return (
    <div>
      
        <h1>Hello  Review {reviewId} for Product {productId}</h1>
    </div>
  )
}

export default ProductReview