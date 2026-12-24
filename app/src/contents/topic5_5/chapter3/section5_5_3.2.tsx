import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigOUModes } from '../figures/Figures';

export default function MildSolutions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、確率的発展方程式の形式を定めました。しかし、「方程式を満たす過程」をどう定義するかは、まだ決めていません。<InlineMath math="dX = (AX + F(X))\,dt + B(X)\,dW" /> の左辺の <InlineMath math="AX" /> は、<InlineMath math="X(t)" /> が <InlineMath math="D(A)" /> に入ることを要求しますが、ノイズが粗いと、これは成り立ちません（§3.3）。そこで、微分を含まない積分形で、解を定義します。これが、マイルド解です。</p>

            <p className="leading-relaxed">マイルド解は、常微分方程式の変数定数法の公式の、確率的な類似物です。この節では、定義を与え、加法的ノイズで線形な場合に、解の分布を具体的に求めます。最後に、方程式が定常な状態に近づくときの極限の分布を調べ、熱方程式の例で、空間相関の構造を確かめます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マイルド解の定義</h2>

            <p className="leading-relaxed">方程式をそのままの形で解釈しようとすると、<InlineMath math="A" /> が非有界作用素のため、解の時間微分に意味をつけにくくなります。そこで、有限次元の定数変化法の式を、そのまま定義として採用します。半群 <InlineMath math="S(t)" /> が、指数関数 <InlineMath math="e^{tA}" /> の代わりをします。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (マイルド解)">
                <p>予測可能な <InlineMath math="H" /> 値の過程 <InlineMath math="X = (X(t))_{t \in [0, T]}" /> が、次を満たすとき、Definition 3.1-1 の方程式の<b>マイルド解（mild solution）</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\displaystyle\sup_{t \le T}E\|X(t)\|^2 < \infty" /> で、積分 <InlineMath math="\displaystyle E\displaystyle\int_0^t\|S(t - s)B(X(s))\|_{L_2^0}^2\, ds < \infty" /> が各 <InlineMath math="t" /> で成り立つ。</li>
                    <li>すべての <InlineMath math="t \in [0, T]" /> について、ほとんど確実に、次が成り立つ。</li>
                </ul>
                <BlockMath math="\begin{aligned} &X(t) \\ &= S(t)\xi + \int_0^tS(t - s)F(X(s))\, ds \\ &\quad + \int_0^tS(t - s)B(X(s))\, dW(s) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (有限次元のオルンシュタイン＝ウーレンベック過程)">
                <p><InlineMath math="H = U = \mathbb{R}" />、<InlineMath math="A = -a" />、<InlineMath math="F = 0" />、<InlineMath math="B = \sigma" /> の場合、マイルド解は <InlineMath math="\displaystyle X(t) = e^{-at}\xi + \sigma\displaystyle\int_0^te^{-a(t-s)}\, dW(s)" /> である。伊藤の積の公式（4-19 確率過程論 の Corollary 4.2-1）により、<InlineMath math="d(e^{at}X(t)) = \sigma e^{at}\,dW" /> なので、これは <InlineMath math="dX = -aX\,dt + \sigma\,dW" /> の解でもある。</p>
                <p><InlineMath math="a = \sigma = 1" />、<InlineMath math="\xi = 1" /> のとき、<InlineMath math="X(1)" /> は、平均 <InlineMath math="e^{-1} \approx 0.3679" />、分散 <InlineMath math="\dfrac{1 - e^{-2}}{2} \approx 0.4323" /> の正規分布に従う。</p>
            </ContentBox>

            <p className="leading-relaxed">加法的ノイズで線形な場合は、マイルド解が明示的に書けます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (加法的ノイズの線形方程式)">
                <p><InlineMath math="F = 0" />、<InlineMath math="B = \Phi" />（定数の作用素）、<InlineMath math="\xi \in H" />（確定した値）とし、<InlineMath math="\displaystyle\int_0^T\|S(r)\Phi\|_{L_2^0}^2\, dr < \infty" /> とする。このとき、マイルド解は一意に存在して、次の形である。</p>
                <BlockMath math="X(t) = S(t)\xi + W_A(t), \qquad X(t) \sim N(S(t)\xi, Q_t)" />
                <p>ここで、<InlineMath math="W_A" /> は確率コンボリューション、<InlineMath math="\displaystyle Q_t = \displaystyle\int_0^tS(r)\Phi Q\Phi^*S(r)^*\, dr" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Definition 3.2-1 の右辺は、<InlineMath math="X" /> を含まないので、<InlineMath math="X(t) = S(t)\xi + W_A(t)" /> が直接の定義である。一意性は、右辺が <InlineMath math="X" /> から独立に決まることによる。正規分布については、Proposition 2.4-1 により、<InlineMath math="W_A(t) \sim N(0, Q_t)" /> で、平均 <InlineMath math="S(t)\xi" /> だけが平行移動に寄与する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 3.2-1 の主張が実際にどう働くかを、「白色雑音で駆動される熱方程式」で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (白色雑音で駆動される熱方程式)">
                <p><InlineMath math="H = U = L^2(0, \pi)" />、<InlineMath math="A = \dfrac{\partial^2}{\partial x^2}" />、<InlineMath math="\Phi = I" />、<InlineMath math="\xi = 0" /> とすると、<InlineMath math="X(t) = W_A(t)" /> で、<InlineMath math="X(t)" /> の第 <InlineMath math="k" /> 成分 <InlineMath math="x_k(t) = \langle X(t), e_k \rangle" /> は、独立なオルンシュタイン＝ウーレンベック過程で、次を満たす。</p>
                <BlockMath math="\begin{aligned} &dx_k = -k^2x_k\, dt + d\beta_k, \\ &\operatorname{Var}x_k(t) = \frac{1 - e^{-2k^2t}}{2k^2} \end{aligned}" />
                <p>低い周波数ほど、ゆっくりと平衡に近づく。例えば、<InlineMath math="k = 1, 2, 3" /> の定常分散は、<InlineMath math="1/2,\ 1/8,\ 1/18 \approx 0.0556" /> で、緩和の時間は <InlineMath math="1/(2k^2)" /> である。全分散は、定常状態で <InlineMath math="\displaystyle\sum_k\frac{1}{2k^2} = \frac{\pi^2}{12} \approx 0.8225" /> である（Example 2.4-1）。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>熱方程式の各モードの分散 <InlineMath math="\operatorname{Var}x_k(t) = (1 - e^{-2k^2t})/(2k^2)" />（Example 3.2-2）。<InlineMath math="k = 1" />（青）は、<InlineMath math="t = 1" /> で <InlineMath math="0.4323" /> となり、定常値 <InlineMath math="0.5" /> に近づく。<InlineMath math="k = 2" />（緑）と <InlineMath math="k = 3" />（赤）は、定常値 <InlineMath math="0.125,\ 0.0556" /> に速く達する。</>}>
                <FigOUModes />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定常分布への収束</h2>

            <p className="leading-relaxed">時間が十分に経つと、初期値の影響は消えて、ノイズと散逸（さんいつ、dissipation）のつり合う状態に近づきます。この極限の分布を調べます。</p>

            <p className="leading-relaxed">解の時間発展は、初期値の影響が半群で減衰し、ノイズの効果が確率コンボリューションとして積み重なる形になります。時間が十分に経つと、初期値の項が消えるので、解の分布は、確率コンボリューションの極限分布に近づきます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (定常ガウス分布への収束)">
                <p><InlineMath math="A" /> が標準仮定（Definition 3.1-2）を満たし、<InlineMath math="\Phi = I" />、<InlineMath math="Q e_k = q_ke_k" />（<InlineMath math="q_k \ge 0" />）、<InlineMath math="\displaystyle\sum_k\frac{q_k}{\mu_k} < \infty" /> とする。このとき、任意の <InlineMath math="\xi \in H" /> に対し、<InlineMath math="X(t) = S(t)\xi + W_A(t)" /> は、<InlineMath math="t \to \infty" /> で、次のガウス測度に弱収束する。</p>
                <BlockMath math="\mu_\infty = N\bigl(0, Q_\infty\bigr), \qquad Q_\infty e_k = \frac{q_k}{2\mu_k}\,e_k" />
                <p>特に、<InlineMath math="\mu_\infty" /> は、<InlineMath math="Q_\infty = \dfrac{1}{2}(-A)^{-1}Q" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q_t e_k = q_k\dfrac{1 - e^{-2\mu_kt}}{2\mu_k}e_k" /> で、<InlineMath math="\displaystyle \mathrm{Tr}\,Q_\infty = \displaystyle\sum_k\frac{q_k}{2\mu_k} < \infty" /> なので、<InlineMath math="Q_\infty \in L_1^+(H)" /> である。<InlineMath math="(\eta_k)" /> を独立な標準正規分布として、<InlineMath math="\displaystyle Y_t = \displaystyle\sum_k\sqrt{q_k\frac{1 - e^{-2\mu_kt}}{2\mu_k}}\,\eta_ke_k" /> と <InlineMath math="\displaystyle Y_\infty = \displaystyle\sum_k\sqrt{\frac{q_k}{2\mu_k}}\,\eta_ke_k" /> を、同じ <InlineMath math="(\eta_k)" /> で構成する（Theorem 1.1-1）。<InlineMath math="0 \le b \le a" /> で <InlineMath math="(\sqrt{a} - \sqrt{b})^2 \le a - b" /> なので、次を得る。</p>
                <BlockMath math="E\|Y_t - Y_\infty\|^2 \le \sum_k\frac{q_k}{2\mu_k}e^{-2\mu_kt} \to 0" />
                <p>これは、優収束定理による。一方、<InlineMath math="\displaystyle \|S(t)\xi\|^2 = \displaystyle\sum_ke^{-2\mu_kt}\langle \xi, e_k \rangle^2 \to 0" /> も優収束定理による。<InlineMath math="X(t)" /> は <InlineMath math="S(t)\xi + Y_t" /> と同じ分布をもつので、<InlineMath math="X(t)" /> と <InlineMath math="Y_\infty" /> の分布の間に、<InlineMath math="L^2" /> 距離が 0 に収束する結合が存在し、弱収束が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 3.2-1 は一般的な主張なので、具体例で感触をつかみます。「定常な場のなす構造」を見ます。</p>

            <ContentBox type="example" title="Example 3.2-3 (定常な場のなす構造)">
                <p>Example 3.2-2 では、<InlineMath math="q_k = 1" />、<InlineMath math="\mu_k = k^2" /> で、<InlineMath math="\mu_\infty = N(0, \frac{1}{2}(-A)^{-1})" /> である。<InlineMath math="(-A)^{-1}" /> は、区間 <InlineMath math="(0, \pi)" /> のグリーン関数 <InlineMath math="G(x, y) = \dfrac{\min(x, y)(\pi - \max(x, y))}{\pi}" /> を核とする作用素なので、<InlineMath math="\mu_\infty" /> に従う場 <InlineMath math="u(x)" /> は、共分散 <InlineMath math="\dfrac{1}{2}G(x, y)" /> をもつ。つまり、<InlineMath math="\sqrt{2}\,u" /> が、区間 <InlineMath math="(0, \pi)" /> 上のブラウン橋である。</p>
                <p>中点での分散は <InlineMath math="\dfrac{1}{2}\cdot\dfrac{\pi}{4} = \dfrac{\pi}{8} \approx 0.3927" /> である。これは、<InlineMath math="x = \pi/2" /> で、モードの展開 <InlineMath math="\displaystyle\sum_k\frac{1}{2k^2}\cdot\frac{2}{\pi}\sin^2\frac{k\pi}{2} = \frac{1}{\pi}\sum_{k \text{ 奇数}}\frac{1}{k^2} = \frac{1}{\pi}\cdot\frac{\pi^2}{8} = \frac{\pi}{8}" /> からも確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、確率的なマイルド解と、決定論的な場合の解の関係を整理します。</p>

            <ContentBox type="remark" title="決定論的なマイルド解との対比">
                <p>ノイズがない場合、<InlineMath math="u' = Au + f(t)" /> の解は、<InlineMath math="\displaystyle u(t) = S(t)u_0 + \displaystyle\int_0^tS(t - s)f(s)\, ds" /> と書けました（4-1 関数解析 の Definition 12.4-2 の抽象コーシー問題）。これをマイルド解と呼びますが、<InlineMath math="f" /> や <InlineMath math="u_0" /> が滑らかなら、古典的な解（<InlineMath math="u(t) \in D(A)" /> で微分方程式を満たす）になります。確率的な場合は、確率積分の項が、時間について、ブラウン運動と同じ程度にしか滑らかでなく、<InlineMath math="D(A)" /> に入らないのが普通です。したがって、マイルド解が、確率的偏微分方程式の自然な解の概念になります。</p>
                <p>Example 3.2-3 は、<InlineMath math="d = 1" /> の白色雑音で駆動される熱方程式の定常解が、ブラウン橋と同じ構造をもつことを示しています。第 6 章では、この定常ガウス分布が、不変測度の最も簡単な例になります。次の節では、マイルド解以外の 2 つの解の概念を導入します。</p>
            </ContentBox>

            <p className="leading-relaxed">「決定論的なマイルド解との対比」までの内容を、次のまとめで整理します。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マイルド解は、<InlineMath math="\displaystyle X(t) = S(t)\xi + \int_0^tS(t - s)F(X)\,ds + \int_0^tS(t - s)B(X)\,dW" /> を満たす予測可能な過程である。</li>
                    <li>加法的ノイズで線形（<InlineMath math="F = 0" />）なら、<InlineMath math="X(t) = S(t)\xi + W_A(t) \sim N(S(t)\xi, Q_t)" /> と明示的に書ける。</li>
                    <li>熱方程式の各モードは、緩和の速さ <InlineMath math="2k^2" /> のオルンシュタイン＝ウーレンベック過程で、低周波ほど遅い。</li>
                    <li><InlineMath math="\displaystyle \sum_kq_k/\mu_k < \infty" /> なら、<InlineMath math="X(t)" /> は、<InlineMath math="t \to \infty" /> で <InlineMath math="N(0, Q_\infty)" />、<InlineMath math="Q_\infty = \frac{1}{2}(-A)^{-1}Q" /> に弱収束する。白色雑音の熱方程式の定常分布は、ブラウン橋を <InlineMath math="1/\sqrt{2}" /> 倍した分布である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
