'use client'

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logos/UR-Home-primary-black.svg'
import { Button } from '@/components/ui/button';
import { FiMenu } from "react-icons/fi";
import { FiX } from "react-icons/fi";

interface NavLinkType {
  name: string 
  path: string
}

const navLinks: NavLinkType[] = [
  {name: 'Services', path: '/services'},
  {name: 'Refer a Client', path: '/services'},
  {name: 'Ways to Support', path: '/support'},
  {name: 'About', path: '/about'},
  {name: 'Events', path: '/events'},
]

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className='sticky top-11 z-40 bg-brand-neutral-white p-6 shadow-md/10 md:px-8'>
      <div className='flex items-center justify-between'>
        <div>
          {/* Logo */}
          <Link href="/">
            <Image 
              src={logo} 
              alt='211 Wealth Primary Color Logo'
              loading='eager'
              className='w-40 h-auto'
            />
          </Link>
        </div>
        {/* Nav Link Container */}
        <ul className='hidden items-center gap-8 lg:flex'>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.path}
                className='hover:underline'
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li className='mx-4'>
            <Link href="/contact">
              <Button variant={'secondary'} size={'xl'}>Get Help</Button>
            </Link>
          </li>
        </ul>
        {/* Mobile Menu Button */}
        <Button
          className='lg:hidden'
          size="icon-lg"
          variant="ghost"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls='mobile-menu'
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <FiX className='size-6' /> : <FiMenu className='size-6' />}
        </Button>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <ul id='mobile-menu' className='flex max-h-[calc(100dvh-8.75rem)] flex-col gap-4 overflow-y-auto py-4 lg:hidden'>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.path} className='block py-1' onClick={() => setIsMenuOpen(false)}>
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
              <Button 
                className='w-full' 
                variant={'secondary'} 
                size={'lg'}>
                Get Help
              </Button>
            </Link>
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Nav