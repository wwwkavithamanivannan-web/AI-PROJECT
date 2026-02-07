
import React from 'react'
import AddCourse from './_components/AddCourse.jsx';
import UserCourseList from "./_components/UserCourseList.jsx"
function Dashboard() {
    return (
        <div>
            <AddCourse></AddCourse>
            <UserCourseList></UserCourseList>
        </div>
    )
}

export default Dashboard
