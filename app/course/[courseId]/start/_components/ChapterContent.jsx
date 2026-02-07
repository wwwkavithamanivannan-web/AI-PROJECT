"use client";
import React, { useState } from 'react';
import YouTube from "react-youtube";
import ReactMarkdown from "react-markdown";
import { Button } from '../../../../../components/ui/button';
import QuizModal from './QuizModel';

const opts = {
    height: '390',
    width: '640',
    playerVars: {
        autoplay: 0,
    },
};

function ChapterContent({ chapter, content }) {
    const [isQuizModalOpen, setQuizModalOpen] = useState(false);

    const handleQuizButtonClick = () => {
        setQuizModalOpen(true); // Open the modal when the button is clicked
    };

    return (
        <div className="p-10">
            <h2 className="font-medium text-2xl">{chapter?.name}</h2>
            <p className="text-gray-500">{chapter?.about}</p>

            {/* YouTube Video */}
            <div className="flex justify-center my-6">
                {content?.videoId && <YouTube videoId={content?.videoId} opts={opts} />}
            </div>

            {/* Content List */}
            <div>
                {content?.content?.map((item, index) => (
                    <div key={index} className="p-5 bg-sky-50 mb-3 rounded-lg">
                        <h3 className="font-medium text-lg">{item.title}</h3>
                        <ReactMarkdown>{item?.explanation}</ReactMarkdown>

                        {/* Code Block */}
                        {item.code && (
                            <div className="p-4 bg-black text-white rounded-md mt-3">
                                <pre><code>{item.code}</code></pre>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Quiz Button */}
            <div className="bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    Learn MCQ Questions from this Chapter
                </h3>
                <Button
                    onClick={handleQuizButtonClick}
                    className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none transition-colors duration-300"
                >
                    Attend the Quiz
                </Button>
            </div>

            {/* Conditionally render the QuizModal */}
            {isQuizModalOpen && (
                <QuizModal closeModal={() => setQuizModalOpen(false)} chapter={chapter} />
            )}
        </div>
    );
}

export default ChapterContent;
