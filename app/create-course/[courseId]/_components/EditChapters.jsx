import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
    DialogFooter,
} from "../../../../@/components/ui/dialog";
import { HiPencilSquare } from "react-icons/hi2";
import { Input } from '../../../../@/components/ui/input';
import { Textarea } from '../../../../@/components/ui/textarea';
import { Button } from '../../../../components/ui/button';
import { db } from '../../../../configs/db';
import { CourseList } from '../../../../configs/Schema';
import { eq } from 'drizzle-orm';

const EditChapters = ({ course, index, refreshData }) => {
    const Chapters = course?.courseOutput?.course?.chapters;
    const [name, setName] = useState('');
    const [about, setAbout] = useState('');
    const [duration, setDuration] = useState('');

    useEffect(() => {
        if (Chapters && Chapters[index]) {
            setName(Chapters[index].name || '');
            setAbout(Chapters[index].about || '');
            setDuration(Chapters[index].duration || '');
        }
    }, [course, index]);

    const onUpdateHandler = async () => {
        const updatedCourseOutput = { ...course.courseOutput };
        updatedCourseOutput.course.chapters[index] = {
            ...updatedCourseOutput.course.chapters[index],
            name,
            about,
            duration
        };

        await db.update(CourseList)
            .set({ courseOutput: updatedCourseOutput })
            .where(eq(CourseList.id, course.id))
            .returning({ id: CourseList.id });

        refreshData(true);
    };

    return (
        <Dialog>
            <DialogTrigger>
                <HiPencilSquare />
            </DialogTrigger>
            <DialogContent className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30 p-4">
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 w-full max-w-md mx-auto border border-gray-300 dark:border-gray-700">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Edit Chapter</DialogTitle>
                        <DialogDescription className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                                <Input
                                    className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500"
                                    onChange={(event) => setName(event.target.value)}
                                    value={name}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">About</label>
                                <Textarea
                                    className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500"
                                    onChange={(event) => setAbout(event.target.value)}
                                    value={about}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Duration</label>
                                <Input
                                    className="mt-1 w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500"
                                    onChange={(event) => setDuration(event.target.value)}
                                    value={duration}
                                />
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="mt-6 flex items-center justify-end space-x-3">
                        <DialogClose>
                            <Button onClick={onUpdateHandler} className="bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500">Update</Button>

                            <Button className="bg-gray-500 text-white hover:bg-gray-600 focus:ring-gray-400">Close</Button>
                        </DialogClose>
                    </DialogFooter>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default EditChapters;
