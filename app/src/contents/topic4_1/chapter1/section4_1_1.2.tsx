import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1, Fig1_2_4 } from '../figures/Figures';

export default function NormInducedMetric() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節で定義したノルムは、ベクトルの大きさを測ります。2点 <InlineMath math="x, y" /> の差 <InlineMath math="x - y" /> の大きさを測れば、2点の隔たりが得られます。本節では、ノルム空間が自然に距離空間になることを確かめ、その距離がベクトル空間の演算とどう両立するかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムが定める距離</h2>
            <p className="leading-relaxed">距離空間の理論を使えるようにするため、ノルムから距離を作ります。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (ノルムが定める距離)">
                <p>ノルム空間 <InlineMath math="(X, \|\cdot\|)" /> に対して</p>
                <BlockMath math="d(x, y) = \|x - y\|" />
                <p>で定まる <InlineMath math="d : X \times X \to [0, \infty)" /> を、ノルムが定める<b>距離（metric）</b>という。中心 <InlineMath math="x" />、半径 <InlineMath math="r > 0" /> の<b>開球（open ball）</b>を <InlineMath math="B(x, r) = \{ y \in X \mid \|y - x\| < r \}" />、<b>閉球（closed ball）</b>を <InlineMath math="\overline{B}(x, r) = \{ y \in X \mid \|y - x\| \le r \}" /> と書く。<InlineMath math="\overline{B}(0, 1)" /> を<b>閉単位球（closed unit ball）</b> <InlineMath math="B_X" /> と呼ぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (単位球の形)">
                <p><InlineMath math="\mathbb{R}^2" /> の閉単位球は、<InlineMath math="\|\cdot\|_2" /> では円板、<InlineMath math="\|\cdot\|_\infty" /> では正方形 <InlineMath math="[-1,1]^2" />、<InlineMath math="\|\cdot\|_1" /> では4点 <InlineMath math="(\pm 1, 0)" />、<InlineMath math="(0, \pm 1)" /> を頂点とする正方形である。<InlineMath math="C[0,1]" /> の閉単位球は、グラフが帯 <InlineMath math="-1 \le y \le 1" /> に収まる連続関数全体（実数値の場合）である。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<><InlineMath math="\mathbb{R}^2" /> の閉単位球。3 つのノルムで形が変わる。</>}>
                <Fig1_2_1 />
            </Figure>
            <p className="leading-relaxed"><InlineMath math="d" /> が実際に距離の公理を満たすことと、ベクトル空間の構造に由来する2つの追加の性質をもつことを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (距離の公理と不変性)">
                <p><InlineMath math="d(x, y) = \|x - y\|" /> は <InlineMath math="X" /> 上の距離である。さらに任意の <InlineMath math="x, y, z \in X" /> と <InlineMath math="\alpha \in \mathbb{K}" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} d(x + z, y + z) &= d(x, y), \\ d(\alpha x, \alpha y) &= |\alpha| \, d(x, y) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d(x,y) = 0" /> は <InlineMath math="x - y = 0" /> と同値である。対称性は <InlineMath math="\|y - x\| = |-1| \, \|x - y\|" /> による。三角不等式は</p>
                <BlockMath math="\begin{aligned} d(x, z) &= \|(x - y) + (y - z)\| \\ &\le \|x - y\| + \|y - z\| \\ &= d(x, y) + d(y, z) \end{aligned}" />
                <p>である。平行移動不変性は <InlineMath math="(x + z) - (y + z) = x - y" /> から、斉次性は <InlineMath math="\|\alpha(x - y)\| = |\alpha| \, \|x - y\|" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この2つの性質は、すべての距離がもつわけではありません。ノルムから来る距離を見分ける条件になります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (ノルムから来る距離の特徴づけ)">
                <p>ベクトル空間 <InlineMath math="X" /> 上の距離 <InlineMath math="d" /> が Theorem 1.2-1 の2つの性質（平行移動不変性と斉次性）を満たすならば、<InlineMath math="\|x\| = d(x, 0)" /> はノルムであり、</p>
                <BlockMath math="d(x,y) = \|x - y\|" />
                <p>となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|x\| = 0" /> は <InlineMath math="d(x, 0) = 0" />、すなわち <InlineMath math="x = 0" /> と同値である。斉次性は <InlineMath math="d(\alpha x, \alpha 0) = |\alpha| d(x, 0)" /> による。三角不等式は、平行移動不変性より <InlineMath math="d(x + y, y) = d(x, 0)" /> であることを使って</p>
                <BlockMath math="d(x + y, 0) \le d(x + y, y) + d(y, 0)" />
                <p>の右辺が <InlineMath math="\|x\| + \|y\|" /> に等しいことから得られる。最後に <InlineMath math="d(x,y) = d(x - y, 0) = \|x - y\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、平行移動不変性か斉次性の一方でも欠ける距離は、ノルムからは得られません。</p>

            <ContentBox type="example" title="Example 1.2-2 (ノルムから来ない距離)">
                <p><InlineMath math="\mathbb{R}" /> 上の <InlineMath math="d(x,y) = |x - y| / (1 + |x - y|)" /> は距離であり平行移動不変だが、<InlineMath math="d(2, 0) = 2/3" /> と <InlineMath math="2\,d(1, 0) = 1" /> が一致しない。よって斉次性がなく、どのノルムからも得られない。この形の距離は Chapter 11 でフレシェ空間を距離化するときに使う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">演算の連続性と凸性</h2>
            <p className="leading-relaxed">距離が定まると、連続性を議論できます。ベクトル空間の演算が連続であることは、極限と和の順序を交換する根拠になります。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (演算とノルムの連続性)">
                <p>ノルム空間 <InlineMath math="X" /> において、<InlineMath math="x_n \to x" />、<InlineMath math="y_n \to y" />、<InlineMath math="\alpha_n \to \alpha" /> ならば</p>
                <BlockMath math="\begin{aligned} x_n + y_n &\to x + y, \\ \alpha_n x_n &\to \alpha x, \\ \|x_n\| &\to \|x\| \end{aligned}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和については <InlineMath math="\|(x_n + y_n) - (x + y)\| \le \|x_n - x\| + \|y_n - y\| \to 0" /> である。積については</p>
                <BlockMath math="\begin{aligned} &\|\alpha_n x_n - \alpha x\| \\ &\quad \le |\alpha_n| \, \|x_n - x\| + |\alpha_n - \alpha| \, \|x\| \end{aligned}" />
                <p>であり、収束列 <InlineMath math="\alpha_n" /> は有界なので右辺は <InlineMath math="0" /> に収束する。ノルムについては Proposition 1.1-1 より <InlineMath math="\bigl|\|x_n\| - \|x\|\bigr| \le \|x_n - x\| \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ノルム空間の球は、いつも「へこみのない」形をしています。この性質は Chapter 4 の分離定理や Chapter 11 の局所凸空間の出発点になります。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (凸集合)">
                <p>ベクトル空間の部分集合 <InlineMath math="C" /> が、任意の <InlineMath math="x, y \in C" /> と <InlineMath math="0 \le t \le 1" /> に対して</p>
                <BlockMath math="(1 - t)x + ty \in C" />
                <p>を満たすとき、<InlineMath math="C" /> を<b>凸集合（convex set）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (開球は凸)">
                <p><InlineMath math="x, y \in B(0, r)" /> と <InlineMath math="0 \le t \le 1" /> に対して <InlineMath math="\|(1-t)x + ty\| \le (1-t)\|x\| + t\|y\| < r" /> なので、開球 <InlineMath math="B(0, r)" /> は凸である。一方、円周 <InlineMath math="\{ x \in \mathbb{R}^2 \mid \|x\|_2 = 1 \}" /> は、<InlineMath math="(1,0)" /> と <InlineMath math="(-1,0)" /> の中点を含まないので凸でない。</p>
            </ContentBox>
            <p className="leading-relaxed">球が凸でなければ三角不等式は成り立ちません。次の例は、<InlineMath math="p < 1" /> でノルムの形の式を作っても失敗することを示します。</p>

            <ContentBox type="example" title="Example 1.2-4 (指数が1より小さい場合)">
                <p><InlineMath math="\mathbb{R}^2" /> 上で <InlineMath math="q(x) = (|x_1|^{1/2} + |x_2|^{1/2})^2" /> とおく。<InlineMath math="x = (1, 0)" />、<InlineMath math="y = (0, 1)" /> に対して <InlineMath math="q(x) = q(y) = 1" /> だが <InlineMath math="q(x + y) = 4 > q(x) + q(y)" /> となる。したがって <InlineMath math="q" /> はノルムではない。</p>
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<><InlineMath math="q(x)=1" /> の曲線。線分の中点が集合の外に出る。</>}>
                <Fig1_2_4 />
            </Figure>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="距離空間の一般論との関係">
                <p>ノルム空間は距離空間なので、位相空間論の距離空間に関する定理はすべて使えます。たとえば第二可算性と可分性の同値や、コンパクト性と点列コンパクト性の同値です。逆に、距離空間の一般論では意味をもたない「線形」「凸」「有界作用素」といった概念が、ノルム空間では使えるようになります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ノルムは距離 <InlineMath math="d(x,y) = \|x - y\|" /> を定める（Theorem 1.2-1）。</li>
                    <li>この距離は平行移動不変かつ斉次であり、逆にその2性質をもつ距離はノルムから来る（Proposition 1.2-1）。</li>
                    <li>和・スカラー倍・ノルムは連続である（Theorem 1.2-2）。</li>
                    <li>ノルム空間の球は凸集合である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
