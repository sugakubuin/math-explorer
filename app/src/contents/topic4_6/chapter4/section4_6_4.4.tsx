import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function LieBracket() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2つの流れを順に行うとき、順序を入れ替えると行き着く先は一般に変わります。この食い違いを無限小で測るのがリー括弧積です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">座標の方向に沿う流れは、順序を入れ替えても同じ点に着きます。一般のベクトル場ではそうなりません。この違いは、多様体の上の幾何を考える基本的な量になります。</p>
            <p className="leading-relaxed">本節では、定義と計算式、流れとの関係を順に調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">交換子としての定義</h2>
            <p className="leading-relaxed"><InlineMath math="X(Yf)" /> は2階の微分を含むので、ベクトル場ではありません。しかし順序を入れ替えて引くと、2階の項が打ち消し合います。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (リー括弧積)">
                <p><InlineMath math="X, Y \in \mathfrak{X}(M)" /> に対し、次で定まる作用素を<b>リー括弧積（Lie bracket）</b>、または交換子という。</p>
                <BlockMath math="[X,Y]f = X(Yf) - Y(Xf)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (可換でない場)">
                <p><InlineMath math="X = \partial/\partial x" />、<InlineMath math="Y = x\,\partial/\partial y" /> とすると、<InlineMath math="[X,Y]f = \partial_x(x\,\partial_yf) - x\,\partial_y\partial_xf = \partial_yf" /> である。よって <InlineMath math="[X,Y] = \partial/\partial y" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>可換でない 2 つのベクトル場。</>}>
                <Fig4_4_1 />
            </Figure>
            <p className="leading-relaxed">定義には関数への作用を2回使っていますが、結果は1階の作用素になります。偏微分の順序が交換できるので、2階の項が相殺するからです。</p>

            <p className="leading-relaxed">定義した作用素が、実際にベクトル場であることを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (括弧積はベクトル場)">
                <p><InlineMath math="[X,Y]" /> はベクトル場で、局所座標の成分は次の式で与えられる。</p>
                <BlockMath math="[X,Y]^j = \sum_i\Bigl( X^i\frac{\partial Y^j}{\partial x^i} - Y^i\frac{\partial X^j}{\partial x^i}\Bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[X,Y](fg)" /> を展開すると、<InlineMath math="(Xf)(Yg) + (Yf)(Xg)" /> の項が打ち消し合い、積の法則を満たす。Theorem 4.2-2 よりベクトル場である。成分は <InlineMath math="[X,Y]x^j = XY^j - YX^j" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">括弧積の代数的な性質をまとめます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (代数的性質)">
                <p>括弧積は実双線形で、<InlineMath math="[X,Y] = -[Y,X]" /> であり、次の<b>ヤコビ恒等式</b>が成り立つ。</p>
                <BlockMath math="\begin{aligned} &[X,[Y,Z]] + [Y,[Z,X]] \\ &\quad + [Z,[X,Y]] = 0 \end{aligned}" />
                <p>また <InlineMath math="X_i" /> と <InlineMath math="Y_i" />（<InlineMath math="i = 1, 2" />）が <InlineMath math="F" /> 関係ならば、<InlineMath math="[X_1,X_2]" /> と <InlineMath math="[Y_1,Y_2]" /> も <InlineMath math="F" /> 関係である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>双線形性と反対称性は定義から従う。ヤコビ恒等式は、作用素として展開すると12個の項が2つずつ打ち消し合う。後半は <InlineMath math="X_1X_2(g \circ F) = X_1((Y_2g)\circ F) = (Y_1Y_2g) \circ F" /> と、添字を入れ替えた式を引けばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">このように、ベクトル場の全体は<b>リー代数（Lie algebra）</b>をなします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">括弧積は、反対称でヤコビの恒等式を満たすという、特徴的な代数構造をもちます。行列の交換子と同じ性質で、対称性を記述する理論に現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">フローとの関係</h2>
            <p className="leading-relaxed">括弧積は、<InlineMath math="Y" /> を <InlineMath math="X" /> のフローに沿って引き戻したときの変化率です。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (括弧積とフロー)">
                <p><InlineMath math="\theta" /> を <InlineMath math="X" /> のフローとする。次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}\Big|_{t=0} d\theta_{-t}\bigl(Y_{\theta_t(p)}\bigr) = [X,Y]_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X_p \ne 0" /> のとき、Theorem 4.3-3 の座標で <InlineMath math="X = \partial/\partial x^1" />、<InlineMath math="\theta_t(x) = x + te_1" /> である。左辺は <InlineMath math="\displaystyle \sum_j\partial_1Y^j\,\partial_j" /> で、Proposition 4.4-1 より <InlineMath math="[X,Y]" /> に等しい。両辺は <InlineMath math="p" /> について連続なので、<InlineMath math="X \ne 0" /> の点の閉包でも成り立つ。残る点では近傍で <InlineMath math="X = 0" /> であり、両辺とも <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この式から、フローが可換になる条件がわかります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (フローの可換性)">
                <p><InlineMath math="\theta" />、<InlineMath math="\psi" /> を <InlineMath math="X" />、<InlineMath math="Y" /> のフローとする。<InlineMath math="[X,Y] = 0" /> であることは、十分小さい <InlineMath math="s, t" /> で次が成り立つことと同値である。</p>
                <BlockMath math="\theta_t \circ \psi_s = \psi_s \circ \theta_t" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可換ならば、<InlineMath math="s" /> で微分して <InlineMath math="d\theta_t(Y_p) = Y_{\theta_t(p)}" /> である。よって <InlineMath math="V(t) = d\theta_{-t}(Y_{\theta_tp})" /> は定数 <InlineMath math="Y_p" /> で、Theorem 4.4-1 より <InlineMath math="[X,Y]_p = 0" /> である。逆に <InlineMath math="[X,Y] = 0" /> とする。群の性質より</p>
                <BlockMath math="V'(t) = d\theta_{-t}\bigl([X,Y]_{\theta_t(p)}\bigr) = 0" />
                <p>なので <InlineMath math="V(t) = Y_p" />、すなわち <InlineMath math="d\theta_t(Y) = Y \circ \theta_t" /> である。したがって <InlineMath math="s \mapsto \theta_t(\psi_s(p))" /> は <InlineMath math="\theta_t(p)" /> を通る <InlineMath math="Y" /> の積分曲線で、一意性より <InlineMath math="\psi_s(\theta_t(p))" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">可換なベクトル場は、同時に直線化できます。次の系は §4.5 の鍵になります。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (同時直線化)">
                <p><InlineMath math="X_1, \ldots, X_k" /> が <InlineMath math="p" /> で1次独立で、<InlineMath math="[X_i,X_j] = 0" /> ならば、<InlineMath math="p" /> の近くの局所座標で <InlineMath math="X_i = \partial/\partial x^i" />（<InlineMath math="i \le k" />）となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> が原点で <InlineMath math="X_i(p) = \partial/\partial x^i" /> となる座標をとり、<InlineMath math="X_i" /> のフローを <InlineMath math="\theta^i" /> とする。</p>
                <BlockMath math="\Phi(t, a) = \theta^1_{t_1} \circ \cdots \circ \theta^k_{t_k}(0, a)" />
                <p>の原点での微分は恒等写像である。Theorem 4.4-2 よりフローは順序を入れ替えられるので、<InlineMath math="\theta^i_{t_i}" /> を先頭に移すと <InlineMath math="d\Phi(\partial/\partial t_i) = X_i" /> がわかる。<InlineMath math="\Phi^{-1}" /> が求める座標である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="縦列駐車">
                <p>車の操作は「ハンドルを切る」と「前後に進む」の2種類のベクトル場で表せます。この2つを細かく交互に繰り返すと、括弧積の方向、すなわち直接は進めない方向にも移動できます。縦列駐車はその実例で、制御理論の基本的な考え方です。</p>
            </ContentBox>
            <p className="leading-relaxed">括弧積が <InlineMath math="0" /> であることは、流れが可換であることと結びつきます。次節では、複数の方向を同時に扱い、それに接する図形の存在を調べます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リー括弧積 <InlineMath math="[X,Y] = XY - YX" /> はベクトル場である（Proposition 4.4-1）。</li>
                    <li>反対称性とヤコビ恒等式を満たす（Proposition 4.4-2）。</li>
                    <li>括弧積が <InlineMath math="0" /> であることは、フローが可換であることと同値である（Theorem 4.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
