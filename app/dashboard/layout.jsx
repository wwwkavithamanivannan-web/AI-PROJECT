"use client";
import React, { useState } from 'react'
import SideBar from './_components/SideBar.jsx'
import Header from './_components/Header.jsx'
import { UserCourseListContext } from "../_context/UserCourseListContext"



function DashboardLayout({ children }) {
    const [UserCourseList, setUserCourseList] = useState([])
    return (
        <UserCourseListContext.Provider value={{ UserCourseList, setUserCourseList }}>
            <div>
                <div className='md:w-64 hidden md:block'>
                    <SideBar></SideBar>
                </div>
                <div className='md:ml-64'>
                    <Header></Header>
                    {children}
                </div>

            </div>
        </UserCourseListContext.Provider>
    )
}

export default DashboardLayout
