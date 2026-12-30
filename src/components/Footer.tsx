
import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logos/UR-Home-primary-white.svg'

interface FooterLinkType {
  name: string 
  path: string
}

const getHelpLinks: FooterLinkType[] = [
  {name: 'Find Support', path: '/support'},
  {name: 'Who Qualifies', path: '/contact'},
  {name: 'What to Expect', path: '/services'},
]

const getInvolvedLinks: FooterLinkType[] = [
  {name: 'Refer a Client', path: '/client-referral'},
  {name: 'Ways to Support', path: '/support'},
  {name: 'How Funds Are Used', path: '/support'},
]

const organizationLinks: FooterLinkType[] = [
  {name: 'About', path: '/about'},
  {name: 'Services', path: '/services'},
  {name: 'Events', path: '/events'},
]

const linkSections: { title: string, links: FooterLinkType[] }[] = [
  {title: 'Get Help', links: getHelpLinks},
  {title: 'Get Involved', links: getInvolvedLinks},
  {title: 'Organization', links: organizationLinks},
]

const Footer = () => {
    
  return (
    <footer className='px-6 lg:px-20 py-12 bg-brand-primary-green-800 text-brand-neutral-white'>
        <div className='mx-auto max-w-7xl'>
            <div className='flex flex-col lg:flex-row gap-10 lg:gap-12 pb-8'>
          <div className='lg:w-64 lg:shrink-0'>
            {/* Logo */}
            <Link href="/">
              <Image 
                src={logo} 
                alt='211 Wealth Primary Color Logo'
                width={120}
                height={120}
                className='w-40'
              />
            </Link>
            <p className='pt-4'>UR Home is a 211 Wealth organization. Neither is part of the 211 helpline. To reach the helpline, dial 211.</p>
          </div>
          <div className='grid grid-cols-2 lg:flex-1 lg:grid-cols-[repeat(4,auto)] lg:justify-between gap-x-6 gap-y-10'>
              {linkSections.map(({ title, links }) => (
                <div key={title} className='min-w-0'>
                    <p className='text-body-bold mb-3'>{title}</p>
                    <ul className='flex flex-col gap-2'>
                      {links.map((link) => (
                        <li key={link.name}>
                          <Link href={link.path} className='hover:underline'>
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                </div>
              ))}
              <div className='flex min-w-0 flex-col gap-2 wrap-break-word'>
                  <p className='text-body-bold mb-1'>Contact</p>
                  <a href='tel:+18888888888' className='hover:underline'>(888) 888-8888</a>
                  <a href='mailto:contact@211wealth.com' className='hover:underline'>contact@<wbr />211wealth.com</a>
                  <p>San Bernardino County, CA</p>
              </div>
          </div>
        </div>
        <hr className='border-brand-primary-green-600'/>
        <div className='flex gap-8 my-6'>
            <p>Facebook</p>
            <p>Instagram</p>
            <p>LinkedIn</p>
        </div>
        <p>© 2026 UR Home, a 211 Wealth organization. All rights reserved. Website by asiasOnline.</p>
        </div>
    </footer>
  )
}

export default Footer