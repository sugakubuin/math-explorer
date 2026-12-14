import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function SubgradientsAndSubdifferential() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分できる凸関数は、どの接平面よりも上にありました。この性質を逆に定義に使うと、尖った点でも「傾き」が定まります。傾きは1つとは限らず、集合になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最適化では、絶対値や最大値を含む、尖った点をもつ関数が自然に現れます。しかも最小点がその尖った点になることが少なくありません。微分を使わずに傾きを語る必要があります。</p>
            <p className="leading-relaxed">それが劣勾配です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">劣勾配と劣微分</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (劣勾配・劣微分)">
                <p><InlineMath math="f" /> を真凸関数とする。<InlineMath math="g \in \mathbb{R}^n" /> がすべての <InlineMath math="z" /> で</p>
                <BlockMath math="f(z) \ge f(x) + \langle g, z - x\rangle" />
                <p>を満たすとき、<InlineMath math="g" /> を <InlineMath math="x" /> における <InlineMath math="f" /> の<b>劣勾配（subgradient）</b>という。その全体 <InlineMath math="\partial f(x)" /> を<b>劣微分（subdifferential）</b>という。<InlineMath math="x \notin \mathrm{dom}\,f" /> では <InlineMath math="\partial f(x) = \emptyset" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (絶対値の原点)">
                <p><InlineMath math="f(x) = |x|" /> では、<InlineMath math="|z| \ge gz" /> がすべての <InlineMath math="z" /> で成り立つのは <InlineMath math="|g| \le 1" /> のときである。よって <InlineMath math="\partial f(0) = [-1,1]" /> となる。<InlineMath math="x > 0" /> では <InlineMath math="\partial f(x) = \{1\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>絶対値の劣勾配。</>}>
                <Fig4_1_1 />
            </Figure>
            <p className="leading-relaxed">劣勾配は、点 <InlineMath math="(x, f(x))" /> でエピグラフを下から支える超平面の傾きです。定義の条件は <InlineMath math="g" /> についての1次不等式の集まりなので、次の性質がわかります。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (閉凸性とグラフの閉性)">
                <p>(1) <InlineMath math="\partial f(x)" /> は閉凸集合である。</p>
                <p>(2) <InlineMath math="f" /> が下半連続で、<InlineMath math="g_k \in \partial f(x_k)" />、<InlineMath math="x_k \to x" />、<InlineMath math="g_k \to g" /> ならば、<InlineMath math="g \in \partial f(x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\partial f(x)" /> は、<InlineMath math="g" /> の閉半空間の共通部分である。</p>
                <p>(2) <InlineMath math="f(z) \ge f(x_k) + \langle g_k, z - x_k\rangle" /> で下極限をとり、<InlineMath math="\displaystyle \liminf f(x_k) \ge f(x)" /> を使う。<InlineMath math="z \in \mathrm{dom}\,f" /> をとれば <InlineMath math="f(x) < \infty" /> もわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">劣勾配が <InlineMath math="0" /> を含むことは、その点が最小点であることを意味します。定義の不等式に <InlineMath math="g = 0" /> を代入すれば、すぐにわかります。この単純な事実が、後の最適性条件の中心です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">存在とコンパクト性</h2>
            <p className="leading-relaxed">劣勾配はいつ存在するでしょうか。定義域の相対的内部では必ず存在します。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (劣勾配の存在)">
                <p><InlineMath math="f" /> を真凸関数とする。</p>
                <p>(1) <InlineMath math="x \in \mathrm{ri}(\mathrm{dom}\,f)" /> ならば <InlineMath math="\partial f(x) \ne \emptyset" /> である。</p>
                <p>(2) <InlineMath math="x \in \mathrm{int}(\mathrm{dom}\,f)" /> ならば <InlineMath math="\partial f(x)" /> は空でないコンパクト凸集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 点 <InlineMath math="p = (x, f(x))" /> は <InlineMath math="\mathrm{ri}(\mathrm{epi}\,f)" /> に属さない。実際、<InlineMath math="(x, f(x) + 1)" /> から <InlineMath math="p" /> を越えて延長した点は <InlineMath math="\mathrm{epi}\,f" /> の外にある（Theorem 1.4-2）。よって Theorem 2.2-2 より、<InlineMath math="\{p\}" /> と <InlineMath math="\mathrm{epi}\,f" /> は固有分離できる。すなわち <InlineMath math="(a, \beta) \ne 0" /> で</p>
                <BlockMath math="\langle a, x\rangle + \beta f(x) \le \langle a, z\rangle + \beta s" />
                <p>がすべての <InlineMath math="(z, s) \in \mathrm{epi}\,f" /> で成り立ち、どこかで真の不等号となる。<InlineMath math="s" /> は大きくできるので <InlineMath math="\beta \ge 0" /> である。<InlineMath math="\beta = 0" /> とすると、<InlineMath math="\langle a, z - x\rangle \ge 0" />（<InlineMath math="z \in \mathrm{dom}\,f" />）で、ある <InlineMath math="z" /> では正である。<InlineMath math="x" /> は相対的内点なので、その <InlineMath math="z" /> から <InlineMath math="x" /> を越えて延長した点で <InlineMath math="\langle a, \cdot - x\rangle < 0" /> となり矛盾する。よって <InlineMath math="\beta > 0" /> で、<InlineMath math="g = -a/\beta" /> が劣勾配である。</p>
                <p>(2) 閉凸性は Proposition 4.1-1 による。Theorem 3.5-1 より、<InlineMath math="x" /> の近くで <InlineMath math="f" /> は定数 <InlineMath math="L" /> のリプシッツ連続である。<InlineMath math="g \in \partial f(x)" />、<InlineMath math="g \ne 0" /> に対し <InlineMath math="z = x + tg/\|g\|" /> とすると、<InlineMath math="t\|g\| \le f(z) - f(x) \le Lt" /> なので <InlineMath math="\|g\| \le L" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">境界の点では、劣勾配がないことがあります。</p>

            <ContentBox type="example" title="Example 4.1-2 (境界で劣微分が空)">
                <p><InlineMath math="x \ge 0" /> で <InlineMath math="f(x) = -\sqrt{x}" />、<InlineMath math="x < 0" /> で <InlineMath math="+\infty" /> とする。<InlineMath math="f \in \Gamma_0(\mathbb{R})" /> だが、<InlineMath math="-\sqrt{z} \ge gz" /> をすべての <InlineMath math="z > 0" /> で満たす <InlineMath math="g" /> はないので、<InlineMath math="\partial f(0) = \emptyset" /> である。グラフの接線が垂直になっている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">劣微分が空でないことは、支持超平面の定理から従います。エピグラフの境界の点を支える超平面が、垂直でなければ、その傾きが劣勾配になります。垂直になるのは定義域の端の場合です。</p>
            <p className="leading-relaxed">劣勾配の集合の大きさは、その点でのグラフの尖り具合を表していると考えることができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最大値公式</h2>
            <p className="leading-relaxed">劣微分と方向微分は、支持関数の関係で結ばれます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (最大値公式)">
                <p><InlineMath math="x \in \mathrm{int}(\mathrm{dom}\,f)" /> ならば、すべての <InlineMath math="d" /> で次が成り立つ。</p>
                <BlockMath math="f'(x; d) = \max_{g\in\partial f(x)}\langle g, d\rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \in \partial f(x)" /> ならば <InlineMath math="f(x + td) - f(x) \ge t\langle g, d\rangle" /> なので、<InlineMath math="f'(x;d) \ge \langle g, d\rangle" /> である。次に <InlineMath math="p = f'(x; \cdot)" /> は有限な劣線形関数（Proposition 3.5-1）なので凸で、Theorem 4.1-1 より <InlineMath math="g \in \partial p(d)" /> がある。<InlineMath math="p(w) \ge p(d) + \langle g, w - d\rangle" /> で <InlineMath math="w" /> を <InlineMath math="\lambda w" /> に替えて <InlineMath math="\lambda \to \infty" /> とすると <InlineMath math="p(w) \ge \langle g, w\rangle" />、<InlineMath math="w = 0" /> とすると <InlineMath math="p(d) \le \langle g, d\rangle" /> を得る。Proposition 3.5-1 (1) より <InlineMath math="f(z) - f(x) \ge p(z - x) \ge \langle g, z - x\rangle" /> なので <InlineMath math="g \in \partial f(x)" /> で、<InlineMath math="p(d) = \langle g, d\rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この公式は、<InlineMath math="f'(x;\cdot)" /> が <InlineMath math="\partial f(x)" /> の支持関数であることを述べています。ここから、微分可能性が劣微分の大きさで判定できます。</p>

            <ContentBox type="corollary" title="Corollary 4.1-1 (微分可能性の判定)">
                <p><InlineMath math="x \in \mathrm{int}(\mathrm{dom}\,f)" /> とする。<InlineMath math="f" /> が <InlineMath math="x" /> で微分可能であることは、<InlineMath math="\partial f(x)" /> が1点集合であることと同値で、そのとき <InlineMath math="\partial f(x) = \{\nabla f(x)\}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>微分可能ならば、<InlineMath math="g \in \partial f(x)" /> は <InlineMath math="\langle g, d\rangle \le \langle\nabla f(x), d\rangle" /> をすべての <InlineMath math="d" /> で満たすので <InlineMath math="g = \nabla f(x)" /> である。逆に <InlineMath math="\partial f(x) = \{g\}" /> ならば、Theorem 4.1-2 より <InlineMath math="f'(x; d) = \langle g, d\rangle" /> である。偏微分係数がすべて存在するので、Theorem 3.5-2 より微分可能である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="凸でない関数への拡張">
                <p>同じ定義は凸でない関数でも書けますが、劣勾配がほとんど存在しなくなります。リプシッツ関数に対しては、ラデマッハーの定理を使って、近くの勾配の極限の凸包をとるクラーク劣微分が定義されます。非平滑解析の基本的な道具です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>劣勾配は、グラフを下から支える1次関数の傾きである（Definition 4.1-1）。</li>
                    <li>劣微分は定義域の相対的内部で空でなく、内部ではコンパクトである（Theorem 4.1-1）。</li>
                    <li>方向微分は劣微分の支持関数である（Theorem 4.1-2）。</li>
                    <li>劣微分が1点であることは微分可能性と同値である（Corollary 4.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
