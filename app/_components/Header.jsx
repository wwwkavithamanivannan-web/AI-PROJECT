import { Button } from '../../components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Header() {
    return (
        <div className='flex justify-between p-5 shadow-sm'>
            <Link href="/dashboard">
                <Image src={'/next.svg'} width={100} height={80}></Image></Link>
            <Button>Get Started</Button>
        </div>
    )
}

export default Header
