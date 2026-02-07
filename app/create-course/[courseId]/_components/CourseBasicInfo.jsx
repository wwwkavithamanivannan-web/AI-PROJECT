import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { Button } from '../../../../components/ui/button'
import EditCourseBasicInfo from "./EditCourseBasicInfo"
import { ref, uploadBytes } from "firebase/storage"
import { storage } from "../../../../configs/firebaseConfig"
import Link from 'next/link'

function CourseBasicInfo({ course, refreshData, edit = true }) {
    const [selectedFile, setSelectedFile] = useState()
    useEffect(() => {
        // setSelectedFile(course?.courseBanner)
    }, [course])

    /**
     * 
     * @param {*} event 
     */
    const onFileSelected = async (event) => {
        const file = event.target.files[0];
        setSelectedFile(URL.createObjectURL(file))
        const fileName = Date.now() + '.jpg';
        const storageRef = ref(storage, fileName);
        await uploadBytes(storageRef, file).then((snapshot) => {
            console.log("File uploaded successfully")
        })
    }
    return (
        <div className='p-10 border rounded-xl shadow-sm mt-5 relative'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                <div>
                    <h2 className='font-bold text-2xl'>{course?.courseOutput?.course?.name}{edit ? <EditCourseBasicInfo course={course} refreshData={() => refreshData(true)}></EditCourseBasicInfo> : null}</h2>
                    <p className='text-sm text-gray-400 mt-3'>{course?.courseOutput?.course?.description}</p>
                    <h2 className='font-medium mt-2 flex gap-2 items-center text-primary'>{course?.category}</h2>
                    {!edit && <Link href={"/course/" + course?.courseId + "/start"}>
                        <Button className="w-full mt-5">Start</Button>
                    </Link>}
                </div>
                <div>
                    <label htmlFor='upload-image'>
                        <Image src={selectedFile ? selectedFile : "/loader.gif"} width={300} height={300} className='w-full rounded-xl h-[250px] object-cover'></Image>
                    </label>
                    {edit ? <input type='file' id="upload-image" className='opacity-0' onChange={onFileSelected}></input> : ""}
                </div>
            </div>

        </div>
    )
}

export default CourseBasicInfo