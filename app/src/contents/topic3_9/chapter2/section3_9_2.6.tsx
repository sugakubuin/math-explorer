import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_6_1 } from '../figures/Figures';

export default function CorrespondenceAndChineseRemainder() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                剰余環 <InlineMath math="R/I" /> のイデアルは、もとの環 <InlineMath math="R" /> のイデアルで完全に記述できます。これが対応定理です。後半では、互いに素なイデアルによる剰余環が直積に分解するという中国剰余定理を証明します。これは連立合同式の解法を環論的に一般化したものです。この節以降、環は可換とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対応定理</h2>

            <p className="leading-relaxed">
                自然な射影 <InlineMath math="\pi : R \to R/I" /> によって、イデアルを行き来させることができます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.6-1 (対応定理)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I" /> と自然な射影 <InlineMath math="\pi : R \to R/I" /> について、<InlineMath math="I" /> を含む <InlineMath math="R" /> のイデアル全体から <InlineMath math="R/I" /> のイデアル全体への写像</p>
                <BlockMath math="J \mapsto \pi(J) = J/I" />
                <p>は全単射であり、逆写像は <InlineMath math="\bar{J} \mapsto \pi^{-1}(\bar{J})" /> で与えられる。この対応は包含関係を保つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J \supset I" /> がイデアルなら、<InlineMath math="\pi(J)" /> は差で閉じ、<InlineMath math="\bar{r}\pi(a) = \pi(ra)" /> より <InlineMath math="R/I" /> の元との積で閉じるのでイデアルである。<InlineMath math="\bar{J}" /> が <InlineMath math="R/I" /> のイデアルなら、<InlineMath math="\pi^{-1}(\bar{J})" /> は準同型によるイデアルの逆像なのでイデアルであり、<InlineMath math="\pi(I) = 0 \in \bar{J}" /> より <InlineMath math="I" /> を含む。</p>
                <p className="mt-2"><InlineMath math="\pi" /> は全射なので <InlineMath math="\pi(\pi^{-1}(\bar{J})) = \bar{J}" /> である。また <InlineMath math="J \supset I" /> について <InlineMath math="\pi^{-1}(\pi(J)) = J + I = J" /> である（<InlineMath math="\pi(a) \in \pi(J)" /> なら <InlineMath math="a - b \in I" /> となる <InlineMath math="b \in J" /> がある）。よって 2 つの写像は互いに逆である。包含を保つことは定義から明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                対応定理を使うと、剰余類環のイデアルを整数のイデアルから一度に求められます。
            </p>

            <ContentBox type="example" title={<span>Example 2.6-1 (<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> のイデアル)</span>}>
                <p><InlineMath math="12\mathbb{Z}" /> を含む <InlineMath math="\mathbb{Z}" /> のイデアルは <InlineMath math="d\mathbb{Z}" />（<InlineMath math="d \mid 12" />）である（Proposition 2.1-3）。<InlineMath math="12" /> の正の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> なので、<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> のイデアルは</p>
                <BlockMath math="(\bar{1}),\ (\bar{2}),\ (\bar{3}),\ (\bar{4}),\ (\bar{6}),\ (\overline{12}) = (\bar{0})" />
                <p>の 6 個である。包含関係は約数関係の逆になり、たとえば <InlineMath math="(\bar{4}) \subset (\bar{2})" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中国剰余定理</h2>

            <p className="leading-relaxed">
                整数 <InlineMath math="m, n" /> が互いに素であることは、ベズーの等式により <InlineMath math="mx + ny = 1" /> となる整数があることと同値でした。これをイデアルの言葉で表したものが次の定義です。
            </p>

            <ContentBox type="definition" title="Definition 2.6-1 (互いに素なイデアル)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I, J" /> が</p>
                <BlockMath math="I + J = R" />
                <p>を満たすとき、<InlineMath math="I" /> と <InlineMath math="J" /> は<b>互いに素</b>（coprime、comaximal）であるという。これは <InlineMath math="a + b = 1" /> となる <InlineMath math="a \in I" />、<InlineMath math="b \in J" /> が存在することと同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-2 (互いに素なイデアルの例)">
                <p><InlineMath math="\mathbb{Z}" /> では <InlineMath math="(m) + (n) = (\gcd(m, n))" />（Example 2.2-3）なので、<InlineMath math="(m)" /> と <InlineMath math="(n)" /> が互いに素であることは <InlineMath math="\gcd(m, n) = 1" /> と同値である。たとえば <InlineMath math="1 = 2 \cdot 3 + (-1) \cdot 5" /> より <InlineMath math="(3) + (5) = \mathbb{Z}" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathbb{Q}[x]" /> では <InlineMath math="x + (1 - x) = 1" /> なので、<InlineMath math="(x)" /> と <InlineMath math="(x - 1)" /> は互いに素である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.2-4 では、<InlineMath math="(2)(3) = (2) \cap (3)" /> が成り立つ一方、<InlineMath math="(4)(6) \neq (4) \cap (6)" /> でした。互いに素であることが、等号の十分条件になっています。
            </p>

            <ContentBox type="proposition" title="Proposition 2.6-1 (互いに素なイデアルの積)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I, J" /> が <InlineMath math="I + J = R" /> を満たせば、<InlineMath math="IJ = I \cap J" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="IJ \subset I \cap J" /> は Proposition 2.2-2 で示した。<InlineMath math="a + b = 1" />（<InlineMath math="a \in I" />、<InlineMath math="b \in J" />）とし、<InlineMath math="c \in I \cap J" /> とする。</p>
                <BlockMath math="c = c \cdot 1 = ca + cb" />
                <p>であり、<InlineMath math="ca = ac" /> は <InlineMath math="a \in I" />、<InlineMath math="c \in J" /> の積なので <InlineMath math="IJ" /> に属し、<InlineMath math="cb" /> は <InlineMath math="c \in I" />、<InlineMath math="b \in J" /> の積なので <InlineMath math="IJ" /> に属する。よって <InlineMath math="c \in IJ" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                いよいよ中国剰余定理を述べます。互いに素なイデアルによる剰余環は、それぞれの剰余環の直積に分解します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.6-2 (中国剰余定理)">
                <p>可換環 <InlineMath math="R" /> のイデアル <InlineMath math="I_1, \ldots, I_n" /> が、<InlineMath math="i \neq j" /> のときつねに <InlineMath math="I_i + I_j = R" /> を満たすとする。このとき</p>
                <BlockMath math="\begin{aligned} \varphi : R &\to R/I_1 \times \cdots \times R/I_n \\ a &\mapsto (a + I_1, \ldots, a + I_n) \end{aligned}" />
                <p>は全射で、<InlineMath math="\ker\varphi = I_1 \cap \cdots \cap I_n = I_1 \cdots I_n" /> である。したがって</p>
                <BlockMath math="R/(I_1 \cap \cdots \cap I_n) \cong R/I_1 \times \cdots \times R/I_n" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi" /> は各成分が自然な射影なので環準同型であり、<InlineMath math="\ker\varphi = I_1 \cap \cdots \cap I_n" /> は明らかである。</p>
                <p className="mt-2"><b>全射性。</b><InlineMath math="i" /> を固定する。各 <InlineMath math="j \neq i" /> について <InlineMath math="a_j + b_j = 1" />（<InlineMath math="a_j \in I_i" />、<InlineMath math="b_j \in I_j" />）ととり、<InlineMath math="\displaystyle e_i = \prod_{j \neq i} b_j" /> とおく。<InlineMath math="j \neq i" /> なら <InlineMath math="e_i" /> は因子 <InlineMath math="b_j \in I_j" /> を含むので <InlineMath math="e_i \in I_j" /> である。一方、各 <InlineMath math="b_j \equiv 1 \pmod{I_i}" /> なので <InlineMath math="e_i \equiv 1 \pmod{I_i}" /> である。よって <InlineMath math="\varphi(e_i)" /> は第 <InlineMath math="i" /> 成分が <InlineMath math="1" />、他の成分が <InlineMath math="0" /> の元である。任意の <InlineMath math="(r_1 + I_1, \ldots, r_n + I_n)" /> について、<InlineMath math="a = r_1 e_1 + \cdots + r_n e_n" /> とおけば <InlineMath math="\varphi(a)" /> はこの元に等しい。</p>
                <p className="mt-2"><b>核と積。</b><InlineMath math="I_1 \cap \cdots \cap I_n = I_1 \cdots I_n" /> を <InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 2" /> は Proposition 2.6-1 である。<InlineMath math="J = I_1 \cdots I_{n-1}" /> とすると、帰納法の仮定より <InlineMath math="J = I_1 \cap \cdots \cap I_{n-1}" /> である。上で作った <InlineMath math="e_n" /> は <InlineMath math="e_n \in J" />、<InlineMath math="1 - e_n \in I_n" /> を満たすので <InlineMath math="J + I_n = R" /> であり、Proposition 2.6-1 より <InlineMath math="J I_n = J \cap I_n" /> である。これが求める等式である。</p>
                <p className="mt-2">最後に第一同型定理（Theorem 2.4-1）を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明中の元 <InlineMath math="e_i" /> を具体的に作れば、連立合同式を実際に解くことができます。
            </p>

            <ContentBox type="example" title="Example 2.6-3 (連立合同式)">
                <p><InlineMath math="x \equiv 2 \pmod 3" />、<InlineMath math="x \equiv 3 \pmod 5" /> を解く。<InlineMath math="1 = 2 \cdot 3 + (-1) \cdot 5" /> より、<InlineMath math="e_1 = -5" />（<InlineMath math="e_1 \equiv 1 \pmod 3" />、<InlineMath math="e_1 \equiv 0 \pmod 5" />）、<InlineMath math="e_2 = 6" />（<InlineMath math="e_2 \equiv 0 \pmod 3" />、<InlineMath math="e_2 \equiv 1 \pmod 5" />）である。</p>
                <BlockMath math="x = 2 \cdot (-5) + 3 \cdot 6 = 8" />
                <p>とおくと、<InlineMath math="8 = 2 \cdot 3 + 2" />、<InlineMath math="8 = 5 + 3" /> で確かに条件を満たす。<InlineMath math="(3) \cap (5) = (15)" /> なので、解は <InlineMath math="x \equiv 8 \pmod{15}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.6-1" caption={<><InlineMath math="\mathbb{Z}/15\mathbb{Z}\cong\mathbb{Z}/3\mathbb{Z}\times\mathbb{Z}/5\mathbb{Z}" /> の対応表。各マスは <InlineMath math="(x\bmod 3,x\bmod 5)" /> に対応する <InlineMath math="x" /> を表し、<InlineMath math="x\equiv 2\pmod 3" />、<InlineMath math="x\equiv 3\pmod 5" /> の解は <InlineMath math="x=8" /> である。</>}>
                <Fig2_6_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、整数以外の環でも、同じ同型が成り立つ例を見ます。</p>

            <ContentBox type="example" title={<span>Example 2.6-4 (<InlineMath math="\mathbb{Q}[x]/(x^2 - x) \cong \mathbb{Q} \times \mathbb{Q}" />)</span>}>
                <p><InlineMath math="x^2 - x = x(x - 1)" /> で、<InlineMath math="(x)" /> と <InlineMath math="(x - 1)" /> は互いに素である（Example 2.6-2）。<InlineMath math="(x) \cap (x - 1) = (x)(x - 1) = (x^2 - x)" /> なので、Theorem 2.6-2 より</p>
                <BlockMath math="\mathbb{Q}[x]/(x^2 - x) \cong \mathbb{Q}[x]/(x) \times \mathbb{Q}[x]/(x - 1)" />
                <p>である。<InlineMath math="f \mapsto f(0)" /> と <InlineMath math="f \mapsto f(1)" /> により各成分は <InlineMath math="\mathbb{Q}" /> と同型なので、同型は <InlineMath math="\bar{f} \mapsto (f(0), f(1))" /> で与えられる。たとえば <InlineMath math="\bar{x} \mapsto (0, 1)" />、<InlineMath math="\overline{1 - x} \mapsto (1, 0)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                中国剰余定理は、整数論と多項式の補間の両方に応用されます。
            </p>

            <ContentBox type="remark" title="ラグランジュ補間とオイラー関数">
                <p>体 <InlineMath math="F" /> の相異なる元 <InlineMath math="c_1, \ldots, c_n" /> について、イデアル <InlineMath math="(x - c_i)" /> は互いに素です。中国剰余定理を <InlineMath math="F[x]" /> に適用すると、任意の値 <InlineMath math="b_i" /> について <InlineMath math="f(c_i) = b_i" /> となる多項式が存在することが分かります。これはラグランジュ補間に他なりません。また <InlineMath math="\gcd(m, n) = 1" /> のとき、<InlineMath math="\mathbb{Z}/mn\mathbb{Z} \cong \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}" /> の単元群を比べると、オイラー関数の乗法性 <InlineMath math="\varphi(mn) = \varphi(m)\varphi(n)" />（整数論）が得られます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対応定理：<InlineMath math="R/I" /> のイデアルと、<InlineMath math="I" /> を含む <InlineMath math="R" /> のイデアルは包含を保って 1 対 1 に対応する。</li>
                    <li><InlineMath math="I + J = R" /> のとき <InlineMath math="I" /> と <InlineMath math="J" /> は互いに素であるといい、このとき <InlineMath math="IJ = I \cap J" /> である。</li>
                    <li>中国剰余定理：互いに素なイデアルについて <InlineMath math="R/(I_1 \cap \cdots \cap I_n) \cong \prod R/I_i" />。</li>
                    <li>証明中の元 <InlineMath math="e_i" /> を作ることで、連立合同式や補間問題を具体的に解ける。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
