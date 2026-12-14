import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WedgeProduct() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分形式どうしは掛け合わせることができます。次数が足し算になり、順序の交換で符号が変わりうる積です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2本の辺の作る平行四辺形の面積は、2つの方向の情報を同時に使って決まります。1次の形式を掛け合わせて、このような量を作るのがウェッジ積です。</p>
            <p className="leading-relaxed">積の順序を入れ替えたときの符号の変化と、ベクトルを代入したときの値の計算が要点になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ウェッジ積の定義</h2>

            <ContentBox type="definition" title="Definition 6.2-1 (ウェッジ積)">
                <p><InlineMath math="\omega \in \Omega^k(M)" />、<InlineMath math="\eta \in \Omega^l(M)" /> に対し、各点の外積代数の積をとった</p>
                <BlockMath math="(\omega \wedge \eta)_p = \omega_p \wedge \eta_p" />
                <p>を<b>ウェッジ積（wedge product）</b>、または外積という。<InlineMath math="0" /> 次の <InlineMath math="f" /> との積は <InlineMath math="f\omega" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (1次形式の積)">
                <p><InlineMath math="\omega = x\,dx + y\,dy" />、<InlineMath math="\eta = -y\,dx + x\,dy" /> では</p>
                <BlockMath math="\begin{aligned} \omega \wedge \eta &= x^2\,dx \wedge dy - y^2\,dy \wedge dx \\ &= (x^2 + y^2)\,dx \wedge dy \end{aligned}" />
                <p>である。</p>
            </ContentBox>
            <p className="leading-relaxed">係数どうしの積と和で計算できるので、<InlineMath math="\omega \wedge \eta" /> は滑らかな <InlineMath math="(k+l)" />-形式です。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (代数的性質)">
                <p>ウェッジ積は <InlineMath math="C^\infty(M)" /> 双線形で結合的であり、次が成り立つ。</p>
                <BlockMath math="\eta \wedge \omega = (-1)^{kl}\,\omega \wedge \eta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>双線形性と結合法則は、各点の外積代数の性質である。1次の元の反対称性 <InlineMath math="\alpha \wedge \beta = -\beta \wedge \alpha" /> を使うと、<InlineMath math="k" /> 個の1次の元を <InlineMath math="l" /> 個の1次の元の後ろに移すのに <InlineMath math="kl" /> 回の交換がいる。一般の形式は1次の元の積の和なので、双線形性から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに奇数次の形式は <InlineMath math="\omega \wedge \omega = 0" /> です。偶数次ではそうとは限りません。</p>
            <p className="leading-relaxed">奇数次の形式どうしは、順序を入れ替えると符号が変わります。一方、少なくとも片方が偶数次であれば、交換できます。次数の積の偶奇で符号が決まると覚えてください。</p>
            <p className="leading-relaxed">具体的な計算では、同じ <InlineMath math="dx^i" /> が2回現れる項を消し、残った項を添字の小さい順に並べ替えます。並べ替えのたびに符号が変わることに注意します。</p>

            <p className="leading-relaxed">次数が偶数の場合の例を挙げます。</p>

            <ContentBox type="example" title="Example 6.2-2 (平方が零でない2次形式)">
                <p><InlineMath math="\mathbb{R}^4" /> の <InlineMath math="\omega = dx^1 \wedge dx^2 + dx^3 \wedge dx^4" /> は</p>
                <BlockMath math="\omega \wedge \omega = 2\,dx^1 \wedge dx^2 \wedge dx^3 \wedge dx^4" />
                <p>となり、<InlineMath math="0" /> でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">値の公式は、行列式に似た形をしています。実際、1次形式をいくつか掛けた形式の値は、各形式に各ベクトルを代入した値を並べた行列の行列式になります。</p>
            <p className="leading-relaxed">代入の公式を使うと、基底の形式の値が <InlineMath math="0" /> か <InlineMath math="\pm 1" /> になることも確かめられます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">交代形式としての値</h2>
            <p className="leading-relaxed">ベクトルを代入した値は、順列にわたる和で書けます。</p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (値の公式)">
                <p>1次形式 <InlineMath math="\alpha" /> と <InlineMath math="k" />-形式 <InlineMath math="\eta" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &(\alpha \wedge \eta)(v_0, \ldots, v_k) \\ &\quad = \sum_{i=0}^k(-1)^i\alpha(v_i)\, \eta(v_0, \ldots, \widehat{v_i}, \ldots, v_k) \end{aligned}" />
                <p>ここで <InlineMath math="\widehat{v_i}" /> は <InlineMath math="v_i" /> を除くことを表す。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺は <InlineMath math="\eta" /> について線形なので、<InlineMath math="\eta = \beta^1 \wedge \cdots \wedge \beta^k" /> としてよい。左辺は、<InlineMath math="\alpha, \beta^1, \ldots, \beta^k" /> を行に、<InlineMath math="v_0, \ldots, v_k" /> を列にした行列式である。第1行で余因子展開すると右辺になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的なベクトルを代入して確かめます。</p>

            <ContentBox type="example" title="Example 6.2-3 (2次形式の値)">
                <p><InlineMath math="(\alpha \wedge \beta)(u,v) = \alpha(u)\beta(v) - \alpha(v)\beta(u)" /> である。<InlineMath math="\mathbb{R}^3" /> で <InlineMath math="dx \wedge dy" /> に <InlineMath math="u = (1,0,5)" />、<InlineMath math="v = (2,3,7)" /> を代入すると <InlineMath math="3" /> になる。<InlineMath math="z" /> 成分は影響しない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ベクトル積との関係">
                <p><InlineMath math="\mathbb{R}^3" /> で1次形式を成分ベクトルと同一視すると、2つの1次形式のウェッジ積の成分は、ベクトル積の成分に一致します。ベクトル積が3次元でしか定義できないのに対し、ウェッジ積はすべての次元で使えます。</p>
            </ContentBox>
            <p className="leading-relaxed">ウェッジ積により、微分形式の全体は次数をもつ代数になりました。次節では、次数を1つ上げる微分の操作を導入します。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ウェッジ積は、各点の外積代数の積である（Definition 6.2-1）。</li>
                    <li>結合的で、<InlineMath math="\eta \wedge \omega = (-1)^{kl}\omega \wedge \eta" /> を満たす（Proposition 6.2-1）。</li>
                    <li>値は行列式の展開で計算できる（Proposition 6.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
