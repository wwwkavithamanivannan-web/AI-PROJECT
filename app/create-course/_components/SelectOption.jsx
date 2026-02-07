import React, { useContext } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../../@/components/ui/select"
import { Label } from '@radix-ui/react-select';
import { Input } from '../../../@/components/ui/input';
import { UserInputContext } from '../../_context/UserInputContext.jsx'


function SelectOption() {
    const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);
    const handleInputChange = (fieldName, vale) => {
        setUserCourseInput((prevState) => ({ ...prevState, [fieldName]: vale }));
    }
    return (
        <div className='px-10 md:px-20 lg:px-44'>
            <div className='grid grid-cols-2 gap-10'>
                <div>
                    <label className='text-sm'>🎓 Difficulty level</label>
                    <Select defaultValue={userCourseInput?.level} onValueChange={(value) => handleInputChange("level", value)}>
                        <SelectTrigger className="h-14 text-lg">
                            <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem className="cursor-pointer" value="Beginner">Beginner</SelectItem>
                            <SelectItem className="cursor-pointer" value="Intermediate">Intermediate</SelectItem>
                            <SelectItem className="cursor-pointer" value="Advance">Advance</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <label className='text-sm'>⏲ Course duration</label>
                    <Select defaultValue={userCourseInput?.duration} onValueChange={(value) => handleInputChange("duration", value)}>
                        <SelectTrigger className="h-14 text-lg">
                            <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem className="cursor-pointer" value="1 Hours">1 Hours</SelectItem>
                            <SelectItem className="cursor-pointer" value="2 Hours">2 Hours</SelectItem>
                            <SelectItem className="cursor-pointer" value="More than 3 Hours">More than 3 Hours</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <label className='text-sm'>🎥 Add video</label>
                    <Select defaultValue={userCourseInput?.displayVideo} onValueChange={(value) => handleInputChange("displayVideo", value)}>
                        <SelectTrigger className="h-14 text-lg">
                            <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem className="cursor-pointer" value="Yes">Yes</SelectItem>
                            <SelectItem className="cursor-pointer" value="No">No</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <label className='text-sm'>📖 No of chapters</label>
                    <Input defaultValue={userCourseInput?.noOfChapter} type="number" onChange={(e) => handleInputChange("noOfChapter", e.target.value)}></Input>
                </div>

            </div>
        </div>
    )
}

export default SelectOption