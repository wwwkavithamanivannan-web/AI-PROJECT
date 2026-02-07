"use client";
import React, { useState } from "react";
import { GenerateCourseLayout_AI, AiChat } from "../../configs/AiModel";
import Header from "../dashboard/_components/Header";

function Page() {
    const [messages, setMessages] = useState([]);
    const [userMessage, setUserMessage] = useState("");

    const getAIResponse = async (message) => {
        try {
            const result = await AiChat.sendMessage(message);
            console.log(message);
            console.log(result);
            return result.response?.text();
        } catch (error) {
            console.error("Error fetching AI response:", error);
            return "Sorry, something went wrong.";
        }
    };

    // Enhanced function to format AI responses
    const formatMessage = (text) => {
        if (!text) return null;

        // Handle code blocks (```code```)
        const codeBlockMatch = text.match(/```([\s\S]*?)```/);
        if (codeBlockMatch) {
            const beforeCode = text.split(/```/)[0]; // Text before the code block
            const afterCode = text.split(/```/)[2] || ""; // Text after the code block
            return (
                <div>
                    {beforeCode && formatInlineText(beforeCode)}
                    <pre className="bg-gray-900 text-white p-4 rounded-lg shadow-inner overflow-auto">
                        <code>{codeBlockMatch[1]}</code>
                    </pre>
                    {afterCode && formatInlineText(afterCode)}
                </div>
            );
        }

        // If no code blocks, format inline text
        return formatInlineText(text);
    };

    // Function to format inline text for bold, italic, and inline code
    const formatInlineText = (text) => {
        const parts = text.split(/(`[^`]*`|\*\*[^*]*\*\*|\*[^*]*\*|-\s.*|\*\s.*)/g); // Split into parts
        return (
            <p>
                {parts.map((part, index) => {
                    if (part.startsWith("`") && part.endsWith("`")) {
                        // Inline code
                        return (
                            <code key={index} className="bg-gray-300 text-black px-1 py-0.5 rounded">
                                {part.slice(1, -1)}
                            </code>
                        );
                    } else if (part.startsWith("**") && part.endsWith("**")) {
                        // Bold text
                        return (
                            <strong key={index} className="font-bold">
                                {part.slice(2, -2)}
                            </strong>
                        );
                    } else if (part.startsWith("*") && part.endsWith("*")) {
                        // Italic text
                        return (
                            <em key={index} className="italic">
                                {part.slice(1, -1)}
                            </em>
                        );
                    } else if (part.match(/^[-*]\s.*/)) {
                        // List item
                        return (
                            <li key={index} className="list-disc ml-6">
                                {part.slice(2)}
                            </li>
                        );
                    } else {
                        // Plain text
                        return part;
                    }
                })}
            </p>
        );
    };

    const handleSendMessage = async () => {
        if (userMessage.trim()) {
            const newUserMessage = {
                text: userMessage,
                sender: "user",
            };

            const aiResponseText = await getAIResponse(userMessage);
            const newAIResponse = {
                text: aiResponseText,
                sender: "ai",
            };

            setMessages((prevMessages) => [...prevMessages, newUserMessage, newAIResponse]);
            setUserMessage("");
        }
    };

    return (
        <>
            <Header /> {/* Header Component */}
            <div className="bg-gray-500 flex flex-col min-h-0">
                {/* Main Container */}
                <div className="flex flex-col items-center justify-between flex-grow">
                    {/* Header */}
                    <div className="w-full bg-white shadow  text-center">
                        <h1 className="text-xl font-semibold text-gray-800">Chat with AI</h1>
                    </div>

                    {/* Chat Box */}
                    <div className="bg-white shadow-lg rounded-lg p-1 sm:p-1 w-full max-w-6xl flex-grow flex flex-col">
                        {/* Chat Messages (Scrollable Section) */}
                        <div
                            className="bg-gray-200 p-3 rounded-lg overflow-auto mb-4 flex-grow"
                            style={{ height: "450px" }} // Custom height
                        >
                            {messages.map((message, index) => (
                                <div
                                    key={index}
                                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} mb-4`}
                                >
                                    <div
                                        className={`p-3 rounded-lg max-w-3xl ${message.sender === "user" ? "bg-blue-500 text-white" : "bg-gray-300 text-black"
                                            }`}
                                    >
                                        {message.sender === "ai"
                                            ? formatMessage(message.text) // Format AI responses
                                            : <p>{message.text}</p>} {/* User message */}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* User Input */}
                        <div className="flex items-center space-x-4">
                            <input
                                type="text"
                                placeholder="Type a message"
                                value={userMessage}
                                onChange={(e) => setUserMessage(e.target.value)}
                                className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                            />
                            <button
                                onClick={handleSendMessage}
                                className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none text-lg"
                            >
                                Send 🎯
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}

export default Page;
