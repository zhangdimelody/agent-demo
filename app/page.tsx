import { CopilotChat } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            CopilotKit Demo
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            A simple CopilotKit demo with Next.js
          </p>
        </div>
        
        <div className="w-full max-w-2xl mt-12">
          <CopilotChat
            instructions="你是一个浏览器助手，可以帮助用户分析当前浏览的网页内容并提供智能建议。"
            defaultOpen={true}
            agentName="browser_assistant"
          />
        </div>
      </main>
    </div>
  );
}
