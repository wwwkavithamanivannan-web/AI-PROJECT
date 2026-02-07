'use client';
import { useContext, useEffect } from 'react'
import React, { useState } from 'react'
import { FaStackExchange } from "react-icons/fa6";
import { TbFileDescription } from "react-icons/tb";
import { TbTableOptions } from "react-icons/tb";
import { Button } from '../../components/ui/button'
import SelectCategory from "./_components/SelectCategory.jsx";
import TopicDescription from "./_components/TopicDescription"
import SelectOption from "./_components/SelectOption"
import { GenerateCourseLayout_AI } from "../../configs/AiModel"
import { UserInputContext } from '../_context/UserInputContext.jsx'
import LoadingDiagloue from "./_components/LoadingDiagloue"
import { db } from "../../configs/db"
import uuid4 from "uuid4";
import { CourseList } from "../../configs/Schema"
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
function CreateCourse() {
    const StepperOptions = [{
        id: 1,
        name: "Category",
        icon: <FaStackExchange></FaStackExchange>,
    },
    {
        id: 2,
        name: "Topic and Desc",
        icon: <TbFileDescription></TbFileDescription>,
    },
    {
        id: 3,
        name: "Options",
        icon: <TbTableOptions></TbTableOptions>,
    }
    ]
    const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);
    const [loading, setLoading] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const { user } = useUser();
    const router = useRouter()
    useEffect(() => {
        console.log(userCourseInput)
    }, [userCourseInput])
    const checkStatus = () => {
        if (userCourseInput?.length == 0) {
            return true;
        }
        if (activeIndex == 0 && (userCourseInput?.category?.length == 0 || userCourseInput?.category == undefined)) {
            return true;
        }
        if (activeIndex == 1 && (userCourseInput?.topic?.length == 0 || userCourseInput?.topic == undefined)) {
            return true;
        }
        if (
            activeIndex == 2 &&
            ((userCourseInput?.level?.length == 0 || userCourseInput?.level == undefined) ||
                (userCourseInput?.duration?.length == 0 || userCourseInput?.duration == undefined) ||
                (userCourseInput?.displayVideo == 0 || userCourseInput?.displayVideo == undefined) ||
                (userCourseInput?.noOfChapter?.length == 0 || userCourseInput?.noOfChapter == undefined))
        ) {
            return true;
        }
        return false;
    };

    const GenerateCourseLayout = async () => {
        setLoading(true);
        try {
            const BASIC_PROMPT = "Generate A Course Tutorial on Following Detail with field as Course Name, Description, Along with Chapter Name, About, Duration :";
            const USER_INPUT_PROMPT = `Category:${userCourseInput?.category},Topic:${userCourseInput?.topic},Level:${userCourseInput?.level},Duration:${userCourseInput?.duration},NoOfChapter:${userCourseInput?.noOfChapter}, in Json Format`;
            const FINAL_PROMT = BASIC_PROMPT + USER_INPUT_PROMPT;
            console.log(FINAL_PROMT);
            const result = await GenerateCourseLayout_AI.sendMessage(FINAL_PROMT);
            console.log(result.response?.text());
            console.log(JSON.parse(result.response?.text()))
            setLoading(false);
            await saveCourseLayoutInDb(JSON.parse(result.response?.text()));

        } catch (error) {
            console.error("Error generating course layout:", error);
        } finally {
            setLoading(false);
        }
    };

    const saveCourseLayoutInDb = async (courseLayout) => {
        var id = uuid4();
        setLoading(true);
        const result = await db.insert(CourseList).values({
            courseId: id,
            name: userCourseInput?.topic,
            level: userCourseInput?.level,
            category: userCourseInput?.category,
            courseOutput: courseLayout,
            createdBy: user?.primaryEmailAddress?.emailAddress,
            userName: user?.fullName,
            includeVideo: userCourseInput?.displayVideo,
            userProfileImage: user?.imageUrl,
        })
        setLoading(false);
        console.log("finsih")
        router.replace('/create-course/' + id)
    }

    return (
        <div>
            <div className='flex flex-col justify-center items-center mt-10'>
                <h2 className='text-3xl text-primary font-medium'>
                    Create Course
                </h2>
                <div className='flex mt-10'>
                    {
                        StepperOptions.map((option, index) => (
                            <div className='flex items-center'>
                                <div className='flex flex-col items-center w-[50px] md:w-[100px]'>
                                    <div className={`bg-gray-300 p-3 rounded-full text-white ${activeIndex >= index && 'bg-purple-600'}`}>
                                        {option.icon}
                                    </div>
                                    <h2 className='hidden md:block md:text-sm'>{option.name}</h2>
                                </div>
                                {index != StepperOptions?.length - 1 && <div className={`w-[50px] md:w-[100px] lg:w-[170px] h-1 bg-gray-300 rounded-full ${activeIndex >= index && 'bg-green-600'}`}></div>
                                }
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className='px-10 md:px-20 lg:px-44 mt-10'>
                {activeIndex == 0 ? <SelectCategory></SelectCategory> : activeIndex == 1 ? <TopicDescription></TopicDescription> : activeIndex == 2 ? <SelectOption></SelectOption> : null}
                <div className='flex justify-between mt-10'>
                    <Button disabled={activeIndex == 0} onClick={() => setActiveIndex(activeIndex - 1)}>Prev</Button>
                    {activeIndex < 2 && <Button disabled={checkStatus()} onClick={() => setActiveIndex(activeIndex + 1)}>Next</Button>}
                    {activeIndex == 2 && <Button disabled={checkStatus()} onClick={() => GenerateCourseLayout()}>Generate Course</Button>}
                </div>
            </div>
            <LoadingDiagloue loading={loading}></LoadingDiagloue>
        </div>

    )
}

export default CreateCourse