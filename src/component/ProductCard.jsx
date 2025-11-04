import { faArrowUpShortWide } from '@fortawesome/free-solid-svg-icons'
import React from 'react'
import { useNavigate } from 'react-router'

const ProductCard = ({item}) => {
  const navigate = useNavigate();
  const showDetail=() => {
    navigate(`/product/${item.id}`);
  }
  return (
    <div className='product-box' onClick={showDetail}>
      <div className='product-thum'>
        <img src={item?.img} alt="" />
      </div>
      
      <div>{item?.choice == false ? "Conscious choice" : " "}</div>
      <div>{item?.title}</div>
      <div>\{item?.price}</div>
      <div>{item?.new == true ? "신제품" : " "}</div>
    </div>
  )
}

export default ProductCard
