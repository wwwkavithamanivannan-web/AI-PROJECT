import Image from 'next/image'
import React from 'react'
import { HiOutlineBookOpen } from "react-icons/hi2"

import { HiMiniEllipsisVertical } from "react-icons/hi2"
import DropDownOption from "./DropDownOption"
import { db } from '../../../configs/db'
import { CourseList } from '../../../configs/Schema'
import { eq } from 'drizzle-orm'
import Link from 'next/link'


function CourseCard({ course, refreshData, displayUser = false }) {
    const handleOnDelete = async () => {
        const resp = await db.delete(CourseList).where(eq(CourseList.id, course?.id)).returning({ id: CourseList?.id })
        if (resp) {
            refreshData()
        }
    }
    return (
        <div className='shadow-sm rounded-lg border p-2  cursor-pointer mt-4'>
            {/*hover:scale-105 transition-all*/}
            <Link href={'/course/' + course?.courseId}>
                <Image src="/window.svg" width={300} height={150} className="w-full h-[200px] object-cover rounded-lg"></Image>
            </Link>
            <div className='p-2'>
                <h2 className='font-medium text-lg overflow-hidden line-clamp-1 flex justify-between items-center'>
                    {course?.courseOutput?.course?.name}

                    {!displayUser && <DropDownOption handleOnDelete={() => handleOnDelete()}><HiMiniEllipsisVertical></HiMiniEllipsisVertical></DropDownOption>
                    }

                </h2>
                <p className='text-sm text-gray-400 my-1'>{course?.category}</p>
                <div className='flex items-center justify-between'>
                    <h2 className='flex gap-2 items-center p-1 bg-purple-50 text-primary text-sm rounded-sm'><HiOutlineBookOpen></HiOutlineBookOpen>{course?.courseOutput?.course?.noOfChapters} Chapters</h2>
                    <h2 className='text-sm p-1 bg-purple-50 text-primary rounded-sm'>{course?.level} </h2>
                </div>
                <div className='flex gap-2 items-center mt-2'>
                    <Image src={course?.userProfileImage} width={35} height={35} className='rounded-full'></Image>
                    <h2 className='text-sm'>{course?.userName}</h2>
                </div>
            </div>
        </div>
    )
}

export default CourseCard