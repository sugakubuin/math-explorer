import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigScalarBound } from '../figures/Figures';

export default function MaximumPrincipleCurvature() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">熱方程式では、最大値原理により、解の最大値は時間とともに減り、最小値は増えます。リッチフローでも、曲率が満たす発展方程式に最大値原理を適用すると、曲率の評価が得られます。ハミルトンは、この方法で、3 次元でリッチ曲率が正の閉じた多様体が、球面の商空間であることを示しました。</p>

            <p className="leading-relaxed">この節では、まず、スカラー曲率の下限の評価を、最大値原理で示します。次に、テンソルの最大値原理と、3 次元のリッチ曲率の発展方程式から、リッチ曲率の非負性が保たれることを示します。最後に、ハミルトンの定理を述べ、証明の方針を説明します。以下、<InlineMath math="M" /> は閉じた多様体、<InlineMath math="g(t)" /> はリッチフローで、<InlineMath math="\displaystyle s_{\min}(t) = \min_Ms(\cdot, t)" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スカラー曲率の最大値原理</h2>

            <p className="leading-relaxed">スカラー曲率の発展方程式 <InlineMath math="\partial_ts = \Delta s + 2|\mathrm{Ric}|^2" />（Theorem 6.1-1）と、不等式 <InlineMath math="|\mathrm{Ric}|^2 \ge s^2/n" />（コーシー＝シュワルツの不等式）を組み合わせます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (スカラー曲率の下限)">
                <p><InlineMath math="g(t)" />（<InlineMath math="t \in [0, T)" />）を閉じた <InlineMath math="n" /> 次元多様体上のリッチフローとし、<InlineMath math="y_0 = s_{\min}(0)" /> とする。このとき、<InlineMath math="y_0 > 0" /> の場合は <InlineMath math="t < \dfrac{n}{2y_0}" /> で、<InlineMath math="y_0 \le 0" /> の場合は任意の <InlineMath math="t" /> で、次が成り立つ。</p>
                <BlockMath math="s_{\min}(t) \ge \frac{y_0}{1 - 2y_0t/n}" />
                <p>特に、<InlineMath math="s_{\min}(t)" /> は、<InlineMath math="t" /> について非減少で、<InlineMath math="y_0 > 0" /> ならば、<InlineMath math="T \le \dfrac{n}{2y_0}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y(t) = \dfrac{y_0}{1 - 2y_0t/n}" /> は、常微分方程式 <InlineMath math="y' = \dfrac2ny^2" />、<InlineMath math="y(0) = y_0" /> の解である。<InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="y_\varepsilon' = \dfrac2ny_\varepsilon^2 - \varepsilon" />、<InlineMath math="y_\varepsilon(0) = y_0 - \varepsilon" /> の解 <InlineMath math="y_\varepsilon" /> をとり、考える範囲の <InlineMath math="t" /> で <InlineMath math="s > y_\varepsilon" /> を示す。<InlineMath math="t = 0" /> では成り立つ。成り立たない最初の時刻 <InlineMath math="t_1" /> と、点 <InlineMath math="x_1" /> で <InlineMath math="s(x_1, t_1) = y_\varepsilon(t_1)" /> とすると、<InlineMath math="t_1" /> 以前は <InlineMath math="s - y_\varepsilon \ge 0" /> なので、<InlineMath math="\partial_ts(x_1, t_1) \le y_\varepsilon'(t_1)" /> である。また、<InlineMath math="x_1" /> は <InlineMath math="s(\cdot, t_1)" /> の最小点なので、<InlineMath math="\Delta s(x_1, t_1) \ge 0" /> である。一方、<InlineMath math="\partial_ts = \Delta s + 2|\mathrm{Ric}|^2 \ge \Delta s + \dfrac2ns^2" /> から、<InlineMath math="\partial_ts(x_1, t_1) \ge \dfrac2ny_\varepsilon(t_1)^2 > y_\varepsilon'(t_1)" /> で、矛盾する。<InlineMath math="\varepsilon \to 0" /> とすると、<InlineMath math="s \ge y" /> を得る。<InlineMath math="y_0 \ge 0" /> では <InlineMath math="y \ge y_0" /> で、<InlineMath math="y_0 < 0" /> では <InlineMath math="y(t) = \dfrac{y_0}{1 + 2|y_0|t/n} > y_0" /> なので、<InlineMath math="s_{\min}" /> は非減少である。<InlineMath math="y_0 > 0" /> のとき、右辺は <InlineMath math="t \to \dfrac{n}{2y_0}" /> で無限大に発散するが、<InlineMath math="M" /> はコンパクトで <InlineMath math="s" /> は存在する間は有限なので、<InlineMath math="T \le \dfrac{n}{2y_0}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面では、この不等式が等号で成り立ちます。球面でない例で、不等式の様子を見ましょう。</p>

            <ContentBox type="example" title="Example 6.3-1 (球面と積多様体)">
                <p><InlineMath math="n = 3" /> の単位球面では、<InlineMath math="s_{\min}(0) = 6" /> で、<InlineMath math="s(t) = \dfrac{6}{1 - 4t}" /> なので、Theorem 6.3-1 の右辺と一致する（等号）。<InlineMath math="S^2 \times S^1" />（<InlineMath math="S^2" /> は単位球面）では、<InlineMath math="s_{\min}(0) = 2" /> で、フローは <InlineMath math="S^2" /> の因子だけが縮み、<InlineMath math="g(t) = (1 - 2t)g_{S^2} + g_{S^1}" />、<InlineMath math="s(t) = \dfrac{2}{1 - 2t}" /> である。評価の右辺は <InlineMath math="\dfrac{2}{1 - 4t/3}" /> で、<InlineMath math="T \le \dfrac{n}{2y_0} = \dfrac34" /> を与えるが、実際の特異時刻は <InlineMath math="T = \dfrac12" /> で、不等式は成り立つ。<InlineMath math="t = 0.2" /> では、実際の値は <InlineMath math="\dfrac{2}{0.6} = 3.333" />、評価は <InlineMath math="\dfrac{2}{1 - 0.2667} = 2.727" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<><InlineMath math="S^2 \times S^1" /> のスカラー曲率 <InlineMath math="s(t) = 2/(1-2t)" /> と、Theorem 6.3-1 の下限 <InlineMath math="2/(1 - 4t/3)" />。<InlineMath math="t = 0.2" /> で、それぞれ <InlineMath math="3.333" /> と <InlineMath math="2.727" /></>}>
                <FigScalarBound />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テンソルの最大値原理</h2>

            <p className="leading-relaxed">スカラー曲率には、1 つの不等式だけで十分でしたが、リッチ曲率のような、テンソルの量には、各点での固有値の情報が必要です。3 次元では、曲率テンソル全体が、リッチ曲率から決まります。</p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (3 次元のリッチ曲率の発展方程式)">
                <p>3 次元のリッチフローで、リッチ曲率は、次を満たす。</p>
                <BlockMath math="\frac{\partial}{\partial t}R_{ij} = \Delta R_{ij} + 3sR_{ij} - 6R_{ik}R^k{}_j + \bigl(2|\mathrm{Ric}|^2 - s^2\bigr)g_{ij}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。一般の次元では、リッチ曲率は <InlineMath math="\partial_tR_{ij} = \Delta R_{ij} + 2R_{ikjl}R^{kl} - 2R_{ik}R^k{}_j" /> を満たす（Lemma 6.1-1 の変分公式と、第二ビアンキ恒等式を使う）。3 次元では、曲率テンソルが、リッチ曲率で <InlineMath math="R_{ikjl} = g_{ij}R_{kl} + g_{kl}R_{ij} - g_{il}R_{jk} - g_{jk}R_{il} - \frac s2(g_{ij}g_{kl} - g_{il}g_{jk})" /> と書けるので、<InlineMath math="R_{ikjl}R^{kl} = sR_{ij} + |\mathrm{Ric}|^2g_{ij} - 2R_{ik}R^k{}_j - \frac s2\cdot(s\,g_{ij} - R_{ij})" /> を整理すると、主張の式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面と積多様体で、この式が正しいことを確かめましょう。</p>

            <ContentBox type="example" title="Example 6.3-2 (発展方程式の確認)">
                <p>単位球面 <InlineMath math="S^3" /> では、<InlineMath math="R_{ij} = 2g_{0,ij}" />（<InlineMath math="g_0" /> に関する定数で、<InlineMath math="t" /> によらない）なので、<InlineMath math="\partial_tR_{ij} = 0" /> である。右辺は、<InlineMath math="t = 0" /> で <InlineMath math="s = 6" />、<InlineMath math="|\mathrm{Ric}|^2 = 12" />、<InlineMath math="R_{ik}R^k{}_j = 4g_{ij}" /> から、<InlineMath math="3\cdot6\cdot2 - 6\cdot4 + (2\cdot12 - 36) = 36 - 24 - 12 = 0" /> （<InlineMath math="g_{ij}" /> の係数）で一致する。<InlineMath math="S^2 \times S^1" /> でも、<InlineMath math="R_{ij}" /> は <InlineMath math="S^2" /> の計量 <InlineMath math="g_{S^2}" /> に等しく <InlineMath math="t" /> によらないので、左辺は <InlineMath math="0" /> で、右辺の <InlineMath math="S^2" /> 方向の成分は、<InlineMath math="t = 0" /> で <InlineMath math="s = 2" />、<InlineMath math="|\mathrm{Ric}|^2 = 2" /> から、<InlineMath math="3\cdot2\cdot1 - 6\cdot1 + (2\cdot2 - 4) = 0" />、<InlineMath math="S^1" /> 方向は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">テンソルの最大値原理は、リッチ曲率の半正定値性が、時間とともに保たれる条件を与えます。ここでは、固有値が <InlineMath math="0" /> になる方向（零ベクトル）での、反応項の符号による形を述べます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (テンソルの最大値原理)">
                <p>閉じた多様体上で、対称 2 テンソル <InlineMath math="T_{ij}(t)" /> が、<InlineMath math="\partial_tT_{ij} = \Delta T_{ij} + \Phi_{ij}(T, g)" /> を満たすとする。ここで、<InlineMath math="\Phi" /> は、<InlineMath math="T" /> と <InlineMath math="g" /> から、座標によらない形で作られる多項式で、すべての零ベクトル <InlineMath math="v" />（<InlineMath math="T_{ij}v^j = 0" />）について、<InlineMath math="T \ge 0" /> のとき、<InlineMath math="\Phi_{ij}v^iv^j \ge 0" /> を満たす。このとき、<InlineMath math="T(0) \ge 0" /> ならば、すべての <InlineMath math="t" /> で <InlineMath math="T(t) \ge 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。標準的な摂動（せつどう、わずかなずらし） <InlineMath math="T_\varepsilon = T + \varepsilon(1 + Ct)g" />（<InlineMath math="C" /> は十分大きい定数、<InlineMath math="\varepsilon > 0" />）を使って、<InlineMath math="T_\varepsilon > 0" /> が保たれることを示し、<InlineMath math="\varepsilon \to 0" /> とする。<InlineMath math="T_\varepsilon(0) > 0" /> で、<InlineMath math="T_\varepsilon" /> が初めて零ベクトル <InlineMath math="v" /> をもつ時刻 <InlineMath math="t_1" /> と点 <InlineMath math="x_1" /> をとる。<InlineMath math="v" /> を点 <InlineMath math="x_1" /> から平行移動して延長すると、<InlineMath math="T_\varepsilon(v, v)" /> は、点 <InlineMath math="x_1" /> で空間方向に最小なので、<InlineMath math="\Delta T_\varepsilon(v, v) \ge 0" /> である。したがって、この点で <InlineMath math="\partial_tT_\varepsilon(v, v) \ge \Phi(v, v) + \varepsilon C|v|^2 + (\text{摂動の項}) > 0" /> となる（<InlineMath math="C" /> を大きくとって、摂動で不等式を厳密にする）。一方、<InlineMath math="t_1" /> より前は <InlineMath math="T_\varepsilon(v, v) > 0" /> で、<InlineMath math="t_1" /> で <InlineMath math="0" /> なので、<InlineMath math="\partial_tT_\varepsilon(v, v) \le 0" /> で、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これを、3 次元のリッチ曲率に適用します。反応項の符号は、固有値の差の 2 乗として、きれいに表せます。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (リッチ曲率の非負性の保存)">
                <p>3 次元の閉じた多様体上のリッチフローで、<InlineMath math="\mathrm{Ric}(g(0)) \ge 0" /> ならば、すべての <InlineMath math="t" /> で <InlineMath math="\mathrm{Ric}(g(t)) \ge 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 6.3-1 の反応項は、<InlineMath math="\Phi_{ij} = 3sR_{ij} - 6R_{ik}R^k{}_j + (2|\mathrm{Ric}|^2 - s^2)g_{ij}" /> である。ある点で、リッチ曲率の固有値を <InlineMath math="\lambda_1 \le \lambda_2 \le \lambda_3" />、<InlineMath math="\mathrm{Ric} \ge 0" /> とし、零ベクトル <InlineMath math="v" />（<InlineMath math="\lambda_1 = 0" /> の固有ベクトル）をとると、<InlineMath math="\mathrm{Ric}(v, v) = 0" />、<InlineMath math="R_{ik}R^k{}_jv^iv^j = 0" /> で、<InlineMath math="\Phi(v, v) = (2|\mathrm{Ric}|^2 - s^2)|v|^2 = \bigl(2(\lambda_2^2 + \lambda_3^2) - (\lambda_2 + \lambda_3)^2\bigr)|v|^2 = (\lambda_2 - \lambda_3)^2|v|^2 \ge 0" /> である。Theorem 6.3-2 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">零ベクトルがある例で、反応項を計算してみましょう。</p>

            <ContentBox type="example" title="Example 6.3-3 (零ベクトルをもつ例)">
                <p><InlineMath math="S^2 \times S^1" /> では、<InlineMath math="S^1" /> 方向の単位ベクトル <InlineMath math="v" /> が、時刻によらず零ベクトルである（<InlineMath math="\mathrm{Ric}(v, v) = 0" />）。リッチ曲率の固有値は、時刻 <InlineMath math="t" /> で、<InlineMath math="S^2" /> 方向に <InlineMath math="\lambda_2 = \lambda_3 = \dfrac{1}{1 - 2t}" />、<InlineMath math="S^1" /> 方向に <InlineMath math="\lambda_1 = 0" /> で、<InlineMath math="\Phi(v, v) = (\lambda_2 - \lambda_3)^2 = 0" /> である。したがって、反応項は零ベクトルの方向に何も加えず、<InlineMath math="\mathrm{Ric} \ge 0" /> の境界が、そのまま保たれる。他方、リッチ曲率が異方的な（<InlineMath math="\lambda_2 \ne \lambda_3" />）計量では、<InlineMath math="\Phi(v, v) > 0" /> で、零ベクトルは、時間とともに正の方向に動く。たとえば、固有値 <InlineMath math="(0, 1, 3)" /> では、<InlineMath math="\Phi(v, v) = (3 - 1)^2 = 4" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハミルトンの定理</h2>

            <p className="leading-relaxed">テンソルの最大値原理から、リッチ曲率が正の 3 次元多様体は、球面の商空間であることが分かります。これは、リッチフローを使った最初の大きな成果です。</p>

            <ContentBox type="theorem" title="Theorem 6.3-3 (ハミルトンの定理)">
                <p><InlineMath math="M" /> を、閉じた 3 次元多様体とし、リッチ曲率が正のリーマン計量 <InlineMath math="g_0" /> をもつとする。このとき、正規化されたリッチフローは、すべての <InlineMath math="\tau \ge 0" /> で存在して、<InlineMath math="\tau \to \infty" /> で、定曲率 <InlineMath math="1" /> の計量に（<InlineMath math="C^\infty" /> の位相で）収束する。特に、<InlineMath math="M" /> は、<InlineMath math="S^3" /> の有限群による商空間に微分同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。</p>
                <p>(1) Corollary 6.3-1 により、リッチ曲率の非負性が保たれる。強い最大値原理により、正のリッチ曲率 <InlineMath math="\mathrm{Ric} > 0" /> が保たれ、<InlineMath math="s_{\min}(t) > 0" /> から、Theorem 6.3-1 により、通常のリッチフローの存在時間 <InlineMath math="T" /> は有限である。</p>
                <p>(2) リッチ曲率の等方性の評価を、スカラー曲率との比で示す。<InlineMath math="\mathrm{Ric}" /> の無トレース部分 <InlineMath math="\mathring{R}_{ij} = R_{ij} - \frac s3g_{ij}" /> について、ある <InlineMath math="\delta > 0" /> と <InlineMath math="C" /> で、<InlineMath math="|\mathring{\mathrm{Ric}}|^2 \le Cs^{2-\delta}" /> が、すべての時刻で成り立つ（最大値原理を、<InlineMath math="|\mathring{\mathrm{Ric}}|^2/s^{2-\delta}" /> の発展方程式に適用する）。</p>
                <p>(3) 曲率の微分の評価を使って、<InlineMath math="t \to T" /> で、スカラー曲率が一様に爆発し、<InlineMath math="g(t)" /> を <InlineMath math="s_{\max}(t)" /> で定数倍した計量が、<InlineMath math="C^\infty" /> の位相で定曲率の計量に収束する。</p>
                <p>(4) 正規化されたフローでは、体積が一定で、同じ収束により、<InlineMath math="\tau \to \infty" /> で定曲率 <InlineMath math="1" /> の計量に収束する。定曲率 <InlineMath math="1" /> の閉じた 3 次元多様体は、<InlineMath math="S^3" /> の自由な等長群の作用による商空間で、この商空間が <InlineMath math="M" /> に微分同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の商空間（レンズ空間）で、フローの時間と体積を計算してみましょう。</p>

            <ContentBox type="example" title="Example 6.3-4 (レンズ空間のフロー)">
                <p>レンズ空間 <InlineMath math="L(p, 1) = S^3/\mathbb{Z}_p" /> は、単位球面の商空間で、リッチ曲率は <InlineMath math="\mathrm{Ric} = 2g" /> である。Example 6.1-1 と同じ式で、<InlineMath math="g(t) = (1 - 4t)g_0" />、特異時刻 <InlineMath math="T = 1/4" /> で、体積は <InlineMath math="V(t) = \dfrac{2\pi^2}{p}(1 - 4t)^{3/2}" /> である。<InlineMath math="p = 2" /> では、<InlineMath math="t = 0" /> で <InlineMath math="V = \pi^2 = 9.870" />、<InlineMath math="t = 0.1" /> で <InlineMath math="V = \pi^2\cdot0.4648 = 4.587" /> である。正規化されたフローでは、これらは、体積 <InlineMath math="\pi^2" /> の定曲率 <InlineMath math="1" /> の計量で、定常的である（Example 6.1-5）。</p>
            </ContentBox>

            <p className="leading-relaxed">ハミルトンの定理の後、ペレルマンの仕事では、リッチ曲率が正でない場合も含めて、フローの特異点を調べ、トポロジーの結果が得られました（§6.4）。</p>

            <ContentBox type="remark" title="次元と曲率の条件">
                <p>ハミルトンの定理の条件（3 次元、リッチ曲率が正）は、使い方のうえで本質的です。3 次元では、曲率テンソルがリッチ曲率で書けるので（Lemma 6.3-1）、最大値原理が、固有値 3 個の不等式に帰着します。4 次元では、曲率作用素が正という条件のもとで、同様の結果が成り立ちます（ハミルトン、1986）。一般の次元では、曲率作用素が 2-正のときの球面定理がベーム＝ウィルキング（2008）により、各点で断面曲率が 1/4 ピンチのときの球面定理がブレンドル＝シェーン（2009）により、示されています。条件が弱くなる（たとえば、スカラー曲率が正だけ）と、フローの特異点は、球面の収縮とは異なる形（§6.4 の首のくびれ）になりえます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、スカラー曲率の下限、リッチ曲率の非負性、ハミルトンの定理を、最大値原理の形で見ました。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>スカラー曲率は、<InlineMath math="\partial_ts \ge \Delta s + \frac2ns^2" /> から、<InlineMath math="s_{\min}(t) \ge \dfrac{s_{\min}(0)}{1 - 2s_{\min}(0)t/n}" /> を満たし、<InlineMath math="s_{\min}" /> は非減少で、<InlineMath math="T \le \dfrac{n}{2s_{\min}(0)}" /> である。球面では等号が成り立つ。</li>
                    <li>3 次元のリッチ曲率は、<InlineMath math="\partial_tR_{ij} = \Delta R_{ij} + 3sR_{ij} - 6R_{ik}R^k{}_j + (2|\mathrm{Ric}|^2 - s^2)g_{ij}" /> に従い、零ベクトルでの反応項は <InlineMath math="(\lambda_2 - \lambda_3)^2 \ge 0" /> で、<InlineMath math="\mathrm{Ric} \ge 0" /> が保たれる。</li>
                    <li>ハミルトンの定理：3 次元で <InlineMath math="\mathrm{Ric} > 0" /> ならば、正規化されたリッチフローは定曲率 <InlineMath math="1" /> に収束し、<InlineMath math="M" /> は <InlineMath math="S^3/\Gamma" /> に微分同相である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
