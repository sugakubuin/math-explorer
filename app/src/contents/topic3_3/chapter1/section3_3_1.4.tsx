import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function LebesgueMeasureConstruction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、§1.3 の方法を区間の長さに適用して、実数直線上のルベーグ測度を構成します。ルベーグ測度は区間にその長さを与える測度であり、すべてのボレル集合を可測集合として含みます。さらに、平行移動で変わらないこと、開集合や閉集合で近似できること（正則性）、零集合の部分集合がすべて可測であること（完備性）を示します。これらの性質は、第2章以降でルベーグ積分を扱うときに繰り返し使います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\mathbb{R}" /> 上のルベーグ測度の構成</h2>

            <p className="leading-relaxed">
                区間 <InlineMath math="I" /> の長さを <InlineMath math="|I|" /> と書きます（端点が <InlineMath math="a \le b" /> ならば <InlineMath math="|I| = b - a" />、非有界ならば <InlineMath math="\infty" />）。任意の集合の長さを、開区間で覆ったときの長さの総和で外側から評価するのが出発点です。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (ルベーグ外測度)">
                <p><InlineMath math="A \subset \mathbb{R}" /> について、次の値を <InlineMath math="A" /> の<b>ルベーグ外測度（Lebesgue outer measure）</b>という。</p>
                <BlockMath math="\lambda^*(A) = \inf \Bigl\{\sum_{n=1}^\infty |I_n| \Bigm| I_n \text{ は開区間},\ A \subset \bigcup_{n=1}^\infty I_n\Bigr\}" />
                <p>空集合も長さ <InlineMath math="0" /> の開区間とみなせば、これは Proposition 1.3-1 で <InlineMath math="\mathcal{E}" /> を開区間全体、<InlineMath math="\rho" /> を長さとしたものであり、<InlineMath math="\lambda^*" /> は外測度である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (可算集合の外測度)">
                <p>可算集合 <InlineMath math="A = \{a_1, a_2, \dots\}" /> と <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="I_n = (a_n - \varepsilon/2^{n+1}, a_n + \varepsilon/2^{n+1})" /> とおくと <InlineMath math="A \subset \bigcup I_n" /> であり</p>
                <BlockMath math="\sum_{n=1}^\infty |I_n| = \sum_{n=1}^\infty \frac{\varepsilon}{2^n} = \varepsilon" />
                <p>である。よって <InlineMath math="\lambda^*(A) = 0" /> である。特に1点集合、<InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Q}" /> の外測度は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ルベーグ外測度が「長さ」の一般化であるためには、区間の外測度がその長さに一致していなければなりません。当たり前に見えますが、証明にはコンパクト性が本質的に使われます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (区間の外測度)">
                <p>任意の区間 <InlineMath math="I" /> について <InlineMath math="\lambda^*(I) = |I|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（閉区間）</b>：<InlineMath math="I = [a, b]" /> とする。任意の <InlineMath math="\varepsilon > 0" /> で <InlineMath math="(a - \varepsilon, b + \varepsilon)" /> 1つが被覆になるので <InlineMath math="\lambda^*([a, b]) \le b - a + 2\varepsilon" /> であり、<InlineMath math="\lambda^*([a, b]) \le b - a" /> である。</p>
                <p>逆向きを示すため、<InlineMath math="[a, b] \subset \bigcup I_n" /> を開区間による被覆とする。ハイネ＝ボレルの定理（位相空間論）より <InlineMath math="[a, b]" /> はコンパクトなので、有限個の <InlineMath math="I_1, \dots, I_N" /> で覆われる。これらから次のように区間 <InlineMath math="(a_1, b_1), (a_2, b_2), \dots" /> を選ぶ。まず <InlineMath math="a" /> を含む区間を <InlineMath math="(a_1, b_1)" /> とする。<InlineMath math="b_1 \le b" /> ならば <InlineMath math="b_1 \in [a, b]" /> を含む区間を <InlineMath math="(a_2, b_2)" /> とする。以下、<InlineMath math="b_k \le b" /> である限り <InlineMath math="b_k" /> を含む区間を <InlineMath math="(a_{k+1}, b_{k+1})" /> とする。<InlineMath math="a_{k+1} < b_k < b_{k+1}" /> なので右端点は真に増加し、同じ区間が2度選ばれることはない。区間は有限個なので、ある <InlineMath math="m" /> で <InlineMath math="b_m > b" /> となって終わる。<InlineMath math="a_{k+1} < b_k" /> を使うと</p>
                <BlockMath math="\begin{aligned} \sum_{k=1}^m (b_k - a_k) &= b_m - a_1 + \sum_{k=1}^{m-1} (b_k - a_{k+1}) \\ &> b_m - a_1 > b - a \end{aligned}" />
                <p>である。よって <InlineMath math="\displaystyle \sum_n |I_n| \ge \sum_{k=1}^m (b_k - a_k) > b - a" /> であり、被覆について下限をとれば <InlineMath math="\lambda^*([a, b]) \ge b - a" /> である。</p>
                <p><b>Step 2（有界な区間）</b>：端点が <InlineMath math="a < b" /> の区間 <InlineMath math="I" /> と、<InlineMath math="0 < \varepsilon < (b - a)/2" /> について <InlineMath math="[a + \varepsilon, b - \varepsilon] \subset I \subset [a, b]" /> である。単調性と Step 1 より <InlineMath math="b - a - 2\varepsilon \le \lambda^*(I) \le b - a" /> であり、<InlineMath math="\lambda^*(I) = b - a" /> である。1点からなる区間は Example 1.4-1 より外測度 <InlineMath math="0" /> である。</p>
                <p><b>Step 3（非有界な区間）</b>：<InlineMath math="I" /> が非有界ならば、任意の <InlineMath math="M > 0" /> について長さ <InlineMath math="M" /> の閉区間を含むので <InlineMath math="\lambda^*(I) \ge M" /> である。よって <InlineMath math="\lambda^*(I) = \infty = |I|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                端点を含むかどうかや、区間が有界かどうかによらず、外測度は区間の長さに一致します。いくつかの区間で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.4-2 (区間の外測度の計算)">
                <p>Proposition 1.4-1 より <InlineMath math="\lambda^*([0, 1)) = 1" />、<InlineMath math="\lambda^*((2, 5]) = 3" />、<InlineMath math="\lambda^*([0, \infty)) = \infty" /> である。また <InlineMath math="[0, 1) = [0, 1] \setminus \{1\}" /> と <InlineMath math="[0, 1]" /> の外測度が等しいことは、1点の外測度が <InlineMath math="0" /> であることと整合している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、カラテオドリの定理（Theorem 1.3-1）を <InlineMath math="\lambda^*" /> に適用します。可測集合がたくさんあることを示すには、Proposition 1.1-3 により半直線の可測性を示せば十分です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ルベーグ測度の存在)">
                <p>半直線 <InlineMath math="(a, \infty)" /> は <InlineMath math="\lambda^*" />-可測である。したがって <InlineMath math="\lambda^*" />-可測な集合全体 <InlineMath math="\mathcal{L}" /> は <InlineMath math="\mathcal{B}(\mathbb{R})" /> を含む <InlineMath math="\sigma" />-加法族であり、<InlineMath math="\lambda^*" /> を <InlineMath math="\mathcal{L}" /> に制限した <InlineMath math="\lambda" /> は、すべての区間 <InlineMath math="I" /> について <InlineMath math="\lambda(I) = |I|" /> を満たす測度である。<InlineMath math="\mathcal{L}" /> の元を<b>ルベーグ可測集合（Lebesgue measurable set）</b>、<InlineMath math="\lambda" /> を<b>ルベーグ測度（Lebesgue measure）</b>という。<InlineMath math="\lambda" /> は <InlineMath math="m" /> や <InlineMath math="\mathcal{L}^1" />、<InlineMath math="|\cdot|" /> とも書かれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = (a, \infty)" /> とし、<InlineMath math="E \subset \mathbb{R}" />、<InlineMath math="\lambda^*(E) < \infty" />、<InlineMath math="\varepsilon > 0" /> をとる。開区間による被覆 <InlineMath math="E \subset \bigcup I_n" /> で <InlineMath math="\sum |I_n| \le \lambda^*(E) + \varepsilon" /> となるものをとる。<InlineMath math="I'_n = I_n \cap (a, \infty)" />、<InlineMath math="I''_n = I_n \cap (-\infty, a]" /> は区間（空集合を含む）であり、<InlineMath math="|I_n| = |I'_n| + |I''_n|" /> である。<InlineMath math="E \cap A \subset \bigcup I'_n" />、<InlineMath math="E \cap A^c \subset \bigcup I''_n" /> なので、単調性、劣加法性、Proposition 1.4-1 より</p>
                <BlockMath math="\begin{aligned} &\lambda^*(E \cap A) + \lambda^*(E \cap A^c) \\ &\quad \le \sum_n \lambda^*(I'_n) + \sum_n \lambda^*(I''_n) \\ &\quad = \sum_n |I_n| \le \lambda^*(E) + \varepsilon \end{aligned}" />
                <p>である。<InlineMath math="\varepsilon" /> は任意なので <InlineMath math="A" /> は <InlineMath math="\lambda^*" />-可測である。Theorem 1.3-1 より <InlineMath math="\mathcal{L}" /> は <InlineMath math="\sigma" />-加法族で、半直線をすべて含むので、Proposition 1.1-3 より <InlineMath math="\mathcal{B}(\mathbb{R}) \subset \mathcal{L}" /> である。<InlineMath math="\lambda" /> が測度であることも Theorem 1.3-1 による。区間はボレル集合なので <InlineMath math="\mathcal{L}" /> に属し、Proposition 1.4-1 より <InlineMath math="\lambda(I) = |I|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                これで、長さを「可算加法的に」扱える世界ができました。区間の長さの和として、複雑な集合の測度を計算してみます。
            </p>

            <ContentBox type="example" title="Example 1.4-3 (ルベーグ測度の計算)">
                <p>(1) <InlineMath math="\mathbb{Q}" /> は可算集合なので <InlineMath math="\lambda(\mathbb{Q}) = 0" /> である。</p>
                <p>(2) <InlineMath math="[0, 1] = ([0, 1] \cap \mathbb{Q}) \cup ([0, 1] \setminus \mathbb{Q})" /> は互いに素な和なので、<InlineMath math="\lambda([0, 1] \setminus \mathbb{Q}) = 1 - 0 = 1" /> である。無理数は「長さの上ではほとんどすべて」を占める。</p>
                <p>(3) <InlineMath math="n \ge 1" /> について <InlineMath math="J_n = (n, n + 2^{-n})" /> は <InlineMath math="(n, n + 1)" /> に含まれるので互いに素であり、</p>
                <BlockMath math="\lambda\Bigl(\bigcup_{n=1}^\infty J_n\Bigr) = \sum_{n=1}^\infty 2^{-n} = 1" />
                <p>である。この集合は非有界だが測度は有限である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平行移動不変性と正則性</h2>

            <p className="leading-relaxed">
                長さは、図形をずらしても変わらず、<InlineMath math="c" /> 倍に拡大すれば <InlineMath math="|c|" /> 倍になります。ルベーグ測度もこの性質をもちます。この平行移動不変性は、§1.5 で非可測集合の存在を示すときの鍵になります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (平行移動不変性と拡大)">
                <p><InlineMath math="A \in \mathcal{L}" />、<InlineMath math="t \in \mathbb{R}" />、<InlineMath math="c \neq 0" /> とし、<InlineMath math="A + t = \{a + t \mid a \in A\}" />、<InlineMath math="cA = \{ca \mid a \in A\}" /> とおく。このとき <InlineMath math="A + t, cA \in \mathcal{L}" /> であり、次が成り立つ。</p>
                <BlockMath math="\lambda(A + t) = \lambda(A), \quad \lambda(cA) = |c|\lambda(A)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の集合 <InlineMath math="S \subset \mathbb{R}" /> について、開区間の列 <InlineMath math="\{I_n\}" /> が <InlineMath math="S" /> を覆うことと、<InlineMath math="\{I_n + t\}" /> が <InlineMath math="S + t" /> を覆うことは同値であり、<InlineMath math="|I_n + t| = |I_n|" /> である。よって <InlineMath math="\lambda^*(S + t) = \lambda^*(S)" /> である。同様に <InlineMath math="cI_n" /> は長さ <InlineMath math="|c||I_n|" /> の開区間なので <InlineMath math="\lambda^*(cS) = |c|\lambda^*(S)" /> である。</p>
                <p>次に <InlineMath math="A \in \mathcal{L}" /> と試験集合 <InlineMath math="E" /> をとる。<InlineMath math="(E - t) \cap A = (E \cap (A + t)) - t" />、<InlineMath math="(E - t) \cap A^c = (E \cap (A + t)^c) - t" /> であるから、外測度の平行移動不変性と <InlineMath math="A" /> の可測性より</p>
                <BlockMath math="\begin{aligned} \lambda^*(E) &= \lambda^*(E - t) \\ &= \lambda^*((E - t) \cap A) + \lambda^*((E - t) \cap A^c) \\ &= \lambda^*(E \cap (A + t)) + \lambda^*(E \cap (A + t)^c) \end{aligned}" />
                <p>となる。よって <InlineMath math="A + t \in \mathcal{L}" /> である。<InlineMath math="cA" /> についても、<InlineMath math="E" /> の代わりに <InlineMath math="c^{-1}E" /> を試験集合とすれば、両辺が <InlineMath math="|c|^{-1}" /> 倍になるだけで同じ議論が成り立つ。測度の等式は外測度の等式から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                負の倍率で拡大すると向きが反転しますが、測度には倍率の絶対値だけが効きます。具体的な集合で計算します。
            </p>

            <ContentBox type="example" title="Example 1.4-4 (拡大の計算)">
                <p><InlineMath math="A = [0, 1] \cup [3, 4]" /> とすると <InlineMath math="\lambda(A) = 2" /> である。<InlineMath math="-2A = [-2, 0] \cup [-8, -6]" />、<InlineMath math="-2A + 1 = [-1, 1] \cup [-7, -5]" /> であり、</p>
                <BlockMath math="\lambda(-2A + 1) = 2 + 2 = 4 = |-2| \cdot \lambda(A)" />
                <p>となって Proposition 1.4-2 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ルベーグ可測集合は複雑な形をしていますが、測度の意味では開集合や閉集合で好きなだけ近く近似できます。この正則性は、第2章のルジンの定理や第4章の稠密性の証明で中心的な役割を果たします。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (ルベーグ測度の正則性)">
                <p><InlineMath math="A \in \mathcal{L}" /> と <InlineMath math="\varepsilon > 0" /> について、次を満たす閉集合 <InlineMath math="F" /> と開集合 <InlineMath math="U" /> が存在する。</p>
                <BlockMath math="F \subset A \subset U, \quad \lambda(U \setminus F) < \varepsilon" />
                <p>特に、次が成り立つ（<InlineMath math="K" /> はコンパクト集合を表す）。</p>
                <BlockMath math="\begin{aligned} \lambda(A) &= \inf\{\lambda(U) \mid U \supset A,\ U \text{ は開集合}\} \\ &= \sup\{\lambda(K) \mid K \subset A\} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（外側の開集合）</b>：まず <InlineMath math="\lambda(A) < \infty" /> とする。開区間による被覆 <InlineMath math="A \subset \bigcup I_n" /> で <InlineMath math="\sum |I_n| < \lambda(A) + \varepsilon" /> となるものをとり、<InlineMath math="U = \bigcup I_n" /> とおく。<InlineMath math="U" /> は開集合で、劣加法性より <InlineMath math="\lambda(U) \le \sum |I_n| < \lambda(A) + \varepsilon" /> である。<InlineMath math="\lambda(A)" /> は有限なので <InlineMath math="\lambda(U \setminus A) = \lambda(U) - \lambda(A) < \varepsilon" /> である。</p>
                <p>一般の場合は <InlineMath math="A_n = A \cap [-n, n]" /> とおく。<InlineMath math="\lambda(A_n) \le 2n" /> なので、開集合 <InlineMath math="U_n \supset A_n" /> で <InlineMath math="\lambda(U_n \setminus A_n) < \varepsilon/2^{n+1}" /> となるものがある。<InlineMath math="U = \bigcup U_n" /> は <InlineMath math="A" /> を含む開集合で、<InlineMath math="U \setminus A \subset \bigcup (U_n \setminus A_n)" /> より <InlineMath math="\lambda(U \setminus A) < \varepsilon/2" /> である。</p>
                <p><b>Step 2（内側の閉集合）</b>：<InlineMath math="A^c \in \mathcal{L}" /> に Step 1 を適用し、開集合 <InlineMath math="V \supset A^c" /> で <InlineMath math="\lambda(V \setminus A^c) < \varepsilon/2" /> となるものをとる。<InlineMath math="F = V^c" /> は閉集合で <InlineMath math="F \subset A" /> であり、<InlineMath math="A \setminus F = A \cap V = V \setminus A^c" /> より <InlineMath math="\lambda(A \setminus F) < \varepsilon/2" /> である。<InlineMath math="U" /> として Step 1 を <InlineMath math="\varepsilon/2" /> について適用した開集合をとれば、</p>
                <BlockMath math="\lambda(U \setminus F) = \lambda(U \setminus A) + \lambda(A \setminus F) < \varepsilon" />
                <p>である。</p>
                <p><b>Step 3（下限と上限の表示）</b>：<InlineMath math="\lambda(A) = \infty" /> ならば下限の式は <InlineMath math="U = \mathbb{R}" /> で明らかである。有限ならば Step 1 の <InlineMath math="U" /> が <InlineMath math="\lambda(U) < \lambda(A) + \varepsilon" /> を満たすので下限の式が成り立つ。上限については、Step 2 の閉集合 <InlineMath math="F" /> に対して <InlineMath math="K_n = F \cap [-n, n]" /> はコンパクト（有界閉集合）で <InlineMath math="F" /> に増加するので、Theorem 1.2-1 より <InlineMath math="\lambda(K_n) \to \lambda(F)" /> である。<InlineMath math="\lambda(F) \ge \lambda(A) - \varepsilon/2" />（<InlineMath math="\lambda(A) = \infty" /> ならば <InlineMath math="\lambda(F) = \infty" />）なので、上限は <InlineMath math="\lambda(A)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                正則性の意味を、稠密で測度 <InlineMath math="0" /> の集合で確かめてみます。<InlineMath math="\mathbb{Q}" /> の閉包は <InlineMath math="\mathbb{R}" /> 全体なので、外側の開集合を「閉包の近く」にとることはできません。それでも測度の意味では十分小さくとれます。
            </p>

            <ContentBox type="example" title="Example 1.4-5 (正則性の確認)">
                <p><InlineMath math="A = \mathbb{Q} \cap [0, 1]" /> とし、その元を <InlineMath math="q_1, q_2, \dots" /> と並べる。<InlineMath math="\displaystyle U = \bigcup_n (q_n - \varepsilon/2^{n+2}, q_n + \varepsilon/2^{n+2})" /> は <InlineMath math="A" /> を含む開集合で、<InlineMath math="\lambda(U) \le \varepsilon/2 < \varepsilon" /> である。<InlineMath math="U" /> は <InlineMath math="[0, 1]" /> で稠密だが、測度は小さい。内側の閉集合としては <InlineMath math="F = \emptyset" /> がとれ、<InlineMath math="\lambda(U \setminus F) < \varepsilon" /> を満たす。<InlineMath math="A" /> に含まれる空でない閉集合もとれる（たとえば <InlineMath math="\{0\}" />）が、測度はいずれも <InlineMath math="0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測度の完備性とカントール集合</h2>

            <p className="leading-relaxed">
                測度 <InlineMath math="0" /> の集合の部分集合は、当然「大きさ <InlineMath math="0" />」と見なしたいところです。しかし一般の測度空間では、そのような部分集合が可測とは限りません。この性質に名前を付けておきます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-2 (完備な測度空間)">
                <p>測度空間 <InlineMath math="(X, \mathcal{A}, \mu)" /> において、零集合の任意の部分集合が <InlineMath math="\mathcal{A}" /> に属するとき、<InlineMath math="(X, \mathcal{A}, \mu)" /> は<b>完備（complete）</b>であるといい、<InlineMath math="\mu" /> を<b>完備測度</b>という。このとき、零集合の部分集合の測度は単調性から <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-6 (完備でない例)">
                <p><InlineMath math="X = \{1, 2, 3\}" />、<InlineMath math="\mathcal{A} = \{\emptyset, \{1\}, \{2, 3\}, X\}" /> とし、<InlineMath math="\mu(\{1\}) = 1" />、<InlineMath math="\mu(\{2, 3\}) = 0" />、<InlineMath math="\mu(X) = 1" /> と定める。<InlineMath math="\mu" /> は測度であり、<InlineMath math="\{2, 3\}" /> は零集合である。しかしその部分集合 <InlineMath math="\{2\}" /> は <InlineMath math="\mathcal{A}" /> に属さないので、この測度空間は完備でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ルベーグ測度は、カラテオドリの方法で作ったことから自動的に完備になります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (ルベーグ測度の完備性)">
                <p><InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> は完備な測度空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N \in \mathcal{L}" />、<InlineMath math="\lambda(N) = 0" />、<InlineMath math="S \subset N" /> とする。外測度の単調性より <InlineMath math="\lambda^*(S) \le \lambda^*(N) = 0" /> である。Theorem 1.3-1 (3) より、外測度 <InlineMath math="0" /> の集合は <InlineMath math="\lambda^*" />-可測なので、<InlineMath math="S \in \mathcal{L}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                測度 <InlineMath math="0" /> の集合は可算集合だけではありません。非可算でありながら測度 <InlineMath math="0" /> の集合の代表例が、次のカントール集合です。§1.5 では、この集合の部分集合を使ってボレル集合でないルベーグ可測集合を作ります。
            </p>

            <ContentBox type="example" title="Example 1.4-7 (カントール集合)">
                <p><InlineMath math="C_0 = [0, 1]" /> とし、<InlineMath math="C_n" /> は長さ <InlineMath math="3^{-n}" /> の <InlineMath math="2^n" /> 個の閉区間の和集合で、各閉区間から中央の <InlineMath math="1/3" /> の開区間を除いたものを <InlineMath math="C_{n+1}" /> とする。たとえば</p>
                <BlockMath math="C_1 = \Bigl[0, \frac{1}{3}\Bigr] \cup \Bigl[\frac{2}{3}, 1\Bigr]" />
                <p>である。<InlineMath math="\displaystyle C = \bigcap_n C_n" /> を<b>カントール集合（Cantor set、カントールの3進集合）</b>という。</p>
                <p><b>測度</b>：<InlineMath math="C \subset C_n" /> と <InlineMath math="\lambda(C_n) = 2^n \cdot 3^{-n} = (2/3)^n" /> より、<InlineMath math="\lambda(C) = 0" /> である。取り除いた開区間の長さの総和を計算しても</p>
                <BlockMath math="\sum_{n=1}^\infty \frac{2^{n-1}}{3^n} = \frac{1}{3} \cdot \frac{1}{1 - 2/3} = 1" />
                <p>となり、残りの測度は <InlineMath math="0" /> である。</p>
                <p><b>3進展開による表示</b>：<InlineMath math="C_n" /> は、3進展開 <InlineMath math="\displaystyle x = \sum_k d_k 3^{-k}" />（<InlineMath math="d_k \in \{0, 1, 2\}" />）のうち、最初の <InlineMath math="n" /> 桁がすべて <InlineMath math="0" /> か <InlineMath math="2" /> であるものをもつ数の集合である。<InlineMath math="1/3 = 0.1_{(3)} = 0.0222\dots_{(3)}" /> のように展開が2通りある数は、桁 <InlineMath math="1" /> を含まない方の展開を使う。よって <InlineMath math="C" /> は、すべての桁が <InlineMath math="0" /> か <InlineMath math="2" /> である3進展開をもつ数全体である。</p>
                <p><b>非可算性</b>：<InlineMath math="0, 2" /> の列 <InlineMath math="(d_k)" /> に <InlineMath math="\sum d_k 3^{-k} \in C" /> を対応させる写像は単射である。実際、2つの列が初めて <InlineMath math="k" /> 桁目で異なれば、値の差は</p>
                <BlockMath math="\frac{2}{3^k} - \sum_{j > k} \frac{2}{3^j} = \frac{2}{3^k} - \frac{1}{3^k} = \frac{1}{3^k} > 0" />
                <p>以上である。<InlineMath math="0, 2" /> の列全体はカントールの対角線論法により非可算なので、<InlineMath math="C" /> は非可算である。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>カントール集合の構成。<InlineMath math="C_n" /> は長さ <InlineMath math="3^{-n}" /> の <InlineMath math="2^n" /> 個の閉区間からなり、総長は <InlineMath math="(2/3)^n" /> である。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">
                カントール集合は「非可算なのに長さ <InlineMath math="0" />」という、直感に反する集合です。こうした集合を正しく扱えることが、ルベーグの理論の強みです。
            </p>

            <ContentBox type="remark" title="ルベーグの業績とジョルダン測度">
                <p>ルベーグ以前にも、ジョルダン（1892年）が「ジョルダン測度（ジョルダン容量）」を考えていました。これは集合を有限個の区間で内側と外側から挟み、内外の値が一致するときに測れるとするもので、有限加法的にしかふるまいません。たとえば <InlineMath math="\mathbb{Q} \cap [0, 1]" /> は、内側からは長さ <InlineMath math="0" />、外側からは長さ <InlineMath math="1" /> でしか挟めないので、ジョルダン可測ではありません。ルベーグ（1902年の学位論文）は、有限個を可算個の区間に置き換えることで、この集合に長さ <InlineMath math="0" /> を与えました。この「有限から可算へ」の一歩が、収束定理をもつ強力な積分論への扉を開きました。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ルベーグ測度の構成」の内容を、次にまとめます。続く §1.5 では「ボレル集合族とルベーグ可測集合」に進みます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ルベーグ外測度は、開区間による可算被覆の長さの総和の下限であり、区間の外測度は長さに等しい。</li>
                    <li>半直線はカラテオドリ可測であり、ルベーグ可測集合全体 <InlineMath math="\mathcal{L}" /> はボレル集合族を含む。その上のルベーグ測度は区間に長さを与える。</li>
                    <li>ルベーグ測度は平行移動で不変であり、<InlineMath math="c" /> 倍の拡大で <InlineMath math="|c|" /> 倍になる。</li>
                    <li>ルベーグ可測集合は、測度の意味で開集合により外側から、閉集合・コンパクト集合により内側から近似できる（正則性）。</li>
                    <li>ルベーグ測度は完備であり、カントール集合は非可算で測度 <InlineMath math="0" /> の集合である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
