"use client";

import type { PropsWithChildren } from "react";
import { Image as ImageIcon, Download } from "lucide-react";
import { useWorkspaceContext } from "@/app/_components/workspace/WorkSpaceProvider";

export const ImagePageContent = ({ children }: PropsWithChildren) => {
  const { image, pending, error } = useWorkspaceContext();
  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-[#091414] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:items-start">
        <section className="space-y-5">
          <div>
            <p className="text-sm font-medium text-teal-300">Image studio</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Bring an idea to life.</h1>
            <p className="mt-3 max-w-lg leading-7 text-zinc-400">Describe what you’d like to see. Download your image to keep a copy; it isn’t saved by the app.</p>
          </div>
          {children}
        </section>
        <section className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold">Current image</h2>
          <div className="grid min-h-80 place-items-center rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:min-h-[28rem]">
            {pending ? (
              <p>Generating image...</p>
            ) : image ? (
              <div className="mx-auto w-full space-y-3 max-w-[500px]">
                <img src={image.url} alt={image.prompt} className="w-full rounded-2xl" />

                <div className="flex w-full items-center justify-between gap-2">
                  <p className="min-w-0 break-words text-sm text-zinc-400">{image.prompt}</p>
                  <a 
                  href={image.url} 
                  download={`${image.prompt}.png`} 
                  className="flex h-10 w-[116px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#5EEAD4] px-3 py-2 text-sm font-medium text-[#091414]">
                    <Download  size={16}/>
                    Download
                  </a>
                </div>
              </div>
            ) : (
              <div className="max-w-sm space-y-3 text-center">
                <ImageIcon className="mx-auto text-teal-300" size={22} />
                <p>No image available</p>
                <p className="text-sm text-zinc-500">Enter a prompt to generate an image.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};
