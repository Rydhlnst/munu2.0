import React from 'react'
import { NavbarDemo } from './_components/Navbar'

type Props = {
    children: React.ReactNode
}

const LandingPageLayout = ({children}: Props) => {
  return (
    <div>
        <NavbarDemo/>
        <div className='px-6 pt-16'>
          {children}
        </div>
    </div>
  )
}

export default LandingPageLayout