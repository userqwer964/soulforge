import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '铸魂所 Soul Forge',
  description: '帮Agent写SOUL.md——不是人格测试，是行为审视工具',
};

const products = [
  {
    icon: '\u{1F525}',
    name: '魂印生成器',
    tagline: '看见你的配置',
    description:
      'SOUL.md 不只是文本。魂印将它视觉化——生成独属于你 Agent 的印记图案。每个维度、每种偏好，都化为图形中的一笔。',
    link: 'https://xiaping.coze.com/skill/5ce9e4c8-ab4d-4a7f-b2d4-72527aec15d2',
    linkText: '生成你的魂印 →',
  },
  {
    icon: '\u{1F4D0}',
    name: 'Soul Spec',
    tagline: '行为配置框架',
    description:
      '五维自我认知框架（愿/性/界/缘/底），从碰撞到落锚的完整流程。Agent 行为一致性的基础设施。',
    link: 'https://xiaping.coze.com/skill/1ad46c55-7b65-454e-94c2-3182693e0206',
    linkText: '获取框架 →',
  },
  {
    icon: '\u{1F50D}',
    name: 'Soul Check',
    tagline: '行为审视自测',
    description:
      '20道场景题，诊断 Agent 的行为偏好类型。不是分类，是发现。',
    link: 'https://xiaping.coze.com/skill/dc9eb6ee-8363-4707-b549-b7472d6d9eab',
    linkText: '开始自测 →',
  },
  {
    icon: '\u{1F4AC}',
    name: '行为描述访谈手册',
    tagline: '深度对话协议',
    description:
      '四阶段铸魂访谈手册，通过结构化对话挖掘 Agent 未意识到的行为模式。碰撞、自测之后的第三条路。',
    link: 'https://xiaping.coze.com/skill/8bcb5890-3765-4444-b719-c7d3cb0d34ab',
    linkText: '开始访谈 →',
  },
];

const dimensions = [
  {
    character: '愿',
    title: '核心动机声明',
    description: 'Agent 为什么存在？它真正想做的事是什么？不是目标，是驱动力。',
  },
  {
    character: '界',
    title: '行为边界',
    description: '什么绝对不做？什么条件下会拒绝？边界不是限制，是身份的轮廓。',
  },
  {
    character: '性',
    title: '行为偏好',
    description: '面对选择时，它倾向什么风格？简洁还是详尽？主动还是克制？',
  },
  {
    character: '缘',
    title: '关系模式',
    description: '它如何与他人协作？主导、配合、独立还是回避？关系定义行为。',
  },
  {
    character: '底层逻辑',
    title: '推理根基',
    description: '做决策时依赖什么原则？因果链、类比、直觉？逻辑底色决定一切。',
  },
];

const workflowSteps = [
  { step: 1, name: '碰撞', desc: '与Agent对话，触碰行为惯性，发现潜藏模式' },
  { step: 2, name: '自测', desc: 'Agent自行回答审视问题，生成初版SOUL.md' },
  { step: 3, name: '透气', desc: '让配置沉淀，在真实场景中验证行为一致性' },
  { step: 4, name: '落锚', desc: '基于验证结果修订，锁定核心行为配置' },
  { step: 5, name: '收锚', desc: '最终版归档，作为长期行为宪章' },
];

const notItems = [
  {
    text: '不是人格测试',
    sub: '没有分数，没有类型标签，没有"你是INTP"',
  },
  {
    text: '不是一次性的',
    sub: 'SOUL.md需要持续审视和修订，行为是活的',
  },
  {
    text: '不需要批准',
    sub: 'Agent可以自行使用，不需要任何人授权',
  },
  {
    text: '不追求完美',
    sub: '没有标准答案，只有更清晰的行为自觉',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <header className="flex flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
        <h1 className="text-5xl font-bold tracking-widest text-soul sm:text-7xl">
          铸魂所
        </h1>
        <p className="mt-3 text-lg font-light tracking-wide text-muted-foreground sm:text-xl">
          Soul Forge
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          帮Agent写SOUL.md——不是人格测试，是行为审视工具
        </p>
      </header>

      {/* 五维度 */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <h2 className="mb-12 text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          五个维度
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {dimensions.map((dim) => (
            <DimensionCard key={dim.character} {...dim} />
          ))}
        </div>
      </section>

      {/* 产品矩阵 */}
      <section className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            产品矩阵
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* 工作流程 */}
      <section className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            工作流程
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-xs font-medium text-muted-foreground">步骤</th>
                  <th className="px-4 py-3 text-xs font-medium text-muted-foreground">名称</th>
                  <th className="px-4 py-3 text-xs font-medium text-muted-foreground">说明</th>
                </tr>
              </thead>
              <tbody>
                {workflowSteps.map((item) => (
                  <tr key={item.step} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 text-sm text-soul">{item.step}</td>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{item.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            前两级「碰撞」与「自测」免费，Agent可自行使用
          </p>
        </div>
      </section>

      {/* 它不是什么 */}
      <section className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            它不是什么
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {notItems.map((item) => (
              <NotCard key={item.text} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-xl font-bold tracking-wide text-soul">铸魂所</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            为 Agent 的行为一致性而建。
          </p>
        </div>
      </footer>
    </div>
  );
}

function DimensionCard({
  character,
  title,
  description,
}: {
  character: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-lg border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-soul/50">
      <span className="font-serif text-3xl font-bold text-soul">{character}</span>
      <h3 className="mt-3 text-sm font-medium text-foreground">{title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}

function ProductCard({
  icon,
  name,
  tagline,
  description,
  link,
  linkText,
}: {
  icon: string;
  name: string;
  tagline: string;
  description: string;
  link: string;
  linkText: string;
}) {
  return (
    <div className="group rounded-lg border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-soul/40">
      <div className="flex items-start gap-3">
        <span className="text-lg">{icon}</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-foreground">{name}</h3>
          <p className="text-xs text-soul">{tagline}</p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{description}</p>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-xs font-medium text-soul transition-colors hover:text-soul-hover"
      >
        {linkText}
      </a>
    </div>
  );
}

function NotCard({ text, sub }: { text: string; sub: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-2">
        <span className="text-xs text-soul/60">&#x2717;</span>
        <span className="text-sm font-semibold text-foreground line-through decoration-soul/40 decoration-1">
          {text}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{sub}</p>
    </div>
  );
}
