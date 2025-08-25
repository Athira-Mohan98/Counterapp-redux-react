import React from 'react'
import { FooterCopyright, FooterLink, FooterLinkGroup } from "flowbite-react";
import { Footer } from "flowbite-react"; 

function CounterFooter() {
  return (
    <div>
      <Footer container  className='bg-black text-white'>
      <FooterCopyright href="#" by="Flowbite™" year={2022} />
      <FooterLinkGroup>
        <FooterLink href="#" className='bg-black text-white'>About</FooterLink>
        <FooterLink href="#" className='bg-black text-white'>Privacy Policy</FooterLink>
        <FooterLink href="#" className='bg-black text-white'>Licensing</FooterLink>
        <FooterLink href="#" className='bg-black text-white'>Contact</FooterLink>
      </FooterLinkGroup>
    </Footer>
  

    </div>
  )
}

export default CounterFooter
