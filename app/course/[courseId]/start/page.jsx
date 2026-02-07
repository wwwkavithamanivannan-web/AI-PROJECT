'use client';
import React, { useEffect, useState } from 'react'
import { db } from '../../../../configs/db'
import { Chapters, CourseList } from '../../../../configs/Schema'
import { and, eq } from 'drizzle-orm'
import ChapterListCard from "./_components/ChapterListCard"
import ChapterContent from "./_components/ChapterContent"

function CourseStart({ params }) {
    const [course, setCourse] = useState();
    const [selectedChapter, setSelectedChapter] = useState();
    const [chapterContent, setSelectedChapterContent] = useState();
    useEffect(() => {
        GetCourse()
    }, [])
    const GetSelectedChapterContent = async (chapterId) => {
        const result = await db.select().from(Chapters).where(and(eq(Chapters.courseId, course?.courseId)))

        setSelectedChapterContent(result[chapterId])
    }
    const GetCourse = async () => {
        const result = await db.select().from(CourseList).where(eq(CourseList?.courseId, params?.courseId))
        setCourse(result[0])
        GetSelectedChapterContent(0)
    }
    return (
        <div>
            <div className='fixed md:w-64 hidden md:block h-screen border-r'>
                <h2 className='font-medium bg-primary text-lg p-3 text-white'>
                    {course?.courseOutput?.course?.name}
                </h2>
                <div className="overflow-y-auto h-full">
                    {course?.courseOutput?.course?.chapters.map((chapter, index) => {
                        return (
                            <div
                                key={index}
                                className={`cursor-pointer hover:bg-purple-50 ${selectedChapter?.name == chapter?.name ? 'bg-purple-100' : ""}`}
                                onClick={() => {
                                    setSelectedChapter(chapter);
                                    GetSelectedChapterContent(index);
                                }}
                            >
                                <ChapterListCard chapter={chapter} index={index}></ChapterListCard>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className='md:ml-64'>
                <ChapterContent chapter={selectedChapter} content={chapterContent}></ChapterContent>
            </div>
        </div >
    )
}

export default CourseStart