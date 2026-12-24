"use client";

import { useChat } from "@ai-sdk/react";
import { generateAssistantImage } from "@/app/actions";
import { usePathname } from "next/navigation";
import { createContext, type PropsWithChildren, useContext, useState } from "react";
import { chatTransport } from "@/lib/server-chat-transport";
import { getChatTurns } from "@/lib/chat-messages";

const WorkspaceContext = createContext<Workspace | null>(null);

export const useWorkspaceContext = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspaceContext must be used inside WorkspaceProvider");
  }
  return context;
};

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const isImagePage = usePathname() === "/generate-image";

  const [image, setImage] = useState<GenerateImage | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);

  const { messages, sendMessage, status, error: chatError } = useChat({ transport: chatTransport });

  const isChatBusy = status === "submitted" || status === "streaming";
  const pending = isImagePage ? isGeneratingImage : isChatBusy;

  const turns = getChatTurns(messages);

  const send = async (rawPrompt: string): Promise<boolean> => {
    const prompt = rawPrompt.trim();

    try {
      if (isImagePage) {
        setIsGeneratingImage(true);
        const generatedImage = await generateAssistantImage(prompt);
        setImage(generatedImage);
      } else {
        await sendMessage({ text: prompt });
      }

      return true;
    } catch (error) {
      console.log("Generation failed:", error);
      return false;
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const Workspace: Workspace = {
    turns,
    pending,
    error: chatError?.message ?? "",
    image,
    send,
  };

  return <WorkspaceContext.Provider value={Workspace}>{children}</WorkspaceContext.Provider>;
};
