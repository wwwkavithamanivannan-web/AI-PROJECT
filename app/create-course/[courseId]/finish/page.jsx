"use client";
import React, { useEffect, useState } from 'react'
import { db } from '../../../../configs/db'
import { CourseList, Chapters } from '../../../../configs/Schema'

import { GenerateChapterContent_AI } from '../../../../configs/AiModel'
import { and, eq } from 'drizzle-orm'
import { useUser } from '@clerk/nextjs'
import CourseBasicInfo from "../_components/CourseBasicInfo"
import CourseDetails from "../_components/CourseDetails"
import ChapterList from "../_components/ChapterList"
import { Button } from '../../../../components/ui/button';
import LoadingDiagloue from "../../_components/LoadingDiagloue"
import service from '../../../../configs/service'
import { useRouter } from 'next/navigation';
import { HiOutlineClipboardDocument } from "react-icons/hi2"

function FinishScreen({ params }) {
    const { user } = useUser();
    const [course, setCourse] = useState([])
    const router = useRouter();
    useEffect(() => {
        console.log(params.courseId)
        params && GetCourse()
    }, [params, user])
    const GetCourse = async () => {
        console.log("Hello")
        const result = await db.select().from(CourseList).where(and(eq(CourseList.courseId, params?.courseId), eq(CourseList?.createdBy, user?.primaryEmailAddress?.emailAddress)));
        console.log(result)
        setCourse(result[0])
        console.log(result)
    }
    return (
        <div className='px-10 md:px-20 lg:px-44 my-7'>
            <h2 className='text-center font-bold text-2xl my-3 text-primary'>Congrats! Your course is Ready</h2>
            <CourseBasicInfo course={course} refreshData={() => console.log()}></CourseBasicInfo>
            <h2 className='mt-3'>Course URL:</h2>
            <h2 className='text-center text-gray-400 border p-2 rounded flex justify-around'>{process.env.NEXT_PUBLIC_HOST_NAME}/course/view/{course?.courseId} <HiOutlineClipboardDocument className='h-5 w-5 cursor-pointer' onClick={async () => await navigator.clipboard.writeText(process.env.NEXT_PUBLIC_HOST_NAME + "/course/view/" + course?.courseId)}></HiOutlineClipboardDocument>  </h2>

        </div>
    )
}

export default FinishScreen