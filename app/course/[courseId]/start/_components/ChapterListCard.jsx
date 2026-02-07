import React from 'react'

function ChapterListCard({ chapter, index }) {
    return (
        <div className=' grid grid-cols-5 p-4 items-center border-b'>
            <div>
                <h2 className='p-1 bg-primary text-white rounded-full text-center'>{index + 1}</h2>
            </div>
            <div className='col-span-4'>
                <h2 className='font-bold text-sm'>{chapter?.name}</h2>
                <h2 className='text-primary'>{chapter?.duration}</h2>
            </div>

        </div>
    )
}

export default ChapterListCard