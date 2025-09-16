import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { emptyCart, removeCartItem } from '../Redux/Slice/cartSlice';
import { useNavigate } from 'react-router-dom';

function Cart() {

  const [total, setTotal] = useState(0)

  const cartArray = useSelector((state) => state.CartItem)
  console.log(cartArray);

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const getTotal = () => {
    if (cartArray.length > 0) {
      setTotal(cartArray.map((item) => item.price)?.reduce((n1, n2) => n1 + n2))
    } else {
      setTotal(0)
    }
  }

  const handleCheckout = () => {
    alert("Order placed successfully")
    dispatch(emptyCart())
    navigate("/")
  }

  useEffect(() => {
    getTotal()
  }, [cartArray])

  return (
    <>
      {cartArray?.length > 0 ? (
        <div className='pt-30'>
          <h1 className='text-center font-semibold text-4xl text-blue-600'>Cart</h1>
          <div className='md:grid grid-cols-[2fr_1fr] mt-10'>
            <div className='md:p-5 md:px-20 p-3'>
              <table className='border border-gray-500 w-full '>
                <thead>
                  <tr>
                    <th className='border border-gray-200 p-3 bg-blue-500 text-white'>#</th>
                    <th className='border border-gray-200 p-3 bg-blue-500 text-white'>Title</th>
                    <th className='border border-gray-200  p-3 bg-blue-500 text-white'>Image</th>
                    <th className='border border-gray-200  p-3 bg-blue-500 text-white'>Price</th>
                    <th className='border border-gray-200  p-3 bg-blue-500 text-white'>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    cartArray?.map((item, index) => (
                      <tr>
                        <td className='border border-gray-200 p-3 text-center'>{index + 1}</td>
                        <td className='border border-gray-200 p-3 text-center'>{item.title}</td>
                        <td className='border border-gray-200 p-3 flex justify-center'><img className='h-20 w-20 object-cover' src={item.image} alt="" /></td>
                        <td className='border border-gray-200 p-3 text-center'>${item.price}</td>
                        <td onClick={() => dispatch(removeCartItem(item.id))} className='border border-gray-200 p-3 text-center'> <button className='border rounded p-2 bg-red-600 text-white '><MdDelete /></button> </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
            {/* summary */}
            <div className=' px-10 pt-5'>
              <div className='p-5 shadow-lg'>
                <h1 className='text-center text-2xl '>Cart Summary</h1>
                <p className='text-xl mt-4'>Total number products :{cartArray?.length}</p>
                <p className='text-xl mt-3'>Grand Total:${total}</p>
                <div>
                  <button onClick={handleCheckout} className='bg-green-500 w-full text-white mt-4 rounded p-2 hover:border hover:bg-white hover:border-green-500 hover:text-green-500'>Checkout</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
       <div className='pt-32'>
         <h1 className='text-center font-semibold text-4xl  text-blue-700'>Your cart is empty</h1>
       </div>
      )}
    </>
  )
}


export default Cart
