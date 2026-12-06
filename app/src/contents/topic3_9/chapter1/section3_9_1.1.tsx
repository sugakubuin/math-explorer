import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RingDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                整数の全体 <InlineMath math="\mathbb{Z}" /> では、足し算・引き算・掛け算が自由にでき、それらの間に分配法則が成り立ちます。群論では演算が 1 つの代数系を扱いましたが、この科目では和と積の 2 つの演算をもつ代数系である「環」を学びます。この節では環の公理を述べ、公理から直ちに従う基本性質と、部分環の概念を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">環の公理</h2>

            <p className="leading-relaxed">
                環は、加法についてはアーベル群（2-8 群論I）であり、乗法については結合律と単位元をもつ集合で、2 つの演算が分配法則で結びついているものです。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (環)">
                <p>集合 <InlineMath math="R" /> に 2 つの二項演算、加法 <InlineMath math="+" /> と乗法 <InlineMath math="\cdot" /> が与えられ、次を満たすとき、<InlineMath math="(R, +, \cdot)" /> を<b>環</b>（ring）という。</p>
                <p className="mt-2">(1) <InlineMath math="(R, +)" /> はアーベル群である。その単位元を <InlineMath math="0" />（零元）、<InlineMath math="a" /> の逆元を <InlineMath math="-a" /> と書く。</p>
                <p className="mt-2">(2) 乗法は結合律 <InlineMath math="(ab)c = a(bc)" /> を満たし、単位元 <InlineMath math="1" /> をもつ。すなわち、すべての <InlineMath math="a \in R" /> について <InlineMath math="1a = a1 = a" /> である。</p>
                <p className="mt-2">(3) 分配法則 <InlineMath math="a(b + c) = ab + ac" />、<InlineMath math="(a + b)c = ac + bc" /> が成り立つ。</p>
                <p className="mt-2">積 <InlineMath math="a \cdot b" /> は <InlineMath math="ab" /> と略記する。乗法の単位元 <InlineMath math="1" /> を<b>単位元</b>（identity、乗法単位元）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (整数環と剰余類環)">
                <p>整数全体 <InlineMath math="\mathbb{Z}" /> は通常の和と積で環である。加法についてアーベル群であり、積の結合律、<InlineMath math="1" /> が単位元であること、分配法則は整数の計算規則そのものである。同様に <InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{R}" />、<InlineMath math="\mathbb{C}" /> も環である。</p>
                <p className="mt-2">正の整数 <InlineMath math="n" /> について、<InlineMath math="n" /> を法とする剰余類全体 <InlineMath math="\mathbb{Z}/n\mathbb{Z} = \{\bar{0}, \bar{1}, \ldots, \overline{n - 1}\}" /> は <InlineMath math="\bar{a} + \bar{b} = \overline{a + b}" />、<InlineMath math="\bar{a}\,\bar{b} = \overline{ab}" /> で環になる（演算が定まることは Proposition 1.2-1 で示す）。各公理は代表元の整数の計算規則から従い、零元は <InlineMath math="\bar{0}" />、単位元は <InlineMath math="\bar{1}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                環の定義では乗法の可換性を仮定していません。積の順序によらない環には、特別な名前が付いています。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (可換環)">
                <p>環 <InlineMath math="R" /> のすべての元 <InlineMath math="a, b" /> について</p>
                <BlockMath math="ab = ba" />
                <p>が成り立つとき、<InlineMath math="R" /> を<b>可換環</b>（commutative ring）という。可換でない環を<b>非可換環</b>（noncommutative ring）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (行列環は非可換)">
                <p><InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> は可換環である。一方、<InlineMath math="2 \times 2" /> 実行列全体 <InlineMath math="M_2(\mathbb{R})" /> は行列の和と積で環になる（単位元は単位行列 <InlineMath math="I" />）が、</p>
                <BlockMath math="A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}" />
                <p>とおくと</p>
                <BlockMath math="AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \quad BA = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}" />
                <p>となり <InlineMath math="AB \neq BA" /> である。よって <InlineMath math="M_2(\mathbb{R})" /> は非可換環である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                文献によっては、環の定義に乗法の単位元を含めないことがあります。本コースの約束を確認しておきます。
            </p>

            <ContentBox type="remark" title="単位元をもたない環について">
                <p>乗法の単位元を仮定しない代数系を rng（擬環）と呼ぶことがあります。たとえば偶数全体 <InlineMath math="2\mathbb{Z}" /> は和と積で閉じていますが、単位元をもちません。本コースでは、環は常に単位元 <InlineMath math="1" /> をもつものとし、環の間の準同型も <InlineMath math="1" /> を <InlineMath math="1" /> に送るものとします（§2.4）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">環の基本性質と部分環</h2>

            <p className="leading-relaxed">
                環の公理から、整数でおなじみの符号の規則が導かれます。分配法則が加法と乗法を結びつける唯一の公理なので、証明では分配法則が中心的な役割を果たします。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (零元と符号の規則)">
                <p>環 <InlineMath math="R" /> の任意の元 <InlineMath math="a, b" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="0a = a0 = 0" /></p>
                <p className="mt-2">(2) <InlineMath math="(-a)b = a(-b) = -(ab)" /></p>
                <p className="mt-2">(3) <InlineMath math="(-a)(-b) = ab" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 分配法則より <InlineMath math="0a = (0 + 0)a = 0a + 0a" /> である。両辺に加法の逆元 <InlineMath math="-(0a)" /> を加えると <InlineMath math="0 = 0a" /> を得る。<InlineMath math="a0 = 0" /> も同様である。</p>
                <p className="mt-2">(2) (1) と分配法則より <InlineMath math="ab + (-a)b = (a + (-a))b = 0b = 0" /> である。加法の逆元は一意なので <InlineMath math="(-a)b = -(ab)" /> である。<InlineMath math="a(-b) = -(ab)" /> も同様である。</p>
                <p className="mt-2">(3) (2) を 2 回使うと <InlineMath math="(-a)(-b) = -(a(-b)) = -(-(ab)) = ab" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な環で符号の規則を確かめてみます。
            </p>

            <ContentBox type="example" title={<span>Example 1.1-3 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> での符号の規則)</span>}>
                <p><InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> では <InlineMath math="-\bar{2} = \bar{4}" />、<InlineMath math="-\bar{3} = \bar{3}" /> である。Proposition 1.1-1 (3) より <InlineMath math="(-\bar{2})(-\bar{3}) = \bar{2}\,\bar{3} = \bar{6} = \bar{0}" /> となるはずであり、実際 <InlineMath math="\bar{4}\,\bar{3} = \overline{12} = \bar{0}" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義では <InlineMath math="1 \neq 0" /> を仮定していません。<InlineMath math="1 = 0" /> となる環は、次のように 1 つしかありません。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (零環)">
                <p>環 <InlineMath math="R" /> で <InlineMath math="1 = 0" /> ならば、<InlineMath math="R = \{0\}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="a \in R" /> について、Proposition 1.1-1 (1) より <InlineMath math="a = a1 = a0 = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、1 点集合は環の構造をもちます。
            </p>

            <ContentBox type="example" title="Example 1.1-4 (零環)">
                <p>1 点集合 <InlineMath math="\{0\}" /> に <InlineMath math="0 + 0 = 0" />、<InlineMath math="0 \cdot 0 = 0" /> と演算を定めると、公理はすべて自明に成り立ち、単位元は <InlineMath math="1 = 0" /> である。これを<b>零環</b>（zero ring）という。零環は多くの定理で除外すべき例外となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                群に部分群があるように、環にも部分環があります。本コースでは単位元を共有することを要求します。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (部分環)">
                <p>環 <InlineMath math="R" /> の部分集合 <InlineMath math="S" /> が次を満たすとき、<InlineMath math="S" /> を <InlineMath math="R" /> の<b>部分環</b>（subring）という。</p>
                <p className="mt-2">(1) <InlineMath math="S" /> は加法について <InlineMath math="R" /> の部分群である。</p>
                <p className="mt-2">(2) <InlineMath math="a, b \in S" /> ならば <InlineMath math="ab \in S" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="1 \in S" /> である。</p>
                <p className="mt-2">このとき <InlineMath math="S" /> は <InlineMath math="R" /> の演算を制限して環になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (部分環とそうでない例)">
                <p><InlineMath math="\mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}" /> はそれぞれ部分環である。<b>ガウス整数環</b> <InlineMath math="\mathbb{Z}[i] = \{a + bi \mid a, b \in \mathbb{Z}\}" /> は <InlineMath math="\mathbb{C}" /> の部分環である。実際、差は明らかに <InlineMath math="\mathbb{Z}[i]" /> に入り、積は</p>
                <BlockMath math="(a + bi)(c + di) = (ac - bd) + (ad + bc)i" />
                <p>で係数は整数であり、<InlineMath math="1 = 1 + 0i \in \mathbb{Z}[i]" /> である。</p>
                <p className="mt-2">一方、偶数全体 <InlineMath math="2\mathbb{Z}" /> は加法部分群で積について閉じているが、<InlineMath math="1 \notin 2\mathbb{Z}" /> なので <InlineMath math="\mathbb{Z}" /> の部分環ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>環は加法についてアーベル群、乗法について結合律と単位元をもち、分配法則を満たす。</li>
                    <li>積が可換な環を可換環という。行列環 <InlineMath math="M_2(\mathbb{R})" /> は非可換環である。</li>
                    <li><InlineMath math="0a = 0" />、<InlineMath math="(-a)b = -(ab)" /> などの符号の規則は分配法則から従う。</li>
                    <li><InlineMath math="1 = 0" /> となる環は零環 <InlineMath math="\{0\}" /> に限る。</li>
                    <li>部分環は和・差・積で閉じ、<InlineMath math="1" /> を含む部分集合である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
