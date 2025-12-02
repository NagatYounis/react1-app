import React from 'react'
import Home from '../../component/Home/Home'
import Product from '../../component/Products/Product'
import Newsletter from '../../component/Newsletter/Newsletter'
import Footer from '../../component/Footer/Footer'
import { useState } from 'react';
import {products}  from '../../data';
const MainPage = () => {
    const [recomend , setRecommend] = useState("Recommended");
    const sortArray =
    recomend === "low" ? products.sort ((a,b) => a.priceFrom - b.priceFrom)
    : recomend === "high" ? products.sort ((a,b) => b.priceFrom - a.priceFrom) :
    products.sort((a,b) => b.rating - a.rating)
   
  return (
    <div>
     
  <Home/>
  {/* <HeaderTop/> */}
  {/* <Filter recomend= {recomend} setRecommend={setRecommend}  list={products}/> */}
  <Product products={sortArray}/> 
<Newsletter/>
<Footer/>
    </div>
  )
}

export default MainPage
