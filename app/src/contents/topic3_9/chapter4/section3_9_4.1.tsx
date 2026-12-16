import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PolynomialRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                これまで多項式環 <InlineMath math="R[x]" /> を直観的に使ってきましたが、「文字 <InlineMath math="x" />」とは何かを曖昧にしたままでした。この節では、多項式を係数の列として定義し直し、多項式環を厳密に構成します。そのうえで、次数の性質、整域性の継承、多項式の割り算（除法の原理）を示します。以下、<InlineMath math="R" /> は可換環とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式環の構成</h2>

            <p className="leading-relaxed">
                多項式 <InlineMath math="a_0 + a_1 x + \cdots + a_n x^n" /> は、係数の列 <InlineMath math="(a_0, a_1, \ldots, a_n, 0, 0, \ldots)" /> で決まります。そこで、列そのものを多項式と定義します。
            </p>

            <ContentBox type="definition" title={<span>Definition 4.1-1 (多項式環 <InlineMath math="R[x]" />)</span>}>
                <p>可換環 <InlineMath math="R" /> の元の列 <InlineMath math="(a_0, a_1, a_2, \ldots)" /> で、有限個を除いて <InlineMath math="0" /> であるもの全体を <InlineMath math="R[x]" /> と書く。和と積を</p>
                <BlockMath math="\begin{aligned} (a_i) + (b_i) &= (a_i + b_i) \\ (a_i)(b_i) &= (c_k), \quad c_k = \sum_{i + j = k} a_i b_j \end{aligned}" />
                <p>で定める（積を畳み込みという）。<InlineMath math="x = (0, 1, 0, 0, \ldots)" /> とおき、<InlineMath math="a \in R" /> を <InlineMath math="(a, 0, 0, \ldots)" /> と同一視すると、<InlineMath math="(a_0, \ldots, a_n, 0, \ldots) = a_0 + a_1 x + \cdots + a_n x^n" /> となる。<InlineMath math="R[x]" /> を <InlineMath math="R" /> 上の（1 変数）<b>多項式環</b>（polynomial ring）、その元を<b>多項式</b>、<InlineMath math="a_i" /> を係数という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (畳み込みによる積)">
                <p><InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="f = 1 + 2x" />、<InlineMath math="g = 3 - x + x^2" /> とする。係数列は <InlineMath math="(1, 2)" /> と <InlineMath math="(3, -1, 1)" /> なので、</p>
                <BlockMath math="\begin{aligned} c_0 &= 1 \cdot 3 = 3, \quad c_1 = 1 \cdot (-1) + 2 \cdot 3 = 5 \\ c_2 &= 1 \cdot 1 + 2 \cdot (-1) = -1, \quad c_3 = 2 \cdot 1 = 2 \end{aligned}" />
                <p>であり、<InlineMath math="fg = 3 + 5x - x^2 + 2x^3" /> となる。これは Example 1.2-3 の展開と一致する。また <InlineMath math="x \cdot x" /> の係数列は <InlineMath math="(0, 0, 1, 0, \ldots)" /> で、<InlineMath math="x^2" /> を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この定義で、<InlineMath math="R[x]" /> が環になることを確かめます。加法は成分ごとの和なので、確かめることはほとんどありません。手間がかかるのは、畳み込みで定めた積の結合法則と分配法則です。これらは、係数の添字の和をどのように分けるかを数え直すことで示せます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (多項式環は可換環)">
                <p><InlineMath math="R[x]" /> は Definition 4.1-1 の演算で可換環になり、写像 <InlineMath math="a \mapsto (a, 0, 0, \ldots)" /> によって <InlineMath math="R" /> は <InlineMath math="R[x]" /> の部分環とみなせる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限個を除いて <InlineMath math="0" /> の列の和と積は、再び有限個を除いて <InlineMath math="0" /> である（<InlineMath math="a_i = 0" />（<InlineMath math="i > m" />）、<InlineMath math="b_j = 0" />（<InlineMath math="j > n" />）なら <InlineMath math="c_k = 0" />（<InlineMath math="k > m + n" />））。加法群であることは成分ごとの和なので明らかである。積の可換性は <InlineMath math="\displaystyle \sum_{i+j=k} a_i b_j = \sum_{j+i=k} b_j a_i" /> から従う。結合律は、両辺の第 <InlineMath math="l" /> 成分がともに</p>
                <BlockMath math="\sum_{i + j + k = l} a_i b_j c_k" />
                <p>に等しいことから従う。分配法則は和の成分ごとの計算から従い、単位元は <InlineMath math="(1, 0, 0, \ldots)" /> である。<InlineMath math="a \mapsto (a, 0, \ldots)" /> は単射な環準同型なので、<InlineMath math="R" /> を部分環とみなせる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                多項式の大きさを測るのが次数です。整数の割り算で余りが割る数より小さくなるように、多項式の割り算では余りの次数が割る式の次数より小さくなります。その意味で、次数は整数の絶対値と同じ役割を果たします。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (次数・最高次係数・モニック)">
                <p><InlineMath math="f = a_0 + a_1 x + \cdots + a_n x^n \in R[x]" /> で <InlineMath math="a_n \neq 0" /> のとき、<InlineMath math="n" /> を <InlineMath math="f" /> の<b>次数</b>（degree）といい <InlineMath math="\deg f" /> と書く。<InlineMath math="a_n" /> を<b>最高次係数</b>（leading coefficient）といい、<InlineMath math="a_n = 1" /> のとき <InlineMath math="f" /> を<b>モニック</b>（monic）という。零多項式の次数は <InlineMath math="-\infty" /> と約束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (次数の例)">
                <p><InlineMath math="f = 3 + 5x - x^2 + 2x^3 \in \mathbb{Z}[x]" /> は次数 3、最高次係数 2 であり、モニックでない。<InlineMath math="x^2 - 2" /> はモニックで次数 2 である。<InlineMath math="0" /> でない定数は次数 0 である。零多項式の次数を <InlineMath math="-\infty" /> とするのは、<InlineMath math="-\infty + n = -\infty" /> と約束すると、次の次数の公式が零多項式を含めて成り立つからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次数と整域性・割り算</h2>

            <p className="leading-relaxed">
                積の最高次の係数は、最高次係数どうしの積です。係数環が整域なら、これは <InlineMath math="0" /> になりません。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (整域上の多項式環)">
                <p><InlineMath math="R" /> を整域とする。<InlineMath math="f, g \in R[x]" /> について次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\deg(fg) = \deg f + \deg g" /></p>
                <p className="mt-2">(2) <InlineMath math="R[x]" /> は整域である。</p>
                <p className="mt-2">(3) <InlineMath math="R[x]^\times = R^\times" />、すなわち単元は単元の定数に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) どちらかが零多項式なら両辺は <InlineMath math="-\infty" /> である。<InlineMath math="\deg f = m" />、<InlineMath math="\deg g = n" />、最高次係数を <InlineMath math="a_m, b_n" /> とすると、<InlineMath math="fg" /> の <InlineMath math="x^{m+n}" /> の係数は <InlineMath math="a_m b_n" /> で、それより高い次数の係数は <InlineMath math="0" /> である。<InlineMath math="R" /> は整域なので <InlineMath math="a_m b_n \neq 0" /> であり、<InlineMath math="\deg(fg) = m + n" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f, g \neq 0" /> なら (1) より <InlineMath math="\deg(fg) \geq 0" /> で <InlineMath math="fg \neq 0" /> である。<InlineMath math="R[x]" /> は可換で <InlineMath math="1 \neq 0" /> なので整域である。</p>
                <p className="mt-2">(3) <InlineMath math="fg = 1" /> なら (1) より <InlineMath math="\deg f + \deg g = 0" /> なので <InlineMath math="\deg f = \deg g = 0" /> であり、<InlineMath math="f, g" /> は <InlineMath math="R" /> の元で <InlineMath math="fg = 1" /> を満たす。よって <InlineMath math="f \in R^\times" /> である。逆は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                係数環が整域でないと、この定理はすべて崩れます。
            </p>

            <ContentBox type="example" title={<span>Example 4.1-3 (<InlineMath math="(\mathbb{Z}/4\mathbb{Z})[x]" /> の単元)</span>}>
                <p><InlineMath math="(\mathbb{Z}/4\mathbb{Z})[x]" /> で</p>
                <BlockMath math="(1 + 2x)^2 = 1 + 4x + 4x^2 = 1" />
                <p>である（係数は法 4）。よって次数 1 の多項式 <InlineMath math="1 + 2x" /> は単元であり、<InlineMath math="\deg((1 + 2x)^2) = 0 \neq 2" /> となる。また <InlineMath math="(2x)(2x) = 0" /> なので、<InlineMath math="(\mathbb{Z}/4\mathbb{Z})[x]" /> は整域でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                整数の割り算と同様に、多項式の割り算ができます。ただし、割る多項式の最高次係数が単元である必要があります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (除法の原理)">
                <p>可換環 <InlineMath math="R" /> 上の多項式 <InlineMath math="g \neq 0" /> の最高次係数が単元であるとする。任意の <InlineMath math="f \in R[x]" /> について</p>
                <BlockMath math="f = qg + r, \quad \deg r < \deg g" />
                <p>を満たす <InlineMath math="q, r \in R[x]" /> がただ 1 組存在する。<InlineMath math="q" /> を商、<InlineMath math="r" /> を余りという。特に <InlineMath math="R" /> が体なら、<InlineMath math="0" /> でない任意の <InlineMath math="g" /> で割ることができる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\deg g = n" />、最高次係数を <InlineMath math="u \in R^\times" /> とする。</p>
                <p className="mt-2"><b>存在。</b><InlineMath math="\deg f" /> についての帰納法で示す。<InlineMath math="\deg f < n" /> なら <InlineMath math="q = 0" />、<InlineMath math="r = f" /> とすればよい。<InlineMath math="\deg f = m \geq n" />、最高次係数を <InlineMath math="a" /> とし、</p>
                <BlockMath math="f_1 = f - a u^{-1} x^{m-n} g" />
                <p>とおく。<InlineMath math="a u^{-1} x^{m-n} g" /> の最高次の項は <InlineMath math="a x^m" /> なので <InlineMath math="\deg f_1 < m" /> である。帰納法の仮定より <InlineMath math="f_1 = q_1 g + r" />、<InlineMath math="\deg r < n" /> と書け、<InlineMath math="f = (q_1 + au^{-1}x^{m-n})g + r" /> となる。</p>
                <p className="mt-2"><b>一意性。</b><InlineMath math="qg + r = q'g + r'" /> なら <InlineMath math="(q - q')g = r' - r" /> である。<InlineMath math="q \neq q'" /> とすると、<InlineMath math="g" /> の最高次係数 <InlineMath math="u" /> は単元で零因子でない（Proposition 1.4-2）ので、左辺の次数は <InlineMath math="\deg(q - q') + n \geq n" /> である。一方、右辺の次数は <InlineMath math="n" /> 未満なので矛盾する。よって <InlineMath math="q = q'" />、<InlineMath math="r = r'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の帰納法は、筆算による割り算の手順そのものです。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (多項式の割り算)">
                <p><InlineMath math="f = x^3 + 2x + 1" /> をモニックな <InlineMath math="g = x^2 + 1" /> で割る。<InlineMath math="f - x g = x^3 + 2x + 1 - x^3 - x = x + 1" /> で、次数が 2 未満になったので</p>
                <BlockMath math="x^3 + 2x + 1 = x(x^2 + 1) + (x + 1)" />
                <p>であり、商は <InlineMath math="x" />、余りは <InlineMath math="x + 1" /> である。係数はすべて整数なので、この割り算は <InlineMath math="\mathbb{Z}[x]" /> の中で行える。一方 <InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="x^2" /> を <InlineMath math="2x" /> で割ることはできない（商の係数が <InlineMath math="1/2" /> になる）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                多項式環と似た構成に、形式的冪級数環があります。
            </p>

            <ContentBox type="remark" title="形式的冪級数環">
                <p>Definition 4.1-1 で「有限個を除いて <InlineMath math="0" />」という条件を外し、すべての列 <InlineMath math="(a_0, a_1, \ldots)" /> に同じ演算を入れたものを<b>形式的冪級数環</b> <InlineMath math="R[[x]]" /> といいます。畳み込みの各成分は有限和なので、収束を考える必要はありません。<InlineMath math="R[[x]]" /> では <InlineMath math="1 - x" /> が逆元 <InlineMath math="1 + x + x^2 + \cdots" /> をもち、一般に定数項が単元である冪級数は単元になります。この点で多項式環とは大きく異なります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多項式は有限個を除いて <InlineMath math="0" /> の係数列であり、積は畳み込みで定める。</li>
                    <li><InlineMath math="R" /> が整域なら <InlineMath math="\deg(fg) = \deg f + \deg g" /> で、<InlineMath math="R[x]" /> は整域、<InlineMath math="R[x]^\times = R^\times" /> である。</li>
                    <li>係数環が整域でないと、次数 1 以上の単元が存在しうる（<InlineMath math="(\mathbb{Z}/4\mathbb{Z})[x]" /> の <InlineMath math="1 + 2x" />）。</li>
                    <li>最高次係数が単元の多項式による割り算 <InlineMath math="f = qg + r" />、<InlineMath math="\deg r < \deg g" /> が一意にできる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
