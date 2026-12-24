import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigCylinderShrink } from '../figures/Figures';

export default function SingularitiesAndOutlook() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§6.2 で、リッチフローは、曲率が爆発するまで延長できることを見ました。一般の計量では、曲率の爆発は、球面全体が縮む形（§6.1）に限らず、細い首が一点でくびれる形でも起きます。ハミルトンの定理が扱ったのは、全体が丸く縮む場合だけでした。一般の場合には、特異点の近くを拡大して調べ、その極限が、どのような形をもつかを知る必要があります。</p>

            <p className="leading-relaxed">この節では、特異点を、曲率の爆発の速さで分類し、円筒が縮む解と、首のくびれの例を見ます。次に、特異点の拡大極限の候補である、縮小ソリトンを定義して、自己相似な解を与えることを示します。最後に、ペレルマンのエントロピーを定義して、その単調性を述べ、ペレルマンの仕事（ポアンカレ予想とその一般化の証明）への道筋を、位相的な結論は扱わずに、展望として述べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特異点の分類と例</h2>

            <p className="leading-relaxed">曲率の爆発の速さを、最大存在時間 <InlineMath math="T" /> までの残り時間 <InlineMath math="T - t" /> と比べます。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (タイプ I とタイプ II の特異点)">
                <p>最大存在時間 <InlineMath math="T < \infty" /> のリッチフロー <InlineMath math="g(t)" /> について、次を満たすとき、<b>タイプ I の特異点</b>であるといい、そうでないときは、<b>タイプ II の特異点</b>であるという。</p>
                <BlockMath math="\sup_{t\in[0,T)}\,(T - t)\max_M|\mathrm{Rm}(g(t))| < \infty" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (球面はタイプ I)">
                <p>単位球面 <InlineMath math="S^n" /> では、<InlineMath math="c = 1 - 2(n-1)t = 2(n-1)(T - t)" /> で、Example 6.2-4 により <InlineMath math="|\mathrm{Rm}| = \dfrac{\sqrt{2n(n-1)}}{c}" /> なので、<InlineMath math="(T - t)|\mathrm{Rm}| = \sqrt{\dfrac{n}{2(n-1)}}" /> は、時刻によらない定数である。<InlineMath math="n = 3" /> では <InlineMath math="\sqrt{3/4} = 0.8660" /> で、タイプ I である。</p>
            </ContentBox>

            <p className="leading-relaxed">全体が縮む球面と違って、首の部分だけが細くなる解は、円筒の縮みで近似されます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (縮む円筒)">
                <p><InlineMath math="S^{n-1}" /> の単位球面を <InlineMath math="g_{S}" />、<InlineMath math="r_0 > 0" /> とする。積計量 <InlineMath math="g(t) = \bigl(r_0^2 - 2(n-2)t\bigr)g_S + dz^2" />（<InlineMath math="n \ge 3" />）は、<InlineMath math="S^{n-1} \times \mathbb{R}" /> 上のリッチフローで、<InlineMath math="T = \dfrac{r_0^2}{2(n-2)}" /> で、球面の因子が一点に縮み、そのスカラー曲率は <InlineMath math="s = \dfrac{(n-1)(n-2)}{r_0^2 - 2(n-2)t}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S^{n-1}" /> のリッチ曲率は <InlineMath math="(n-2)g_S" /> で、<InlineMath math="\mathbb{R}" /> の因子は平坦なので、積計量のリッチ曲率は、<InlineMath math="(n-2)g_S \oplus 0" /> である（定数倍で不変）。<InlineMath math="g(t) = \rho(t)g_S + dz^2" /> とすると、<InlineMath math="\partial_tg = \rho'g_S" />、<InlineMath math="-2\mathrm{Ric} = -2(n-2)g_S" /> より、<InlineMath math="\rho' = -2(n-2)" /> で、<InlineMath math="\rho = r_0^2 - 2(n-2)t" /> である。スカラー曲率は、<InlineMath math="S^{n-1}" /> の半径 <InlineMath math="\sqrt\rho" /> の球面の値 <InlineMath math="\dfrac{(n-1)(n-2)}{\rho}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">3 次元の場合に、数値を確かめましょう。</p>

            <ContentBox type="example" title="Example 6.4-2 (3 次元の円筒の縮み)">
                <p><InlineMath math="n = 3" />、<InlineMath math="r_0 = 1" /> では、<InlineMath math="g(t) = (1 - 2t)g_{S^2} + dz^2" />、<InlineMath math="T = \dfrac12" /> である。球面の因子の半径は、<InlineMath math="t = 0" /> で <InlineMath math="1" />、<InlineMath math="t = 0.3" /> で <InlineMath math="\sqrt{0.4} = 0.6325" />、<InlineMath math="t = 0.45" /> で <InlineMath math="\sqrt{0.1} = 0.3162" /> で、スカラー曲率は、それぞれ <InlineMath math="2" />、<InlineMath math="5.0" />、<InlineMath math="20.0" /> である。曲率の最大値は、<InlineMath math="|\mathrm{Rm}| \sim 1/\rho" /> で、<InlineMath math="(T - t)|\mathrm{Rm}|" /> が有界に留まる、タイプ I の特異点である。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>縮む円筒 <InlineMath math="S^2 \times \mathbb{R}" /> の半径 <InlineMath math="\sqrt{1 - 2t}" />。<InlineMath math="t = 0,\ 0.3,\ 0.45" /> で、<InlineMath math="1,\ 0.6325,\ 0.3162" /></>}>
                <FigCylinderShrink />
            </Figure>

            <p className="leading-relaxed">円筒の縮みは、一般の首のくびれの、拡大極限の模型です。首のくびれは、回転対称な計量で、厳密に示されています。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (首のくびれ)">
                <p><InlineMath math="S^{n+1}" />（<InlineMath math="n \ge 2" />）の、回転対称で、十分細い首（ダンベル型）をもつ計量を初期値にとる。このとき、リッチフロー <InlineMath math="g(t)" /> は、有限時間 <InlineMath math="T" /> で特異点をもち、特異点は首で生じて、タイプ I である。特異点の近くを、曲率の大きさで拡大すると、<InlineMath math="S^n \times \mathbb{R}" /> の縮む円筒に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。回転対称な計量は、軸に沿った弧長 <InlineMath math="x" /> での、球面の半径 <InlineMath math="\psi(x, t)" /> で定まり、リッチフローは、<InlineMath math="\psi" /> についての放物型の方程式 <InlineMath math="\psi_t = \psi_{xx} - (n-1)\dfrac{1 - \psi_x^2}{\psi}" /> に、弧長のとり方の変化に由来する項を加えた形になる。首の部分が円筒（<InlineMath math="\psi_x = 0" />）に近いとき、<InlineMath math="\dfrac{d}{dt}\psi^2 = -2(n-1)" /> に従って縮む。最大値原理で、<InlineMath math="\psi_x" /> の評価を示し、首の部分では <InlineMath math="\psi_x \to 0" /> を得る。さらに、首が縮むのに伴って、両端の球状の部分は、ほとんど動かない。これにより、首が有限時間で一点につぶれること（くびれ）を示せる（アンジェント＝クノップ、2004）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この模型の予測する特異時刻を、見積もりの形で見ておきます。</p>

            <ContentBox type="example" title="Example 6.4-3 (くびれの時刻の見積もり)">
                <p><InlineMath math="n = 2" />（<InlineMath math="S^3" /> のダンベル型の計量）で、首の最小半径が <InlineMath math="\psi_{\min} = 0.1" /> のとき、円筒の模型 <InlineMath math="\psi^2 = r_0^2 - 2(n-1)t = r_0^2 - 2t" /> により、特異時刻は <InlineMath math="T \approx \dfrac{r_0^2}{2} = 0.005" /> である。首の半径が <InlineMath math="0.02" /> なら <InlineMath math="T \approx 0.0002" /> で、細い首ほど、速く（半径の 2 乗に比例する時間で）つぶれる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ソリトン</h2>

            <p className="leading-relaxed">特異点の拡大極限として現れる解は、時間とともに、相似な形のまま縮むものです。このような解の初期値を、ソリトンといいます。</p>

            <ContentBox type="definition" title="Definition 6.4-2 (勾配縮小ソリトン)">
                <p>リーマン多様体 <InlineMath math="(M, g_0)" /> と関数 <InlineMath math="f: M \to \mathbb{R}" /> が、定数 <InlineMath math="\lambda > 0" /> について、次を満たすとき、<b>勾配縮小ソリトン（gradient shrinking soliton）</b>であるという。</p>
                <BlockMath math="\mathrm{Ric}(g_0) + \nabla^2f = \lambda g_0" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-4 (ソリトンの例)">
                <p>単位球面 <InlineMath math="S^n" /> は、<InlineMath math="f" /> を定数として、<InlineMath math="\lambda = n - 1" /> のソリトンである（<InlineMath math="\mathrm{Ric} = (n-1)g" />）。円筒 <InlineMath math="S^{k} \times \mathbb{R}" /> は、<InlineMath math="\mathrm{Ric} = (k-1)g_S \oplus 0" /> で、<InlineMath math="f = \dfrac{\lambda}{2}z^2" />、<InlineMath math="\lambda = k - 1" /> とすると、<InlineMath math="\nabla^2f = \lambda\,dz^2" /> で、<InlineMath math="\mathrm{Ric} + \nabla^2f = \lambda g_0" /> を満たす。平坦な空間 <InlineMath math="\mathbb{R}^n" /> も、<InlineMath math="f = \dfrac\lambda2|x|^2" /> で、ソリトン（ガウス型）である。</p>
            </ContentBox>

            <p className="leading-relaxed">ソリトンは、その名のとおり、リッチフローの下で、計量が相似に変形するだけの解を与えます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (ソリトンから得られる自己相似な解)">
                <p><InlineMath math="(M, g_0, f)" /> を、定数 <InlineMath math="\lambda" /> の勾配縮小ソリトンとし、<InlineMath math="\sigma(t) = 1 - 2\lambda t" /> とおく。<InlineMath math="\varphi_t" /> を、ベクトル場 <InlineMath math="\dfrac{1}{\sigma(t)}\nabla f" /> が生成する微分同相の族（<InlineMath math="\varphi_0 = \mathrm{id}" />）とする。このとき、<InlineMath math="g(t) = \sigma(t)\varphi_t^*g_0" /> は、<InlineMath math="t \in [0, \frac{1}{2\lambda})" /> で、リッチフローである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial_tg = \sigma'\varphi_t^*g_0 + \sigma\varphi_t^*(\mathcal{L}_Xg_0)" />（<InlineMath math="X = \sigma^{-1}\nabla f" />）で、<InlineMath math="\mathcal{L}_Xg_0 = 2\sigma^{-1}\nabla^2f" />、<InlineMath math="\sigma' = -2\lambda" /> より、<InlineMath math="\partial_tg = -2\lambda\varphi_t^*g_0 + 2\varphi_t^*\nabla^2f = -2\varphi_t^*\bigl(\lambda g_0 - \nabla^2f\bigr)" /> である。ここで、ソリトン方程式 <InlineMath math="\lambda g_0 - \nabla^2f = \mathrm{Ric}(g_0)" /> を使うと、<InlineMath math="\partial_tg = -2\varphi_t^*\mathrm{Ric}(g_0) = -2\mathrm{Ric}(\varphi_t^*g_0) = -2\mathrm{Ric}(g(t))" /> である（リッチ曲率は、定数倍と引き戻しに対して不変）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円筒のソリトンで、この解を具体的に書いてみましょう。</p>

            <ContentBox type="example" title="Example 6.4-5 (円筒のソリトンの解)">
                <p><InlineMath math="S^2 \times \mathbb{R}" />（<InlineMath math="k = 2" />、<InlineMath math="\lambda = 1" />、<InlineMath math="f = \dfrac{z^2}{2}" />）では、<InlineMath math="\sigma = 1 - 2t" />、<InlineMath math="\dfrac{dz}{dt} = \dfrac{z}{1 - 2t}" /> より、<InlineMath math="\varphi_t(z) = \dfrac{z}{\sqrt{1 - 2t}}" /> である。<InlineMath math="\varphi_t^*dz^2 = \dfrac{dz^2}{1 - 2t}" /> なので、<InlineMath math="g(t) = (1 - 2t)g_{S^2} + dz^2" /> で、Example 6.4-2 の解と一致する。<InlineMath math="t = 0.3" /> では、<InlineMath math="\sigma = 0.4" /> で、<InlineMath math="\varphi_{0.3}(z) = 1.581z" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ペレルマンへの接続</h2>

            <p className="leading-relaxed">ペレルマン（2002）は、リッチフローに、単調な量を見つけ、特異点の拡大極限を、ソリトンとして分類する道を開きました。その量が、次のエントロピーです。</p>

            <ContentBox type="definition" title={<span>Definition 6.4-3 (ペレルマンの <InlineMath math="\mathcal{W}" /> エントロピー)</span>}>
                <p>閉じた多様体 <InlineMath math="M" /> 上の計量 <InlineMath math="g" />、関数 <InlineMath math="f" />、正の数 <InlineMath math="\tau" /> に対し、次で定める。</p>
                <BlockMath math="\begin{aligned}\mathcal{W}(g, f, \tau) = \int_M&\Bigl[\tau\bigl(s + |\nabla f|^2\bigr) + f - n\Bigr]\\ &\times\frac{e^{-f}}{(4\pi\tau)^{n/2}}\,d\mu\end{aligned}" />
                <p>ここで、<InlineMath math="f" /> は、<InlineMath math="\displaystyle\int_M(4\pi\tau)^{-n/2}e^{-f}d\mu = 1" /> を満たすものとする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-6 (3 次元球面のエントロピー)">
                <p>単位球面 <InlineMath math="S^3" /> では、<InlineMath math="f" /> を定数、<InlineMath math="\tau = \dfrac14" /> とする。体積は <InlineMath math="V = 2\pi^2 = 19.739" />、<InlineMath math="4\pi\tau = \pi" /> で、正規化条件は <InlineMath math="e^{-f}V = \pi^{3/2}" />、すなわち <InlineMath math="f = \log\dfrac{V}{\pi^{3/2}} = 1.2655" /> である。<InlineMath math="s = 6" /> なので、<InlineMath math="\mathcal{W} = \dfrac14\cdot6 + 1.2655 - 3 = -0.2345" /> である。リッチフロー（<InlineMath math="g(t) = (1 - 4t)g_0" />、<InlineMath math="\tau = T - t = \dfrac{1-4t}{4}" />）に沿った <InlineMath math="t = 0.1" />（<InlineMath math="\tau = 0.15" />、<InlineMath math="s = 10" />、<InlineMath math="V = 9.174" />）では、<InlineMath math="\tau s = 1.5" />、<InlineMath math="f = \log\dfrac{9.174}{(4\pi\cdot0.15)^{3/2}} = 1.2655" /> で、<InlineMath math="\mathcal{W} = -0.2345" /> と、時刻によらない。</p>
            </ContentBox>

            <p className="leading-relaxed">エントロピーは、リッチフローに共役な熱方程式に沿って、単調に増加します。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (ペレルマンの単調性公式)">
                <p><InlineMath math="g(t)" /> をリッチフロー、<InlineMath math="\tau = T - t" /> とし、<InlineMath math="f(t)" /> が、共役熱方程式 <InlineMath math="\partial_tf = -\Delta f + |\nabla f|^2 - s + \dfrac{n}{2\tau}" /> を満たし、正規化条件を保つとする。このとき、次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}\mathcal{W} = 2\tau\int_M\Bigl|\mathrm{Ric} + \nabla^2f - \frac{1}{2\tau}g\Bigr|^2\frac{e^{-f}}{(4\pi\tau)^{n/2}}\,d\mu \ge 0" />
                <p>等号は、<InlineMath math="\mathrm{Ric} + \nabla^2f = \dfrac{1}{2\tau}g" />、すなわち、<InlineMath math="g" /> が勾配縮小ソリトン（Definition 6.4-2）のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="\mathcal{W}" /> の被積分関数の時間微分を、Theorem 6.1-1 の <InlineMath math="\partial_ts = \Delta s + 2|\mathrm{Ric}|^2" /> と、<InlineMath math="\partial_td\mu = -s\,d\mu" />、共役熱方程式から、直接計算する。部分積分（<InlineMath math="\int(\Delta h)e^{-f} = \int h(|\nabla f|^2 - \Delta f)e^{-f}" />）を繰り返し使うと、<InlineMath math="\dfrac{d}{dt}\mathcal{W}" /> は、<InlineMath math="2\tau|\mathrm{Ric} + \nabla^2f - g/(2\tau)|^2" /> の積分に整理される。この計算は、ビアンキ恒等式と、<InlineMath math="\nabla\Delta f" /> のボッホナー型公式を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の例で、単調性公式の等号が成り立つことを確かめましょう。</p>

            <ContentBox type="example" title="Example 6.4-7 (等号の場合)">
                <p>単位球面 <InlineMath math="S^3" /> では、<InlineMath math="t = 0" />、<InlineMath math="\tau = \dfrac14" />、<InlineMath math="f" /> は定数で、<InlineMath math="\mathrm{Ric} + \nabla^2f - \dfrac{1}{2\tau}g = 2g - 2g = 0" /> である。したがって、右辺は <InlineMath math="0" /> で、<InlineMath math="\mathcal{W}" /> は定数である（Example 6.4-6 の値）。球面でない例として、円筒 <InlineMath math="S^2 \times \mathbb{R}" /> では、Example 6.4-4 で <InlineMath math="f = z^2/2" /> であり、<InlineMath math="\mathrm{Ric} + \nabla^2f - \dfrac{1}{2\tau}g = 0" /> が、<InlineMath math="\tau = \dfrac12" />（<InlineMath math="\lambda = \dfrac{1}{2\tau} = 1" />）で成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">この単調性公式から、ペレルマンは、フローが局所的につぶれないこと（局所非崩壊）などを示しました。これらの結果は、位相の結論とあわせて、次のように展望されます。</p>

            <ContentBox type="remark" title="ペレルマンの仕事の道筋">
                <p>ペレルマンは、(1) <InlineMath math="\mathcal{W}" /> の単調性から、フローが任意の時刻で局所的につぶれないこと（局所非崩壊定理）を示し、(2) 特異点の拡大極限が、時間について過去に向けて存在する解（古代解）で、非崩壊で曲率が非負のものになることを示し、(3) 特異点の周りで、多様体を切って球状の部分を貼り付けるリッチフロー付き手術（surgery）を構成しました。この構成を繰り返すと、3 次元の閉じた多様体の幾何化（ポアンカレ予想を含む）が示されます。この最後の位相的な結論は、低次元位相幾何学で扱うため、ここでは述べません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、特異点の分類、縮小ソリトン、ペレルマンのエントロピーを、最も簡単な場合の計算とあわせて見ました。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲率の爆発の速さで、特異点はタイプ I（<InlineMath math="(T - t)|\mathrm{Rm}|" /> が有界）とタイプ II に分かれる。球面と円筒の縮みは、タイプ I である。</li>
                    <li>縮む円筒 <InlineMath math="(r_0^2 - 2(n-2)t)g_S + dz^2" /> は、首のくびれの模型で、ダンベル型の計量は、有限時間で首がくびれる（アンジェント＝クノップ）。</li>
                    <li>勾配縮小ソリトン <InlineMath math="\mathrm{Ric} + \nabla^2f = \lambda g" /> は、自己相似なリッチフロー <InlineMath math="g(t) = (1 - 2\lambda t)\varphi_t^*g_0" /> を与える。</li>
                    <li>ペレルマンの <InlineMath math="\mathcal{W}" /> エントロピーは、フローに沿って単調増加し、等号は縮小ソリトンのときに限る。<InlineMath math="S^3" /> の値は <InlineMath math="-0.2345" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
