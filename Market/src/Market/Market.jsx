import React from 'react'
import './Market.css'
const Market = ({producturl,productname,productPrice,isAvailable}) => {
  return (
    <>
      <div className="box1">
        <div className="imagesAndTitle">
          <img src={producturl} alt="" />
          <h2>{productname}</h2>
        </div>
        <div className="price">
          <h2>Price:{productPrice}</h2>
        </div>
        <div className="isAvalable">
          <h2>{isAvailable?'Yes Available':'not Available'}</h2>
        </div>
        <div className="buynowButton">
          <button disabled={!isAvailable}>Buy now</button>
        </div>
      </div>
    </>
  )
}

export default Market
