"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Platform } from "@/types/chatbot";

interface ChatbotCardProps {
    name: string;
    platform: Platform;
    description: string;
    onClick: () => void;
}

const platformColors = {
    Copilot: "bg-blue-500 hover:bg-blue-600",
    ChatGPT: "bg-green-600 hover:bg-green-700",
    Gemini: "bg-purple-600 hover:bg-purple-700",
};

export function ChatbotCard({ name, platform, description, onClick }: ChatbotCardProps) {
    return (
        <Card
            className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl group"
            onClick={onClick}
        >
            <CardHeader>
                <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {name}
                    </CardTitle>
                    <Badge variant="secondary" className="shrink-0">
                        {platform}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                    {description}
                </p>
                <div className={`h-1 w-full rounded-full ${platformColors[platform]} transition-colors`} />
            </CardContent>
        </Card>
    );
}
