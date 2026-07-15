import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "项目作品",
  description: "ZenviorX 的公开项目，包括 AI Agent 安全授权系统、跨语言 ONNX 推理一致性工具和个人主页。",
  alternates: { canonical: "/projects/" },
};

const projects = [
  {
    title: "AgentGuard",
    repository: "Agent-Authorization",
    href: "https://github.com/ZenviorX/Agent-Authorization",
    desc: "在 AI Agent 与真实工具之间加入授权网关、Tool Proxy、Capability Token、运行时监控、沙箱执行与审计证据链，降低越权访问、危险命令和数据外发风险。",
    highlights: ["授权网关", "Capability Token", "攻击链检测", "混合沙箱", "审计证据"],
  },
  {
    title: "Cross-Language DL Unified",
    repository: "ai",
    href: "https://github.com/ZenviorX/ai",
    desc: "让同一个 ONNX 模型在 Python、Node.js 与 Java 中执行推理，并自动比较输出差异，定位输入格式、数值精度和输出结构不一致问题。",
    highlights: ["ONNX Runtime", "跨语言推理", "误差指标", "批量测试", "结果可视化"],
  },
  {
    title: "ZenviorX Personal Site",
    repository: "zenviorxpage",
    href: "https://github.com/ZenviorX/zenviorxpage",
    desc: "基于 Next.js、TypeScript、Tailwind CSS 和 Cloudflare Pages 构建的静态个人主页，用于展示学习、项目与摄影内容。",
    highlights: ["Next.js", "TypeScript", "Static Export", "Cloudflare Pages"],
  },
];

export default function ProjectsPage() {
  return (
    <section>
      <div className="max-w-4xl">
        <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">PROJECTS</p>
        <h1 className="mt-4 text-4xl font-bold text-zinc-950 md:text-6xl">项目作品</h1>
        <p className="mt-6 text-base leading-8 text-zinc-700 md:text-lg">
          这些项目覆盖 Agent 安全、模型部署一致性和个人网站工程。项目介绍只引用公开仓库中已经实现或明确记录的内容。
        </p>
      </div>

      <div className="mt-10 grid gap-6">
        {projects.map((project) => (
          <article key={project.repository} className="glass-panel-light glass-panel-strong rounded-[28px] p-7 md:p-9">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{project.repository}</p>
                <h2 className="mt-2 text-3xl font-bold text-zinc-950">{project.title}</h2>
                <p className="mt-4 text-base leading-8 text-zinc-600">{project.desc}</p>
              </div>
              <a href={project.href} target="_blank" rel="noreferrer" className="shrink-0 rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2">
                查看仓库
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.highlights.map((highlight) => (
                <span key={highlight} className="rounded-full bg-white/72 px-3 py-1 text-xs font-semibold text-zinc-700">{highlight}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
