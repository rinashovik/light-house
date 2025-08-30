import Link from 'next/link'
import React from 'react'

export default function HomePage() {
  return (
    <div>
      <>
          <h1>Hello, Welcome To Light House</h1>

              <div>  <Link href='/dashboard'>Dashboard</Link></div>
              <div> <Link href='/blog'>Blog</Link></div>

         
              <div><Link href='/products'>Product</Link> </div>   
                    
          <div><Link href='/profile'>Profile</Link></div>




      
      </>

    </div>
  )
}
