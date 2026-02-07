import React from 'react'
import { HiOutlineChartBar, HiOutlineClock, HiOutlineBookOpen, HiOutlinePlayCircle } from "react-icons/hi2"
function CourseDetails({ course }) {
    return (
        <div className='border p-6 rounded-xl shadow-sm mt-3'>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-5'>
                <div className='flex gap-2'>
                    <HiOutlineChartBar className='text-4xl text-primary'></HiOutlineChartBar>
                    <div>
                        <h2 className='text-sm text-gray-500'>Skill</h2>
                        <h2 className='font-medium text-lg'>{course?.level}</h2>
                    </div>
                </div>
                <div className='flex gap-2'>
                    <HiOutlineClock className='text-4xl text-primary'></HiOutlineClock>
                    <div>
                        <h2 className='text-sm text-gray-500'>Duration</h2>
                        <h2 className='font-medium text-lg'>{course?.courseOutput?.course?.duration}</h2>
                    </div>
                </div>
                <div className='flex gap-2'>
                    <HiOutlineBookOpen className='text-4xl text-primary'></HiOutlineBookOpen>
                    <div>
                        <h2 className='text-sm text-gray-500'>No of Chapters</h2>
                        <h2 className='font-medium text-lg'>{course?.courseOutput?.course?.noOfChapters}</h2>
                    </div>
                </div>
                <div className='flex gap-2'>
                    <HiOutlinePlayCircle className='text-4xl text-primary'></HiOutlinePlayCircle>
                    <div>
                        <h2 className='text-sm text-gray-500'>Video Included?</h2>
                        <h2 className='font-medium text-lg'>{course?.includeVideo}</h2>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CourseDetails