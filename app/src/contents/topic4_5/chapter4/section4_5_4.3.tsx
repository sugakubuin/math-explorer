import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SumRuleAndConstraintQualification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="(f + g)' = f' + g'" /> にあたる公式は、劣微分でも成り立つでしょうか。一方の包含は常に成り立ちますが、逆には条件が要ります。この条件が、凸解析で「制約想定」と呼ばれるものの原型です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">複雑な目的関数は、単純な関数の和として書かれることがほとんどです。各項の劣微分から全体の劣微分を組み立てられれば、計算が可能になります。その規則が和の公式です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一般に成り立つ包含</h2>

            <ContentBox type="proposition" title="Proposition 4.3-1 (和の包含)">
                <p>真凸関数 <InlineMath math="f, g" /> に対し、すべての <InlineMath math="x" /> で次が成り立つ。</p>
                <BlockMath math="\partial f(x) + \partial g(x) \subset \partial(f+g)(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in \partial f(x)" />、<InlineMath math="b \in \partial g(x)" /> に対する2つの劣勾配不等式を足すと、<InlineMath math="a + b" /> の不等式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">等号が成り立たない例を見ます。</p>

            <ContentBox type="example" title="Example 4.3-1 (接する2つの円板)">
                <p><InlineMath math="\mathbb{R}^2" /> で、中心 <InlineMath math="(1,0)" /> と <InlineMath math="(-1,0)" />、半径 <InlineMath math="1" /> の閉円板を <InlineMath math="C, D" /> とする。<InlineMath math="C \cap D = \{0\}" /> なので <InlineMath math="\partial(\delta_C + \delta_D)(0) = \mathbb{R}^2" /> である。一方 <InlineMath math="N_C(0)" /> と <InlineMath math="N_D(0)" /> はともに <InlineMath math="x_1" /> 軸上の半直線で、和は <InlineMath math="x_1" /> 軸にすぎない。2つの円板が接していて、内部が交わらないことが原因である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">反例では、2つの定義域が1点で接しているだけでした。個々の関数の情報を足しても、接していることから生じる方向は出てきません。定義域がしっかり交わることが必要です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">和の公式</h2>
            <p className="leading-relaxed">定義域の相対的内部が交われば、このような退化は起こりません。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (モロー＝ロッカフェラーの定理)">
                <p>真凸関数 <InlineMath math="f, g" /> が</p>
                <BlockMath math="\mathrm{ri}(\mathrm{dom}\,f) \cap \mathrm{ri}(\mathrm{dom}\,g) \ne \emptyset" />
                <p>を満たすならば、すべての <InlineMath math="x" /> で次が成り立つ。</p>
                <BlockMath math="\partial(f+g)(x) = \partial f(x) + \partial g(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s \in \partial(f+g)(x)" /> とし、<InlineMath math="h(z) = f(z) - f(x) - \langle s, z - x\rangle" /> とする。仮定は <InlineMath math="h(z) \ge g(x) - g(z)" /> と書ける。<InlineMath math="\mathbb{R}^{n+1}" /> の凸集合</p>
                <BlockMath math="\begin{aligned} E_1 &= \{(z, r) \mid h(z) \le r\}, \\ E_2 &= \{(z, r) \mid r \le g(x) - g(z)\} \end{aligned}" />
                <p>を考える。相対的内点は上下に少し延長できるので、<InlineMath math="\mathrm{ri}\,E_1" /> の点では <InlineMath math="h(z) < r" />、<InlineMath math="\mathrm{ri}\,E_2" /> の点では <InlineMath math="r < g(x) - g(z)" /> である。よって2つの相対的内部は交わらず、Theorem 2.2-2 より固有分離できる。すなわち <InlineMath math="(a, \beta) \ne 0" /> で</p>
                <BlockMath math="\langle a, z\rangle + \beta r \le \langle a, w\rangle + \beta r'" />
                <p>が <InlineMath math="(z,r) \in E_2" />、<InlineMath math="(w,r') \in E_1" /> で成り立ち、どこかで真の不等号となる。<InlineMath math="r'" /> は大きくできるので <InlineMath math="\beta \ge 0" /> である。</p>
                <p><InlineMath math="\beta = 0" /> ならば <InlineMath math="a" /> は <InlineMath math="\mathrm{dom}\,g" /> と <InlineMath math="\mathrm{dom}\,f" /> を分ける。共通の相対的内点 <InlineMath math="u" /> では <InlineMath math="\langle a, u\rangle" /> が両側の境になるので、延長の性質から、両方の定義域で <InlineMath math="\langle a, \cdot\rangle" /> は定数 <InlineMath math="\langle a, u\rangle" /> となり、固有性に反する。よって <InlineMath math="\beta = 1" /> とできる。<InlineMath math="z = x" />、<InlineMath math="r = 0" /> とすると <InlineMath math="h(w) \ge \langle -a, w - x\rangle" />、すなわち <InlineMath math="s - a \in \partial f(x)" /> である。<InlineMath math="w = x" />、<InlineMath math="r' = 0" /> とすると <InlineMath math="g(z) \ge g(x) + \langle a, z - x\rangle" />、すなわち <InlineMath math="a \in \partial g(x)" /> である。よって <InlineMath math="s = (s - a) + a" /> は右辺に属する。逆の包含は Proposition 4.3-1 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">有限個の和でも同じです。帰納法には Theorem 1.4-4 (1) を使い、相対的内部全体が交わることを仮定します。</p>

            <ContentBox type="example" title="Example 4.3-2 (2次関数と1ノルム)">
                <p><InlineMath math="F(x) = \|x - b\|^2/2 + \lambda\|x\|_1" />（<InlineMath math="\lambda > 0" />）は、どちらの項も全体で有限なので和の公式が使える。</p>
                <BlockMath math="\partial F(x) = x - b + \lambda\,\partial\|x\|_1" />
                <p>第1項は微分可能なので、劣微分は勾配 <InlineMath math="x - b" /> だけである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定理の証明では、分離定理が使われます。和の劣勾配を2つに分けるということは、2つのエピグラフに関する集合の間に超平面を差し込むことにあたります。</p>
            <p className="leading-relaxed">指示関数に適用すると、制約が複数ある場合の法線錐が、各制約の法線錐の和になることがわかります。これは最適性条件で乗数が現れる原因です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">法線錐の共通部分</h2>
            <p className="leading-relaxed">指示関数に適用すると、集合の共通部分の法線錐の公式になります。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (共通部分の法線錐)">
                <p>凸集合 <InlineMath math="C, D" /> が <InlineMath math="\mathrm{ri}\,C \cap \mathrm{ri}\,D \ne \emptyset" /> を満たすならば、<InlineMath math="x \in C \cap D" /> で次が成り立つ。</p>
                <BlockMath math="N_{C \cap D}(x) = N_C(x) + N_D(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\delta_{C\cap D} = \delta_C + \delta_D" /> に Theorem 4.3-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="多面体では条件が弱くてよい">
                <p><InlineMath math="C, D" /> がともに多面体ならば、<InlineMath math="C \cap D \ne \emptyset" /> だけで法線錐の公式が成り立ちます。Proposition 4.2-1 から直接確かめられます。線形制約では制約想定が不要になるのは、この事実の現れです。</p>
            </ContentBox>
            <p className="leading-relaxed">和の公式の仮定は、以後の定理にも繰り返し現れます。実際の問題では、一方の関数が全体で有限であれば自動的に満たされるので、確認は簡単なことが多いです。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\partial f + \partial g \subset \partial(f+g)" /> はつねに成り立つ（Proposition 4.3-1）。</li>
                    <li>接するだけの場合には等号が破れる（Example 4.3-1）。</li>
                    <li>定義域の相対的内部が交われば等号が成り立つ（Theorem 4.3-1）。</li>
                    <li>同じ条件で、法線錐の和の公式が成り立つ（Corollary 4.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
