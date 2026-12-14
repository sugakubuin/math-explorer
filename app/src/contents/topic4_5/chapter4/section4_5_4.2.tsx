import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_3, Fig4_2_4 } from '../figures/Figures';

export default function SubdifferentialExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">よく現れる関数の劣微分を計算しておきます。ノルム、最大値、指示関数の3つを知っていれば、後の計算規則と組み合わせて大半の問題を扱えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">劣微分を定義から直接求めるには、すべての点で成り立つ不等式を調べる必要があります。代表的な関数の結果を知っておけば、実際の計算はずっと簡単になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムの劣微分</h2>

            <ContentBox type="example" title="Example 4.2-1 (ユークリッドノルム)">
                <p><InlineMath math="f(x) = \|x\|" /> とする。<InlineMath math="x \ne 0" /> では微分可能で <InlineMath math="\partial f(x) = \{x/\|x\|\}" /> である。<InlineMath math="x = 0" /> では、<InlineMath math="\|z\| \ge \langle g, z\rangle" /> がすべての <InlineMath math="z" /> で成り立つ条件は <InlineMath math="\|g\| \le 1" /> なので、<InlineMath math="\partial f(0)" /> は閉単位球である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (1ノルム)">
                <p><InlineMath math="\displaystyle f(x) = \|x\|_1 = \sum|x_i|" /> では、不等式が成分ごとに分かれる。<InlineMath math="g \in \partial f(x)" /> は、<InlineMath math="x_i \ne 0" /> で <InlineMath math="g_i = \mathrm{sgn}\,x_i" />、<InlineMath math="x_i = 0" /> で <InlineMath math="g_i \in [-1,1]" /> となるベクトルである。原点では <InlineMath math="\partial f(0) = [-1,1]^n" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">原点でのノルムの劣微分は、「傾きの許容範囲」を表しています。この集合が大きいことが、1ノルムを使った最小化で解の成分が <InlineMath math="0" /> になりやすい理由です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">原点以外では通常の勾配で、原点では単位球全体になります。尖った点では、周囲の点の勾配の極限がすべて劣勾配に含まれ、その間を埋めたものが集合全体だと理解できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最大値関数</h2>
            <p className="leading-relaxed">滑らかな関数の最大値は、切り替わる点で尖ります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (最大値関数の劣微分)">
                <p><InlineMath math="f_1, \ldots, f_m" /> を <InlineMath math="\mathbb{R}^n" /> 上の微分可能な凸関数、<InlineMath math="\displaystyle f = \max_i f_i" /> とし、<InlineMath math="I(x) = \{i \mid f_i(x) = f(x)\}" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="\partial f(x) = \mathrm{conv}\{\nabla f_i(x) \mid i \in I(x)\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="i \notin I(x)" /> では、小さい <InlineMath math="t > 0" /> で <InlineMath math="f_i(x + td) < f(x + td)" /> なので、有効な添字だけが効き、</p>
                <BlockMath math="f'(x; d) = \max_{i\in I(x)}\langle\nabla f_i(x), d\rangle" />
                <p>となる。この右辺は、定理の右辺の凸包 <InlineMath math="S" /> の支持関数である（Proposition 2.5-1 (4)）。一方 Theorem 4.1-2 より、左辺は <InlineMath math="\partial f(x)" /> の支持関数である。<InlineMath math="S" /> と <InlineMath math="\partial f(x)" /> はともに閉凸集合なので、Corollary 2.5-1 より一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">1変数の例で、尖った点の劣微分を読み取ります。</p>

            <ContentBox type="example" title="Example 4.2-3 (折れ線の関数)">
                <p><InlineMath math="f(x) = \max\{-x, 0, 2x - 2\}" /> では、<InlineMath math="x = 0" /> で有効な傾きは <InlineMath math="-1" /> と <InlineMath math="0" /> なので <InlineMath math="\partial f(0) = [-1, 0]" /> である。<InlineMath math="x = 1" /> では <InlineMath math="0" /> と <InlineMath math="2" /> が有効で <InlineMath math="\partial f(1) = [0, 2]" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>折れ線の関数の劣勾配。</>}>
                <Fig4_2_3 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最大値関数では、その点で最大を実現している関数だけが劣微分に寄与します。実現していない関数は、点を少し動かしても値に影響しないからです。</p>
            <p className="leading-relaxed">1ノルムの結果は、成分ごとに1変数の絶対値の場合を並べたものです。変数が分かれている関数は、このように成分ごとに計算できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">指示関数と法線錐</h2>
            <p className="leading-relaxed">指示関数の劣微分は、集合の幾何を表します。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (法線錐)">
                <p>凸集合 <InlineMath math="C" /> の点 <InlineMath math="x" /> に対し</p>
                <BlockMath math="N_C(x) = \{g \mid \langle g, z - x\rangle \le 0\ (z \in C)\}" />
                <p>を <InlineMath math="x" /> における <InlineMath math="C" /> の<b>法線錐（normal cone）</b>という。<InlineMath math="x \notin C" /> では <InlineMath math="N_C(x) = \emptyset" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-4 (区間と球の法線錐)">
                <p><InlineMath math="C = [0,1]" /> では <InlineMath math="N_C(0) = (-\infty, 0]" />、<InlineMath math="N_C(1) = [0, \infty)" /> で、内点では <InlineMath math="\{0\}" /> である。単位球の境界点 <InlineMath math="x" /> では <InlineMath math="N_C(x) = \{\lambda x \mid \lambda \ge 0\}" /> となる。内点の法線錐はつねに <InlineMath math="\{0\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.2-2" caption={<>区間と球の法線錐。</>}>
                <Fig4_2_4 />
            </Figure>
            <p className="leading-relaxed">劣勾配の定義を <InlineMath math="\delta_C" /> に当てはめると、<InlineMath math="\partial\delta_C(x) = N_C(x)" /> です。また Theorem 2.1-2 は、<InlineMath math="p = P_C x" /> が <InlineMath math="x - p \in N_C(p)" /> と同値であることを述べています。多面体では、法線錐が具体的に書けます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (多面体の法線錐)">
                <p><InlineMath math="P = \{x \mid \langle a_i, x\rangle \le b_i\}" /> の点 <InlineMath math="x" /> で有効な添字の集合を <InlineMath math="I" /> とすると、次が成り立つ。</p>
                <BlockMath math="N_P(x) = \mathrm{cone}\{a_i \mid i \in I\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L = \{d \mid \langle a_i, d\rangle \le 0\ (i \in I)\}" /> とする。<InlineMath math="d \in L" /> ならば小さい <InlineMath math="t > 0" /> で <InlineMath math="x + td \in P" /> であり、逆に <InlineMath math="z \in P" /> ならば <InlineMath math="z - x \in L" /> である。よって <InlineMath math="N_P(x) = L^\circ" /> となり、Corollary 2.3-1 より右辺に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="勾配の代わりに集合を">
                <p>劣微分は1点とは限らないので、「勾配を計算する」代わりに「集合を決定する」ことになります。数値アルゴリズムでは、その中の1つの元を取り出せれば十分な場合が多くあります。深層学習で使う活性化関数の尖った点の扱いも、その一例です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ノルムは原点で尖り、劣微分は集合になる。ユークリッドノルムでは単位球、1ノルムでは立方体である（Example 4.2-1、Example 4.2-2）。</li>
                    <li>最大値関数の劣微分は、有効な勾配の凸包である（Theorem 4.2-1）。</li>
                    <li>指示関数の劣微分は法線錐である（Definition 4.2-1）。</li>
                    <li>多面体の法線錐は、有効な制約の係数ベクトルの凸錐包である（Proposition 4.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
