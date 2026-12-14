import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_1_2, Fig8_1_3 } from '../figures/Figures';

export default function ModularGroupAction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">楕円曲線の同型類は、上半平面の点を基底の取り替えで同一視したものでした。本節では、この作用を調べ、代表元をちょうど1つずつ含む領域を具体的に構成します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">格子の基底の取り方は1通りではなく、整数行列で取り替えられます。向きを保つ取り替えに対応するのが、行列式 <InlineMath math="1" /> の行列です。比 <InlineMath math="\tau" /> で見ると、この取り替えは1次分数変換になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">作用</h2>

            <ContentBox type="definition" title="Definition 8.1-1 (モジュラー群)">
                <p>行列式が <InlineMath math="1" /> の2次の整数行列の群 <InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> は、上半平面 <InlineMath math="\mathbb{H}" /> に次のように作用する。</p>
                <BlockMath math="\gamma\tau = \frac{a\tau + b}{c\tau + d}, \quad \gamma = \begin{pmatrix}a & b \\ c & d\end{pmatrix}" />
                <p><InlineMath math="\pm\gamma" /> は同じ変換を定めるので、<InlineMath math="\mathrm{PSL}_2(\mathbb{Z}) = \mathrm{SL}_2(\mathbb{Z})/\{\pm I\}" /> を<b>モジュラー群（modular group）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (2つの基本変換)">
                <p><InlineMath math="T\tau = \tau + 1" /> は平行移動、<InlineMath math="S\tau = -1/\tau" /> は単位円に関する反転と虚軸に関する折り返しの合成である。<InlineMath math="S" /> は <InlineMath math="i" /> を固定し、位数は <InlineMath math="2" /> である。<InlineMath math="ST" /> は位数 <InlineMath math="3" /> で、<InlineMath math="\rho = e^{2\pi i/3}" /> を固定する。</p>
            </ContentBox>
            <p className="leading-relaxed">作用が上半平面を保つことは、次の式からわかります。</p>
            <BlockMath math="\mathrm{Im}(\gamma\tau) = \frac{\mathrm{Im}\,\tau}{|c\tau + d|^2}" />

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">行列 <InlineMath math="\gamma" /> と <InlineMath math="-\gamma" /> は同じ変換を与えるので、実際に作用するのは、符号の違いを同一視した群です。2つの基本変換を繰り返し合成すると、多くの変換が作れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本領域</h2>

            <ContentBox type="definition" title="Definition 8.1-2 (基本領域)">
                <p>次の閉領域を、モジュラー群の<b>基本領域（fundamental domain）</b>という。</p>
                <BlockMath math="\mathcal{F} = \left\{\tau \in \mathbb{H} : |\mathrm{Re}\,\tau| \le \tfrac12,\ |\tau| \ge 1\right\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-2 (特別な点)">
                <p><InlineMath math="i" /> は下の円弧の中央の点で正方格子に、<InlineMath math="\rho" /> と <InlineMath math="\rho + 1 = e^{\pi i/3}" /> は2つの角で六角格子に対応する。<InlineMath math="\mathcal{F}" /> の点の虚部は <InlineMath math="\sqrt3/2" /> 以上である。</p>
            </ContentBox>

            <Figure label="Figure 8.1-1" caption={<>モジュラー群の基本領域。</>}>
                <Fig8_1_2 />
            </Figure>
            <p className="leading-relaxed">この領域が、代表元の全体になります。</p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (基本領域の定理)">
                <p>次が成り立つ。</p>
                <p>(1) すべての <InlineMath math="\tau \in \mathbb{H}" /> は、ある <InlineMath math="\gamma" /> により <InlineMath math="\mathcal{F}" /> の点に移る。</p>
                <p>(2) <InlineMath math="\mathcal{F}" /> の内部の2点は、同値なら一致する。</p>
                <p>(3) <InlineMath math="\mathrm{PSL}_2(\mathbb{Z})" /> は <InlineMath math="S" /> と <InlineMath math="T" /> で生成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S, T" /> が生成する群を <InlineMath math="G" /> とする。<InlineMath math="|c\tau + d|" /> が最小となる <InlineMath math="(c, d)" /> があるので、<InlineMath math="G" /> の中で <InlineMath math="\mathrm{Im}(\gamma\tau)" /> を最大にする <InlineMath math="\gamma" /> がとれる。<InlineMath math="T" /> のべきで実部を <InlineMath math="[-1/2, 1/2]" /> に入れる。このとき <InlineMath math="|\gamma\tau| < 1" /> なら <InlineMath math="S" /> で虚部が増えて矛盾するので、<InlineMath math="\gamma\tau \in \mathcal{F}" /> である。これで (1) が示された。</p>
                <p>内部の点 <InlineMath math="\tau" /> と <InlineMath math="\gamma\tau \in \mathcal{F}" /> をとり、<InlineMath math="\mathrm{Im}(\gamma\tau) \ge \mathrm{Im}\,\tau" /> としてよい。<InlineMath math="|c\tau + d| \le 1" /> と <InlineMath math="\mathrm{Im}\,\tau > \sqrt3/2" /> より <InlineMath math="|c| \le 1" /> である。<InlineMath math="c = \pm1" /> なら <InlineMath math="|\tau \pm d| > 1" /> となり矛盾する。<InlineMath math="c = 0" /> なら <InlineMath math="\gamma" /> は平行移動で、内部の2点なので恒等変換である。これで (2) が示された。</p>
                <p>任意の <InlineMath math="\gamma" /> に対し、内部の点 <InlineMath math="\tau_0 = 2i" /> をとる。(1) より <InlineMath math="\delta\gamma\tau_0 \in \mathcal{F}" /> となる <InlineMath math="\delta \in G" /> がある。上の議論より <InlineMath math="\delta\gamma = \pm I" /> で、<InlineMath math="\gamma \in G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の意味は、どんな格子の形も、この領域の点で1回だけ代表できるということです。内部では重複がなく、境界だけで2点ずつが同じ類になります。分類の空間を、平面の図形として目で見ることができます。</p>

            <p className="leading-relaxed">境界では、平行移動と反転による貼り合わせがあります。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (固定点)">
                <p><InlineMath math="\mathcal{F}" /> の点で、固定する変換が恒等変換以外にあるのは、<InlineMath math="i" />、<InlineMath math="\rho" />、<InlineMath math="\rho + 1" /> の3点だけである。固定部分群の位数は、<InlineMath math="i" /> で <InlineMath math="2" />、<InlineMath math="\rho" /> と <InlineMath math="\rho + 1" /> で <InlineMath math="3" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau" /> を固定する <InlineMath math="\gamma" /> は、格子 <InlineMath math="\mathbb{Z} + \tau\mathbb{Z}" /> の自己相似 <InlineMath math="\alpha = c\tau + d" /> に対応する。Theorem 5.4-3 より、<InlineMath math="\pm1" /> 以外の <InlineMath math="\alpha" /> があるのは正方格子と六角格子の場合だけで、<InlineMath math="\alpha" /> を <InlineMath math="\pm1" /> で割った群の位数はそれぞれ <InlineMath math="2, 3" /> である。<InlineMath math="\mathcal{F}" /> の中でこれらに対応する点が、上の3点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の証明の手順は、そのまま計算の算法になります。</p>

            <ContentBox type="example" title="Example 8.1-3 (基本領域への移動)">
                <p><InlineMath math="\tau = (3 + i)/5" /> は <InlineMath math="|\tau| < 1" /> である。<InlineMath math="S" /> で <InlineMath math="-1/\tau = (-3 + i)/2" /> に移り、<InlineMath math="T^2" /> を施すと <InlineMath math="(1 + i)/2" /> となる。さらに <InlineMath math="S" /> で <InlineMath math="-1 + i" />、<InlineMath math="T" /> で <InlineMath math="i" /> に移る。したがってこの格子は正方格子の相似である。</p>
            </ContentBox>

            <Figure label="Figure 8.1-2" caption={<>基本領域への移動。</>}>
                <Fig8_1_3 />
            </Figure>
            <p className="leading-relaxed">算法では、実部を整数だけずらして帯の中に入れ、絶対値が <InlineMath math="1" /> より小さければ反転する、という操作を繰り返します。反転のたびに虚部が大きくなるので、有限回で終わります。</p>
            <p className="leading-relaxed">具体的な点で実際に手を動かすと、作用の様子がよくわかります。同じ算法は、格子の短い基底を探す方法とも対応しています。</p>
            <p className="leading-relaxed">なお、基本領域の点の虚部は、必ず <InlineMath math="\sqrt3/2" /> 以上になります。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="双曲幾何の敷き詰め">
                <p><InlineMath math="\mathbb{H}" /> には双曲計量があり、モジュラー群は等長変換として作用します。<InlineMath math="\mathcal{F}" /> の像は、合同な双曲三角形による平面の敷き詰めになります。<InlineMath math="\mathcal{F}" /> の面積は有限で <InlineMath math="\pi/3" /> です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> は上半平面に1次分数変換で作用する（Definition 8.1-1）。</li>
                    <li><InlineMath math="\mathcal{F}" /> は各軌道の代表を含み、内部では重複がない（Definition 8.1-2、Theorem 8.1-1）。</li>
                    <li>固定点は <InlineMath math="i" /> と <InlineMath math="\rho" /> の軌道だけである（Proposition 8.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
