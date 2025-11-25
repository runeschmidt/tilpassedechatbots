"use client";

import { Chatbot } from "@/types/chatbot";

interface ChatbotTableProps {
    chatbots: Chatbot[];
    platformColor: string;
    onChatbotClick: (chatbot: Chatbot) => void;
}

export function ChatbotTable({ chatbots, platformColor, onChatbotClick }: ChatbotTableProps) {
    return (
        <div>
            {/* Grid for desktop */}
            <div className="hidden md:grid md:grid-cols-3 gap-4">
                {chatbots.map((chatbot) => (
                    <div
                        key={chatbot.id}
                        className="overflow-hidden rounded-lg border border-border cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all duration-200 flex flex-col"
                        onClick={() => onChatbotClick(chatbot)}
                    >
                        <div className={`${platformColor} text-white px-6 py-4 text-center font-semibold text-lg`}>
                            {chatbot.name}
                        </div>
                        <div className="px-6 py-8 text-center bg-card flex-1 flex items-center justify-center">
                            <p className="text-sm leading-relaxed">{chatbot.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Stacked cards for mobile */}
            <div className="md:hidden">
                <div className={`${platformColor} text-white px-6 py-4 text-center font-semibold text-lg`}>
                    {chatbots[0]?.platform}
                </div>
                <div className="divide-y divide-border">
                    {chatbots.map((chatbot) => (
                        <div
                            key={chatbot.id}
                            className="px-6 py-6 bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors"
                            onClick={() => onChatbotClick(chatbot)}
                        >
                            <h3 className="font-semibold text-lg mb-3">{chatbot.name}</h3>
                            <p className="text-sm leading-relaxed">{chatbot.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
