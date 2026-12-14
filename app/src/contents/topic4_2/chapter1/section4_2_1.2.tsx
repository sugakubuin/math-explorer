import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AnalyticContinuationDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">べき級数 <InlineMath math="\displaystyle \sum z^n" /> は単位円板でしか収束しませんが、その和 <InlineMath math="1/(1-z)" /> は <InlineMath math="z = 1" /> 以外の全平面で意味をもちます。このように、正則関数の定義域を正則性を保ったまま広げる操作が解析接続です。本節では、その定義を3段階で与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">この現象は、定義式の収束範囲が、関数そのものの本来の定義域とは限らないことを示しています。式の形に縛られずに関数を扱うために、接続という考え方を整えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">関数要素と直接接続</h2>
            <p className="leading-relaxed">接続を議論するには、関数を定義域とセットで考える必要があります。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (関数要素)">
                <p>領域 <InlineMath math="D" /> と正則関数 <InlineMath math="f \in \mathcal{O}(D)" /> の組 <InlineMath math="(f, D)" /> を<b>関数要素（function element）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (同じ式でも別の要素)">
                <p><InlineMath math="\displaystyle f(z) = \sum_{n=0}^\infty z^n" /> と単位円板 <InlineMath math="\mathbb{D}" /> の組 <InlineMath math="(f, \mathbb{D})" /> は関数要素である。<InlineMath math="1/(1-z)" /> と <InlineMath math="\mathbb{C} \setminus \{1\}" /> の組は、定義域が異なるので別の関数要素である。</p>
            </ContentBox>
            <p className="leading-relaxed">2つの要素が重なりの上で一致するとき、一方は他方の定義域を広げたものと見なせます。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (直接接続)">
                <p>関数要素 <InlineMath math="(f_1, D_1)" />、<InlineMath math="(f_2, D_2)" /> について、<InlineMath math="D_1 \cap D_2" /> が空でない領域であり、その上で</p>
                <BlockMath math="f_1 = f_2" />
                <p>が成り立つとき、<InlineMath math="(f_2, D_2)" /> を <InlineMath math="(f_1, D_1)" /> の<b>直接接続（direct analytic continuation）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (べき級数の再展開)">
                <p><InlineMath math="\displaystyle (\sum z^n, \mathbb{D})" /> に対し、点 <InlineMath math="-1/2" /> を中心とする展開</p>
                <BlockMath math="g(z) = \sum_{n=0}^\infty \frac{(z + 1/2)^n}{(3/2)^{n+1}}" />
                <p>は円板 <InlineMath math="D_2 = \{|z + 1/2| < 3/2\}" /> で収束し、そこで <InlineMath math="1/(1-z)" /> に等しい。よって <InlineMath math="(g, D_2)" /> は直接接続である。</p>
            </ContentBox>
            <p className="leading-relaxed">直接接続は、行き先の領域を決めれば高々1通りです。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (直接接続の一意性)">
                <p><InlineMath math="(f_1, D_1)" /> の直接接続 <InlineMath math="(g, D_2)" />、<InlineMath math="(h, D_2)" /> があれば、<InlineMath math="D_2" /> 上で次が成り立つ。</p>
                <BlockMath math="g = h" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D_1 \cap D_2" /> は空でない開集合で、そこで <InlineMath math="g = f_1 = h" /> である。<InlineMath math="D_2" /> は領域なので、Theorem 1.1-1 より <InlineMath math="g = h" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">1回の接続で広がる範囲は、隣り合う定義域の重なり方で決まります。遠くまで広げるには、少しずつ接続を重ねる必要があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">接続の鎖</h2>
            <p className="leading-relaxed">直接接続を繰り返すと、最初の定義域から遠く離れた場所へ到達できます。</p>

            <ContentBox type="definition" title="Definition 1.2-3 (間接接続)">
                <p>関数要素の有限列 <InlineMath math="(f_1, D_1), \ldots, (f_n, D_n)" /> で、各 <InlineMath math="(f_{k+1}, D_{k+1})" /> が <InlineMath math="(f_k, D_k)" /> の直接接続であるものを<b>接続の鎖</b>という。このとき <InlineMath math="(f_n, D_n)" /> を <InlineMath math="(f_1, D_1)" /> の<b>解析接続（analytic continuation）</b>という。直接接続でない解析接続を<b>間接接続</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (対数を一周させる)">
                <p><InlineMath math="k = 0, 1, 2, 3" /> に対し、中心 <InlineMath math="i^k" />、半径 <InlineMath math="1" /> の円板を <InlineMath math="D_k" /> とし、<InlineMath math="D_k" /> 上の対数の分枝で偏角が <InlineMath math="k\pi/2" /> に近いものを <InlineMath math="L_k" /> とする。隣り合う <InlineMath math="L_k" /> と <InlineMath math="L_{k+1}" /> は重なりで一致する。さらに <InlineMath math="D_0" /> 上で偏角が <InlineMath math="2\pi" /> に近い分枝 <InlineMath math="L_4" /> も <InlineMath math="L_3" /> の直接接続である。しかし <InlineMath math="L_4 = L_0 + 2\pi i" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">この例からわかるように、鎖の両端の定義域が同じでも、関数が同じとは限りません。直接接続の関係は推移的ではないのです。そこで、どの道筋をたどって接続したかを明示する定義を用意します。以下、曲線とは連続写像 <InlineMath math="\gamma : [0,1] \to \mathbb{C}" /> のことです。</p>

            <ContentBox type="definition" title="Definition 1.2-4 (曲線に沿った解析接続)">
                <p>各 <InlineMath math="t \in [0,1]" /> に、中心 <InlineMath math="\gamma(t)" /> の開円板 <InlineMath math="D_t" /> と <InlineMath math="f_t \in \mathcal{O}(D_t)" /> が与えられ、次を満たすとする。各 <InlineMath math="t" /> に <InlineMath math="\delta > 0" /> があり、<InlineMath math="|s - t| < \delta" /> ならば <InlineMath math="\gamma(s) \in D_t" /> で、<InlineMath math="D_s \cap D_t" /> 上で</p>
                <BlockMath math="f_s = f_t" />
                <p>が成り立つ。このとき族 <InlineMath math="(f_t, D_t)" /> を<b>曲線 <InlineMath math="\gamma" /> に沿った解析接続（analytic continuation along a curve）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (単位円に沿う対数)">
                <p><InlineMath math="\gamma(t) = e^{2\pi it}" /> とし、<InlineMath math="D_t" /> を中心 <InlineMath math="\gamma(t)" />、半径 <InlineMath math="1" /> の円板とする。<InlineMath math="D_t" /> 上の対数の分枝 <InlineMath math="f_t" /> で <InlineMath math="f_t(\gamma(t)) = 2\pi it" /> となるものをとると、これは <InlineMath math="\gamma" /> に沿った解析接続である。始点と終点はともに <InlineMath math="1" /> だが、<InlineMath math="f_1 = f_0 + 2\pi i" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">この定義は連続的な族を使いますが、実際には有限個の鎖で表せます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (有限個の鎖への帰着)">
                <p><InlineMath math="\gamma" /> に沿った解析接続 <InlineMath math="(f_t, D_t)" /> に対し、有限個の <InlineMath math="s_0 = 0, s_1, \ldots, s_n = 1" /> を選んで、<InlineMath math="(f_{s_k}, D_{s_k})" /> がこの順で接続の鎖となるようにできる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="t" /> に定義の <InlineMath math="\delta_t" /> をとる。開区間 <InlineMath math="(t - \delta_t, t + \delta_t)" /> は <InlineMath math="[0,1]" /> を覆うので、ルベーグ数の補題より、分割 <InlineMath math="0 = t_0 < \cdots < t_m = 1" /> を十分細かくとると、各小区間 <InlineMath math="[t_{k}, t_{k+1}]" /> はある <InlineMath math="(\tau_k - \delta_{\tau_k}, \tau_k + \delta_{\tau_k})" /> に含まれる。このとき <InlineMath math="\gamma(t_k), \gamma(t_{k+1}) \in D_{\tau_k}" /> で、<InlineMath math="f_{t_k}" /> と <InlineMath math="f_{t_{k+1}}" /> はともに重なりで <InlineMath math="f_{\tau_k}" /> に一致する。円板の交わりは凸領域だから、<InlineMath math="t_k, \tau_k, t_{k+1}" /> の順に要素を並べると、隣り合うものは直接接続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">接続できない境界</h2>
            <p className="leading-relaxed">どんな関数でも円板の外へ接続できるわけではありません。収束円周のすべての点が障害になることがあります。</p>

            <ContentBox type="example" title="Example 1.2-5 (自然境界)">
                <p><InlineMath math="\displaystyle f(z) = \sum_{n=1}^\infty z^{n!}" /> は <InlineMath math="\mathbb{D}" /> で正則である。<InlineMath math="\zeta = e^{2\pi ip/q}" />（<InlineMath math="p, q" /> は整数、<InlineMath math="q \ge 1" />）とすると、<InlineMath math="n \ge q" /> では <InlineMath math="\zeta^{n!} = 1" /> なので、<InlineMath math="0 < r < 1" /> に対し <InlineMath math="f(r\zeta)" /> は有限和と <InlineMath math="\displaystyle \sum_{n \ge q} r^{n!}" /> の和である。後者は <InlineMath math="r \to 1" /> で <InlineMath math="\infty" /> に発散する。このような <InlineMath math="\zeta" /> は単位円周で稠密なので、<InlineMath math="f" /> は円周上のどの点の近傍へも正則に接続できない。</p>
            </ContentBox>
            <p className="leading-relaxed">このような境界を<b>自然境界（natural boundary）</b>といいます。</p>

            <ContentBox type="remark" title="接続は「計算」ではなく「性質」">
                <p>解析接続の結果は、定義式の形には依存しません。ゼータ関数 <InlineMath math="\displaystyle \sum n^{-s}" /> は実部が <InlineMath math="1" /> より大きい範囲で定義されますが、接続した関数の <InlineMath math="s = -1" /> での値は <InlineMath math="-1/12" /> です。これは発散級数 <InlineMath math="1 + 2 + 3 + \cdots" /> の和ではなく、接続された正則関数の値です。接続が一意であることが、こうした値に確かな意味を与えています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>関数要素は正則関数と定義域の組で、重なりで一致する要素を直接接続という（Definition 1.2-1、Definition 1.2-2）。</li>
                    <li>直接接続を繰り返すと値が変わりうる（Example 1.2-3）。</li>
                    <li>曲線に沿った解析接続は、有限個の鎖で表せる（Proposition 1.2-2）。</li>
                    <li>収束円周全体が自然境界となる級数がある（Example 1.2-5）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
