import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaplacianMatrix() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">グラフの上に温度の分布があるとします。熱は隣り合う頂点の間を、温度差に比例して流れます。各頂点での熱の出入りを表すのが、ラプラシアン行列です。</p>

            <p className="leading-relaxed">この行列は、隣接行列よりもグラフの「つながり方」を素直に反映します。</p>

            <p className="leading-relaxed">この節では、固有値が非負であること、連結性との関係、全域木の個数の公式を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラプラシアン行列</h2>

            <p className="leading-relaxed">次数の行列から隣接行列を引きます。</p>

            <ContentBox type="definition" title="Definition 10.2-1 (ラプラシアン行列)">
                <p><InlineMath math="n" /> 頂点のグラフで、対角成分が次数の対角行列を <InlineMath math="D" /> とする。次の行列を<b>ラプラシアン行列</b>（Laplacian matrix、グラフラプラシアン）という。</p>
                <BlockMath math="L = D - A" />
                <p className="mt-2">固有値を小さい順に <InlineMath math="\mu_1 \leq \mu_2 \leq \cdots \leq \mu_n" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.2-1 (4頂点の輪のラプラシアン)">
                <p><InlineMath math="C_4" /> では、対角成分が <InlineMath math="2" />、隣接する位置が <InlineMath math="-1" />、他が <InlineMath math="0" /> の行列になる。<InlineMath math="C_4" /> の隣接行列の固有値は <InlineMath math="2, 0, 0, -2" /> なので、<InlineMath math="L = 2I - A" /> の固有値は <InlineMath math="0, 2, 2, 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ラプラシアンの二次形式は、辺の両端の差の2乗の和になります。これがこの行列の最も重要な性質です。</p>

            <ContentBox type="proposition" title="Proposition 10.2-1 (半正定値性)">
                <p>任意のベクトル <InlineMath math="x" /> について次が成り立つ。</p>
                <BlockMath math="x^T L x = \sum_{uv \in E} (x_u - x_v)^2" />
                <p className="mt-2">特に <InlineMath math="L" /> は半正定値で、<InlineMath math="\mu_1 = 0" /> であり、<InlineMath math="\mathbf{1}" /> はその固有ベクトルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle x^T D x = \sum_v \deg(v) x_v^2" /> は、各辺 <InlineMath math="uv" /> について <InlineMath math="x_u^2 + x_v^2" /> を足したものである。<InlineMath math="x^T A x" /> は各辺について <InlineMath math="2 x_u x_v" /> を足したものである。差をとると求める式になる。右辺は非負なので半正定値で、固有値は非負である（2-1 線形代数学II の Theorem 12.2-1）。<InlineMath math="L" /> の各行の和は <InlineMath math="0" /> なので <InlineMath math="L \mathbf{1} = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">固有値 <InlineMath math="0" /> の固有ベクトルは、この式から、辺の両端で値が等しいベクトルだと分かります。</p>

            <ContentBox type="theorem" title="Theorem 10.2-1 (連結成分の個数)">
                <p><InlineMath math="L" /> の固有値 <InlineMath math="0" /> の重複度は、<InlineMath math="G" /> の連結成分の個数に等しい。特に、<InlineMath math="\mu_2 \gt 0" /> であることと <InlineMath math="G" /> が連結であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Lx = 0" /> ならば <InlineMath math="x^T L x = 0" /> なので、すべての辺で <InlineMath math="x_u = x_v" /> である。よって <InlineMath math="x" /> は各成分の上で定数である。逆にそのような <InlineMath math="x" /> は <InlineMath math="Lx = 0" /> をみたす。したがって固有空間は、各成分で <InlineMath math="1" />、他で <InlineMath math="0" /> のベクトルが張る空間で、次元は成分の個数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第2固有値 <InlineMath math="\mu_2" /> を<b>代数的連結度</b>（algebraic connectivity、フィードラー値）といいます。</p>

            <ContentBox type="example" title="Example 10.2-2 (連結と非連結の比較)">
                <p><InlineMath math="K_4" /> の固有値は <InlineMath math="0, 4, 4, 4" /> で <InlineMath math="\mu_2 = 4" /> である。<InlineMath math="K_2 \cup K_2" /> の固有値は <InlineMath math="0, 0, 2, 2" /> で <InlineMath math="\mu_2 = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列木定理</h2>

            <p className="leading-relaxed">第4章で予告した、全域木の個数の公式です。この定理では多重辺を許し、<InlineMath math="L" /> の非対角成分は辺の本数の符号を変えたものとします。</p>

            <ContentBox type="theorem" title="Theorem 10.2-2 (行列木定理)">
                <p>ループのない多重グラフ <InlineMath math="G" /> の頂点 <InlineMath math="r" /> を選び、<InlineMath math="L" /> から <InlineMath math="r" /> の行と列を除いた行列を <InlineMath math="L_r" /> とする。全域木の個数 <InlineMath math="\tau(G)" /> は次の値である。</p>
                <BlockMath math="\tau(G) = \det L_r" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>辺の本数の帰納法で示す。頂点が1個なら両辺とも <InlineMath math="1" />（空の行列式は <InlineMath math="1" />）である。頂点が2個以上で <InlineMath math="r" /> に辺がなければ、<InlineMath math="\tau = 0" /> であり、<InlineMath math="L_r" /> は各行の和が <InlineMath math="0" /> なので <InlineMath math="\det L_r = 0" /> である。</p>
                <p className="mt-2"><InlineMath math="r" /> に接続する辺 <InlineMath math="e = rv" /> があるとする。<InlineMath math="e" /> を含まない全域木は <InlineMath math="G - e" /> の全域木で、<InlineMath math="e" /> を含む全域木は <InlineMath math="e" /> を縮約したグラフ <InlineMath math="G/e" />（ループは除き、多重辺は残す）の全域木と対応する。よって <InlineMath math="\tau(G) = \tau(G-e) + \tau(G/e)" /> である。</p>
                <p className="mt-2"><InlineMath math="L_r(G)" /> は、<InlineMath math="L_r(G - e)" /> の <InlineMath math="(v,v)" /> 成分に <InlineMath math="1" /> を足したものである。行列式は1つの行について線形である（1-1 線形代数学I の Theorem 4.5-2）から、<InlineMath math="v" /> の行で分けると、<InlineMath math="\det L_r(G)" /> は <InlineMath math="\det L_r(G-e)" /> と、<InlineMath math="L_r(G)" /> からさらに <InlineMath math="v" /> の行と列を除いた行列の行列式の和になる。後者は <InlineMath math="G/e" /> で、まとめた頂点の行と列を除いた行列である。帰納法の仮定より、求める式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の値を、小さなグラフで確かめます。</p>

            <ContentBox type="example" title="Example 10.2-3 (完全グラフの全域木)">
                <p><InlineMath math="K_4" /> で1つの頂点を除くと、対角成分が <InlineMath math="3" />、他が <InlineMath math="-1" /> の3次の行列になり、固有値は <InlineMath math="1, 4, 4" /> なので行列式は <InlineMath math="16" /> である。ケイリーの公式 <InlineMath math="4^2 = 16" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">固有値を使った形にもできます。</p>

            <ContentBox type="corollary" title="Corollary 10.2-1 (固有値による表示)">
                <p><InlineMath math="n" /> 頂点のグラフについて、次が成り立つ。</p>
                <BlockMath math="\tau(G) = \frac{1}{n} \mu_2 \mu_3 \cdots \mu_n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多項式 <InlineMath math="\det(x I - L) = x (x - \mu_2) \cdots (x - \mu_n)" /> の <InlineMath math="x" /> の係数は <InlineMath math="(-1)^{n-1} \mu_2 \cdots \mu_n" /> である。一方、行列式の行についての線形性から、この係数は <InlineMath math="-L" /> から1つの番号の行と列を除いた行列式の、すべての番号にわたる和で、<InlineMath math="(-1)^{n-1} n \tau(G)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">行列木定理には、物理の背景があります。</p>

            <ContentBox type="remark" title="物理とのつながり">
                <p>各辺を抵抗 <InlineMath math="1" /> の電線とみなすと、ラプラシアンはキルヒホッフの法則を表す行列になります。行列木定理の原型は、電気回路の研究からキルヒホッフが見つけました。</p>
            </ContentBox>

            <p className="leading-relaxed">固有値の番号を、ここでは小さい順に付けることに注意してください。</p>

            <p className="leading-relaxed">隣接行列とラプラシアンは、正則グラフでは本質的に同じ情報を持ちます。固有値が <InlineMath math="k" /> からの差になるだけだからです。正則でないグラフでは違いが現れ、連結性の情報はラプラシアンの方がよく反映します。</p>

            <p className="leading-relaxed">二次形式の式は、頂点に割り当てた値がどれだけ滑らかかを測っています。値が隣どうしで近いほど小さくなります。</p>

            <p className="leading-relaxed">次の節では、固有値と二部性や彩色数との関係を調べます。</p>

            <ContentBox type="note" title="§10.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ラプラシアン行列は <InlineMath math="L = D - A" /> で、半正定値である</li>
                    <li><InlineMath math="0" /> の固有値の重複度は、連結成分の個数である</li>
                    <li>全域木の個数は、<InlineMath math="L" /> の1行1列を除いた行列式である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
