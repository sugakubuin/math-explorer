import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1, Fig3_1_2 } from '../figures/Figures';

export default function AutonomousSystemEquilibrium() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                非線形の微分方程式は、一般には解を式で書けません。それでも、解が長時間後にどうなるか、どこに集まるかといった定性的な性質は調べられます。この章では、その出発点として平衡点とそのまわりの線形化を考え、2 次元の線形系の解の様子（相図）を完全に分類します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解の式が得られない場合でも、まったく変化しない解、つまり定数の解は、代数方程式を解くだけで見つかります。そのまわりで何が起こるかを調べることが、系全体を理解する足がかりになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">平衡点と線形化</h2>

            <p className="leading-relaxed">
                右辺が時刻を陽に含まない方程式を考えます。このような系では、解を時間方向に平行移動したものも解になるので、解の通る道筋（軌道）だけを見れば十分です。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (自律系・平衡点・軌道)">
                <p><InlineMath math="f: \mathbb{R}^n \to \mathbb{R}^n" /> を <InlineMath math="C^1" /> 級として、右辺が <InlineMath math="t" /> を陽に含まない方程式 <InlineMath math="x' = f(x)" /> を<b>自律系</b>という。<InlineMath math="f(x^*) = 0" /> となる点 <InlineMath math="x^*" /> を<b>平衡点</b>（equilibrium point、平衡解）という。解 <InlineMath math="x(t)" /> の像 <InlineMath math="\{x(t)\}" /> を<b>軌道</b>といい、<InlineMath math="n = 2" /> のとき軌道を描く平面を<b>相平面</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (単振り子の平衡点)">
                <p>単振り子 <InlineMath math="\theta'' = -\sin\theta" /> を <InlineMath math="x_1 = \theta" />、<InlineMath math="x_2 = \theta'" /> で書き直すと</p>
                <BlockMath math="x_1' = x_2, \qquad x_2' = -\sin x_1" />
                <p>である。平衡点は <InlineMath math="x_2 = 0" /> かつ <InlineMath math="\sin x_1 = 0" />、すなわち <InlineMath math="(k\pi, 0)" />（<InlineMath math="k \in \mathbb{Z}" />）である。<InlineMath math="k" /> が偶数なら振り子が真下で静止した状態、奇数なら真上で静止した状態を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                平衡点の近くでは <InlineMath math="f(x) \approx Df(x^*)(x - x^*)" /> なので、線形系で近似できます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-2 (線形化)">
                <p>平衡点 <InlineMath math="x^*" /> でのヤコビ行列 <InlineMath math="A = Df(x^*)" /> による線形系</p>
                <BlockMath math="y' = Ay, \qquad y = x - x^*" />
                <p>を、<InlineMath math="x^*" /> での<b>線形化</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (単振り子の線形化)">
                <p>Example 3.1-1 の系のヤコビ行列は <InlineMath math="Df(x) = \begin{pmatrix}0&1\\-\cos x_1&0\end{pmatrix}" /> である。よって</p>
                <BlockMath math="Df(0, 0) = \begin{pmatrix}0&1\\-1&0\end{pmatrix}, \qquad Df(\pi, 0) = \begin{pmatrix}0&1\\1&0\end{pmatrix}" />
                <p>である。前者は単振動 <InlineMath math="y'' = -y" />、後者は <InlineMath math="y'' = y" /> に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                線形化が元の系の様子をどこまで正しく表すかは、重要な問題です。
            </p>

            <ContentBox type="remark" title="線形化の有効性">
                <p><InlineMath math="Df(x^*)" /> のすべての固有値の実部が 0 でないとき、<InlineMath math="x^*" /> を双曲型平衡点といいます。双曲型平衡点の近くでは、元の系の軌道と線形化の軌道は連続な座標変換で移り合い、相図が同じ形をしています（ハートマン＝グロブマンの定理、力学系理論で扱います）。実部が 0 の固有値があると、線形化だけでは判断できません。単振り子の <InlineMath math="(0, 0)" /> がその例です（Example 3.1-5）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">非線形系を平衡点の近くで線形系に置き換えたので、次は線形系そのものの振る舞いを完全に把握します。2次元であれば、すべての場合を図に描けます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="2 \times 2" /> 線形系の相平面分類</h2>

            <p className="leading-relaxed">
                2 次元の線形系 <InlineMath math="x' = Ax" /> の相図は、<InlineMath math="A" /> のトレース <InlineMath math="\tau" /> と行列式 <InlineMath math="\Delta" /> だけで分類できます。固有値は <InlineMath math="\lambda^2 - \tau\lambda + \Delta = 0" /> の根なので、<InlineMath math="\lambda_1 + \lambda_2 = \tau" />、<InlineMath math="\lambda_1\lambda_2 = \Delta" /> です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (2 次元線形系の分類)">
                <p><InlineMath math="A" /> を <InlineMath math="2 \times 2" /> 実行列、<InlineMath math="\tau = \mathrm{tr}A" />、<InlineMath math="\Delta = \det A \neq 0" /> とする。原点は <InlineMath math="x' = Ax" /> のただ一つの平衡点であり、次のように分類される。</p>
                <p>(1) <InlineMath math="\Delta < 0" />：<b>鞍点</b>。固有値は異符号の実数で、ほとんどの解は原点から遠ざかる。</p>
                <p>(2) <InlineMath math="\Delta > 0" />、<InlineMath math="\tau^2 \ge 4\Delta" />：<b>ノード</b>（結節点）。固有値は同符号の実数で、<InlineMath math="\tau < 0" /> ならすべての解が原点に近づき（安定）、<InlineMath math="\tau > 0" /> なら遠ざかる（不安定）。</p>
                <p>(3) <InlineMath math="\Delta > 0" />、<InlineMath math="\tau^2 < 4\Delta" />、<InlineMath math="\tau \neq 0" />：<b>スパイラル</b>（渦状点）。解は回転しながら、<InlineMath math="\tau < 0" /> なら原点に近づき、<InlineMath math="\tau > 0" /> なら遠ざかる。</p>
                <p>(4) <InlineMath math="\Delta > 0" />、<InlineMath math="\tau = 0" />：<b>中心</b>（渦心点）。原点以外の解はすべて周期解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta \neq 0" /> なので 0 は固有値でなく、<InlineMath math="Ax = 0" /> の解は原点だけである。判別式は <InlineMath math="\tau^2 - 4\Delta" /> である。</p>
                <p>(1) <InlineMath math="\lambda_1\lambda_2 = \Delta < 0" /> なので固有値は実数で <InlineMath math="\lambda_1 < 0 < \lambda_2" /> である。固有ベクトル <InlineMath math="v_1, v_2" /> で <InlineMath math="x_0 = c_1v_1 + c_2v_2" /> と展開すると <InlineMath math="x(t) = c_1e^{\lambda_1t}v_1 + c_2e^{\lambda_2t}v_2" /> であり、<InlineMath math="c_2 \neq 0" /> なら <InlineMath math="|x(t)| \to \infty" /> である。</p>
                <p>(2) 固有値は実数で、積が正なので同符号、和が <InlineMath math="\tau" /> なのでその符号は <InlineMath math="\tau" /> の符号である。§2.2 から <InlineMath math="e^{At}" /> の成分は <InlineMath math="e^{\lambda_it}" /> または <InlineMath math="te^{\lambda t}" />（重根でジョルダン細胞が 2 次の場合）の線形結合であり、<InlineMath math="\tau < 0" /> ならすべて 0 に近づく。<InlineMath math="\tau > 0" /> なら <InlineMath math="x_0 \neq 0" /> の解は <InlineMath math="e^{-At}" /> について同じ議論から <InlineMath math="t \to -\infty" /> で 0 に近づき、<InlineMath math="t \to \infty" /> では <InlineMath math="|x(t)| \to \infty" /> である。</p>
                <p>(3)(4) 固有値は <InlineMath math="\alpha \pm i\beta" />（<InlineMath math="\alpha = \tau/2" />、<InlineMath math="\beta > 0" />）である。複素固有ベクトル <InlineMath math="u + iw" /> をとり <InlineMath math="P = (u\;w)" /> とおくと、<InlineMath math="P^{-1}AP = \begin{pmatrix}\alpha&\beta\\-\beta&\alpha\end{pmatrix}" /> であり、この行列の指数関数は</p>
                <BlockMath math="e^{\alpha t}\begin{pmatrix}\cos\beta t&\sin\beta t\\-\sin\beta t&\cos\beta t\end{pmatrix}" />
                <p>である（問題 2.4 と同様の計算）。よって <InlineMath math="z = P^{-1}x" /> の座標では、解は角速度 <InlineMath math="\beta" /> で回転しながら <InlineMath math="|z(t)| = e^{\alpha t}|z_0|" /> となる。<InlineMath math="\alpha \neq 0" /> ならスパイラル、<InlineMath math="\alpha = 0" /> なら <InlineMath math="z" /> 座標で円、元の座標で楕円を周期 <InlineMath math="2\pi/\beta" /> で回る周期解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">定理の条件は、トレースと行列式を平面の座標と見ると、領域の分け方として理解できます。</p>

            <p className="leading-relaxed">
                代表的な場合を、具体的な行列で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (鞍点)">
                <p><InlineMath math="A = \mathrm{diag}(1, -1)" /> では <InlineMath math="\Delta = -1 < 0" /> で鞍点である。解は <InlineMath math="x_1 = x_{10}e^t" />、<InlineMath math="x_2 = x_{20}e^{-t}" /> で、<InlineMath math="x_1x_2" /> は一定なので、軌道は双曲線 <InlineMath math="x_1x_2 = c" /> である。<InlineMath math="x_2" /> 軸上の解だけが原点に近づき（安定な直線）、<InlineMath math="x_1" /> 軸上の解は原点から遠ざかる（不安定な直線）。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>鞍点。<InlineMath math="A=\mathrm{diag}(1,-1)" /> の軌道は双曲線 <InlineMath math="x_1x_2=c" /> で、<InlineMath math="x_2" /> 軸上（緑）だけが原点に近づく。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、固有値が複素数の場合を調べます。</p>

            <ContentBox type="example" title="Example 3.1-4 (安定スパイラル)">
                <p><InlineMath math="A = \begin{pmatrix}-1&2\\-2&-1\end{pmatrix}" /> では <InlineMath math="\tau = -2" />、<InlineMath math="\Delta = 5" />、<InlineMath math="\tau^2 - 4\Delta = -16 < 0" /> で、安定スパイラルである。<InlineMath math="A = -I + 2B" />、<InlineMath math="B = \begin{pmatrix}0&1\\-1&0\end{pmatrix}" /> で <InlineMath math="I" /> と <InlineMath math="B" /> は可換なので</p>
                <BlockMath math="e^{At} = e^{-t}\begin{pmatrix}\cos 2t&\sin 2t\\-\sin 2t&\cos 2t\end{pmatrix}" />
                <p>である。回転行列はノルムを保つので <InlineMath math="|x(t)| = e^{-t}|x_0|" /> であり、解は時計回りに回転しながら原点に近づく。</p>
            </ContentBox>

            <Figure label="Figure 3.1-2" caption={<>安定スパイラル。<InlineMath math="x(t)=e^{-t}(\cos 2t,-\sin 2t)" />（<InlineMath math="x_0=(1,0)" />）は、時計回りに回転しながら原点に近づく。</>}>
                <Fig3_1_2 />
            </Figure>

            <p className="leading-relaxed">単振り子の線形化も、この分類で調べられます。</p>

            <ContentBox type="example" title="Example 3.1-5 (単振り子の線形化の分類)">
                <p>Example 3.1-2 の <InlineMath math="Df(0, 0)" /> は <InlineMath math="\tau = 0" />、<InlineMath math="\Delta = 1" /> で中心であり、<InlineMath math="Df(\pi, 0)" /> は <InlineMath math="\Delta = -1" /> で鞍点である。<InlineMath math="(\pi, 0)" /> は双曲型なので、元の系でも真上の平衡点の近くの相図は鞍点の形をしている。<InlineMath math="(0, 0)" /> は双曲型ではないので線形化だけでは判断できないが、エネルギー <InlineMath math="x_2^2/2 - \cos x_1" /> が保存されること（§3.3）から、元の系でも原点のまわりの軌道は閉曲線である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                線形系の分類は、非線形系の平衡点の性質を調べるための基本的な道具になります。次節では「安定」という言葉を厳密に定義します。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自律系 <InlineMath math="x' = f(x)" /> の平衡点は <InlineMath math="f(x^*) = 0" /> の点であり、その近くはヤコビ行列による線形化で近似される。</li>
                    <li>2 次元線形系は、<InlineMath math="\tau = \mathrm{tr}A" /> と <InlineMath math="\Delta = \det A" /> によって鞍点、ノード、スパイラル、中心に分類される。</li>
                    <li><InlineMath math="\Delta > 0" /> のとき、<InlineMath math="\tau < 0" /> なら安定、<InlineMath math="\tau > 0" /> なら不安定である。</li>
                    <li>双曲型平衡点では線形化が局所的な相図を正しく表すが、中心のように実部 0 の固有値があると線形化では決まらない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
