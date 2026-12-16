import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_4_1 } from '../figures/Figures';

export default function ArgumentPrincipleAndRouche() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                留数定理を関数の対数微分 <InlineMath math="f'/f" /> に適用すると、閉曲線の内部にある零点と極の個数を数えることができます。本節ではこの偏角の原理を示し、その応用として、方程式の解の個数を評価するルーシェの定理を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">方程式の解が指定した円の中に何個あるかを、解を求めずに知ることができると便利です。零点の近くで関数の対数微分が特徴的な形になることを利用すると、個数が積分で数えられます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">偏角の原理</h2>

            <p>
                まず、対数微分 <InlineMath math="f'/f" /> の留数が零点や極の位数に等しいことを示します。
            </p>

            <ContentBox type="lemma" title="Lemma 7.4-1 (対数微分の留数)">
                <p><InlineMath math="c" /> が <InlineMath math="f" /> の <InlineMath math="m" /> 位の零点なら <InlineMath math="\mathrm{Res}(f'/f; c) = m" /> であり、<InlineMath math="c" /> が <InlineMath math="f" /> の <InlineMath math="m" /> 位の極なら <InlineMath math="\mathrm{Res}(f'/f; c) = -m" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c" /> が <InlineMath math="m" /> 位の零点なら、Proposition 5.4-1 より <InlineMath math="c" /> の近くで <InlineMath math="f(z) = (z - c)^m g(z)" />、<InlineMath math="g" /> は正則で <InlineMath math="g(c) \neq 0" /> である。<InlineMath math="c" /> の近くの <InlineMath math="z \neq c" /> で</p>
                <BlockMath math="\begin{aligned} \frac{f'(z)}{f(z)} &= \frac{m(z - c)^{m-1}g(z) + (z - c)^m g'(z)}{(z - c)^m g(z)} \\ &= \frac{m}{z - c} + \frac{g'(z)}{g(z)} \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="g'/g" /> は <InlineMath math="c" /> の近くで正則なので、留数は <InlineMath math="m" /> である。<InlineMath math="c" /> が <InlineMath math="m" /> 位の極なら、Theorem 6.2-2 より <InlineMath math="f(z) = (z - c)^{-m}g(z)" />、<InlineMath math="g(c) \neq 0" /> と書け、同じ計算で <InlineMath math="f'/f = -m/(z - c) + g'/g" /> となるので、留数は <InlineMath math="-m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                これと留数定理を合わせると、次の定理が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (偏角の原理)">
                <p><InlineMath math="f" /> を閉円板 <InlineMath math="\overline{D}(a, r)" /> を含む開集合上の有理型関数とし、円周 <InlineMath math="C" />：<InlineMath math="|z - a| = r" /> 上には <InlineMath math="f" /> の零点も極もないとする。<InlineMath math="D(a, r)" /> 内の <InlineMath math="f" /> の零点の個数（位数の重複を込めて数える）を <InlineMath math="Z" />、極の個数（位数の重複を込めて数える）を <InlineMath math="P" /> とすると、これらは有限であり</p>
                <BlockMath math="\frac{1}{2\pi i}\oint_C \frac{f'(z)}{f(z)}\,dz = Z - P" />
                <p className="mt-2">が成り立つ。これを<b>偏角の原理（argument principle）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>§1.4 で述べたように、<InlineMath math="r' > r" /> で <InlineMath math="\overline{D}(a, r')" /> が <InlineMath math="f" /> の定義域に含まれるものがある。極はコンパクト集合 <InlineMath math="\overline{D}(a, r')" /> の中に有限個しかない（無限個あれば集積点をもつが、有理型関数の極は定義域に集積点をもたない）。<InlineMath math="W" /> を <InlineMath math="D(a, r')" /> からこれらの極を除いた集合とすると、<InlineMath math="W" /> は領域である（円板から有限個の点を除いても、2点を結ぶ折れ線を除いた点を避けるように取り直せる）。<InlineMath math="f" /> は <InlineMath math="W" /> 上で正則で、<InlineMath math="C" /> 上で <InlineMath math="0" /> でないので、<InlineMath math="W" /> 上で恒等的に <InlineMath math="0" /> ではない。</p>
                <p className="mt-2"><InlineMath math="\overline{D}(a, r)" /> 内の零点が無限個あれば、それらはある点 <InlineMath math="p \in \overline{D}(a, r)" /> に集積する。極の近くでは <InlineMath math="|f| \to \infty" /> なので <InlineMath math="p" /> は極ではなく、<InlineMath math="p \in W" /> である。一致の定理（Theorem 5.4-2）より <InlineMath math="f" /> は <InlineMath math="W" /> 上で恒等的に <InlineMath math="0" /> となり矛盾する。よって零点も有限個である。同じ議論を <InlineMath math="\overline{D}(a, r')" /> に適用すると、<InlineMath math="r" /> に十分近い <InlineMath math="r'' > r" /> について、<InlineMath math="r < |z - a| < r''" /> には零点も極もないとしてよい。</p>
                <p className="mt-2"><InlineMath math="f'/f" /> は、<InlineMath math="D(a, r'')" /> 上で <InlineMath math="D(a, r)" /> 内の零点と極を除いて正則である。Corollary 7.2-1 と Lemma 7.4-1 より、左辺は零点の位数の和から極の位数の和を引いたもの、すなわち <InlineMath math="Z - P" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                例で、留数の計算と零点・極の個数が一致することを確かめます。
            </p>

            <ContentBox type="example" title="Example 7.4-1 (偏角の原理の確認)">
                <p><InlineMath math="f(z) = (z^2 + 1)/(z - 2)^2" /> は単純零点 <InlineMath math="\pm i" /> と2位の極 <InlineMath math="2" /> をもつ。<InlineMath math="f'/f = 2z/(z^2 + 1) - 2/(z - 2) = 1/(z - i) + 1/(z + i) - 2/(z - 2)" /> なので、<InlineMath math="f'/f" /> の留数は <InlineMath math="\pm i" /> で <InlineMath math="1" />、<InlineMath math="2" /> で <InlineMath math="-2" /> である。円周 <InlineMath math="|z| = 3" /> の内部にはすべてが含まれ、<InlineMath math="\displaystyle \frac{1}{2\pi i}\oint_{|z| = 3} f'/f\,dz = 1 + 1 - 2 = 0 = Z - P" />（<InlineMath math="Z = 2" />、<InlineMath math="P = 2" />）である。円周 <InlineMath math="|z| = 3/2" /> の内部には <InlineMath math="\pm i" /> だけが含まれ、値は <InlineMath math="2 = Z - P" />（<InlineMath math="Z = 2" />、<InlineMath math="P = 0" />）である。</p>

            </ContentBox>

            <p>
                この定理が「偏角の原理」と呼ばれるのは、左辺が偏角の変化を表しているからです。
            </p>

            <ContentBox type="remark" title="偏角の原理の幾何学的意味">
                <p><InlineMath math="C" /> を <InlineMath math="[0, 2\pi]" /> でパラメータ表示すると、<InlineMath math="w(t) = f(C(t))" /> は原点を通らない閉曲線であり、<InlineMath math="w'(t) = f'(C(t))C'(t)" /> なので</p>
                <BlockMath math="\begin{aligned} \frac{1}{2\pi i}\oint_C \frac{f'(z)}{f(z)}\,dz &= \frac{1}{2\pi i}\int_0^{2\pi} \frac{w'(t)}{w(t)}\,dt \\ &= n(f \circ C, 0) \end{aligned}" />
                <p className="mt-2">となります。つまり <InlineMath math="Z - P" /> は、<InlineMath math="z" /> が円周を1周するとき <InlineMath math="w = f(z)" /> が原点のまわりを回る回数に等しく、<InlineMath math="\arg f(z)" /> の増分を <InlineMath math="2\pi" /> で割ったものです。たとえば <InlineMath math="f(z) = z^n" /> と単位円周では、<InlineMath math="w = e^{int}" /> が原点のまわりを <InlineMath math="n" /> 回まわり、<InlineMath math="0" /> が <InlineMath math="n" /> 位の零点であることに対応します（§1.3 で見た <InlineMath math="z^n" /> の幾何学的意味）。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">偏角の原理は、零点と極の個数の差を、境界上の値だけから決めます。次に、この事実を2つの関数の比較に使います。境界の上での大小関係だけから、内部の解の個数がわかるようになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ルーシェの定理</h2>

            <p>
                偏角の原理から、零点の個数が関数の小さな摂動（せつどう）で変わらないことがわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (ルーシェの定理)">
                <p><InlineMath math="f" />、<InlineMath math="g" /> を閉円板 <InlineMath math="\overline{D}(a, r)" /> を含む開集合上の正則関数とし、円周 <InlineMath math="C" />：<InlineMath math="|z - a| = r" /> 上で <InlineMath math="|g(z)| < |f(z)|" /> とする。このとき、<InlineMath math="f" /> と <InlineMath math="f + g" /> の <InlineMath math="D(a, r)" /> 内の零点の個数（位数の重複を込めて数える）は等しい。これを<b>ルーシェの定理（Rouché's theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \le t \le 1" /> と <InlineMath math="z \in C^*" /> について <InlineMath math="|f(z) + tg(z)| \ge |f(z)| - |g(z)| > 0" /> である。<InlineMath math="C^*" /> はコンパクトなので <InlineMath math="\displaystyle m = \min_{C^*}(|f| - |g|) > 0" /> である。<InlineMath math="f + tg" /> は円周上に零点をもたないので、偏角の原理より、<InlineMath math="D(a, r)" /> 内の <InlineMath math="f + tg" /> の零点の個数は</p>
                <BlockMath math="N(t) = \frac{1}{2\pi i}\oint_C \frac{f'(z) + tg'(z)}{f(z) + tg(z)}\,dz" />
                <p className="mt-2">であり、これは整数である。<InlineMath math="0 \le s, t \le 1" /> に対し、被積分関数の差は</p>
                <BlockMath math="\frac{f' + tg'}{f + tg} - \frac{f' + sg'}{f + sg} = \frac{(t - s)(fg' - f'g)}{(f + tg)(f + sg)}" />
                <p className="mt-2">であり、<InlineMath math="\displaystyle K = \max_{C^*}|fg' - f'g|" /> とすると絶対値は <InlineMath math="|t - s|K/m^2" /> 以下である。ML 不等式より <InlineMath math="|N(t) - N(s)| \le |t - s|K L(C)/(2\pi m^2)" /> なので、<InlineMath math="N" /> は <InlineMath math="[0, 1]" /> 上で連続である。連続な整数値関数は中間値の定理により定数なので、<InlineMath math="N(0) = N(1)" />、すなわち <InlineMath math="f" /> と <InlineMath math="f + g" /> の零点の個数は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ルーシェの定理を使うには、円周上で「支配的な項」を見つけます。
            </p>

            <ContentBox type="example" title="Example 7.4-2 (多項式の根の個数)">
                <p><InlineMath math="p(z) = z^7 - 5z^3 + z - 2" /> を考える。<InlineMath math="|z| = 2" /> 上では <InlineMath math="|-5z^3 + z - 2| \le 40 + 2 + 2 = 44 < 128 = |z^7|" /> なので、<InlineMath math="f = z^7" />、<InlineMath math="g = -5z^3 + z - 2" /> としてルーシェの定理より、<InlineMath math="p" /> は <InlineMath math="|z| < 2" /> に <InlineMath math="z^7" /> と同じ7個の根をもつ。<InlineMath math="|z| = 1" /> 上では <InlineMath math="|z^7 + z - 2| \le 1 + 1 + 2 = 4 < 5 = |-5z^3|" /> なので、<InlineMath math="f = -5z^3" /> として、<InlineMath math="p" /> は <InlineMath math="|z| < 1" /> に3個の根をもつ。したがって <InlineMath math="1 \le |z| < 2" /> に4個の根がある（<InlineMath math="|z| = 1" /> 上に根がないことも上の不等式からわかる）。</p>

            </ContentBox>

            <Figure label="Figure 7.4-1" caption={<>ルーシェの定理による根の個数。<InlineMath math="p(z)=z^7-5z^3+z-2" /> は、<InlineMath math="|z|<1" /> に3個、<InlineMath math="|z|<2" /> に7個、<InlineMath math="1\le|z|<2" /> に4個の根をもつ。</>}>
                <Fig7_4_1 />
            </Figure>

            <p className="leading-relaxed">超越方程式の解の個数も数えます。</p>

            <ContentBox type="example" title="Example 7.4-3 (超越方程式の解の個数)">
                <p>方程式 <InlineMath math="e^z = 3z" /> の <InlineMath math="|z| < 1" /> における解の個数を求める。<InlineMath math="|z| = 1" /> 上では <InlineMath math="|e^z| = e^{\mathrm{Re}\, z} \le e < 3 = |3z|" /> なので、<InlineMath math="f = 3z" />、<InlineMath math="g = -e^z" /> としてルーシェの定理より、<InlineMath math="3z - e^z" /> は <InlineMath math="|z| < 1" /> に <InlineMath math="3z" /> と同じ1個の零点をもつ。一方、実関数 <InlineMath math="h(x) = e^x - 3x" /> は <InlineMath math="h(0) = 1 > 0" />、<InlineMath math="h(1) = e - 3 < 0" /> なので <InlineMath math="(0, 1)" /> に根をもつ。解はただ1つなので、それはこの実数解である。</p>

            </ContentBox>

            <p>
                ルーシェの定理を使うと、代数学の基本定理の別証明が得られます。
            </p>

            <ContentBox type="remark" title="ルーシェの定理による代数学の基本定理">
                <p><InlineMath math="p(z) = z^n + a_{n-1}z^{n-1} + \cdots + a_0" /> とします。<InlineMath math="R > \max(1, |a_0| + \cdots + |a_{n-1}|)" /> とすると、<InlineMath math="|z| = R" /> 上で</p>
                <BlockMath math="\begin{aligned} |a_{n-1}z^{n-1} + \cdots + a_0| &\le (|a_{n-1}| + \cdots + |a_0|)R^{n-1} \\ &< R^n = |z^n| \end{aligned}" />
                <p className="mt-2">です。ルーシェの定理より、<InlineMath math="p" /> は <InlineMath math="|z| < R" /> に <InlineMath math="z^n" /> と同じ <InlineMath math="n" /> 個の根（重複を込めて）をもちます。この証明は、根の個数がちょうど <InlineMath math="n" /> であることと、根がある円板の中にあることまで同時に示しています。</p>

            </ContentBox>

            <p className="leading-relaxed">ルーシェの定理の使い方は、難しい関数を、解の個数がわかる簡単な部分と小さな残りに分けることです。分け方は円の半径によって変わるので、境界上の大きさを見比べて選びます。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="f'/f" /> の留数は、<InlineMath math="m" /> 位の零点で <InlineMath math="m" />、<InlineMath math="m" /> 位の極で <InlineMath math="-m" /> である。</li>
                    <li>偏角の原理：<InlineMath math="\displaystyle \frac{1}{2\pi i}\oint_C f'/f\,dz = Z - P" /> であり、これは <InlineMath math="f \circ C" /> の原点のまわりの回転数に等しい。</li>
                    <li>ルーシェの定理：円周上で <InlineMath math="|g| < |f|" /> なら、<InlineMath math="f" /> と <InlineMath math="f + g" /> の円板内の零点の個数は等しい。</li>
                    <li>円周上で支配的な項を見つけることで、多項式や超越方程式の解の個数が評価できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
