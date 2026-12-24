"use client";

import { useWorkspaceContext } from "../workspace/WorkSpaceProvider";
import { Bot } from "lucide-react";
import ReactMarkdown from "react-markdown"

const ChatPageContext = () => {
  const { turns, pending } = useWorkspaceContext();
  return (
    <div className="mx-auto w-full max-w-[704px]">
      {turns.map((turn) => (
        <div key={turn.id}>
          <p className="ml-auto w-fit max-w-[563px] bg-[#134E4A80] py-3.5 px-5 mt-10 mb-6 rounded-tl-[24px] rounded-tr-[24px] rounded-br-[6px] rounded-bl-[24px]">
            {turn.prompt}
          </p>

          <div className="flex items-start gap-4">
            <div className="flex size-9 items-center justify-center rounded-xl border border-teal-300/20 bg-teal-300/10 text-teal-300 shrink-0">
              <Bot size={22}/>
            </div>

            <div className="min-w-0 space-y-2">
              <p className="text-sm font-medium">AI Assistant</p>
              <div className="whitespace-pre-wrap leading-7 text-zinc-300">
                <ReactMarkdown>{turn.answer}</ReactMarkdown>
              </div>
            </div>

          </div>
        </div>
      ))}
      {pending && <p>Thinking...</p>}
    </div>
  );
};

export default ChatPageContext;
