import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RepresentableFunctors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">hom 関手は、どんな圏にも最初から備わっている <InlineMath math="\mathbf{Set}" /> への関手です。多くの関手は、実は hom 関手と同型になります。そのような関手を調べると、数学の「普遍性」の正体が見えてきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表現可能関手</h2>
            <p className="leading-relaxed">群の元は、<InlineMath math="\mathbb{Z}" /> からの準同型と対応します。このように、関手の値が「ある対象からの射の集合」になる場合を定義します。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (表現可能関手)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathbf{Set}" /> が<b>表現可能（representable）</b>であるとは、対象 <InlineMath math="A" /> と自然同型 <InlineMath math="\alpha \colon \mathrm{Hom}(A, -) \Rightarrow F" /> が存在することをいう。組 <InlineMath math="(A, \alpha)" /> を <InlineMath math="F" /> の<b>表現（representation）</b>、<InlineMath math="A" /> を<b>表現対象（representing object）</b>という。反変関手 <InlineMath math="F \colon \mathcal{C}^{\mathrm{op}} \to \mathbf{Set}" /> については、<InlineMath math="\mathrm{Hom}(-, A) \cong F" /> となるとき表現可能という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (忘却関手の表現)">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbf{Grp}" /> の忘却関手は <InlineMath math="\mathbb{Z}" /> で表現される。準同型 <InlineMath math="f \colon \mathbb{Z} \to G" /> は <InlineMath math="f(1) \in G" /> で決まり、<InlineMath math="f(1)" /> は任意にとれる。</li>
                    <li><InlineMath math="\mathbf{Vect}_k" /> の忘却関手は <InlineMath math="k" /> で表現される。</li>
                    <li><InlineMath math="\mathbf{Top}" /> の忘却関手は1点空間で表現される。</li>
                    <li><InlineMath math="\mathbf{Ring}" /> の忘却関手は多項式環 <InlineMath math="\mathbb{Z}[x]" /> で表現される。</li>
                </ul>
                <p>いずれも、対応 <InlineMath math="f \mapsto f(\text{生成元})" /> が自然であることは、<InlineMath math="(g f)(a) = g(f(a))" /> から従う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (反変の例)">
                <p>べき集合をとる反変関手 <InlineMath math="\mathcal{P}" />（写像は逆像をとる写像に移す）は、2点集合 <InlineMath math="\{0, 1\}" /> で表現される。部分集合 <InlineMath math="S \subset X" /> と特性関数 <InlineMath math="\chi_S" /> が対応し、<InlineMath math="f^{-1}(S)" /> の特性関数は <InlineMath math="\chi_S \circ f" /> だからである。</p>
            </ContentBox>
            <p className="leading-relaxed">すべての関手が表現可能なわけではありません。表現可能関手には、hom 関手がもつ性質が必要です。</p>

            <ContentBox type="example" title="Example 4.1-3 (表現可能でない関手)">
                <p>べき集合をとる共変関手 <InlineMath math="\mathbf{Set} \to \mathbf{Set}" />（写像は像をとる写像に移す）は表現可能でない。1点集合 <InlineMath math="1" /> について <InlineMath math="\mathrm{Hom}(A, 1)" /> はどの <InlineMath math="A" /> でも1元だが、<InlineMath math="1" /> のべき集合は2元である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍元</h2>
            <p className="leading-relaxed">表現 <InlineMath math="\alpha" /> は、実はただ一つの元で決まります。その元に当たるものを定義します。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (普遍元)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathbf{Set}" /> の対象 <InlineMath math="A" /> と元 <InlineMath math="u \in F A" /> の組が<b>普遍元（universal element）</b>であるとは、任意の対象 <InlineMath math="X" /> と元 <InlineMath math="x \in F X" /> に対し、次を満たす射 <InlineMath math="f \colon A \to X" /> がただ1つ存在することをいう。</p>
                <BlockMath math="(F f)(u) = x" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-4 (テンソル積)">
                <p>ベクトル空間 <InlineMath math="V, W" /> に対し、<InlineMath math="F(Z)" /> を双線形写像 <InlineMath math="V \times W \to Z" /> の全体とする。<InlineMath math="f \colon Z \to Z'" /> は <InlineMath math="b \mapsto f b" /> に送る。このとき普遍元は、<b>テンソル積（tensor product）</b> <InlineMath math="V \otimes W" /> と、双線形写像 <InlineMath math="(v, w) \mapsto v \otimes w" /> の組である（3-11 多重線形代数学I）。どの双線形写像も、これを経由する線形写像にただ一通りに表せる。</p>
            </ContentBox>
            <p className="leading-relaxed">表現と普遍元は、同じものの2つの見方です。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (表現と普遍元)">
                <p><InlineMath math="u \in F A" /> に対し、<InlineMath math="\alpha_X(f) = (F f)(u)" /> で定める写像の族 <InlineMath math="\alpha" /> は自然変換 <InlineMath math="\mathrm{Hom}(A, -) \Rightarrow F" /> である。次が成り立つ。</p>
                <p>(1) <InlineMath math="(A, u)" /> が普遍元であることと、<InlineMath math="\alpha" /> が自然同型であることは同値である。</p>
                <p>(2) <InlineMath math="F" /> の表現 <InlineMath math="(A, \beta)" /> に対し、<InlineMath math="u = \beta_A(\mathrm{id}_A)" /> は普遍元である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \colon X \to Y" /> について <InlineMath math="F g(\alpha_X f) = F(g f)(u) = \alpha_Y(g f)" /> なので <InlineMath math="\alpha" /> は自然である。</p>
                <p>(1) 普遍元の条件は、各 <InlineMath math="X" /> で <InlineMath math="\alpha_X \colon \mathrm{Hom}(A, X) \to F X" /> が全単射であることにほかならない。</p>
                <p>(2) <InlineMath math="f \colon A \to X" /> についての <InlineMath math="\beta" /> の自然性を <InlineMath math="\mathrm{id}_A" /> に適用すると <InlineMath math="F f(\beta_A\, \mathrm{id}_A) = \beta_X(f)" /> となる。よって <InlineMath math="u" /> から作った <InlineMath math="\alpha" /> は <InlineMath math="\beta" /> に一致し、(1) により <InlineMath math="u" /> は普遍元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">普遍性で定まる対象は、同型を除いて一意です。この一般的な事実は、次の形でまとめられます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (普遍元の一意性)">
                <p><InlineMath math="(A, u)" /> と <InlineMath math="(A', u')" /> がともに <InlineMath math="F" /> の普遍元ならば、<InlineMath math="(F f)(u) = u'" /> を満たす同型射 <InlineMath math="f \colon A \to A'" /> がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>普遍性により、<InlineMath math="F f(u) = u'" /> となる <InlineMath math="f \colon A \to A'" /> と、<InlineMath math="F g(u') = u" /> となる <InlineMath math="g \colon A' \to A" /> がそれぞれただ1つある。<InlineMath math="F(g f)(u) = u = F(\mathrm{id}_A)(u)" /> なので、一意性により <InlineMath math="g f = \mathrm{id}_A" /> である。同様に <InlineMath math="f g = \mathrm{id}_{A'}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この命題1つで、テンソル積の一意性も、自由群の一意性も示されます。普遍性をもつ構成を扱うたびに同じ証明を繰り返す必要はありません。</p>

            <ContentBox type="remark" title="普遍性で定義するということ">
                <p>テンソル積を具体的に構成する方法はいくつかありますが、どの構成を使っても、普遍性さえ満たせば同型な結果になります。そのため、計算では構成の詳細よりも普遍性を使うほうが見通しがよくなります。構成は「存在」の証明のためにあり、性質の証明には普遍性を使う、という役割分担です。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、hom 関手からの自然変換をすべて決定する米田の補題を示します。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>hom 関手と同型な関手を表現可能関手という。</li>
                    <li>表現は普遍元 <InlineMath math="u \in F A" /> で決まり、<InlineMath math="\alpha_X(f) = F f(u)" /> である。</li>
                    <li>普遍元は、同型を除いて一意である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
