import React, { useContext } from 'react'
import Image from 'next/image'
import CatergoryList from "../../_shared/CatergoryList.jsx"
import { UserInputContext } from '../../_context/UserInputContext.jsx'

function SelectCategory() {
    const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);
    const handleCategoryChange = (category) => {
        setUserCourseInput(prev => ({ ...prev, category: category }));
    }
    return (
        <div className='px-10 md:px-20'>
            <h2 className='my-5 font-semibold'>Select the Category</h2>
            <div className='grid grid-cols-3 gap-10'>

                {CatergoryList.map((item, index) => (
                    <div className={`flex flex-col p-5 border items-center rounded-xl hover:border-primary hover:bg-blue-50 cursor-pointer ${userCourseInput?.category == item.name && 'border-primary bg-blue-50'}`} onClick={() => handleCategoryChange(item.name)}>
                        <Image src={item.icon} width={50} height={50}></Image>
                        <h2>{item.name}</h2>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SelectCategory