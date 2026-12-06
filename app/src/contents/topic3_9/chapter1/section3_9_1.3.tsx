import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ZeroDivisorsAndDomains() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                整数では「<InlineMath math="ab = 0" /> ならば <InlineMath math="a = 0" /> または <InlineMath math="b = 0" />」が成り立ちますが、<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> では <InlineMath math="\bar{2}\,\bar{3} = \bar{0}" /> となります。この節では、この現象を零因子として定式化し、零因子をもたない可換環である整域を導入します。整域は、整数のように消去法則が使える環です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">零因子と冪零元</h2>

            <p className="leading-relaxed">
                <InlineMath math="0" /> でない 2 つの元の積が <InlineMath math="0" /> になるとき、それらの元を零因子と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (零因子)">
                <p>環 <InlineMath math="R" /> の元 <InlineMath math="a \neq 0" /> について、<InlineMath math="ab = 0" /> となる <InlineMath math="b \neq 0" /> が存在するとき <InlineMath math="a" /> を<b>左零因子</b>、<InlineMath math="ba = 0" /> となる <InlineMath math="b \neq 0" /> が存在するとき<b>右零因子</b>という。左または右零因子であるものを<b>零因子</b>（zero divisor）という。可換環では左右の区別はない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (零因子の例)">
                <p><InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> では <InlineMath math="\bar{2}\,\bar{3} = \bar{0}" />、<InlineMath math="\bar{4}\,\bar{3} = \bar{0}" /> なので、<InlineMath math="\bar{2}, \bar{3}, \bar{4}" /> は零因子である。<InlineMath math="\bar{1}, \bar{5}" /> は零因子でない（<InlineMath math="\bar{5}\bar{b} = \bar{0}" /> なら <InlineMath math="\bar{b} = \bar{5}\,\bar{5}\bar{b} = \bar{0}" />）。</p>
                <p className="mt-2"><InlineMath math="M_2(\mathbb{R})" /> では</p>
                <BlockMath math="\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}" />
                <p>なので、どちらの行列も零因子である。一般に、行列式が <InlineMath math="0" /> の零でない行列は零因子である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の零因子は、最大公約数で完全に判定できます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.3-1 (<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の零因子)</span>}>
                <p><InlineMath math="n \geq 2" /> とし、<InlineMath math="\bar{a} \neq \bar{0}" /> を <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の元とする。<InlineMath math="\bar{a}" /> が零因子であるための必要十分条件は <InlineMath math="\gcd(a, n) > 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \gcd(a, n) > 1" /> とすると、<InlineMath math="b = n/d" /> は <InlineMath math="0 < b < n" /> なので <InlineMath math="\bar{b} \neq \bar{0}" /> であり、<InlineMath math="ab = (a/d)n" /> は <InlineMath math="n" /> の倍数である。よって <InlineMath math="\bar{a}\bar{b} = \bar{0}" /> で、<InlineMath math="\bar{a}" /> は零因子である。</p>
                <p className="mt-2">逆に <InlineMath math="\gcd(a, n) = 1" /> とし、<InlineMath math="\bar{a}\bar{b} = \bar{0}" /> とする。<InlineMath math="n \mid ab" /> かつ <InlineMath math="n" /> と <InlineMath math="a" /> は互いに素なので、<InlineMath math="n \mid b" />（2-7 整数論I のユークリッドの補題）、すなわち <InlineMath math="\bar{b} = \bar{0}" /> である。よって <InlineMath math="\bar{a}" /> は零因子でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この判定法を使うと、零因子を一度に列挙できます。
            </p>

            <ContentBox type="example" title={<span>Example 1.3-2 (<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の零因子)</span>}>
                <p><InlineMath math="1 \leq a \leq 11" /> のうち <InlineMath math="\gcd(a, 12) > 1" /> となるのは <InlineMath math="a = 2, 3, 4, 6, 8, 9, 10" /> である。よって <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の零因子は <InlineMath math="\bar{2}, \bar{3}, \bar{4}, \bar{6}, \bar{8}, \bar{9}, \overline{10}" /> の 7 個である。たとえば <InlineMath math="\bar{9}\,\bar{4} = \overline{36} = \bar{0}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                零因子の中でも、自分自身を何回か掛けると <InlineMath math="0" /> になる元は特に重要です。
            </p>

            <ContentBox type="definition" title="Definition 1.3-2 (冪零元)">
                <p>環 <InlineMath math="R" /> の元 <InlineMath math="a" /> について、<InlineMath math="a^n = 0" /> となる正の整数 <InlineMath math="n" /> が存在するとき、<InlineMath math="a" /> を<b>冪零元</b>（nilpotent element）という。<InlineMath math="a \neq 0" /> が冪零で <InlineMath math="n" /> が最小なら <InlineMath math="a \cdot a^{n-1} = 0" />、<InlineMath math="a^{n-1} \neq 0" /> なので、<InlineMath math="0" /> でない冪零元は零因子である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (冪零元の例)">
                <p><InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> で <InlineMath math="\bar{2}^3 = \bar{0}" />、<InlineMath math="\bar{4}^2 = \bar{0}" />、<InlineMath math="\bar{6}^3 = \overline{216} = \bar{0}" /> なので、<InlineMath math="\bar{2}, \bar{4}, \bar{6}" /> は冪零元である。奇数 <InlineMath math="a" /> では <InlineMath math="a^n" /> も奇数なので冪零でない。</p>
                <p className="mt-2">行列 <InlineMath math="N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> は <InlineMath math="N \neq 0" />、<InlineMath math="N^2 = 0" /> を満たし、<InlineMath math="M_2(\mathbb{R})" /> の冪零元である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整域</h2>

            <p className="leading-relaxed">
                零因子をもたない可換環は、整数と同じように扱える重要なクラスです。
            </p>

            <ContentBox type="definition" title="Definition 1.3-3 (整域)">
                <p>可換環 <InlineMath math="R" /> が <InlineMath math="1 \neq 0" /> を満たし、零因子をもたないとき、すなわち</p>
                <BlockMath math="ab = 0 \implies a = 0 \ \text{または}\ b = 0" />
                <p>が成り立つとき、<InlineMath math="R" /> を<b>整域</b>（integral domain）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (整域とそうでない環)">
                <p><InlineMath math="\mathbb{Z}" /> と <InlineMath math="\mathbb{Q}" /> は整域である。<InlineMath math="\mathbb{Z}[i]" /> は <InlineMath math="\mathbb{C}" /> の部分環で、<InlineMath math="\mathbb{C}" /> では <InlineMath math="0" /> でない数の積は <InlineMath math="0" /> でないから整域である。Proposition 1.3-1 より <InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> は零因子をもたず整域である。</p>
                <p className="mt-2">一方、<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> は零因子 <InlineMath math="\bar{2}" /> をもち、<InlineMath math="\mathbb{Z} \times \mathbb{Z}" /> では <InlineMath math="(1, 0)(0, 1) = (0, 0)" /> なので、どちらも整域でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                整域の最も便利な性質は、<InlineMath math="0" /> でない元で両辺を「割る」ことができる消去法則です。実はこれは整域の特徴づけになっています。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (消去法則)">
                <p><InlineMath math="1 \neq 0" /> を満たす可換環 <InlineMath math="R" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="R" /> は整域である。</p>
                <p className="mt-2">(2) <InlineMath math="a \neq 0" /> かつ <InlineMath math="ab = ac" /> ならば <InlineMath math="b = c" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="ab = ac" /> なら <InlineMath math="a(b - c) = 0" /> である。<InlineMath math="a \neq 0" /> で <InlineMath math="R" /> は整域なので <InlineMath math="b - c = 0" />、すなわち <InlineMath math="b = c" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="ab = 0" />、<InlineMath math="a \neq 0" /> とする。<InlineMath math="ab = a0" /> なので (2) より <InlineMath math="b = 0" /> である。よって零因子は存在しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                零因子があると、消去法則は実際に破れます。
            </p>

            <ContentBox type="example" title="Example 1.3-5 (消去法則が成り立たない例)">
                <p><InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> では <InlineMath math="\bar{2}\,\bar{1} = \bar{2}" />、<InlineMath math="\bar{2}\,\bar{4} = \bar{8} = \bar{2}" /> なので <InlineMath math="\bar{2}\,\bar{1} = \bar{2}\,\bar{4}" /> だが、<InlineMath math="\bar{1} \neq \bar{4}" /> である。両辺の差 <InlineMath math="\bar{2}(\bar{1} - \bar{4}) = \bar{2}\,\bar{3} = \bar{0}" /> は、零因子の関係 <InlineMath math="\bar{2}\,\bar{3} = \bar{0}" /> そのものである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                整域の例を作る方法と、剰余類環が整域になる条件を述べておきます。
            </p>

            <ContentBox type="remark" title="整域の例の作り方">
                <p>体（§1.4）の部分環は整域です。体では <InlineMath math="0" /> でない元が逆元をもつので零因子がなく、部分環にもその性質が引き継がれるからです。<InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Z}[i]" />、<InlineMath math="\mathbb{Z}[\sqrt{d}]" /> はいずれも <InlineMath math="\mathbb{C}" /> の部分環として整域になります。また Proposition 1.3-1 より、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" />（<InlineMath math="n \geq 2" />）が整域であるのは <InlineMath math="n" /> が素数のときに限ります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="0" /> でない元 <InlineMath math="a" /> で、<InlineMath math="ab = 0" /> となる <InlineMath math="b \neq 0" /> があるものを零因子という。</li>
                    <li><InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の <InlineMath math="\bar{a} \neq \bar{0}" /> が零因子であることと <InlineMath math="\gcd(a, n) > 1" /> は同値である。</li>
                    <li><InlineMath math="a^n = 0" /> となる元を冪零元といい、<InlineMath math="0" /> でない冪零元は零因子である。</li>
                    <li>整域は <InlineMath math="1 \neq 0" /> で零因子のない可換環であり、消去法則が成り立つことと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
