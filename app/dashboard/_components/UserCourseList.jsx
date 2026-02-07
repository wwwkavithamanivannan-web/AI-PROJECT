"use client";
import React, { useContext, useEffect, useState } from 'react'
import { db } from '../../../configs/db'
import { CourseList } from '../../../configs/Schema'
import { eq } from 'drizzle-orm';
import { useUser } from '@clerk/nextjs';
import CourseCard from "./CourseCard"
import { UserCourseListContext } from '../../_context/UserCourseListContext';

function UserCourseList() {
    const [courseList, setCourseList] = useState([]);
    const { UserCourseList, setUserCourseList } = useContext(UserCourseListContext)
    const { user } = useUser()
    useEffect(() => {
        user && getUserCourse();
    }, [user]);
    const getUserCourse = async () => {
        const result = await db.select().from(CourseList).where(eq(CourseList?.createdBy, user?.primaryEmailAddress?.emailAddress));
        console.log(result);
        setCourseList(result);
        setUserCourseList(result); // Update the context with the fetched courses
    }
    return (
        <div className='mt-10'>
            <h2 className='font-medium text-xl'>My AI Course</h2>
            <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    courseList?.length > 0 ? courseList?.map((course, index) => (
                        <CourseCard course={course} key={index} refreshData={() => getUserCourse()}></CourseCard>
                    ))
                        :
                        [1, 2, 3, 4, 5].map((item, index) => (<div key={index} className='w-full mt-5 bg-slate-200 animate-pulse rounded-lg h-[200px]'>
                        </div>))}


            </div>
        </div>
    )
}

export default UserCourseList