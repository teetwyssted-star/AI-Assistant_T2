"use client";

import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Image as ImageIcon, MessageSquare, ArrowUp } from "lucide-react";
import { useWorkspaceContext } from "../workspace/WorkSpaceProvider";

type PromptInputProps = {
  mode: "chat" | "image";
};

export const PromptInput = ({ mode }: PromptInputProps) => {
  const { send, pending } = useWorkspaceContext();
  const [prompt, setPrompt] = useState("");
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;

  return (
    <form
      onSubmit={(event) => {
        event?.preventDefault();
        if (!prompt.trim() || pending) return;
        send(prompt);
        setPrompt("");
      }}
    >
      <div className="mx-auto w-full max-w-3xl">
        <div className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4">
          <label className="sr-only" htmlFor={`${mode}-draft`}>
            {mode === "image" ? "Image description" : "Message draft"}
          </label>
          <Textarea
            id={`${mode}-draft`}
            className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
            placeholder={mode === "image" ? "Describe the image you want to create…" : "Write a draft…"}
            value={prompt}
            maxLength={8000}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <div className="flex justify-between items-center  px-1 gap-3">
            <div className="flex items-center gap-2 px-1 pt-2 text-xs text-zinc-400">
              <ModeIcon className="shrink-0 text-teal-300" size={16} />
              <span>{mode === "image" ? "Image generation" : "Chat"} · Enter to send, Shift + Enter for a new line</span>
            </div>

            <button className="flex bg-[#5EEAD480] text-sm text-[#042F2E] font-semibold gap-2 py-2 px-4 rounded-[12px]">
              <ArrowUp size={18} />
              Generate
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};
