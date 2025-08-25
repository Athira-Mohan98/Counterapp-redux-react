import React from 'react'
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";

function Header() {
  return (
    <div>
    
    <Navbar fluid rounded className='bg-black'>
      <NavbarBrand href="https://flowbite-react.com">
        <img src="https://cdn.dribbble.com/users/79396/screenshots/3175195/counter.gif" className="mr-3 h-6 sm:h-9 w-16 h-30" alt="Counter App" />
        <span className="self-center whitespace-nowrap text-xl font-semibold text-white">Counter App</span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <NavbarLink href="#" active>
          Home
        </NavbarLink>
        <NavbarLink href="#" className='text-white'>About</NavbarLink>
        <NavbarLink href="#" className='text-white'>Services</NavbarLink>
        <NavbarLink href="#" className='text-white'>Pricing</NavbarLink>
        <NavbarLink href="#" className='text-white'>Contact</NavbarLink>
      </NavbarCollapse>
    </Navbar>
 
    </div>
  )
}

export default Header
