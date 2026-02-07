'use client';

import React, { useContext } from 'react';
import { Progress } from "../../../components/ui/progress"
import Image from 'next/image'
import { HiOutlineHome, HiOutlineLibrary, HiOutlineLogout, HiOutlineShieldCheck } from "react-icons/hi";
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { UserCourseListContext } from '../../_context/UserCourseListContext';

function SideBar() {
    const { UserCourseList, setUserCourseList } = useContext(UserCourseListContext);
    const menu = [
        {
            id: 1,
            name: 'Home',
            icon: <HiOutlineHome></HiOutlineHome>,
            path: '/dashboard'
        },
        {
            id: 1,
            name: 'Explore',
            icon: <HiOutlineLibrary></HiOutlineLibrary>,
            path: '/dashboard/explore'
        },
        {
            id: 1,
            name: 'Upgrade',
            icon: <HiOutlineShieldCheck></HiOutlineShieldCheck>,
            path: '/dashboard/upgrade'
        },
        {
            id: 1,
            name: 'Logout',
            icon: <HiOutlineLogout></HiOutlineLogout>,
            path: '/dashboard/logout'
        }
    ]
    const path = usePathname();
    return (
        <div className='fixed h-full md:w-64 p-5 shadow-md'>
            <Image src={'/next.svg'} width={80} height={50}></Image>
            <hr className='my-5'></hr>
            <ul>
                {
                    menu.map(item => (
                        <Link href={item.path}><div key={item.id} className={`flex items-center gap-2 text-gray-600 p-3 cursor-pointer hover:bg-gray-100 hover:text-black rounded-lg ${item.path == path && 'bg-gray-100 text-black'}`}>
                            <div>{item.icon}</div>
                            <div>{item.name}</div>
                        </div></Link>

                    ))
                }
            </ul>
            <div className="absolute bottom-10 w-[80%]">
                <Progress value={(UserCourseList?.length / 5) * 100}></Progress>
                <h2 className='text-sm my-2'>{UserCourseList?.length} Out of 5 courses created</h2>
                <h2 className='text-sx text-gray-500'>Upgrade your plan to create a unlimited courses</h2>
            </div>
        </div>
    )
}

export default SideBar