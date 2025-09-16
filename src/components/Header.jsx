import React, { useState } from 'react'
import { FaShoppingCart } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { FaHeart } from "react-icons/fa";
import { HiShoppingCart } from "react-icons/hi2";
import { IoMenu } from "react-icons/io5";
import { useSelector } from 'react-redux';

function Header() {
            const[show,setShow]=useState(false)

            const cartArray = useSelector((state) => state.CartItem)
            const wishlistArray = useSelector((state) => state.wishlist)

    return (
        <div className='bg-blue-900 p-5 text-white w-full fixed'>
            <div className=' text-2xl md:flex px-5 md:  items-center justify-between'>
                <Link to={'/'} className='flex  font-bold items-center gap-3 hover:text-blue-400'>
                    <FaShoppingCart />
                    <span> E-CART</span>
                </Link>
               <button onClick={()=>setShow(!show)} className='flex border rounded border-white text-white ms-auto hover:text-blue-500 md:hidden   p-1'> <IoMenu className='text-3xl' /></button>
                <div >
                    { show && <ul className='flex md:hidden'>
                        <li>
                        <Link to={"/wishlist"} className='flex border border-white rounded hover:bg-white hover:text-blue-900 p-2 items-center me-3 '><  FaHeart className="text-xl me-2 text-red-500" />Wishlist<span className='border rounded px-1 bg-white text-black ms-2'>{wishlistArray?.length}</span></Link>
                        </li>
                        <li>
                        <Link to={"/cart"} className='flex border border-white rounded hover:bg-white hover:text-blue-900 p-2 items-center me-3'><HiShoppingCart className="text-xl me-2 text-green-500"/>Cart<span  className='border rounded px-1 bg-white text-black ms-2'>{cartArray?.length}</span></Link>
                        </li>
                    </ul>}

                    <ul className='md:flex hidden'>
                        <li>
                        <Link to={"/wishlist"} className='flex border border-white rounded hover:bg-white hover:text-blue-900 p-2 items-center me-3 '><  FaHeart className="text-xl me-2 text-red-500" />Wishlist<span className='border rounded px-1 bg-white text-black ms-2'>{wishlistArray?.length}</span></Link>
                        </li>
                        <li>
                        <Link to={"/cart"} className='flex border border-white rounded hover:bg-white hover:text-blue-900 p-2 items-center me-3'><HiShoppingCart className="text-xl me-2 text-green-500"/>Cart<span  className='border rounded px-1 bg-white text-black ms-2'>{cartArray?.length}</span></Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Header
