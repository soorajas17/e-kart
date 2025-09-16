import React from 'react'
import { FaHeart } from "react-icons/fa";
import { HiShoppingCart } from "react-icons/hi2";
import useFetch from '../hooks/useFetch';
import { useDispatch } from 'react-redux';
import { addWishlistItem } from '../Redux/Slice/wishlistSlice';
import { addCartItem } from '../Redux/Slice/cartSlice';

function Home() {

  const data = useFetch("https://fakestoreapi.com/products")
  console.log(data);

  const dispatch=useDispatch()

  return (
    <>
      <div className='md:grid grid-cols-4 gap-6 mb-10 pt-32 px-10 '>
        {
          data?.length > 0 ?
            data?.map((product) => (
              <div className='shadow-lg  rounded flex flex-col'>
                <img className='h-60 w-full object-cover' src={product?.image} alt="" />
                <div className="p-3 flex flex-col flex-grow">
                  <h4 className='text-xl font-semibold mb-2  ' >{product?.title.slice(0,20)}</h4>
                  <p className='mb-3 flex-grow'>{product?.description.slice(0,150)} </p>
                  <p className='text-lg font-bold mb-4'>Price : <span className="text-blue-600">${product?.price}</span></p>
                  <div className='justify-between  flex  mt-auto'>
                    <button onClick={()=>dispatch(addWishlistItem(product))} className='border rounded p-2 bg-red-600 text-white '><FaHeart /></button>
                    <button onClick={()=>dispatch(addCartItem(product))} className='border rounded p-2 bg-green-600 text-white '><HiShoppingCart /></button>
                  </div>
                </div>
              </div>
            ))
            :
            <h1 className='text-center text-red-600'>Loading...</h1>
        }

      </div>
    </>
  )
}

export default Home
