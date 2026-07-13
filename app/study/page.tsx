import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "学习与实验",
  description: "网络安全、软件安全、算法与机器学习方向的学习记录和课程实验归档。",
  alternates: { canonical: "/study/" },
};

const directions = [
  {
    title: "网络安全与软件安全",
    desc: "记录 Web 安全、流量分析、漏洞原理、软件安全实验与防护思路，强调证据、复现过程和风险边界。",
    topics: ["Web 安全", "流量分析", "软件安全", "实验复盘"],
  },
  {
    title: "算法设计与机器学习",
    desc: "整理算法设计、复杂度分析、模型训练与工程实现中的关键步骤，保留失败尝试和调试过程。",
    topics: ["算法设计", "复杂度", "机器学习", "模型部署"],
  },
  {
    title: "课程实验归档",
    desc: "将实验目标、环境、操作过程、核心代码、结果验证和问题总结组织成可复用的文档。",
    topics: ["实验报告", "代码解释", "结果验证", "问题定位"],
  },
];

export default function StudyPage() {
  return (
    <section>
      <div className="max-w-4xl">
        <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">STUDY & LABS</p>
        <h1 className="mt-4 text-4xl font-bold text-zinc-950 md:text-6xl">学习与实验</h1>
        <p className="mt-6 text-base leading-8 text-zinc-700 md:text-lg">
          这里按方向整理课程学习和实验过程。内容重点不是简单罗列知识点，而是保留问题、方法、验证与结论之间的完整链路。
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {directions.map((direction) => (
          <article key={direction.title} className="glass-panel-light glass-panel-strong rounded-[28px] p-7">
            <h2 className="text-2xl font-bold text-zinc-950">{direction.title}</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600">{direction.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {direction.topics.map((topic) => (
                <span key={topic} className="rounded-full bg-white/72 px-3 py-1 text-xs font-semibold text-zinc-700">{topic}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="glass-panel-light glass-panel-strong mt-8 rounded-[28px] p-8">
        <h2 className="text-2xl font-bold text-zinc-950">内容组织原则</h2>
        <div className="mt-5 grid gap-4 text-sm leading-7 text-zinc-600 md:grid-cols-2">
          <p>每篇记录尽量包含目标、环境、操作、证据、结论和仍未解决的问题。</p>
          <p>涉及安全实验时，仅记录合法授权环境中的复现与防护分析，不公开敏感凭据或真实目标信息。</p>
        </div>
        <Link href="/projects" className="mt-6 inline-flex rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2">
          查看项目实践
        </Link>
      </div>
    </section>
  );
}
