"use client";
import React, { useState } from 'react'
import Header from '../dashboard/_components/Header'
import { UserInputContext } from "../_context/UserInputContext"

function CreateCourseLayout({ children }) {
    const [userCourseInput, setUserCourseInput] = useState([])
    return (
        <div>
            <UserInputContext.Provider value={{ userCourseInput, setUserCourseInput }}>
                <>
                    <Header></Header>
                    {children}
                </>

            </UserInputContext.Provider>

        </div>
    )
}

export default CreateCourseLayout





/*

Generate A Course Tutorial on Following Detail with field as Course Name, Description, Along with Chapter Name, About, Duration : Category:'Programming',Topic:'Python',Level:'Basic',Duration:'1 hours',NoOfChapter:5, in Json Format

*/