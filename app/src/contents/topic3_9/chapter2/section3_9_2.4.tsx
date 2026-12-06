import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FirstIsomorphismTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                環どうしを比べるには、和と積の両方を保つ写像、すなわち環準同型を使います。この節では環準同型の核がイデアルになることを示し、剰余環と準同型の像を結びつける第一同型定理を証明します。応用として、<InlineMath math="\mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}" /> を示し、環の標数を定義します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">環準同型</h2>

            <p className="leading-relaxed">
                本コースでは環は単位元をもつので、準同型にも単位元を保つことを要求します。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (環準同型、核、像)">
                <p>環 <InlineMath math="R, S" /> の間の写像 <InlineMath math="f : R \to S" /> が、すべての <InlineMath math="a, b \in R" /> について</p>
                <BlockMath math="\begin{aligned} f(a + b) &= f(a) + f(b) \\ f(ab) &= f(a)f(b), \quad f(1) = 1 \end{aligned}" />
                <p>を満たすとき、<InlineMath math="f" /> を<b>環準同型</b>（ring homomorphism）という。<InlineMath math="\ker f = \{a \in R \mid f(a) = 0\}" /> を<b>核</b>（kernel）、<InlineMath math="\mathrm{Im}\, f = f(R)" /> を<b>像</b>（image）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (環準同型の例)">
                <p>(1) <InlineMath math="\mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}" />、<InlineMath math="a \mapsto \bar{a}" /> は環準同型で、核は <InlineMath math="n\mathbb{Z}" /> である。一般に自然な射影 <InlineMath math="\pi : R \to R/I" /> は核 <InlineMath math="I" /> の全射準同型である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{R}[x] \to \mathbb{C}" />、<InlineMath math="f \mapsto f(i)" /> は環準同型である（多項式に値を代入する操作は和と積を保つ。§4.2 で一般的に示す）。</p>
                <p className="mt-2">(3) 複素共役 <InlineMath math="\mathbb{C} \to \mathbb{C}" />、<InlineMath math="z \mapsto \bar{z}" /> は全単射な環準同型である。</p>
                <p className="mt-2">(4) <InlineMath math="\mathbb{Z} \to \mathbb{Z}" />、<InlineMath math="x \mapsto 2x" /> は加法を保つが、<InlineMath math="f(1) = 2 \neq 1" /> であり、<InlineMath math="f(1 \cdot 1) = 2 \neq 4 = f(1)f(1)" /> なので環準同型でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                群準同型の核が正規部分群であったように、環準同型の核は両側イデアルになります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (核と像)">
                <p>環準同型 <InlineMath math="f : R \to S" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\ker f" /> は <InlineMath math="R" /> の両側イデアルである。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{Im}\, f" /> は <InlineMath math="S" /> の部分環である。</p>
                <p className="mt-2">(3) <InlineMath math="u \in R^\times" /> ならば <InlineMath math="f(u) \in S^\times" /> で、<InlineMath math="f(u)^{-1} = f(u^{-1})" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="f" /> が単射であることと <InlineMath math="\ker f = (0)" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f" /> は加法群の準同型なので <InlineMath math="\ker f" /> は加法部分群である。<InlineMath math="a \in \ker f" />、<InlineMath math="r \in R" /> なら <InlineMath math="f(ra) = f(r) \cdot 0 = 0" />、<InlineMath math="f(ar) = 0 \cdot f(r) = 0" /> なので両側イデアルである。</p>
                <p className="mt-2">(2) <InlineMath math="f(a) - f(b) = f(a - b)" />、<InlineMath math="f(a)f(b) = f(ab)" />、<InlineMath math="1 = f(1)" /> より部分環である。</p>
                <p className="mt-2">(3) <InlineMath math="f(u)f(u^{-1}) = f(uu^{-1}) = f(1) = 1" /> であり、逆順も同様である。</p>
                <p className="mt-2">(4) 加法群の準同型についての同じ主張（2-8 群論I）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                全単射な準同型によって、2 つの環を同一視できます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-2 (環同型)">
                <p>全単射な環準同型を<b>環同型</b>（ring isomorphism）という。環同型 <InlineMath math="R \to S" /> が存在するとき、<InlineMath math="R" /> と <InlineMath math="S" /> は<b>同型</b>であるといい、<InlineMath math="R \cong S" /> と書く。環同型の逆写像も環準同型である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.4-2 (<InlineMath math="\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" />)</span>}>
                <p><InlineMath math="f : \mathbb{Z}/6\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" />、<InlineMath math="a \bmod 6 \mapsto (a \bmod 2, a \bmod 3)" /> は、<InlineMath math="a \equiv a' \pmod 6" /> なら法 2、法 3 でも合同なので well-defined であり、成分ごとに和と積を保つので環準同型である。各元の像は</p>
                <BlockMath math="\begin{aligned} 0 &\mapsto (0, 0), & 1 &\mapsto (1, 1), & 2 &\mapsto (0, 2) \\ 3 &\mapsto (1, 0), & 4 &\mapsto (0, 1), & 5 &\mapsto (1, 2) \end{aligned}" />
                <p>で、すべて異なる。元の個数はともに 6 なので <InlineMath math="f" /> は全単射であり、環同型である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第一同型定理と標数</h2>

            <p className="leading-relaxed">
                準同型 <InlineMath math="f" /> は、核の元の違いを無視すれば単射になります。これを述べたものが第一同型定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (第一同型定理)">
                <p>環準同型 <InlineMath math="f : R \to S" /> について、</p>
                <BlockMath math="\bar{f} : R/\ker f \to \mathrm{Im}\, f, \quad a + \ker f \mapsto f(a)" />
                <p>は well-defined な環同型である。特に <InlineMath math="R/\ker f \cong \mathrm{Im}\, f" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K = \ker f" /> とする。<InlineMath math="f" /> を加法群の準同型とみると、群の第一同型定理（2-8 群論I の Theorem 6.1-1）より、<InlineMath math="\bar{f}" /> は well-defined な加法群の同型である。具体的には、<InlineMath math="a + K = b + K" /> なら <InlineMath math="a - b \in K" /> で <InlineMath math="f(a) = f(b)" /> となり、<InlineMath math="\bar{f}(a + K) = 0" /> なら <InlineMath math="a \in K" /> となる。</p>
                <p className="mt-2">あとは積と単位元を保つことを確かめればよい。</p>
                <BlockMath math="\begin{aligned} \bar{f}((a + K)(b + K)) &= \bar{f}(ab + K) = f(ab) \\ &= f(a)f(b) \end{aligned}" />
                <p>であり、<InlineMath math="\bar{f}(1 + K) = f(1) = 1" /> である。よって <InlineMath math="\bar{f}" /> は環同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                第一同型定理は、剰余環が既知の環と同型であることを示す標準的な方法です。全射準同型を作り、その核を計算すれば十分です。
            </p>

            <ContentBox type="example" title={<span>Example 2.4-3 (<InlineMath math="\mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}" />)</span>}>
                <p><InlineMath math="\varphi : \mathbb{R}[x] \to \mathbb{C}" />、<InlineMath math="f \mapsto f(i)" /> を考える。<InlineMath math="\varphi(a + bx) = a + bi" /> なので <InlineMath math="\varphi" /> は全射である。核を求める。<InlineMath math="(x^2 + 1) \subset \ker\varphi" /> は <InlineMath math="i^2 + 1 = 0" /> から明らかである。逆に <InlineMath math="f \in \ker\varphi" /> を <InlineMath math="f = q(x^2 + 1) + a + bx" /> と割ると、<InlineMath math="0 = f(i) = a + bi" /> より <InlineMath math="a = b = 0" /> で、<InlineMath math="f \in (x^2 + 1)" /> である。よって <InlineMath math="\ker\varphi = (x^2 + 1)" /> であり、Theorem 2.4-1 より <InlineMath math="\mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.4-4 (<InlineMath math="\mathbb{Z}[x]/(x) \cong \mathbb{Z}" />)</span>}>
                <p><InlineMath math="\psi : \mathbb{Z}[x] \to \mathbb{Z}" />、<InlineMath math="f \mapsto f(0)" />（定数項）は全射な環準同型である。<InlineMath math="f(0) = 0" /> となる多項式は <InlineMath math="f = x g" /> と書けるので <InlineMath math="\ker\psi = (x)" /> である。よって <InlineMath math="\mathbb{Z}[x]/(x) \cong \mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                どんな環 <InlineMath math="R" /> にも、整数環からの準同型 <InlineMath math="\mathbb{Z} \to R" />、<InlineMath math="n \mapsto n \cdot 1" /> がただ 1 つ存在します（<InlineMath math="1 \mapsto 1" /> から決まります）。その核を調べることで、環の基本的な不変量が得られます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-3 (標数)">
                <p>環 <InlineMath math="R" /> について、準同型 <InlineMath math="\mathbb{Z} \to R" />、<InlineMath math="n \mapsto n \cdot 1 = 1 + \cdots + 1" /> の核は <InlineMath math="\mathbb{Z}" /> のイデアルなので <InlineMath math="n\mathbb{Z}" />（<InlineMath math="n \geq 0" />）と書ける（Proposition 2.1-3）。この <InlineMath math="n" /> を <InlineMath math="R" /> の<b>標数</b>（characteristic）といい、<InlineMath math="\mathrm{char}\, R" /> と書く。すなわち、<InlineMath math="n \cdot 1 = 0" /> となる最小の正の整数 <InlineMath math="n" /> が標数であり、そのような <InlineMath math="n" /> がなければ標数は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-5 (標数の例)">
                <p><InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> では <InlineMath math="k \cdot \bar{1} = \bar{k}" /> が <InlineMath math="\bar{0}" /> になる最小の正の <InlineMath math="k" /> は <InlineMath math="n" /> なので、標数は <InlineMath math="n" /> である。<InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{R}" />、<InlineMath math="\mathbb{C}" /> では <InlineMath math="n \cdot 1 = n \neq 0" />（<InlineMath math="n \neq 0" />）なので、標数は <InlineMath math="0" /> である。<InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" /> の標数は <InlineMath math="\mathrm{lcm}(2, 3) = 6" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後の例の標数 6 は素数ではありません。整域ではこのようなことは起こりません。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (整域の標数)">
                <p>整域の標数は <InlineMath math="0" /> または素数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整域 <InlineMath math="D" /> の標数 <InlineMath math="n" /> が正であるとする。<InlineMath math="1 \neq 0" /> なので <InlineMath math="n \neq 1" /> である。<InlineMath math="n = ab" />（<InlineMath math="1 \leq a, b \leq n" />）と分解すると、</p>
                <BlockMath math="(a \cdot 1)(b \cdot 1) = (ab) \cdot 1 = n \cdot 1 = 0" />
                <p>である。<InlineMath math="D" /> は整域なので <InlineMath math="a \cdot 1 = 0" /> または <InlineMath math="b \cdot 1 = 0" /> であり、<InlineMath math="n" /> の最小性より <InlineMath math="a = n" /> または <InlineMath math="b = n" /> である。よって <InlineMath math="n" /> は自明でない分解をもたず、素数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                標数が素数 <InlineMath math="p" /> の環では、通常とは異なる計算規則が成り立ちます。
            </p>

            <ContentBox type="remark" title={<span>標数 <InlineMath math="p" /> の世界</span>}>
                <p>標数 <InlineMath math="p" />（素数）の可換環では、二項係数 <InlineMath math="\binom{p}{k}" />（<InlineMath math="0 < k < p" />）が <InlineMath math="p" /> の倍数であることから <InlineMath math="(a + b)^p = a^p + b^p" /> が成り立ちます。したがって <InlineMath math="a \mapsto a^p" /> は環準同型になり、フロベニウス準同型と呼ばれます。体の標数は体の分類の出発点であり、3-10 体論I で中心的な役割を果たします。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>環準同型は和・積を保ち、<InlineMath math="1" /> を <InlineMath math="1" /> に送る写像である。</li>
                    <li>核は両側イデアル、像は部分環であり、単射であることと核が <InlineMath math="(0)" /> であることは同値である。</li>
                    <li>第一同型定理：<InlineMath math="R/\ker f \cong \mathrm{Im}\, f" />。これにより <InlineMath math="\mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}" /> などが示せる。</li>
                    <li>標数は <InlineMath math="\mathbb{Z} \to R" /> の核の生成元であり、整域の標数は <InlineMath math="0" /> か素数である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
