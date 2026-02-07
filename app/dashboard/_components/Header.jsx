import React from 'react'
import Image from 'next/image'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
function Header() {
    return (
        <div className='flex justify-between items-center p-5 shadow-sm'>
            <Link href="/dashboard"><Image src={'/next.svg'} width={60} height={40}></Image></Link>

            <UserButton></UserButton> </div>
    )
}

export default Header