import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CauchyKovalevskayaTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                常微分方程式では、ピカール＝リンデレーフの定理が解の局所的な存在と一意性を一般的に保証しました。偏微分方程式にも、データが実解析的（収束するべき級数で表される）な場合に、同様の一般的な存在定理があります。それがコーシー＝コワレフスカヤの定理です。この節では定理の主張と、その限界を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解を具体的に求められない方程式についても、解が存在するかどうかは問う価値があります。べき級数の係数を方程式から順に決めるという考えは、常微分方程式のときと同じです。</p>
            <p className="leading-relaxed">まず、定理が対象とする方程式の形をはっきりさせます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の主張</h2>

            <p className="leading-relaxed">
                未知関数 <InlineMath math="u(x, t)" />（<InlineMath math="x \in \mathbb{R}^n" />）について、時間方向の最高階の導関数について解けた形の方程式を考えます。
            </p>

            <ContentBox type="definition" title="Definition 9.3-1 (コワレフスカヤ型のコーシー問題)">
                <p>自然数 <InlineMath math="m" /> に対し、方程式</p>
                <BlockMath math="\partial_t^mu = F\big(x, t, (\partial_x^\beta\partial_t^ku)_{k<m,\ |\beta|+k\le m}\big)" />
                <p>と初期条件 <InlineMath math="\partial_t^ku(x, 0) = \phi_k(x)" />（<InlineMath math="k = 0, \ldots, m - 1" />）の組を、<b>コワレフスカヤ型</b>（正規形）の<b>コーシー問題</b>という。右辺には <InlineMath math="t" /> について <InlineMath math="m - 1" /> 階以下で、全体で <InlineMath math="m" /> 階以下の導関数だけが現れる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-1 (正規形かどうかの判定)">
                <p>(1) 波動方程式 <InlineMath math="u_{tt} = u_{xx}" /> は <InlineMath math="m = 2" /> で、右辺の <InlineMath math="u_{xx}" /> は <InlineMath math="t" /> について 0 階、全体で 2 階なので正規形である。</p>
                <p>(2) ラプラス方程式 <InlineMath math="u_{xx} + u_{yy} = 0" /> は、<InlineMath math="y" /> を時間変数と見て <InlineMath math="u_{yy} = -u_{xx}" /> と書けば正規形である。</p>
                <p>(3) 熱方程式 <InlineMath math="u_t = u_{xx}" /> は <InlineMath math="m = 1" /> だが、右辺の <InlineMath math="u_{xx}" /> は 2 階で <InlineMath math="m" /> を超えるので正規形でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正規形の問題では、実解析的なデータに対して解が局所的に存在します。
            </p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (コーシー＝コワレフスカヤの定理)">
                <p>Definition 9.3-1 のコーシー問題で、<InlineMath math="F" /> が原点（と初期値から定まる導関数の値）の近傍で実解析的で、<InlineMath math="\phi_k" /> が <InlineMath math="x = 0" /> の近傍で実解析的であるとする。このとき、<InlineMath math="(x, t) = (0, 0)" /> の近傍で実解析的な解がただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性を示し、存在は概略を述べる。</p>
                <p><b>テイラー係数の決定（一意性）。</b> 解 <InlineMath math="u" /> の原点での偏導関数 <InlineMath math="\partial_x^\beta\partial_t^ku(0, 0)" /> がすべて方程式とデータで決まることを、<InlineMath math="k" /> についての帰納法で示す。<InlineMath math="k < m" /> なら、初期条件を <InlineMath math="x" /> で微分して <InlineMath math="\partial_x^\beta\phi_k(0)" /> に等しい。<InlineMath math="k \ge m" /> なら、方程式を <InlineMath math="\partial_x^\beta\partial_t^{k-m}" /> で微分して原点で評価すると、左辺は求める値で、右辺は <InlineMath math="t" /> について <InlineMath math="k - 1" /> 階以下の導関数だけで表され、帰納法の仮定からすでに決まっている（<InlineMath math="F" /> の中の導関数は <InlineMath math="t" /> について <InlineMath math="m - 1" /> 階以下なので、<InlineMath math="k - m" /> 回微分しても <InlineMath math="k - 1" /> 階以下）。実解析的な関数はテイラー係数で決まるので、原点の連結な近傍で解は一意である。</p>
                <p><b>収束（存在の概略）。</b> こうして決めたテイラー級数が収束することを示せばよい。係数がすべて正で、<InlineMath math="F" /> と <InlineMath math="\phi_k" /> の係数の絶対値を上から抑える「優関数」を持つ問題を作る。この問題は具体的に解けて、その解の級数は収束する。もとの問題の係数の絶対値は優問題の係数以下であることが帰納法で示せるので、もとの級数も収束する（優級数の方法）。詳細は偏微分方程式で扱う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">係数が次々に決まっていく様子を追ってください。</p>

            <p className="leading-relaxed">
                証明の前半の手順を、具体的な非線形方程式で実行します。
            </p>

            <ContentBox type="example" title="Example 9.3-2 (テイラー係数の逐次計算)">
                <p><InlineMath math="u_t = u_x^2" />、<InlineMath math="u(x, 0) = x^2" /> を考える（<InlineMath math="m = 1" /> の正規形）。方程式と初期値から</p>
                <p>(1) <InlineMath math="u_t(x, 0) = (2x)^2 = 4x^2" /></p>
                <p>(2) <InlineMath math="u_{tt} = 2u_xu_{xt}" /> で、<InlineMath math="u_{xt}(x, 0) = 8x" /> なので <InlineMath math="u_{tt}(x, 0) = 32x^2" /></p>
                <p>である。<InlineMath math="t^k" /> の係数は順に <InlineMath math="x^2" />、<InlineMath math="4x^2" />、<InlineMath math="16x^2" /> で、<InlineMath math="(4t)^k x^2" /> の和を予想させる。実際</p>
                <BlockMath math="u = \frac{x^2}{1 - 4t} = x^2\sum_{k=0}^\infty(4t)^k" />
                <p>は <InlineMath math="u_t = 4x^2/(1 - 4t)^2 = u_x^2" /> を満たす。この解は <InlineMath math="t \to 1/4" /> で発散するので、<InlineMath math="t < 1/4" /> でしか存在しない。定理が保証するのは局所的な存在だけである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定理の仮定が満たされれば、解析的なデータから解析的な解が局所的に作れます。次に、仮定を外すと何が起こるかを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の限界</h2>

            <p className="leading-relaxed">
                正規形という仮定は本質的です。正規形でない熱方程式では、実解析的なデータでも <InlineMath math="t" /> のべき級数解が収束しないことがあります。
            </p>

            <ContentBox type="example" title="Example 9.3-3 (コワレフスカヤの例)">
                <p>熱方程式 <InlineMath math="u_t = u_{xx}" />、<InlineMath math="u(x, 0) = 1/(1 + x^2)" /> の解を <InlineMath math="t" /> のべき級数 <InlineMath math="\displaystyle \sum_ka_k(x)t^k" /> で求めると、方程式から <InlineMath math="\partial_t^ku = \partial_x^{2k}u" /> なので <InlineMath math="a_k = \partial_x^{2k}f/k!" /> である。<InlineMath math="\displaystyle f = \sum_j(-1)^jx^{2j}" />（<InlineMath math="|x| < 1" />）から <InlineMath math="f^{(2k)}(0) = (-1)^k(2k)!" /> なので、<InlineMath math="x = 0" /> では</p>
                <BlockMath math="a_k(0) = \frac{(-1)^k(2k)!}{k!}" />
                <p>である。比 <InlineMath math="|a_{k+1}(0)/a_k(0)| = (2k + 2)(2k + 1)/(k + 1) = 2(2k + 1)" /> は <InlineMath math="k \to \infty" /> で発散するので、級数はどの <InlineMath math="t \ne 0" /> でも収束しない。熱核による解（§7.3）は存在するが、<InlineMath math="t" /> について実解析的ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">存在を保証する定理があっても、解がデータの変化に対して安定かどうかは別の問題です。次節では、問題の立て方そのものを評価する基準を述べます。</p>

            <p className="leading-relaxed">
                コーシー＝コワレフスカヤの定理は一般的ですが、それだけでは偏微分方程式の問題設定として十分ではありません。
            </p>

            <ContentBox type="remark" title="定理の位置づけ">
                <p>定理は実解析的なデータに対して解の存在を保証しますが、データが <InlineMath math="C^\infty" /> 級なだけの場合には、方程式の型によって状況がまったく異なります。レヴィは、<InlineMath math="C^\infty" /> 級の右辺に対して解がまったく存在しない線形方程式の例を作りました。また、ラプラス方程式のコーシー問題は定理の仮定を満たしますが、解がデータに連続に依存しません（§9.4）。どのような問題設定が「正しい」かは、適切性の概念で判断します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「コーシー＝コワレフスカヤの定理」について見てきました。最後に、要点をまとめておきます。次の §9.4 では「適切問題の概念」を扱います。
            </p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>時間方向の最高階について解けた正規形のコーシー問題では、実解析的なデータに対して実解析的な局所解がただ一つ存在する。</li>
                    <li>解のテイラー係数は方程式とデータから逐次一意に決まり、収束は優級数の方法で示される。</li>
                    <li>解は局所的にしか存在しないことがある。</li>
                    <li>熱方程式は正規形でなく、実解析的なデータでも <InlineMath math="t" /> のべき級数解が発散することがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
