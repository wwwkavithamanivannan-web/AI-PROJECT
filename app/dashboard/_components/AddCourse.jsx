'use client';
import { useUser } from '@clerk/nextjs'
import React, { useContext } from 'react'
import { Button } from '../../../components/ui/button'
import Link from 'next/link';
import { UserCourseListContext } from '../../_context/UserCourseListContext';

function AddCourse() {
    const { user } = useUser();
    const { UserCourseList, setUserCourseList } = useContext(UserCourseListContext);
    return (
        <div className='flex justify-between items-center p-5'>
            <div>
                <h2 className='text-2xl'>
                    Hello, <span className='font-bold'>{user?.fullName}</span>
                    <p className='text-sm text-gray-500'>Create new course with AI and share with this your friends</p>
                </h2>
            </div>
            <div className="flex gap-5 mb-5">
                <Link href={UserCourseList?.length >= 5 ? '/dashboard/upgrade' : '/create-course'}>
                    <Button className="bg-blue-500 text-white py-2 px-5 text-lg rounded-md hover:bg-blue-700 transition duration-300">
                        + Create New Course
                    </Button>
                </Link>

                <Link href="/chat">
                    <Button className="bg-green-500 text-white py-2 px-5 text-lg font-semibold rounded-md hover:bg-green-600 transform hover:scale-105 transition-all duration-300">
                        Chat with AI
                    </Button>
                </Link>
            </div>


        </div>
    )
}

export default AddCourse