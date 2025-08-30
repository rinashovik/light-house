
"use client"
import React from 'react'
import { usePathname } from 'next/navigation'

export default function NotFound() {

  const pathname = usePathname();
  const reviewId = pathname.split('/')[4];
  const productId = pathname.split('/')[2];
  // console.log(pathname);

  return (
    <div>
      <h1>Review {reviewId} not Found for Product {productId}</h1>
    </div>
  )
}
 