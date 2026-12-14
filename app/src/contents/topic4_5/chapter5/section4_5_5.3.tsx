import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function BiconjugateAndClosedConvexHull() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">共役を2回とると、もとの関数に戻るでしょうか。得られるのは、もとの関数の下にある最大の閉凸関数です。分離定理が、この結果を支えています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">1回の共役で、関数は傾きの世界に移りました。もう一度同じ操作を行うと、点の世界に戻ります。このとき、もとの情報がどれだけ残っているかが問題になります。</p>
            <p className="leading-relaxed">一般には、もとの関数より小さいか等しい関数が得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">双共役</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (双共役)">
                <p><InlineMath math="f^{**} = (f^*)^*" /> を <InlineMath math="f" /> の<b>双共役（biconjugate）</b>という。</p>
                <BlockMath math="f^{**}(x) = \sup_y\bigl(\langle x, y\rangle - f^*(y)\bigr)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (2つの谷をもつ関数)">
                <p><InlineMath math="f(x) = (x^2 - 1)^2" /> に対し、<InlineMath math="[-1,1]" /> で <InlineMath math="0" />、外で <InlineMath math="f" /> と等しい関数を <InlineMath math="h" /> とする。<InlineMath math="h'" /> は連続な単調非減少関数なので、<InlineMath math="h" /> は凸で <InlineMath math="f" /> 以下である。また <InlineMath math="f" /> 以下の凸関数 <InlineMath math="g" /> は <InlineMath math="g(\pm1) \le 0" /> を満たすので、<InlineMath math="[-1,1]" /> で <InlineMath math="0" /> 以下である。よって <InlineMath math="h" /> は最大の凸下界で、Theorem 5.3-1 より <InlineMath math="f^{**} = h" /> となる。2つの谷の底を結ぶ線分で、くぼみが埋められる。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>2 つの谷をもつ関数とその双共役。</>}>
                <Fig5_3_1 />
            </Figure>
            <p className="leading-relaxed">ヤング＝フェンシェルの不等式から <InlineMath math="f^{**} \le f" /> です。また定義より、<InlineMath math="f^{**}" /> は <InlineMath math="f" /> の下にあるアフィン関数全体の上限です。傾き <InlineMath math="y" /> のアフィン下界の中で最大のものが <InlineMath math="\langle \cdot, y\rangle - f^*(y)" /> だからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">具体例では、2つの谷の間の山が削られて、平らな部分に置き換わりました。下から支える直線では、へこんだ部分の形を再現できないためです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">閉凸関数はアフィン下界の上限</h2>
            <p className="leading-relaxed">鍵となるのは、閉真凸関数がアフィン下界で復元できることです。</p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (アフィン下界による復元)">
                <p><InlineMath math="g \in \Gamma_0(\mathbb{R}^n)" /> は、<InlineMath math="g" /> の下にあるアフィン関数全体の上限に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha < g(x_0)" /> のとき、<InlineMath math="g" /> の下にあり <InlineMath math="x_0" /> で <InlineMath math="\alpha" /> を超えるアフィン関数を作ればよい。<InlineMath math="x_0 \in \mathrm{dom}\,g" /> の場合は Theorem 3.3-1 である。<InlineMath math="x_0 \notin \mathrm{dom}\,g" /> とする。<InlineMath math="(x_0, \alpha)" /> と <InlineMath math="\mathrm{epi}\,g" /> を Theorem 2.2-1 で分離すると、<InlineMath math="(a, s)" />、<InlineMath math="\gamma" /> で</p>
                <BlockMath math="\langle a, x\rangle + st \le \gamma < \langle a, x_0\rangle + s\alpha" />
                <p>（<InlineMath math="(x,t) \in \mathrm{epi}\,g" />）となり、<InlineMath math="s \le 0" /> である。<InlineMath math="s < 0" /> ならば、Theorem 3.3-1 の証明と同じくアフィン関数が得られる。<InlineMath math="s = 0" /> の場合は、<InlineMath math="\ell_1(x) = \langle a, x\rangle - \gamma" /> が <InlineMath math="\mathrm{dom}\,g" /> 上で <InlineMath math="0" /> 以下、<InlineMath math="x_0" /> で正である。Theorem 3.3-1 のアフィン下界 <InlineMath math="\ell_0" /> をとると、任意の <InlineMath math="\lambda \ge 0" /> で <InlineMath math="\ell_0 + \lambda\ell_1" /> は <InlineMath math="g" /> の下にあり、<InlineMath math="\lambda" /> を大きくすれば <InlineMath math="x_0" /> での値は <InlineMath math="\alpha" /> を超える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">補題の内容は、エピグラフが閉凸集合なら、それを含む半空間の共通部分になるという事実の関数版です。垂直な超平面を避けるところに、技術的な注意が必要になります。</p>
            <p className="leading-relaxed">この事実は、非凸な目的関数を解析するときの出発点にもなります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最大の閉凸下界</h2>
            <p className="leading-relaxed">これで、双共役の正体がわかります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (双共役の特徴づけ)">
                <p><InlineMath math="f : \mathbb{R}^n \to (-\infty, +\infty]" /> は真の関数で、アフィン下界をもつとする。このとき <InlineMath math="f^{**}" /> は、<InlineMath math="f" /> 以下の下半連続な凸関数の中で最大のものである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.1-1 (1) より <InlineMath math="f^{**}" /> は下半連続な凸関数で、<InlineMath math="f^{**} \le f" /> である。<InlineMath math="g \le f" /> を下半連続な凸関数とする。アフィン下界 <InlineMath math="\ell" /> をとり、<InlineMath math="g_1 = \max(g, \ell)" /> とすると、<InlineMath math="g_1" /> は <InlineMath math="f" /> 以下の閉真凸関数である。Lemma 5.3-1 より <InlineMath math="g_1" /> はそのアフィン下界の上限で、それらは <InlineMath math="f" /> のアフィン下界でもある。<InlineMath math="f^{**}" /> は <InlineMath math="f" /> のアフィン下界の上限なので、<InlineMath math="g \le g_1 \le f^{**}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この最大の関数を、<InlineMath math="f" /> の<b>下半連続凸包（closed convex hull）</b>といいます。エピグラフで述べると、<InlineMath math="\mathrm{epi}\,f^{**}" /> は <InlineMath math="\mathrm{epi}\,f" /> の閉凸包になります。</p>

            <ContentBox type="example" title="Example 5.3-2 (指示関数の双共役)">
                <p>空でない集合 <InlineMath math="C" /> に対し、<InlineMath math="\delta_C^* = \sigma_C" /> の共役は、<InlineMath math="f = \delta_C" /> 以下の最大の閉凸関数である。それは閉凸包の指示関数なので</p>
                <BlockMath math="\sigma_C^* = \delta_{\overline{\mathrm{conv}}\,C}" />
                <p>となる。これは Theorem 2.5-1 の言い換えである。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="アフィン下界がない場合">
                <p><InlineMath math="f(x) = -x^2" /> のようにアフィン下界がない関数では、<InlineMath math="f^* \equiv +\infty" /> となり、<InlineMath math="f^{**} \equiv -\infty" /> です。この場合も、下にある閉凸関数が <InlineMath math="-\infty" /> しかないという意味で、結果は整合しています。</p>
            </ContentBox>
            <p className="leading-relaxed">双共役は、非凸な問題を凸な問題で下から近似するときの基準を与えます。次節では、もとの関数が完全に復元される条件と、その帰結をまとめます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="f^{**} \le f" /> で、<InlineMath math="f^{**}" /> は <InlineMath math="f" /> のアフィン下界全体の上限である（Definition 5.3-1）。</li>
                    <li>閉真凸関数はアフィン下界の上限で復元できる（Lemma 5.3-1）。</li>
                    <li><InlineMath math="f^{**}" /> は <InlineMath math="f" /> 以下の最大の下半連続凸関数である（Theorem 5.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
