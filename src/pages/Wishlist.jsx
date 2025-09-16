import React from 'react'
import { HiShoppingCart } from "react-icons/hi2";
import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { removeWishlistItem } from '../Redux/Slice/wishlistSlice';
import { addCartItem } from '../Redux/Slice/cartSlice';

function Wishlist() {

  const wishlistArray = useSelector((state) => state.wishlist)
  console.log(wishlistArray);

  const dispatch = useDispatch()

  const handleWishlist = (item) => {
    dispatch(addCartItem(item))
    dispatch(removeWishlistItem(item?.id))
  }

  return (
    <>
      {wishlistArray?.length > 0 ? (
        <>
          <h1 className='text-center pt-32 text-4xl font-semibold text-blue-600'>Wishlist</h1>
          <div className='md:grid grid-cols-4 gap-6 mb-10 pt-15 px-10 '>

            {
              wishlistArray.map((product) => (
                <div className='shadow-lg flex flex-col rounded'>
                  <img className='h-60 w-full object-cover' src={product.image} alt="" />
                  <div className="p-3 flex flex-col flex-grow">
                    <h4 className='text-xl font-semibold mb-2 ' >{product.title}</h4>
                    <p className='mb-3 flex-grow'>{product.description}</p>
                    <p className='text-lg font-bold mb-4'>Price : <span className="text-blue-600">${product.price}</span></p>
                    <div className='justify-between  flex'>
                      <button onClick={() => dispatch(removeWishlistItem(product.id))} className='border rounded p-2 bg-red-600 text-white '><MdDelete /></button>
                      <button onClick={() => handleWishlist(product)} className='border rounded p-2 bg-green-600 text-white '><HiShoppingCart /></button>
                    </div>
                  </div>
                </div>

              ))
            }
          </div>
        </>
      ) : (

        <div className='pt-32 flex justify-center'>
          <h1 className='font-semibold text-4xl text-blue-700'>
            Your wishlist is empty
          </h1>
        </div>
      )}
      
    </>

  )
}

export default Wishlist
