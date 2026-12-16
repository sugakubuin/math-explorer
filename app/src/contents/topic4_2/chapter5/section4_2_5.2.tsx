import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SubharmonicFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">1次元で2階微分が <InlineMath math="0" /> の関数は1次関数で、それより下にたわむ関数が凸関数でした。平面で調和関数の役割を1次関数に、凸関数の役割を担うのが劣調和（れつちょうわ）関数です。本節ではその定義と性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">一般の領域でディリクレ問題を解くには、いきなり解を作るのではなく、解より小さい関数をたくさん集めて、その上限をとる方法が有効です。その材料となる関数の仲間を定義します。条件を不等式に緩めることで、自由に作り替えられるようになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と最大値原理</h2>
            <p className="leading-relaxed">ここでは、値が <InlineMath math="[-\infty, \infty)" /> の連続関数を考えます。<InlineMath math="-\infty" /> への連続性は、その点の近くで値がいくらでも小さくなることです。積分は <InlineMath math="\max(u, -N)" /> の積分の <InlineMath math="N \to \infty" /> での極限と定めます。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (劣調和関数)">
                <p>領域 <InlineMath math="D" /> 上の連続関数 <InlineMath math="u : D \to [-\infty, \infty)" /> が、各点 <InlineMath math="a" /> と十分小さいすべての <InlineMath math="r > 0" /> で</p>
                <BlockMath math="u(a) \le \frac{1}{2\pi}\int_0^{2\pi} u(a + re^{it})\,dt" />
                <p>を満たすとき、<InlineMath math="u" /> を<b>劣調和（subharmonic）</b>という。<InlineMath math="-u" /> が劣調和のとき <InlineMath math="u" /> を<b>優調和（superharmonic）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (正則関数から作る例)">
                <p><InlineMath math="f \in \mathcal{O}(D)" />（<InlineMath math="f \ne 0" />）に対し <InlineMath math="\log|f|" /> は劣調和である。<InlineMath math="f(a) \ne 0" /> なら <InlineMath math="a" /> の近くで調和なので等号が成り立つ。<InlineMath math="f(a) = 0" /> なら左辺が <InlineMath math="-\infty" /> で不等式は自明である。</p>
            </ContentBox>
            <p className="leading-relaxed">名前の由来は、調和関数より下にあるという次の性質です。まず最大値原理を示します。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (劣調和関数の最大値原理)">
                <p>領域 <InlineMath math="D" /> の劣調和関数 <InlineMath math="u" /> が <InlineMath math="D" /> の内部で最大値をとれば、<InlineMath math="u" /> は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最大値を <InlineMath math="M" /> とし、<InlineMath math="E = \{u = M\}" /> とする。<InlineMath math="M = -\infty" /> なら定数である。<InlineMath math="a \in E" /> では</p>
                <BlockMath math="M = u(a) \le \frac{1}{2\pi}\int_0^{2\pi} u(a + re^{it})\,dt \le M" />
                <p>で、被積分関数は <InlineMath math="M" /> 以下の連続関数だから、円周上で恒等的に <InlineMath math="M" /> である。<InlineMath math="r" /> は任意に小さくとれるので <InlineMath math="E" /> は開集合である。連続性より閉集合でもあるから <InlineMath math="E = D" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">調和関数との大小比較で、劣調和性を特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (調和関数との比較)">
                <p>連続な <InlineMath math="u : D \to [-\infty, \infty)" /> が劣調和であることと、次の性質は同値である。任意の閉円板 <InlineMath math="\overline{B} \subset D" /> と、<InlineMath math="\overline{B}" /> で連続かつ <InlineMath math="B" /> で調和な <InlineMath math="h" /> に対し、<InlineMath math="\partial B" /> で <InlineMath math="u \le h" /> ならば <InlineMath math="B" /> で次が成り立つ。</p>
                <BlockMath math="u \le h" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> が劣調和なら <InlineMath math="u - h" /> も劣調和である。<InlineMath math="\overline{B}" /> での最大値が内部で正の値をとれば Theorem 5.2-1 より定数となり、境界で <InlineMath math="0" /> 以下に反する。</p>
                <p>逆に性質を仮定し、<InlineMath math="B = D(a,r)" /> とする。境界上の連続関数 <InlineMath math="\max(u, -N)" /> のポアソン積分を <InlineMath math="h_N" /> とすると、境界で <InlineMath math="u \le h_N" /> だから <InlineMath math="u(a) \le h_N(a)" /> である。右辺は境界上の <InlineMath math="\max(u,-N)" /> の平均なので、<InlineMath math="N \to \infty" /> として定義の不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">劣調和性は不等式で定められているので、等式で定める調和性よりも多くの操作と相性がよくなります。その操作を確認しておきます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">劣調和関数を作る操作</h2>

            <ContentBox type="proposition" title="Proposition 5.2-1 (演算で閉じていること)">
                <p><InlineMath math="u, v" /> を劣調和とする。</p>
                <p>(1) <InlineMath math="c \ge 0" /> に対し <InlineMath math="cu + v" /> は劣調和である。</p>
                <p>(2) <InlineMath math="\max(u, v)" /> は劣調和である。</p>
                <p>(3) <InlineMath math="\varphi" /> が実数上の単調増加な凸関数で <InlineMath math="u" /> が実数値ならば、<InlineMath math="\varphi \circ u" /> は劣調和である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 不等式を <InlineMath math="c" /> 倍して加える。</p>
                <p>(2) <InlineMath math="a" /> で <InlineMath math="\max(u,v) = u(a)" /> とすると、<InlineMath math="u(a)" /> は <InlineMath math="u" /> の平均以下、したがって <InlineMath math="\max(u,v)" /> の平均以下である。</p>
                <p>(3) 凸関数のイェンセンの不等式（2-3 実解析 の Proposition 4.5-1）をリーマン和に適用して極限をとると、積分の形の不等式が得られる。これと <InlineMath math="\varphi" /> の単調性より</p>
                <BlockMath math="\begin{aligned} \varphi(u(a)) &\le \varphi\left(\frac{1}{2\pi}\int u\,dt\right) \\ &\le \frac{1}{2\pi}\int \varphi(u)\,dt \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">滑らかな場合は、ラプラシアンの符号で判定できます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (滑らかな場合の判定)">
                <p><InlineMath math="C^2" /> 級の実関数 <InlineMath math="u" /> が劣調和であることと、<InlineMath math="D" /> で次が成り立つことは同値である。</p>
                <BlockMath math="\Delta u \ge 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M(r) = \frac{1}{2\pi}\int u(a + re^{it})\,dt" /> とおくと、グリーンの定理より</p>
                <BlockMath math="M'(r) = \frac{1}{2\pi r}\iint_{|z-a|<r}\Delta u\,dxdy" />
                <p>である。<InlineMath math="\Delta u \ge 0" /> なら <InlineMath math="M" /> は単調増加で、<InlineMath math="u(a) = M(0) \le M(r)" /> となる。逆に <InlineMath math="\Delta u(a) < 0" /> なら、近くで <InlineMath math="\Delta u < 0" /> だから <InlineMath math="M(r) < u(a)" /> となり、劣調和性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これらを組み合わせると、多くの例が作れます。</p>

            <ContentBox type="example" title="Example 5.2-2 (基本的な劣調和関数)">
                <p><InlineMath math="|z|^2" /> は <InlineMath math="\Delta = 4" /> なので劣調和である。<InlineMath math="f" /> が正則で <InlineMath math="p > 0" /> のとき、<InlineMath math="f" /> が零点をもたなければ <InlineMath math="|f|^p = e^{p\log|f|}" /> は Proposition 5.2-1 (3) より劣調和である。零点では値が <InlineMath math="0" /> で平均は非負だから、一般にも劣調和である。</p>
            </ContentBox>
            <p className="leading-relaxed">この節で準備した性質は、次節の構成の各段階で使います。とくに、最大値をとる操作で閉じていることと、最大値原理の2つが要になります。</p>

            <p className="leading-relaxed">劣調和性の最大値原理は、正則関数の評価に直接使えます。</p>

            <ContentBox type="example" title="Example 5.2-3 (複数の関数の和の最大値)">
                <p><InlineMath math="f_1, \ldots, f_n" /> が正則ならば <InlineMath math="|f_1| + \cdots + |f_n|" /> は劣調和で、内部で最大値をとるのは定数の場合に限る。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ポテンシャル論の視点">
                <p>劣調和関数は、一般には滑らかでなくてもラプラシアンが超関数の意味で非負の測度になります。<InlineMath math="\log|f|" /> の場合、その測度は零点に集中した点質量の和で、零点の分布を表します。第7章のイェンセンの公式は、この事実を円周上の平均として表したものです。</p>
            </ContentBox>
            <p className="leading-relaxed">劣調和関数は、調和関数を作るための柔軟な材料です。次節では、その上限をとって解を構成します。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>劣調和関数は、円周平均以下の値をとる関数である（Definition 5.2-1）。</li>
                    <li>最大値原理が成り立ち、調和関数との比較で特徴づけられる（Theorem 5.2-1、Theorem 5.2-2）。</li>
                    <li>和、最大値、凸単調な合成で閉じる（Proposition 5.2-1）。</li>
                    <li><InlineMath math="C^2" /> 級では <InlineMath math="\Delta u \ge 0" /> と同値である（Proposition 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
