import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function QuotientRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> は、整数を <InlineMath math="n" /> の倍数の違いを無視して考えた環でした。この構成は、一般の環とその両側イデアルに対して行うことができます。この節では剰余環を構成し、多項式環の剰余環を中心に、剰余環での計算に慣れます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余環の構成</h2>

            <p className="leading-relaxed">
                両側イデアル <InlineMath math="I" /> は加法群 <InlineMath math="R" /> の部分群なので、剰余群 <InlineMath math="R/I" />（2-8 群論I）が定まり、その元は剰余類 <InlineMath math="a + I" /> です。問題は積が定まるかどうかで、ここでイデアルの条件が使われます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (剰余類の積の well-definedness)">
                <p>環 <InlineMath math="R" /> の両側イデアル <InlineMath math="I" /> について、<InlineMath math="a + I = a' + I" />、<InlineMath math="b + I = b' + I" /> ならば <InlineMath math="ab + I = a'b' + I" /> である。したがって</p>
                <BlockMath math="(a + I)(b + I) = ab + I" />
                <p>は代表元の取り方によらずに定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a' = a + i" />、<InlineMath math="b' = b + j" />（<InlineMath math="i, j \in I" />）と書ける。</p>
                <BlockMath math="a'b' - ab = aj + ib + ij" />
                <p>であり、<InlineMath math="I" /> は左イデアルなので <InlineMath math="aj, ij \in I" />、右イデアルなので <InlineMath math="ib \in I" /> である。よって <InlineMath math="a'b' - ab \in I" />、すなわち <InlineMath math="a'b' + I = ab + I" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                和はすでに剰余群として定まっているので、剰余類全体に環の構造が入ります。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (剰余環)">
                <p>環 <InlineMath math="R" /> の両側イデアル <InlineMath math="I" /> について、剰余類全体 <InlineMath math="R/I = \{a + I \mid a \in R\}" /> に</p>
                <BlockMath math="\begin{aligned} (a + I) + (b + I) &= (a + b) + I \\ (a + I)(b + I) &= ab + I \end{aligned}" />
                <p>と演算を定めると、環になる（各公理は <InlineMath math="R" /> の公理から代表元ごとに従う）。これを <InlineMath math="R" /> の <InlineMath math="I" /> による<b>剰余環</b>（quotient ring、商環、factor ring）という。零元は <InlineMath math="0 + I = I" />、単位元は <InlineMath math="1 + I" /> である。写像 <InlineMath math="\pi : R \to R/I" />、<InlineMath math="a \mapsto a + I" /> を<b>自然な射影</b>（canonical projection）という。<InlineMath math="a + I" /> を <InlineMath math="\bar{a}" /> と略記することが多い。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.3-1 (<InlineMath math="\mathbb{R}[x]/(x^2 + 1)" />)</span>}>
                <p><InlineMath math="I = (x^2 + 1) \subset \mathbb{R}[x]" /> とする。多項式 <InlineMath math="f" /> を <InlineMath math="x^2 + 1" /> で割って <InlineMath math="f = q(x^2 + 1) + a + bx" /> とすると <InlineMath math="\bar{f} = \overline{a + bx}" /> なので、<InlineMath math="R/I" /> の元は <InlineMath math="\overline{a + bx}" />（<InlineMath math="a, b \in \mathbb{R}" />）と表される。<InlineMath math="\bar{x}^2 = \overline{-1}" /> なので、</p>
                <BlockMath math="\begin{aligned} \overline{(a + bx)}\,\overline{(c + dx)} &= \overline{ac + (ad + bc)x + bdx^2} \\ &= \overline{(ac - bd) + (ad + bc)x} \end{aligned}" />
                <p>となる。これは複素数の積 <InlineMath math="(a + bi)(c + di)" /> と同じ形である。§2.4 で <InlineMath math="\mathbb{R}[x]/(x^2 + 1) \cong \mathbb{C}" /> を示す。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.3-2 (<InlineMath math="\mathbb{Z}[i]/(2)" />)</span>}>
                <p><InlineMath math="I = (2) = 2\mathbb{Z}[i] = \{2a + 2bi\}" /> とする。<InlineMath math="a + bi + I" /> は <InlineMath math="a, b" /> の偶奇だけで決まるので、<InlineMath math="\mathbb{Z}[i]/(2) = \{\bar{0}, \bar{1}, \bar{i}, \overline{1 + i}\}" /> の 4 個の元からなる。</p>
                <BlockMath math="(1 + i)^2 = 2i \in I" />
                <p>なので <InlineMath math="\overline{1 + i}^{\,2} = \bar{0}" /> となり、<InlineMath math="\overline{1 + i}" /> は冪零元である。また <InlineMath math="\bar{i}^2 = \overline{-1} = \bar{1}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余環での計算</h2>

            <p className="leading-relaxed">
                剰余環の基本的な性質を確認します。剰余環が零環になるのは、イデアルが全体のときだけです。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (剰余環の基本性質)">
                <p>環 <InlineMath math="R" /> の両側イデアル <InlineMath math="I" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="R" /> が可換ならば <InlineMath math="R/I" /> も可換である。</p>
                <p className="mt-2">(2) <InlineMath math="R/I" /> が零環であることと <InlineMath math="I = R" /> は同値である。</p>
                <p className="mt-2">(3) <InlineMath math="\bar{a} = \bar{0}" /> であることと <InlineMath math="a \in I" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\bar{a}\bar{b} = \overline{ab} = \overline{ba} = \bar{b}\bar{a}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="a + I = 0 + I" /> は <InlineMath math="a - 0 \in I" /> と同値である（剰余類が等しい条件）。</p>
                <p className="mt-2">(2) Proposition 1.1-2 より、<InlineMath math="R/I" /> が零環であることは <InlineMath math="\bar{1} = \bar{0}" /> と同値であり、(3) よりこれは <InlineMath math="1 \in I" /> と同値である。Proposition 2.1-2 よりこれは <InlineMath math="I = R" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                剰余環では、生成元を <InlineMath math="0" /> とおいた関係式を使って計算します。逆元を求める例を見ます。
            </p>

            <ContentBox type="example" title={<span>Example 2.3-3 (<InlineMath math="\mathbb{Q}[x]/(x^2 - 2)" /> での逆元)</span>}>
                <p><InlineMath math="\mathbb{Q}[x]/(x^2 - 2)" /> では <InlineMath math="\bar{x}^2 = \bar{2}" /> である。</p>
                <BlockMath math="(1 + \bar{x})(\bar{x} - 1) = \bar{x}^2 - 1 = \bar{2} - \bar{1} = \bar{1}" />
                <p>なので、<InlineMath math="1 + \bar{x}" /> は単元でその逆元は <InlineMath math="\bar{x} - 1" /> である。これは実数での等式 <InlineMath math="1/(1 + \sqrt{2}) = \sqrt{2} - 1" /> に対応している。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.3-4 (<InlineMath math="\mathbb{R}[x]/(x^2)" /> の冪零元)</span>}>
                <p><InlineMath math="\mathbb{R}[x]/(x^2)" /> の元は <InlineMath math="\overline{a + bx}" /> と表され、<InlineMath math="\bar{x}^2 = \bar{0}" /> なので <InlineMath math="\bar{x}" /> は <InlineMath math="0" /> でない冪零元である。積は</p>
                <BlockMath math="\overline{(a + bx)}\,\overline{(c + dx)} = \overline{ac + (ad + bc)x}" />
                <p>となる。この環は双対数の環と呼ばれ、<InlineMath math="\bar{x}" /> を「2 乗すると無視できる微小量」とみなすと、<InlineMath math="f(a + \bar{x}) = f(a) + f'(a)\bar{x}" /> のように微分の計算に使える。</p>
            </ContentBox>

            <p className="leading-relaxed">
                剰余環の考え方を、群論との対応とともに整理します。
            </p>

            <ContentBox type="remark" title="剰余環は関係式を課す操作">
                <p>剰余環 <InlineMath math="R/I" /> では、<InlineMath math="I" /> の元がすべて <InlineMath math="0" /> とみなされます。たとえば <InlineMath math="\mathbb{R}[x]/(x^2 + 1)" /> は「<InlineMath math="x^2 + 1 = 0" /> という関係式を課した多項式の世界」です。群の剰余群では正規部分群で割りましたが（2-8 群論I）、環では両側イデアルが正規部分群の役割を果たします。積が well-defined になるために両側イデアルの条件がちょうど必要であったことに注意してください。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>両側イデアル <InlineMath math="I" /> について、剰余類の積 <InlineMath math="(a + I)(b + I) = ab + I" /> は well-defined である。</li>
                    <li>剰余類全体は剰余環 <InlineMath math="R/I" /> をなし、自然な射影 <InlineMath math="\pi : R \to R/I" /> が定まる。</li>
                    <li><InlineMath math="R/I" /> で <InlineMath math="\bar{a} = 0" /> は <InlineMath math="a \in I" /> と同値であり、<InlineMath math="R/I" /> が零環であることは <InlineMath math="I = R" /> と同値である。</li>
                    <li><InlineMath math="\mathbb{R}[x]/(x^2 + 1)" />、<InlineMath math="\mathbb{Q}[x]/(x^2 - 2)" /> などでは、関係式を使って積や逆元を計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
