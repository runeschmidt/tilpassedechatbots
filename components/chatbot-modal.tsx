"use client";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { FileText, ExternalLink } from "lucide-react";
import { Chatbot } from "@/types/chatbot";

interface ChatbotModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    chatbot: Chatbot | null;
}

const platformBadgeColors = {
    Copilot: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    ChatGPT: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Gemini: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
};

export function ChatbotModal({ open, onOpenChange, chatbot }: ChatbotModalProps) {
    if (!chatbot) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col">
                <DialogHeader>
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                            <DialogTitle className="text-2xl mb-2">{chatbot.name}</DialogTitle>
                            <DialogDescription className="text-base">
                                {chatbot.description}
                            </DialogDescription>
                        </div>
                        <Badge className={platformBadgeColors[chatbot.platform]}>
                            {chatbot.platform}
                        </Badge>
                    </div>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto pr-4">
                    <div className="space-y-6 py-4">
                        {/* Instruktion Sektion */}
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <FileText className="h-5 w-5 text-muted-foreground" />
                                <h3 className="text-lg font-semibold">Instruktion</h3>
                            </div>
                            <div className="bg-muted/50 rounded-lg p-4">
                                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                                    {chatbot.instruction}
                                </p>
                            </div>
                        </div>

                        {/* Dokumenter Sektion */}
                        {chatbot.documents.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <FileText className="h-5 w-5 text-muted-foreground" />
                                    <h3 className="text-lg font-semibold">Dokumenter</h3>
                                </div>
                                <ul className="space-y-2">
                                    {chatbot.documents.map((doc, index) => (
                                        <li key={index} className="flex items-center gap-2 text-sm">
                                            <FileText className="h-4 w-4 text-muted-foreground" />
                                            <span>{doc}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                <DialogFooter>
                    <a
                        href={chatbot.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                        Besøg Chatbot
                        <ExternalLink className="h-4 w-4" />
                    </a>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
