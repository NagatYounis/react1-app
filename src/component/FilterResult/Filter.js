import React from 'react'
import './Filter.css'
const Filter = ({recomend ,setRecommend, list}) => {
  return (
    <div className='sortingResults'>
    <h4> 
    <span>total: {list.length} product</span>
    </h4>
    <select value={recomend} onChange={(e)=>setRecommend(e.target.value)}>
        <option value="low">low</option>
        <option value="high">heigh</option>
        <option value="review">review</option>
        
    </select>  
    </div>
  )
}

export default Filter
