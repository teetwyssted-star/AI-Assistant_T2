"use client";

import { PromptInput, Welcome } from "./_components";
import { useWorkspaceContext } from "./_components/workspace/WorkSpaceProvider";
import ChatPageContext from "./_components/chat/ChatPageContext";

const Page = () => {
  const { turns } = useWorkspaceContext();
  const hasTurns = turns.length > 0;
  return (
    <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#091414]">
      {hasTurns ? (
        <div className="flex flex-1 min-h-0 flex-col">
          <div className="flex-1 min-h-0 overflow-y-auto">
            <ChatPageContext />
          </div>
          <div className="shrink-0 px-4 pb-4 pt-4">
            <PromptInput mode="chat" />
          </div>
        </div>
      ) : (
        <Welcome>
          <PromptInput mode="chat" />
        </Welcome>
      )}
    </main>
  );
};

export default Page;
