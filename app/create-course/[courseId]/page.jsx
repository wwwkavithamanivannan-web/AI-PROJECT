"use client";
import React, { useEffect, useState } from 'react'
import { db } from '../../../configs/db'
import { CourseList, Chapters } from '../../../configs/Schema'

import { GenerateChapterContent_AI } from '../../../configs/AiModel'
import { and, eq } from 'drizzle-orm'
import { useUser } from '@clerk/nextjs'
import CourseBasicInfo from "./_components/CourseBasicInfo"
import CourseDetails from "./_components/CourseDetails"
import ChapterList from "./_components/ChapterList"
import { Button } from '../../../components/ui/button';
import LoadingDiagloue from "../_components/LoadingDiagloue"
import service from '../../../configs/service'
import { useRouter } from 'next/navigation';
import { HiMiniEllipsisVertical } from "react-icons/hi2"

function CourseLayout({ params }) {
    const { user } = useUser();
    const [course, setCourse] = useState([])
    const [loading, setLoading] = useState(false);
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
    const GenerateChapterContent = () => {
        setLoading(true);
        const chapters = course?.courseOutput?.course?.chapters;
        chapters.forEach(async (chapter, index) => {
            const PROMPT = "Explain the concept in Detail on Topic:" + course?.name + ",Chapter:" + chapter?.name + ", in JSON format with list of array with field as title,explanation on give chapter in detail,Code Example(Code field in <precode> format) if appllicable";
            console.log(PROMPT);
            //if (index < 3) {
            try {
                let videoId = "";
                service.getVideos(course?.name + ":" + chapter?.name).then(resp => {
                    console.log(resp)
                    videoId = resp[0]?.id?.videoId;
                })
                const result = await GenerateChapterContent_AI.sendMessage(PROMPT);
                console.log(result?.response?.text());
                const content = JSON.parse(result?.response?.text())

                await db.insert(Chapters).values({
                    chapterId: index,
                    courseId: course?.courseId,
                    content: content,
                    videoId: videoId,
                })
                setLoading(false);
            }
            catch (error) {
                console.log(error);
                setLoading(false);
            }
            await db.update(CourseList).set({
                publish: true
            })
            router.replace('/create-course/' + course?.courseId + '/finish')
        }
            //}
        );

    }
    return (
        <div className='mt-10 px7 md:px-20 lg:px-44'>
            <h2 className='font-bold text-center text-2xl'>Course Layout</h2>
            <LoadingDiagloue loading={loading}></LoadingDiagloue>
            <CourseBasicInfo course={course} refreshData={() => GetCourse()}></CourseBasicInfo>
            <CourseDetails course={course}></CourseDetails>
            <ChapterList course={course} refreshData={() => GetCourse()}></ChapterList>

            <Button onClick={GenerateChapterContent}>Generate Course Content</Button>
        </div >
    )
}

export default CourseLayout