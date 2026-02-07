import React, { useState, useEffect } from "react";
import { QuizSession } from "../../../../../configs/AiModel";

const QuizModal = ({ closeModal, chapter }) => {
    const [answers, setAnswers] = useState([]); // Array to store answers
    const [score, setScore] = useState(null); // Score after submission
    const [showScoreModal, setShowScoreModal] = useState(false); // Controls showing the score modal
    const [showAnswersModal, setShowAnswersModal] = useState(false); // Controls the answers modal
    const [questions, setQuestions] = useState([]); // Store questions dynamically
    const [loading, setLoading] = useState(false); // Loading state for fetching questions
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0); // For paginated view

    const shuffleArray = (array) => array.sort(() => Math.random() - 0.5);
    let check = true;

    const GenerateQuizLayout = async () => {
        setLoading(true);
        try {
            const FINAL_PROMPT = `
                Create a set of 10 quiz questions based on the following chapter ${chapter.name}`;

            const result = await QuizSession.sendMessage(FINAL_PROMPT);
            console.log(result.response?.text());
            let generatedQuestions;
            try {
                generatedQuestions = JSON.parse(result.response?.text());
            } catch (error) {
                console.error("Error parsing AI response:", error);
                generatedQuestions = [];
            }

            if (!Array.isArray(generatedQuestions) || generatedQuestions.length === 0) {
                alert("Failed to generate quiz questions. Please try again later.");
            } else {
                generatedQuestions.forEach((q) => (q.options = shuffleArray(q.options))); // Shuffle options
                setQuestions(generatedQuestions);
                setAnswers(new Array(generatedQuestions.length).fill(null)); // Initialize answers array
            }
        } catch (error) {
            alert("An error occurred while generating the quiz. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (chapter && check) {
            check = false;
            GenerateQuizLayout(); // Generate quiz when the chapter is available
        }
    }, [chapter]);

    const handleAnswerChange = (index, value) => {
        const updatedAnswers = [...answers];
        updatedAnswers[index] = value;
        setAnswers(updatedAnswers);
    };

    const handleSubmit = () => {
        if (answers.some((answer) => answer === null)) {
            alert("Please answer all questions before submitting.");
            return;
        }

        let calculatedScore = 0;
        questions.forEach((question, index) => {
            if (question && question.correctAnswer && answers[index] === question.correctAnswer) {
                calculatedScore++;
            }
        });

        setScore(calculatedScore);
        setShowScoreModal(true); // Show the score modal after submission
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-lg relative">
                <h2 className="text-2xl font-semibold mb-6">Quiz Questions</h2>

                {/* Close Modal Button */}
                <button
                    onClick={closeModal} // Close the modal when this button is clicked
                    className="absolute top-4 right-4 text-lg text-black hover:text-gray-800"
                    aria-label="Close Quiz Modal"
                >
                    X
                </button>

                <div className="max-h-96 overflow-y-scroll mb-6">
                    {loading ? (
                        <p>Loading quiz questions...</p>
                    ) : (
                        <div>
                            {/* For paginated view */}
                            {questions.length > 0 && (
                                <div className="mb-4">
                                    <h4 className="font-medium mb-2">{questions[currentQuestionIndex].question}</h4>
                                    {questions[currentQuestionIndex].options.map((option, i) => (
                                        <label key={i} className="block mb-2">
                                            <input
                                                type="radio"
                                                name={`question-${currentQuestionIndex}`}
                                                value={option}
                                                checked={answers[currentQuestionIndex] === option}
                                                onChange={() => handleAnswerChange(currentQuestionIndex, option)}
                                                className="mr-2"
                                            />
                                            {option}
                                        </label>
                                    ))}
                                </div>
                            )}

                            {/* Navigation Buttons for paginated view */}
                            <div className="flex justify-between mt-4">
                                <button
                                    onClick={handlePrevious}
                                    disabled={currentQuestionIndex === 0}
                                    className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-400 focus:outline-none transition-colors duration-300"
                                >
                                    Previous
                                </button>

                                {currentQuestionIndex < questions.length - 1 ? (
                                    <button
                                        onClick={handleNext}
                                        className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-400 focus:outline-none transition-colors duration-300"
                                    >
                                        Next
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleSubmit}
                                        className="px-6 py-3 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none transition-colors duration-300"
                                    >
                                        Submit
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Score Dialog Box */}
            {showScoreModal && (
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-60">
                    <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-lg relative">
                        <h2 className="text-2xl font-semibold mb-6">Your Score📚</h2>
                        <p className="text-xl">
                            🎉You scored {score} out of {questions.length}.
                            Your percentage is {(score / questions.length) * 100}% {score >= 5 ? '😃' : '🙄'}
                        </p>

                        <div className="flex justify-between mt-6">
                            <button
                                onClick={() => {
                                    setShowScoreModal(false);
                                    closeModal(); // Close all
                                }}
                                className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none transition-colors duration-300"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => setShowAnswersModal(true)} // Open the answers modal
                                className="px-6 py-3 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none transition-colors duration-300"
                            >
                                See Answers
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Answers Modal */}
            {showAnswersModal && (
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-60">
                    <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-2xl relative">
                        <h2 className="text-2xl font-semibold mb-6">Correct Answers📖</h2>
                        <div className="max-h-96 overflow-y-scroll">
                            {questions.map((question, index) => (
                                <div key={index} className="mb-4">
                                    <h4 className="font-medium mb-2">{question.question}</h4>
                                    <p>
                                        <strong>Your Answer:</strong> {answers[index] || "No Answer"}
                                    </p>
                                    <p>
                                        <strong>Correct Answer:</strong> {question.correctAnswer}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={() => setShowAnswersModal(false)} // Close answers modal
                            className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none transition-colors duration-300"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuizModal;
