import Image from "next/image";
import Link from "next/link";
import StatusBar from "./components/StatusBar";
import { siteConfig } from "./site";

const featuredCards = [
  {
    title: "学习与实验",
    desc: "整理网络安全、软件安全、算法与机器学习课程中的实验过程、问题与复盘。",
    tag: "Study",
    href: "/study",
  },
  {
    title: "项目作品",
    desc: "展示 Agent 安全、跨语言模型推理与个人网站等正在持续完善的公开项目。",
    tag: "Projects",
    href: "/projects",
  },
  {
    title: "光影栈道",
    desc: "用独立相册记录校园、城市、街角和不同时间里的光线变化。",
    tag: "Walkway",
    href: "/walkway",
  },
];

const selectedProjects = [
  {
    title: "AgentGuard",
    desc: "面向 AI Agent 工具调用的授权网关、运行时监控、沙箱执行与审计系统。",
    href: "https://github.com/ZenviorX/Agent-Authorization",
    tags: ["Agent Security", "FastAPI", "React"],
  },
  {
    title: "Cross-Language DL Unified",
    desc: "用于 Python、Node.js 与 Java 的跨语言 ONNX 推理一致性测试工具。",
    href: "https://github.com/ZenviorX/ai",
    tags: ["ONNX", "Python", "Node.js", "Java"],
  },
];

export default function Home() {
  return (
    <>
      <section className="grid gap-6 lg:grid-cols-[1.55fr_0.6fr] lg:items-stretch">
        <div className="glass-panel-light glass-panel-strong h-full rounded-[28px] p-6 md:p-8">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-zinc-500">Personal Homepage</p>
          <h1 className="hero-title max-w-3xl">
            你好，我是 <span className="hero-title-accent">ZenviorX</span>
          </h1>
          <p className="mt-3 text-sm font-semibold tracking-wide text-sky-700">山东大学本科生 · 网络空间安全</p>
          <p className="mt-6 max-w-[46rem] text-base leading-8 text-zinc-600 md:text-lg">
            关注 Web 安全、软件安全、AI Agent 安全与机器学习，也用摄影记录校园和生活中的光影。
            这里集中展示学习记录、课程实验、开源项目与个人作品。
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/projects" className="rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(3,105,161,0.22)] transition hover:scale-[1.02] hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2">
              查看项目
            </Link>
            <Link href="/walkway" className="rounded-2xl border border-white/60 bg-white/70 px-5 py-3 text-sm font-semibold text-zinc-800 shadow-sm transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600">
              进入光影栈道
            </Link>
            <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer" className="rounded-2xl border border-white/60 bg-white/45 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600">
              GitHub
            </a>
          </div>

          <div id="about" className="mt-10 border-t border-white/50 pt-7">
            <div className="mb-3 text-sm text-zinc-500">当前方向</div>
            <h2 className="max-w-4xl text-[1.7rem] font-bold leading-[1.15] text-sky-700 md:text-[2.1rem]">
              在安全研究、工程实践与视觉表达之间持续积累
            </h2>
            <p className="mt-4 max-w-4xl text-base leading-8 text-zinc-600 md:text-lg">
              网站不只展示个人信息，也用于沉淀可复盘的实验过程、可运行的项目成果和持续更新的摄影记录。
            </p>
          </div>
        </div>

        <div className="glass-panel-light glass-panel-strong flex h-full flex-col rounded-[28px] p-5">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/avatar.jpg"
              alt="ZenviorX 的个人头像"
              width={1280}
              height={1280}
              priority
              sizes="(max-width: 1024px) 100vw, 28vw"
              className="h-auto w-full object-cover transition duration-500 hover:scale-[1.03]"
            />
          </div>
          <div className="mt-5 flex-1">
            <h2 className="text-center text-3xl font-bold text-sky-700">ZenviorX</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600">
              穿梭于代码与网络安全之间，也喜欢用镜头记录生活里的光影和风景。
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8" aria-label="站点状态">
        <StatusBar />
      </section>

      <section id="featured" className="mt-10">
        <div className="mb-5">
          <div className="text-sm text-zinc-500">Explore</div>
          <h2 className="mt-2 text-3xl font-bold text-zinc-900">浏览主要内容</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredCards.map((card) => (
            <Link key={card.title} href={card.href} className="glass-panel-light glass-panel-strong group rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600">
              <div className="inline-flex rounded-full border border-sky-200 bg-sky-50/80 px-3 py-1 text-xs text-sky-700">{card.tag}</div>
              <h3 className="mt-4 text-xl font-semibold text-zinc-900 group-hover:text-sky-700">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">{card.desc}</p>
              <span className="mt-5 inline-flex text-sm font-semibold text-sky-700">进入查看 →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-5">
          <div className="text-sm text-zinc-500">Selected Projects</div>
          <h2 className="mt-2 text-3xl font-bold text-zinc-900">精选公开项目</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {selectedProjects.map((project) => (
            <a key={project.title} href={project.href} target="_blank" rel="noreferrer" className="glass-panel-light glass-panel-strong rounded-[28px] p-7 transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600">
              <h3 className="text-2xl font-bold text-zinc-950">{project.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-600">{project.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-zinc-700">{tag}</span>
                ))}
              </div>
              <span className="mt-6 inline-flex text-sm font-semibold text-sky-700">在 GitHub 查看 →</span>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-panel-light glass-panel-strong rounded-[28px] p-8">
          <div className="mb-4 text-sm text-zinc-500">Latest Direction</div>
          <h2 className="text-3xl font-bold text-zinc-900">把学习过程整理成可复用的知识与作品</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600">
            从课程实验到独立项目，重点保留问题定位、设计取舍、验证方法和最终结果，而不只保留完成后的代码。
          </p>
          <Link href="/study" className="mt-6 inline-flex rounded-2xl border border-white/60 bg-white/70 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600">
            查看学习方向
          </Link>
        </div>

        <div className="glass-panel-light glass-panel-strong rounded-[28px] p-8" id="contact">
          <div className="mb-4 text-sm text-zinc-500">Contact</div>
          <h2 className="text-2xl font-bold text-zinc-900">联系与主页</h2>
          <div className="mt-5 space-y-4 text-sm text-zinc-600">
            <a className="block font-semibold hover:text-sky-700" href={siteConfig.githubUrl} target="_blank" rel="noreferrer">GitHub：ZenviorX</a>
            <a className="block font-semibold hover:text-sky-700" href={`mailto:${siteConfig.email}`}>邮箱：{siteConfig.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
