import { useState } from "react";
import { sendMessage } from "../services/chatbotApi";

function Chatbot() {
    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([
        {
            sender: "ai",
            text: "Hello! Welcome to Student Management AI. How can I help you?"
        }
    ]);
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!message.trim() || loading) return;

        const userMessage = message.trim();

        setChat(prev => [...prev, { sender: "user", text: userMessage }]);
        setMessage("");
        setLoading(true);

        try {
            const result = await sendMessage(userMessage);

            setChat(prev => [...prev, {
                sender: "ai",
                text: result.response || result.message || "No response received."
            }]);
        } catch (error) {
            console.error(error);
            setChat(prev => [...prev, {
                sender: "ai",
                text: "Unable to connect. Please try again."
            }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-8 bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
                Student Management AI
            </h2>

            <p className="text-center text-gray-500 mb-6">
                Your smart student assistance
            </p>

            <div className="h-80 overflow-y-auto border rounded-xl p-4 space-y-3 mb-4">

                {chat.map((item, index) => (
                    <div
                        key={index}
                        className={`w-fit max-w-[80%] p-3 rounded-xl ${
                            item.sender === "user"
                                ? "bg-blue-600 text-white ml-auto"
                                : "bg-gray-100 text-gray-800"
                        }`}
                    >
                        {item.text}
                    </div>
                ))}

                {loading && (
                    <p className="text-sm text-gray-400">AI is typing...</p>
                )}

            </div>

            <div className="flex gap-2">
                <input
                    type="text"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleSend()}
                    placeholder="Ask your question..."
                    className="flex-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button
                    onClick={handleSend}
                    disabled={loading}
                    className="bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700 disabled:opacity-50"
                >
                    Send
                </button>
            </div>

        </div>
    );
}

export default Chatbot;