import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_2_1 } from '../figures/Figures';

export default function GaloisGroupOfAnEquation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 5 章ではガロア群を体の拡大に対して定義しました。方程式の可解性を論じるには、多項式そのものにガロア群を対応させ、根の置換群として扱うのが便利です。この節では、多項式のガロア群を定義し、判別式を使って交代群に含まれるかどうかを判定する方法を学びます。最後に、係数が「不定元」である一般 <InlineMath math="n" /> 次方程式のガロア群が対称群 <InlineMath math="S_n" /> 全体になることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式のガロア群と判別式</h2>

            <p className="leading-relaxed">
                分離多項式の分解体はガロア拡大でした（Proposition 5.1-2）。そのガロア群を、多項式のガロア群と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 7.2-1 (多項式のガロア群)">
                <p>重根をもたない <InlineMath math="f \in F[x]" />（<InlineMath math="\deg f = n" />）の <InlineMath math="F" /> 上の分解体を <InlineMath math="K" /> とする。</p>
                <BlockMath math="\mathrm{Gal}(f) = \mathrm{Gal}(K/F)" />
                <p>を <InlineMath math="f" /> の<b>ガロア群</b>という。<InlineMath math="f" /> の根に <InlineMath math="\alpha_1, \ldots, \alpha_n" /> と番号を付けると、<InlineMath math="\sigma \in \mathrm{Gal}(f)" /> は根を置換し、根の行き先で決まる（Proposition 5.1-1）。よって <InlineMath math="\mathrm{Gal}(f)" /> は <InlineMath math="S_n" /> の部分群とみなせる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (ガロア群の例)">
                <p>(1) <InlineMath math="\mathrm{Gal}(x^2 - 2) = \mathrm{Gal}(\mathbb{Q}(\sqrt{2})/\mathbb{Q}) \cong \mathbb{Z}/2\mathbb{Z} = S_2" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{Gal}(x^3 - 2) \cong S_3" /> である（Example 5.1-4）。</p>
                <p className="mt-2">(3) <InlineMath math="f = (x^2 - 2)(x^2 - 3)" /> の根を <InlineMath math="\alpha_1, \alpha_2 = \pm\sqrt{2}" />、<InlineMath math="\alpha_3, \alpha_4 = \pm\sqrt{3}" /> とすると、<InlineMath math="\mathrm{Gal}(f) \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" />（Example 5.1-2）は</p>
                <BlockMath math="\{e, (1\,2), (3\,4), (1\,2)(3\,4)\} \subset S_4" />
                <p>とみなせる。<InlineMath math="\alpha_1" /> を <InlineMath math="\alpha_3" /> に移す元はなく、<InlineMath math="f" /> が可約であることに対応している（Proposition 5.5-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ガロア群が偶置換だけからなるかどうかは、判別式という 1 つの量で判定できます。
            </p>

            <ContentBox type="definition" title="Definition 7.2-2 (判別式)">
                <p>モニックな <InlineMath math="f \in F[x]" /> の分解体での根を <InlineMath math="\alpha_1, \ldots, \alpha_n" /> とし、</p>
                <BlockMath math="\delta = \prod_{i < j}(\alpha_i - \alpha_j), \quad \Delta = \delta^2" />
                <p>とおく。<InlineMath math="\Delta" /> を <InlineMath math="f" /> の<b>判別式（discriminant）</b>という。<InlineMath math="f" /> が重根をもたないことと <InlineMath math="\Delta \neq 0" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-2 (2 次式と 3 次式の判別式)">
                <p>(1) <InlineMath math="f = x^2 + bx + c" /> の根 <InlineMath math="\alpha_1, \alpha_2" /> について、<InlineMath math="\alpha_1 + \alpha_2 = -b" />、<InlineMath math="\alpha_1\alpha_2 = c" /> なので</p>
                <BlockMath math="\Delta = (\alpha_1 - \alpha_2)^2 = (\alpha_1 + \alpha_2)^2 - 4\alpha_1\alpha_2 = b^2 - 4c" />
                <p>であり、高校で学ぶ判別式と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="f = x^3 + px + q" /> の判別式は <InlineMath math="\Delta = -4p^3 - 27q^2" /> である（根と係数の関係から計算できる）。たとえば <InlineMath math="x^3 - 3x + 1" /> では <InlineMath math="\Delta = 108 - 27 = 81" />、<InlineMath math="x^3 - 2" /> では <InlineMath math="\Delta = -27 \cdot 4 = -108" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\delta" /> は根の置換で符号だけが変わる量です。このことから次の判定法が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (判別式と交代群)">
                <p><InlineMath math="\mathrm{char}\,F \neq 2" /> とし、<InlineMath math="f \in F[x]" /> を重根をもたない <InlineMath math="n" /> 次のモニック多項式とする。このとき <InlineMath math="\Delta \in F" /> であり、</p>
                <BlockMath math="\mathrm{Gal}(f) \subset A_n \iff \delta \in F" />
                <p>が成り立つ。すなわち、<InlineMath math="\mathrm{Gal}(f) \subset A_n" /> であることと、<InlineMath math="\Delta" /> が <InlineMath math="F" /> の元の 2 乗であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> を分解体、<InlineMath math="G = \mathrm{Gal}(f)" /> とする。置換 <InlineMath math="\sigma \in G" /> は差の積 <InlineMath math="\displaystyle \prod_{i < j}(\alpha_i - \alpha_j)" /> の因子を、符号を除いて並べ替える。符号が変わる因子の個数は、<InlineMath math="\sigma" /> の転倒数と偶奇が一致するので</p>
                <BlockMath math="\sigma(\delta) = \mathrm{sgn}(\sigma)\,\delta" />
                <p>である。よって <InlineMath math="\sigma(\Delta) = \Delta" /> がすべての <InlineMath math="\sigma \in G" /> で成り立ち、<InlineMath math="K^G = F" />（Theorem 5.2-2）より <InlineMath math="\Delta \in F" /> である。</p>
                <p className="mt-2">また <InlineMath math="\delta \neq 0" /> で、<InlineMath math="\mathrm{char}\,F \neq 2" /> なので <InlineMath math="-\delta \neq \delta" /> である。したがって</p>
                <BlockMath math="\begin{aligned} G \subset A_n &\iff \text{すべての } \sigma \in G \text{ で } \sigma(\delta) = \delta \\ &\iff \delta \in K^G = F \end{aligned}" />
                <p>である。最後に、<InlineMath math="\Delta = c^2" />（<InlineMath math="c \in F" />）なら <InlineMath math="\delta = \pm c \in F" /> であり、逆に <InlineMath math="\delta \in F" /> なら <InlineMath math="\Delta" /> は <InlineMath math="F" /> の元の 2 乗である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                既約な 3 次式では、ガロア群は <InlineMath math="S_3" /> の推移的な部分群なので、<InlineMath math="A_3" /> か <InlineMath math="S_3" /> のどちらかです。判別式でどちらかが決まります。
            </p>

            <ContentBox type="example" title="Example 7.2-3 (既約な 3 次式のガロア群)">
                <p>既約な 3 次式 <InlineMath math="f \in \mathbb{Q}[x]" /> のガロア群 <InlineMath math="G" /> は根に推移的に作用する（Proposition 5.5-1）ので、<InlineMath math="|G|" /> は 3 で割り切れ、<InlineMath math="G = A_3" /> または <InlineMath math="S_3" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="x^3 - 3x + 1" /> は有理根の候補 <InlineMath math="\pm 1" /> を代入すると <InlineMath math="-1, 3" /> で根をもたず、3 次なので既約である。<InlineMath math="\Delta = 81 = 9^2" /> なので <InlineMath math="G = A_3 \cong \mathbb{Z}/3\mathbb{Z}" /> である。実際、根 <InlineMath math="2\cos(2\pi k/9)" />（<InlineMath math="k = 1, 2, 4" />）はすべて実数で、分解体は 3 次の巡回拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="x^3 - 2" /> は <InlineMath math="\Delta = -108" /> が有理数の 2 乗でないので <InlineMath math="G = S_3" /> であり、Example 5.1-4 と一致する。</p>
            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<><InlineMath math="f=x^3-3x+1" /> のグラフ。3 つの根はすべて実数である。</>}>
                <Fig7_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般 <InlineMath math="n" /> 次方程式</h2>

            <p className="leading-relaxed">
                「解の公式」は、特定の数係数の方程式ではなく、係数を文字のまま扱って根を表す式です。この状況を、係数を不定元とする方程式として定式化します。
            </p>

            <ContentBox type="definition" title={<span>Definition 7.2-3 (一般 <InlineMath math="n" /> 次方程式)</span>}>
                <p><InlineMath math="F" /> を体、<InlineMath math="t_1, \ldots, t_n" /> を不定元とし、<InlineMath math="L = F(t_1, \ldots, t_n)" /> を有理関数体とする。<InlineMath math="t_1, \ldots, t_n" /> の基本対称式を <InlineMath math="\displaystyle s_1 = \sum_i t_i" />、<InlineMath math="\displaystyle s_2 = \sum_{i < j} t_it_j" />、…、<InlineMath math="s_n = t_1 \cdots t_n" /> とし、<InlineMath math="E = F(s_1, \ldots, s_n) \subset L" /> とおく。</p>
                <BlockMath math="\begin{aligned} g(x) &= \prod_{i=1}^{n}(x - t_i) \\ &= x^n - s_1x^{n-1} + \cdots + (-1)^n s_n \end{aligned}" />
                <p>を <InlineMath math="E" /> 上の<b>一般 <InlineMath math="n" /> 次方程式</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-4 (一般 2 次方程式)">
                <p><InlineMath math="n = 2" /> では <InlineMath math="g(x) = x^2 - (t_1 + t_2)x + t_1t_2" /> で、根は <InlineMath math="t_1, t_2" /> である。判別式は <InlineMath math="(t_1 - t_2)^2 = s_1^2 - 4s_2 \in E" /> であり、根の公式</p>
                <BlockMath math="t_1, t_2 = \frac{s_1 \pm \sqrt{s_1^2 - 4s_2}}{2}" />
                <p>は、<InlineMath math="E" /> に <InlineMath math="\sqrt{s_1^2 - 4s_2} = \pm(t_1 - t_2)" /> を添加すれば根が得られることを表している（<InlineMath math="\mathrm{char}\,F \neq 2" />）。<InlineMath math="t_1 - t_2" /> は <InlineMath math="t_1, t_2" /> の入れ替えで <InlineMath math="-(t_1 - t_2)" /> に移るので <InlineMath math="E" /> に属さず、判別式は <InlineMath math="E" /> の元の 2 乗ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般 <InlineMath math="n" /> 次方程式のガロア群は、可能な最大の群である <InlineMath math="S_n" /> になります。証明にはアルティンの定理を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (一般方程式のガロア群)">
                <p>Definition 7.2-3 の記号で、<InlineMath math="L/E" /> は <InlineMath math="g" /> の分解体としてのガロア拡大であり、<InlineMath math="\mathrm{Gal}(L/E) \cong S_n" /> である。ここで <InlineMath math="S_n" /> は <InlineMath math="t_1, \ldots, t_n" /> の置換として作用する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi \in S_n" /> に対し、変数の置換 <InlineMath math="t_i \mapsto t_{\pi(i)}" /> は <InlineMath math="L" /> の自己同型を定める。これにより <InlineMath math="S_n" /> を <InlineMath math="L" /> の自己同型からなる位数 <InlineMath math="n!" /> の有限群とみなす。アルティンの定理（Theorem 5.2-1）より、固定体 <InlineMath math="L^{S_n}" /> について</p>
                <BlockMath math="[L : L^{S_n}] = n!, \quad \mathrm{Gal}(L/L^{S_n}) = S_n" />
                <p>である。一方、<InlineMath math="s_i" /> は対称式なので <InlineMath math="E \subset L^{S_n}" /> である。<InlineMath math="L = E(t_1, \ldots, t_n)" /> は <InlineMath math="g \in E[x]" /> の <InlineMath math="E" /> 上の分解体なので、Theorem 3.1-1 より <InlineMath math="[L : E] \leq n!" /> である。</p>
                <BlockMath math="n! = [L : L^{S_n}] \leq [L : E] \leq n!" />
                <p>より <InlineMath math="[L^{S_n} : E] = 1" />、すなわち <InlineMath math="L^{S_n} = E" /> であり、<InlineMath math="\mathrm{Gal}(L/E) = S_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="n = 3" /> の場合に、判別式と交代群の関係を確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-5 (一般 3 次方程式の判別式)">
                <p><InlineMath math="n = 3" />、<InlineMath math="\mathrm{char}\,F \neq 2" /> とする。</p>
                <BlockMath math="\delta = (t_1 - t_2)(t_1 - t_3)(t_2 - t_3)" />
                <p>は互換 <InlineMath math="t_1 \leftrightarrow t_2" /> で <InlineMath math="-\delta" /> に移るので <InlineMath math="E" /> に属さない。一方 <InlineMath math="\Delta = \delta^2" /> は対称式なので <InlineMath math="E" /> に属する。<InlineMath math="\mathrm{Gal}(L/E) = S_3 \not\subset A_3" /> なので、Proposition 7.2-1 とも整合する。ガロアの基本定理より、<InlineMath math="A_3" /> に対応する中間体は <InlineMath math="E(\delta)" /> で、<InlineMath math="[E(\delta) : E] = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                証明の副産物について補足します。
            </p>

            <ContentBox type="remark" title="対称式の基本定理">
                <p>Proposition 7.2-2 の証明で示した <InlineMath math="L^{S_n} = E" /> は、「対称な有理式は基本対称式 <InlineMath math="s_1, \ldots, s_n" /> の有理式で書ける」ことを意味します。多項式についての対称式の基本定理（対称な多項式は <InlineMath math="s_i" /> の多項式で書ける）はこれより強い主張で、別の議論（辞書式順序による帰納法など）が必要です。また、<InlineMath math="s_1, \ldots, s_n" /> は <InlineMath math="F" /> 上代数的に独立であることが知られており、<InlineMath math="E" /> は <InlineMath math="n" /> 個の不定元の有理関数体と同型です。この意味で、<InlineMath math="g" /> は「係数がすべて独立な文字である方程式」になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>重根をもたない多項式 <InlineMath math="f" /> のガロア群 <InlineMath math="\mathrm{Gal}(f)" /> は、分解体のガロア群であり、根の置換として <InlineMath math="S_n" /> の部分群とみなせる。</li>
                    <li>判別式 <InlineMath math="\Delta = \delta^2" /> は基礎体に属し、<InlineMath math="\mathrm{char}\,F \neq 2" /> なら <InlineMath math="\mathrm{Gal}(f) \subset A_n" /> と <InlineMath math="\Delta" /> が平方数であることは同値である。</li>
                    <li>一般 <InlineMath math="n" /> 次方程式のガロア群は <InlineMath math="S_n" /> であり、アルティンの定理と次数の評価から示される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
