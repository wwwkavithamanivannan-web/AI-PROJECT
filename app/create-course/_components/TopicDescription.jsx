import React, { useContext } from 'react'
import { Input } from "../../../@/components/ui/input"

import { UserInputContext } from '../../_context/UserInputContext.jsx'
import { Textarea } from "../../../@/components/ui/textarea"

function TopicDescription() {
    const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);
    const handleInputChange = (fieldName, vale) => {
        setUserCourseInput((prevState) => ({ ...prevState, [fieldName]: vale }));
    }
    return (
        <div className='mx:20 lg:mx-44'>
            <div className='mt-5'>
                <label>💡 Write the topic for which you want select for your course...!</label>
                <Input defaultValue={userCourseInput?.topic} placeholder={"Topic"} onChange={(e) => handleInputChange('topic', e.target.value)}></Input>
            </div>
            <div>
                <label>📝Tell us more about your course. what you want to include you course(Optional)</label>
                <Textarea defaultValue={userCourseInput?.description} placeholder={"Course description"} onChange={(e) => handleInputChange('description', e.target.value)}></Textarea>
            </div>
        </div>
    )
}

export default TopicDescription