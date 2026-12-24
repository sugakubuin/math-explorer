import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LeraySchauderDegree() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">積分方程式や非線形の境界値問題は、バナッハ空間の方程式 <InlineMath math="x - T(x) = 0" />（<InlineMath math="T" /> はコンパクト写像）の形に書けます。前の節の写像度は、有限次元の空間 <InlineMath math="\mathbb{R}^n" /> の写像に対するものでした。この節では、写像度を、恒等写像のコンパクトな摂動（せつどう）<InlineMath math="I - T" /> に対して拡張します。これが、ルレ＝シャウダーの写像度です。</p>

            <p className="leading-relaxed">方針は、シャウダー射影（Lemma 1.2-1）で、<InlineMath math="T" /> を有限次元の像をもつ写像で近似し、有限次元の写像度で定義することです。定義が近似の仕方によらないことが、この節の中心です。そのうえで、定義した写像度から、不動点定理（シャウダーの定理の別証明）と、解の事前評価による存在定理を導き、さらに、線形の場合に、写像度を、固有値の重複度から計算する公式を与えます。この公式は、第 4 章の分岐理論で使われます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルレ＝シャウダー写像度の定義</h2>

            <p className="leading-relaxed">まず、有限次元の写像度を、より大きな空間の中で計算しても、結果が変わらないことを確かめます。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (有限次元への還元)">
                <p><InlineMath math="F" /> を有限次元のノルム空間、<InlineMath math="E \subset F" /> を部分空間、<InlineMath math="\Omega \subset F" /> を有界な開集合とし、<InlineMath math="S: \overline{\Omega} \to E" /> を連続写像で、<InlineMath math="0 \notin (I - S)(\partial\Omega)" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="\deg_F(I - S, \Omega, 0) = \deg_E\bigl((I - S)|_{\Omega \cap E},\ \Omega \cap E,\ 0\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> を、<InlineMath math="E" /> に値をとる <InlineMath math="C^2" /> 級の写像で一様に近似して（成分ごとに拡張・軟化する）、<InlineMath math="S" /> が <InlineMath math="C^2" /> 級としてよい。<InlineMath math="F = E \oplus E'" />（<InlineMath math="E'" /> は直交補空間）と分け、<InlineMath math="x = (x', x'')" /> と書くと、<InlineMath math="(I - S)(x) = (x' - S(x),\ x'')" /> である。したがって、<InlineMath math="(I - S)(x) = (y', 0)" /> の解は <InlineMath math="x'' = 0" /> を満たし、ヤコビ行列は、ブロック三角行列で、<InlineMath math="J_{I - S}(x) = \det D_{x'}(x' - S)(x', 0)" /> となる。</p>
                <p><InlineMath math="E" /> 上の写像 <InlineMath math="g = (I - S)|_{\Omega \cap E}" /> に Lemma 2.1-1 を適用すると、<InlineMath math="0" /> の近くに、<InlineMath math="g" /> の正則値 <InlineMath math="y'" /> が取れる。このとき <InlineMath math="(y', 0)" /> は、<InlineMath math="I - S" /> の正則値で、解と符号が一致するので、写像度の値が等しい。写像度は、<InlineMath math="y" /> について局所一定（Theorem 2.2-1 (3)）なので、<InlineMath math="y = 0" /> でも等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、定義が近似の取り方によらないことを示します。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (ルレ＝シャウダー写像度)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="\Omega \subset X" /> を有界な開集合、<InlineMath math="T: \overline{\Omega} \to X" /> をコンパクト写像で、<InlineMath math="0 \notin (I - T)(\partial\Omega)" /> とする。<InlineMath math="d = \operatorname{dist}(0, (I - T)(\partial\Omega)) > 0" /> とし、<InlineMath math="K = \overline{T(\overline{\Omega})}" /> に、<InlineMath math="\varepsilon < d" /> のシャウダー射影 <InlineMath math="P_\varepsilon: K \to X_\varepsilon = \operatorname{span}\{y_1, \dots, y_m\}" /> を取る（Lemma 1.2-1）。<InlineMath math="T_\varepsilon = P_\varepsilon \circ T" /> とおき、次を <InlineMath math="T" /> の<b>ルレ＝シャウダー写像度</b>という。</p>
                <BlockMath math="\deg_{LS}(I - T, \Omega, 0) = \deg_{X_\varepsilon}\bigl((I - T_\varepsilon)|_{\Omega \cap X_\varepsilon},\ \Omega \cap X_\varepsilon,\ 0\bigr)" />
                <p>一般の点 <InlineMath math="y" /> では、<InlineMath math="\deg_{LS}(I - T, \Omega, y) = \deg_{LS}(I - (T + y), \Omega, 0)" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (有限階の場合)">
                <p><InlineMath math="X = \mathbb{R}^n" /> では、<InlineMath math="T" /> は常にコンパクトで、<InlineMath math="X_\varepsilon" /> を <InlineMath math="X" /> そのものに取れるので、ルレ＝シャウダー写像度は、ブラウワーの写像度に一致する。また、<InlineMath math="T = 0" /> なら <InlineMath math="K = \{0\}" />、<InlineMath math="X_\varepsilon = \{0\}" /> で、<InlineMath math="0 \in \Omega" /> のとき <InlineMath math="\deg_{LS}(I, \Omega, 0) = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義が、<InlineMath math="\varepsilon" /> と、有限個の点 <InlineMath math="y_1, \dots, y_m" /> の取り方によらないことを、次の定理で示します。同時に、写像度の基本的な性質を導きます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (ルレ＝シャウダー写像度の性質)">
                <p>Definition 2.4-1 の仮定のもとで、<InlineMath math="\deg_{LS}(I - T, \Omega, 0)" /> は、<InlineMath math="\varepsilon" /> とシャウダー射影の選び方によらず定まり、次を満たす。</p>
                <p>(1) 正規性：<InlineMath math="0 \in \Omega" /> ならば、<InlineMath math="\deg_{LS}(I, \Omega, 0) = 1" /> である。</p>
                <p>(2) 解の存在：<InlineMath math="\deg_{LS}(I - T, \Omega, 0) \ne 0" /> ならば、<InlineMath math="x = T(x)" /> となる <InlineMath math="x \in \Omega" /> が存在する。</p>
                <p>(3) 加法性：<InlineMath math="\Omega_1" />、<InlineMath math="\Omega_2" /> が <InlineMath math="\Omega" /> の互いに交わらない開部分集合で、<InlineMath math="\overline{\Omega} \setminus (\Omega_1 \cup \Omega_2)" /> に <InlineMath math="x - T(x) = 0" /> の解がなければ、写像度は <InlineMath math="\Omega_1" />、<InlineMath math="\Omega_2" /> での値の和である。</p>
                <p>(4) ホモトピー不変性：<InlineMath math="T: [0, 1] \times \overline{\Omega} \to X" /> が連続で、像が相対コンパクトで、すべての <InlineMath math="t" /> で、<InlineMath math="\partial\Omega" /> 上に <InlineMath math="x = T(t, x)" /> の解がなければ、<InlineMath math="\deg_{LS}(I - T(t, \cdot), \Omega, 0)" /> は <InlineMath math="t" /> によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>well-defined 性。<InlineMath math="(\varepsilon_1, P_1, X_1)" /> と <InlineMath math="(\varepsilon_2, P_2, X_2)" /> を、2 通りの選択とし、<InlineMath math="X_3 = X_1 + X_2" />（有限次元）とおく。<InlineMath math="T_i = P_i \circ T" /> の値は <InlineMath math="X_3" /> に属する。<InlineMath math="H(s, x) = x - (1 - s)T_1(x) - sT_2(x)" /> は、<InlineMath math="\partial\Omega \cap X_3" /> 上で <InlineMath math="\|H(s, x) - (x - T(x))\| < \max\{\varepsilon_1, \varepsilon_2\} < d" /> なので <InlineMath math="0" /> にならない。Theorem 2.2-2 (4) により、<InlineMath math="X_3" /> 内での <InlineMath math="I - T_1" />、<InlineMath math="I - T_2" /> の写像度は等しい。Lemma 2.4-1 により、これは <InlineMath math="X_1" /> 内、<InlineMath math="X_2" /> 内での写像度に、それぞれ等しい。</p>
                <p>(1) <InlineMath math="T = 0" /> は Example 2.4-1 による。(2) 解がなければ、<InlineMath math="\delta = \operatorname{dist}(0, (I - T)(\overline{\Omega})) > 0" /> で、<InlineMath math="\varepsilon < \delta" /> に対し <InlineMath math="I - T_\varepsilon" /> も <InlineMath math="\overline{\Omega} \cap X_\varepsilon" /> で <InlineMath math="0" /> にならず、有限次元の写像度が <InlineMath math="0" /> になる。(3) 有限次元の写像度の加法性（Theorem 2.2-2 (3)）から、そのまま従う。</p>
                <p>(4) <InlineMath math="K = \overline{T([0, 1] \times \overline{\Omega})}" /> はコンパクトである。<InlineMath math="\displaystyle d_* = \min_{t, x \in \partial\Omega}\|x - T(t, x)\| > 0" /> とし、<InlineMath math="\varepsilon < d_*" /> のシャウダー射影 <InlineMath math="P_\varepsilon" /> を <InlineMath math="K" /> に取る。<InlineMath math="H(t, x) = x - P_\varepsilon T(t, x)" /> は、有限次元の空間 <InlineMath math="X_\varepsilon \cap \overline{\Omega}" /> での連続な変形で、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="0" /> にならない。Theorem 2.2-2 (4) により、写像度は <InlineMath math="t" /> によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不動点定理と事前評価</h2>

            <p className="leading-relaxed">ルレ＝シャウダー写像度から、シャウダーの不動点定理と、事前評価による存在定理が導かれます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (ルレ＝シャウダーの連続法)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="T: [0, 1] \times X \to X" /> を連続で、有界集合の像が相対コンパクトな写像とし、<InlineMath math="T(0, x) = 0" /> とする。集合 <InlineMath math="\{x \in X : x = T(t, x)\ \text{となる}\ t \in [0, 1]\ \text{が存在する}\}" /> が有界ならば、<InlineMath math="x = T(1, x)" /> は解をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>集合の上界より大きい <InlineMath math="R" /> を取ると、閉球 <InlineMath math="\overline{B}_R" /> の境界 <InlineMath math="\partial B_R" /> 上に、どの <InlineMath math="t" /> でも <InlineMath math="x = T(t, x)" /> の解がない。Theorem 2.4-1 (4)、(1) により、<InlineMath math="\deg_{LS}(I - T(1, \cdot), B_R, 0) = \deg_{LS}(I - T(0, \cdot), B_R, 0) = \deg_{LS}(I, B_R, 0) = 1" /> である。(2) により、解が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不動点定理が、写像度の特別な場合として現れることを確かめます。</p>

            <ContentBox type="example" title="Example 2.4-2 (有限次元でない場合のシャウダーの定理)">
                <p><InlineMath math="T: \overline{B}_R \to \overline{B}_R" /> をコンパクト写像とし、<InlineMath math="\partial B_R" /> 上に不動点がないとする。<InlineMath math="H(t, x) = x - tT(x)" /> は、Theorem 1.2-1 の証明と同様に、<InlineMath math="\partial B_R" /> 上で <InlineMath math="0" /> にならない（<InlineMath math="x = tT(x)" />、<InlineMath math="\|x\| = R" /> なら、<InlineMath math="R \le t\|T(x)\| \le tR" /> から <InlineMath math="t = 1" /> で不動点）。Theorem 2.4-1 (4)、(1) により、<InlineMath math="\deg_{LS}(I - T, B_R, 0) = 1" /> で、不動点が存在する。これは、Theorem 1.2-1（シャウダーの不動点定理）を、写像度から再証明したものである。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形の場合の写像度の公式</h2>

            <p className="leading-relaxed">写像度を、具体的に計算できる場合が、コンパクトな線形作用素による摂動です。この場合、写像度は、固有値の重複度で決まります。そのための代数的な準備が、次の補題です。</p>

            <ContentBox type="lemma" title="Lemma 2.4-2 (リースの分解)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="L: X \to X" /> をコンパクトな線形作用素、<InlineMath math="\lambda_0 \ne 0" /> とする。このとき、ある <InlineMath math="\nu \ge 1" /> について、<InlineMath math="S = \lambda_0I - L" /> に対し、次が成り立つ。</p>
                <p><InlineMath math="N = \ker S^\nu" /> は有限次元で、<InlineMath math="R = S^\nu(X)" /> は閉部分空間で、<InlineMath math="X = N \oplus R" />（直和）で、<InlineMath math="N" />、<InlineMath math="R" /> はともに <InlineMath math="L" /> で不変で、<InlineMath math="S|_R: R \to R" /> は全単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="k" /> について、<InlineMath math="S^k = \lambda_0^kI - (\text{コンパクト作用素})" /> なので、4-1 関数解析 の Theorem 9.5-1 により、<InlineMath math="N_k = \ker S^k" /> は有限次元で、<InlineMath math="R_k = S^k(X)" /> は閉部分空間である。</p>
                <p><InlineMath math="N_k" /> は増加列で、いつまでも真に増えるとすると、リースの補題（4-1 関数解析 の Lemma 1.4-1）により、<InlineMath math="x_k \in N_{k+1}" />、<InlineMath math="\|x_k\| = 1" />、<InlineMath math="\operatorname{dist}(x_k, N_k) \ge 1/2" /> が取れる。<InlineMath math="j < k" /> では、<InlineMath math="z = Sx_k + \lambda_0x_j - Sx_j \in N_k" /> で、<InlineMath math="Lx_k - Lx_j = \lambda_0x_k - z" /> なので、<InlineMath math="\|Lx_k - Lx_j\| \ge |\lambda_0|/2" /> となる。これは、<InlineMath math="L" /> のコンパクト性に反する。よって、ある <InlineMath math="\nu_1" /> で <InlineMath math="N_k = N_{\nu_1}" />（<InlineMath math="k \ge \nu_1" />）である。同様に、<InlineMath math="R_k" /> は減少列で、真に減り続けるとすると、リースの補題により、<InlineMath math="x_k \in R_k" />、<InlineMath math="\|x_k\| = 1" />、<InlineMath math="\operatorname{dist}(x_k, R_{k+1}) \ge 1/2" /> が取れる。<InlineMath math="j > k" /> では、<InlineMath math="z = Sx_k + \lambda_0x_j - Sx_j \in R_{k+1}" /> で、<InlineMath math="Lx_k - Lx_j = \lambda_0x_k - z" /> なので、同じ矛盾が得られる。よって、ある <InlineMath math="\nu_2" /> で <InlineMath math="R_k = R_{\nu_2}" />（<InlineMath math="k \ge \nu_2" />）である。<InlineMath math="\nu = \max\{\nu_1, \nu_2\}" /> とする。</p>
                <p><InlineMath math="x \in N \cap R" /> とする。<InlineMath math="x = S^\nu y" />、<InlineMath math="S^\nu x = 0" /> から <InlineMath math="y \in \ker S^{2\nu} = N" /> で、<InlineMath math="x = 0" /> である。<InlineMath math="x \in X" /> に対し、<InlineMath math="S^\nu x \in R_\nu = R_{2\nu} = S^\nu(R)" /> なので、<InlineMath math="S^\nu x = S^\nu r" />（<InlineMath math="r \in R" />）で、<InlineMath math="x - r \in N" /> である。よって <InlineMath math="X = N \oplus R" /> である。<InlineMath math="S" /> は <InlineMath math="L" /> と可換なので、<InlineMath math="N" />、<InlineMath math="R" /> は <InlineMath math="L" /> で不変である。<InlineMath math="S|_R" /> は、<InlineMath math="\ker S \subset N" /> と <InlineMath math="N \cap R = \{0\}" /> から単射で、<InlineMath math="S(R) = R_{\nu + 1} = R" /> から全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">リースの分解を使って、写像度を固有値から計算します。</p>

            <ContentBox type="theorem" title="Theorem 2.4-3 (ルレ＝シャウダーの公式)">
                <p><InlineMath math="L: X \to X" /> をコンパクトな線形作用素とし、<InlineMath math="I - L" /> が単射であるとする。<InlineMath math="\Omega \subset X" /> を、原点を含む有界な開集合とする。<InlineMath math="L" /> の <InlineMath math="1" /> より大きい実固有値 <InlineMath math="\mu_1, \dots, \mu_r" /> に対し、<InlineMath math="m_i = \dim\ker(\mu_iI - L)^{\nu}" />（一般固有空間の次元、<InlineMath math="\nu" /> は Lemma 2.4-2 のもの）として、<InlineMath math="\displaystyle \beta = \sum_im_i" /> とおく。このとき、次が成り立つ。</p>
                <BlockMath math="\deg_{LS}(I - L, \Omega, 0) = (-1)^\beta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="1" /> より大きい固有値は、<InlineMath math="0" /> にしか集積しないので、有限個である。Lemma 2.4-2 を、<InlineMath math="\mu_1" /> から順に、前の段階の <InlineMath math="R" /> の上の作用素に適用すると、<InlineMath math="X = N \oplus R" />、<InlineMath math="\displaystyle N = \bigoplus_iN_i" />（一般固有空間の直和、有限次元）、<InlineMath math="R" /> 上の <InlineMath math="L_R = L|_R" /> は、<InlineMath math="1" /> より大きい実固有値をもたない、という分解が得られる。</p>
                <p><InlineMath math="H_s = (I - L_N) \oplus (I - sL_R)" />（<InlineMath math="0 \le s \le 1" />）は、コンパクトな変形である。<InlineMath math="H_s(x) = 0" /> ならば、<InlineMath math="N" /> 成分は、<InlineMath math="I - L" /> が単射なので <InlineMath math="0" /> である。<InlineMath math="R" /> 成分は、<InlineMath math="s = 0" /> では <InlineMath math="0" /> で、<InlineMath math="s > 0" /> では、<InlineMath math="1/s \ge 1" /> が <InlineMath math="L_R" /> の固有値となり、<InlineMath math="1/s > 1" /> は排除され、<InlineMath math="1/s = 1" /> は <InlineMath math="I - L" /> の単射性に反する。したがって、<InlineMath math="H_s" /> の零点は <InlineMath math="0" /> だけで、どの <InlineMath math="s" /> でも <InlineMath math="\partial\Omega" /> 上に零点がない。Theorem 2.4-1 (4) により、<InlineMath math="\deg_{LS}(I - L, \Omega, 0) = \deg_{LS}(H_0, \Omega, 0)" /> である。</p>
                <p><InlineMath math="H_0 = I - (L_N \oplus 0)" /> は、有限次元の像をもつ摂動なので、Lemma 2.4-1 により、<InlineMath math="N \cap \Omega" /> での <InlineMath math="I - L_N" /> の写像度に等しい。これは、線形で可逆な写像の写像度で、<InlineMath math="\operatorname{sgn}\det(I - L_N)" /> である。<InlineMath math="L_N" /> の固有値は、重複度を込めて <InlineMath math="\mu_i" /> (<InlineMath math="m_i" /> 個) だけなので、<InlineMath math="\displaystyle \det(I - L_N) = \prod_i(1 - \mu_i)^{m_i}" /> で、各因子は負なので、符号は <InlineMath math="(-1)^\beta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式を、無限次元の対角作用素で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-3 (対角作用素の写像度)">
                <p><InlineMath math="X = \ell^2" />、<InlineMath math="L(x_1, x_2, x_3, \dots) = (2x_1,\ x_2/2,\ x_3/3,\ \dots)" /> とする。<InlineMath math="L" /> は、対角成分が <InlineMath math="0" /> に収束するので、コンパクトである。<InlineMath math="I - L" /> の対角成分は <InlineMath math="-1, 1/2, 2/3, \dots" /> で、単射である。<InlineMath math="1" /> より大きい固有値は <InlineMath math="2" /> だけで、重複度は <InlineMath math="1" /> なので、<InlineMath math="\beta = 1" /> で、Theorem 2.4-3 により、<InlineMath math="\deg_{LS}(I - L, \Omega, 0) = -1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">公式の意味と、分岐理論へのつながりを整理しておきます。</p>

            <ContentBox type="remark" title="写像度と分岐">
                <p>定理の仮定は、<InlineMath math="1" /> が <InlineMath math="L" /> の固有値でないことです。<InlineMath math="1" /> が固有値のとき、<InlineMath math="I - L" /> は零点を含む部分空間をもつので、写像度は定まりません。このとき、パラメータを動かして、<InlineMath math="\mu" /> が <InlineMath math="1" /> を横切ると、写像度の符号が、重複度が奇数であれば反転します。この反転が、解の枝が分岐することの目印で、第 4 章のラビノヴィッツの定理の出発点です。</p>
                <p>ルレ（Leray）とシャウダー（Schauder）は、1934 年にこの写像度を導入しました。非線形の楕円型方程式の存在定理を、大域的に示す、基本的な道具になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、第 2 章の写像度の理論は、バナッハ空間のコンパクト摂動まで広がりました。次の章では、方程式を解く別の方向として、汎関数の臨界点を見つける変分的な方法を扱います。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ルレ＝シャウダー写像度は、シャウダー射影による有限次元近似で定義する（Definition 2.4-1）。</li>
                    <li>正規性・解の存在・加法性・ホモトピー不変性が成り立つ（Theorem 2.4-1）。</li>
                    <li>解の事前評価から、不動点の存在が従う（Theorem 2.4-2）。</li>
                    <li>コンパクトな線形作用素の摂動では、写像度は、<InlineMath math="1" /> より大きい固有値の重複度の和 <InlineMath math="\beta" /> により、<InlineMath math="(-1)^\beta" /> で与えられる（Theorem 2.4-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
