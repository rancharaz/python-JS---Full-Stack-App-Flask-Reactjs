import React from 'react'
import { menuItems } from '../../Utils/Menus/MenuItems'
import { Link } from 'react-router-dom'



const Navbar = () => {
  return (
     <>
        <div className="Navbar bg-black h-[5rem] w-full flex">
            <div className="header-container container flex mx-auto ">
                <div className="logo text-white mt-4">
                    LOGO
                </div>
                    <div className="menu mt-4 absolute top-0 right-[6rem]">
                        <ul className='flex gap-6 text-white '>
                        {menuItems.map((item, index) => {
                            return(
                            <Link key={index} to={item.href}>{item.label}</Link>
                            )
                        })}
                        </ul>
                    </div>
            </div>

        </div>
     </>
  )
}

export default Navbar