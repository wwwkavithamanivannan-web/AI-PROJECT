'use client';
import { db } from '../../../configs/db'
import { CourseList } from '../../../configs/Schema'
import { eq } from 'drizzle-orm'
import React, { useEffect, useState } from 'react'
import CourseBasicInfo from "../../create-course/[courseId]/_components/CourseBasicInfo"
// import Header from '../../_components/Header';
import CourseDetails from "../../create-course/[courseId]/_components/CourseDetails"
import ChapterList from "../../create-course/[courseId]/_components/ChapterList"
import Header from '../../dashboard/_components/Header';
function Course({ params }) {
    const [course, setCourse] = useState()
    useEffect(() => {
        params && GetCourse()
    }, [params])
    const GetCourse = async () => {
        const result = await db.select().from(CourseList).where(eq(CourseList?.courseId, params?.courseId))
        setCourse(result[0]);
        console.log(result)
    }
    return (
        <div>
            <Header></Header>
            <div className='p-10 px-10 md:px-20 lg:px-44'>
                <CourseBasicInfo course={course} edit={false} />

                <CourseDetails course={course}></CourseDetails>

                <ChapterList course={course} edit={false}></ChapterList>

            </div>

        </div>
    )
}

export default Course