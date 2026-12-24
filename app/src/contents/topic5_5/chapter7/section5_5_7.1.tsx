import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigTaylorGreen } from '../figures/Figures';

export default function StochasticNavierStokes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">最後の章では、確率的偏微分方程式が使われる、応用分野を展望します。最初は、流体力学の基礎方程式であるナビエ＝ストークス方程式に、確率的な外力を加えた方程式です。乱流の統計理論の出発点で、不変測度やエルゴード性（§6.3〜6.5）が、物理的に重要な意味をもつ、代表的な例です。</p>

            <p className="leading-relaxed">この節では、方程式の形と、非線形項のエネルギー保存の性質を述べ、2 次元での大域解の存在を示します。厳密に解ける、テイラー＝グリーン渦の例で、計算を確かめます。3 次元の場合は、解の存在すら未解決であることを述べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">方程式と非線形項</h2>

            <p className="leading-relaxed">流体の運動を表すナビエ＝ストークス方程式に、ランダムな外力を加えたものが、確率的ナビエ＝ストークス方程式です。圧力を消去するため、発散なしの場への射影を使って書きます。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (確率的ナビエ＝ストークス方程式)">
                <p>トーラス <InlineMath math="\mathbb{T}^2 = [0, 2\pi)^2" /> 上の、速度場 <InlineMath math="u(t, x) \in \mathbb{R}^2" /> と圧力 <InlineMath math="p" /> について、次の方程式を<b>確率的ナビエ＝ストークス方程式</b>（stochastic Navier–Stokes equation）という。</p>
                <BlockMath math="du = \bigl(\nu\Delta u - (u \cdot \nabla)u - \nabla p\bigr)\,dt + dW, \qquad \nabla \cdot u = 0" />
                <p><InlineMath math="\nu > 0" /> は粘性係数、<InlineMath math="W" /> は、発散がない（<InlineMath math="\nabla \cdot W = 0" />）ベクトル場に値をもつ <InlineMath math="Q" />-ウィーナー過程である。発散がない場への射影（<b>レレイの射影</b> <InlineMath math="P" />）で、圧力を消すと、<InlineMath math="du = (\nu\Delta u - B(u, u))\,dt + dW" />（<InlineMath math="B(u, v) = P(u \cdot \nabla)v" />）という、<InlineMath math="H = \{u \in L^2 : \nabla \cdot u = 0\}" /> 上の方程式になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (テイラー＝グリーン渦)">
                <p><InlineMath math="\varphi(x, y) = (\sin x\cos y,\ -\cos x\sin y)" /> とおく。<InlineMath math="\nabla \cdot \varphi = \cos x\cos y - \cos x\cos y = 0" /> で、<InlineMath math="\Delta\varphi = -2\varphi" />（固有値 <InlineMath math="2" /> の固有関数）である。対流項は、<InlineMath math="(\varphi \cdot \nabla)\varphi = \dfrac{1}{2}(\sin 2x,\ \sin 2y) = \nabla\left(-\dfrac{\cos 2x + \cos 2y}{4}\right)" /> と、勾配になる。したがって、<InlineMath math="P(\varphi \cdot \nabla)\varphi = 0" /> である。<InlineMath math="\displaystyle \|\varphi\|_{L^2}^2 = \displaystyle\int_{\mathbb{T}^2}(\sin^2x\cos^2y + \cos^2x\sin^2y)\,dx\,dy = 2\pi^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">非線形項は、エネルギーを保存します。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (非線形項のエネルギー保存)">
                <p><InlineMath math="u" /> が滑らかで、<InlineMath math="\nabla \cdot u = 0" /> のとき、次が成り立つ。</p>
                <BlockMath math="\langle B(u, u), u\rangle = \int_{\mathbb{T}^2}\bigl((u \cdot \nabla)u\bigr) \cdot u\,dx = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \bigl((u \cdot \nabla)u\bigr) \cdot u = \displaystyle\sum_{i,j}u_j(\partial_ju_i)u_i = \dfrac{1}{2}u \cdot \nabla|u|^2" /> である。周期境界条件のもとでの部分積分により、<InlineMath math="\displaystyle\int\dfrac{1}{2}u \cdot \nabla|u|^2\,dx = -\dfrac{1}{2}\int(\nabla \cdot u)|u|^2\,dx = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 7.1-1 の主張が実際にどう働くかを、「テイラー＝グリーン渦のエネルギー」で確かめます。</p>

            <ContentBox type="example" title="Example 7.1-2 (テイラー＝グリーン渦のエネルギー)">
                <p>ノイズなしの方程式の解は、<InlineMath math="u(t) = e^{-2\nu t}\varphi" />（対流項が勾配なので、粘性の項だけが働く）である。エネルギーは <InlineMath math="\|u(t)\|^2 = 2\pi^2e^{-4\nu t}" /> で、<InlineMath math="\nu = 0.1" />、<InlineMath math="t = 1" /> のとき <InlineMath math="2\pi^2e^{-0.4} \approx 13.23" /> である。<InlineMath math="\|\nabla u\|^2 = 2\|u\|^2" />（固有値 <InlineMath math="2" />）なので、エネルギー等式 <InlineMath math="\dfrac{d}{dt}\|u\|^2 = -2\nu\|\nabla u\|^2 = -4\nu\|u\|^2" /> と整合する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2 次元の大域解</h2>

            <p className="leading-relaxed">2 次元では、エネルギー評価と、次の補間不等式から、大域解が得られます。</p>

            <ContentBox type="lemma" title="Lemma 7.1-1 (ラディジェンスカヤの不等式)">
                <p><InlineMath math="\mathbb{T}^2" /> 上の、平均 <InlineMath math="0" /> の関数 <InlineMath math="u" /> について、次が成り立つ。</p>
                <BlockMath math="\|u\|_{L^4}^2 \le C\|u\|_{L^2}\|\nabla u\|_{L^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。ソボレフの不等式 <InlineMath math="H^{1/2} \subset L^4" />（2 次元）と、補間 <InlineMath math="\|u\|_{H^{1/2}}^2 \le \|u\|_{L^2}\|u\|_{H^1}" /> を組み合わせる。後者は、フーリエ係数に対する、コーシー＝シュワルツの不等式 <InlineMath math="\displaystyle\sum|k||\hat{u}_k|^2 \le \left(\sum|\hat{u}_k|^2\right)^{1/2}\left(\sum|k|^2|\hat{u}_k|^2\right)^{1/2}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 次元では、非線形項のエネルギー保存と、ラディジェンスカヤの不等式により、解の評価が閉じます。3 次元では、同様の評価が得られないため、ここでは 2 次元の結果として述べます。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (2 次元の確率的ナビエ＝ストークス方程式)">
                <p><InlineMath math="\mathrm{Tr}\,Q < \infty" /> とする。このとき、任意の <InlineMath math="u_0 \in H" /> について、マイルド解（弱い意味の解）が、全時間で存在し、次のエネルギー等式が成り立つ。</p>
                <BlockMath math="\begin{aligned} &E\|u(t)\|^2 + 2\nu E\int_0^t\|\nabla u(s)\|^2\,ds \\ &= \|u_0\|^2 + t\,\mathrm{Tr}\,Q \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。ガレルキン近似 <InlineMath math="u_n" />（最初の <InlineMath math="n" /> 個のフーリエモード）に、伊藤の公式（Theorem 2.3-1）を適用する。非線形項は、Proposition 7.1-1 により、<InlineMath math="\langle B(u_n, u_n), u_n\rangle = 0" /> なので、エネルギー等式が <InlineMath math="u_n" /> について成り立ち、<InlineMath math="n" /> によらない評価 <InlineMath math="E\|u_n(t)\|^2 + 2\nu E\int\|\nabla u_n\|^2 \le \|u_0\|^2 + t\,\mathrm{Tr}\,Q" /> が得られる。評価から、部分列が弱収束する。極限が方程式を満たすことは、非線形項 <InlineMath math="B(u_n, u_n)" /> の、弱い意味での収束で示す。ここで、Lemma 7.1-1 により、<InlineMath math="\|B(u, u)\|_{V^*} \le C\|u\|\|\nabla u\|" /> なので、<InlineMath math="L^2(\Omega \times [0, T]; V^*)" /> で有界である（<InlineMath math="V = H_0^1" /> の場合の評価）。等式は、強い解を使った近似と、<InlineMath math="L^2(\Omega;H)" /> での収束から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Theorem 7.1-1 の結論を確かめてみましょう。次の例（テイラー＝グリーン渦の確率版）です。</p>

            <ContentBox type="example" title="Example 7.1-3 (テイラー＝グリーン渦の確率版)">
                <p>ノイズを、渦のモード <InlineMath math="\varphi" /> の方向だけにとり、<InlineMath math="W = \sigma\varphi\,\beta(t)" />（<InlineMath math="\beta" /> は 1 次元ブラウン運動）とする。解を <InlineMath math="u(t) = a(t)\varphi" /> とおくと、対流項は勾配なので消え、<InlineMath math="da = -2\nu a\,dt + \sigma\,d\beta" /> という、オルンシュタイン＝ウーレンベック過程になる。<InlineMath math="a" /> の定常分散は <InlineMath math="\dfrac{\sigma^2}{4\nu}" /> で、エネルギーの定常値は <InlineMath math="E\|u\|^2 = \|\varphi\|^2\dfrac{\sigma^2}{4\nu} = \dfrac{2\pi^2\sigma^2}{4\nu}" /> である。<InlineMath math="\nu = 0.1" />、<InlineMath math="\sigma = 1" /> のとき、<InlineMath math="a" /> の分散は <InlineMath math="2.5" />、<InlineMath math="E\|u\|^2 = 2\pi^2 \times 2.5 \approx 49.35" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>Example 7.1-1 のテイラー＝グリーン渦 <InlineMath math="\varphi = (\sin x\cos y, -\cos x\sin y)" /> の速度場（矢印）。<InlineMath math="[0, 2\pi]^2" /> に、<InlineMath math="4" /> つの渦が市松模様に並ぶ。</>}>
                <FigTaylorGreen />
            </Figure>

            <ContentBox type="remark" title="3 次元の場合と、乱流理論との関係">
                <p>3 次元では、非線形項のエネルギー保存（Proposition 7.1-1）は成り立ちますが、ラディジェンスカヤの不等式の 3 次元版は、<InlineMath math="\|u\|_{L^4}^4 \le C\|u\|\,\|\nabla u\|^3" /> となり、評価が閉じません。確率的な 3 次元の方程式でも、弱い（マルチンゲール）解は存在しますが、一意性や、強い解の大域存在は、未解決です（決定論的な場合は、クレイ数学研究所のミレニアム問題です）。</p>
                <p>2 次元では、ノイズが十分に非退化（低周波のモードを励起する）ならば、不変測度が一意で、指数混合をもちます（§6.4）。これは、2 次元の乱流の統計的性質（長時間平均が初期値によらないこと）の数学的な基礎にあたります。次の節では、流体ではなく、幾何学的な対象の発展方程式を扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">「3 次元の場合と、乱流理論との関係」までの内容を、次のまとめで整理します。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率的ナビエ＝ストークス方程式は、レレイの射影で圧力を消した <InlineMath math="du = (\nu\Delta u - B(u, u))\,dt + dW" /> である。非線形項は <InlineMath math="\langle B(u, u), u\rangle = 0" /> を満たす（エネルギー保存）。</li>
                    <li>2 次元では、エネルギー等式 <InlineMath math="E\|u\|^2 + 2\nu E\int\|\nabla u\|^2 = \|u_0\|^2 + t\,\mathrm{Tr}\,Q" /> とラディジェンスカヤの不等式から、大域解が存在する。</li>
                    <li>テイラー＝グリーン渦は、対流項が勾配になり、ノイズなしで <InlineMath math="\|u\|^2 = 2\pi^2e^{-4\nu t}" />、ノイズが渦の方向だけなら、<InlineMath math="E\|u\|^2 = 2\pi^2\sigma^2/(4\nu)" /> である。</li>
                    <li>3 次元では、解の存在と一意性は未解決である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
