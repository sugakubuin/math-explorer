import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DegreePropertiesHomotopyInvariance() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、正則値での写像度を、解の符号つきの個数として定義しました。しかし、この定義のままでは、写像を少し動かしたときに、写像度が変わらないことを示すのが困難です。写像を動かすと、正則値が臨界値に変わったり、解が突然現れたり消えたりするからです。この節では、積分表示を出発点にして、写像度が、境界での振る舞いを変えない変形では変わらないことを証明します。</p>

            <p className="leading-relaxed">鍵になるのは、ピオラの恒等式という、ヤコビ行列式を、発散の形に書くための代数的な性質です。これにより、積分表示に使う関数 <InlineMath math="\varphi" /> の選び方によらないことが分かります。そこから、写像度が、連続な写像にまで拡張され、ホモトピー不変性などの性質をもつことが導かれます。最後に、ブラウワーの不動点定理の別証明と、ルーシェの定理の一般化を与えます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ピオラの恒等式</h2>

            <p className="leading-relaxed">ヤコビ行列式 <InlineMath math="J_f" /> が、<InlineMath math="f" /> の 1 階微分の積の和であることを使って、<InlineMath math="\varphi(f(x))J_f(x)" /> を発散の形に書き直します。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (ピオラの恒等式)">
                <p><InlineMath math="f = (f_1, \dots, f_n)" /> を <InlineMath math="C^2" /> 級とし、<InlineMath math="C_{ij}" /> を、行列 <InlineMath math="Df = (\partial_jf_k)_{k, j}" /> の <InlineMath math="(i, j)" /> 成分の余因子とする。このとき、次が成り立つ。</p>
                <BlockMath math="\sum_{j = 1}^n\partial_jC_{ij} = 0 \qquad (i = 1, \dots, n)" />
                <p>また、<InlineMath math="\displaystyle \sum_j\partial_jf_k\,C_{ij} = \delta_{ki}J_f" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>行列式の展開から、<InlineMath math="\displaystyle J_f = \sum_{\sigma \in S_n}\operatorname{sgn}\sigma\prod_k\partial_{\sigma(k)}f_k" /> で、余因子は <InlineMath math="\displaystyle C_{ij} = \sum_{\sigma:\,\sigma(i) = j}\operatorname{sgn}\sigma\prod_{k \ne i}\partial_{\sigma(k)}f_k" /> である。後半の式は、余因子展開と、同じ行をもつ行列の行列式が <InlineMath math="0" /> であることから従う。</p>
                <p><InlineMath math="\displaystyle \sum_j\partial_jC_{ij}" /> では、<InlineMath math="j = \sigma(i)" /> なので、積の因子 <InlineMath math="\partial_{\sigma(k)}f_k" /> のうち 1 つだけを、<InlineMath math="x_{\sigma(i)}" /> で微分した項の和になる。</p>
                <BlockMath math="\begin{aligned}&\sum_j\partial_jC_{ij} \\ &\quad = \sum_{\sigma}\operatorname{sgn}\sigma\sum_{k \ne i}\bigl(\partial_{\sigma(i)}\partial_{\sigma(k)}f_k\bigr) \\ &\qquad\times\prod_{l \ne i, k}\partial_{\sigma(l)}f_l\end{aligned}" />
                <p>組 <InlineMath math="(\sigma, k)" /> に、<InlineMath math="(\sigma \circ (i\ k), k)" /> を対応させる写像は、不動点をもたない対合である。この 2 つの項は、<InlineMath math="f_k" /> が <InlineMath math="C^2" /> 級で偏微分が交換でき、積の因子が同じである一方、符号 <InlineMath math="\operatorname{sgn}\sigma" /> が反対なので、打ち消し合う。したがって和は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、積分が <InlineMath math="0" /> の関数が、コンパクトな台をもつベクトル場の発散で書けることを示します。これは、ポアンカレの補題の台つきの版です。</p>

            <ContentBox type="lemma" title="Lemma 2.2-2 (発散方程式の解)">
                <p><InlineMath math="a > 0" /> とし、<InlineMath math="\psi \in C_c^\infty((-a, a)^n)" /> が <InlineMath math="\displaystyle\int\psi\,dx = 0" /> を満たすとする。このとき、<InlineMath math="w \in C_c^\infty((-a, a)^n; \mathbb{R}^n)" /> で、<InlineMath math="\operatorname{div}w = \psi" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 1" /> では、<InlineMath math="\displaystyle w(t) = \int_{-a}^t\psi(s)\,ds" /> とおくと、<InlineMath math="\int\psi = 0" /> から、<InlineMath math="w" /> は <InlineMath math="t" /> が <InlineMath math="a" /> に近いところで <InlineMath math="0" /> で、台はコンパクトである。</p>
                <p><InlineMath math="n \ge 2" /> とし、<InlineMath math="\eta \in C_c^\infty((-a, a))" /> を、<InlineMath math="\int\eta = 1" /> となるように取る。<InlineMath math="\bar\psi(x') = \int\psi(x', t)\,dt" />（<InlineMath math="x' \in \mathbb{R}^{n-1}" />）とおく。<InlineMath math="\int\bar\psi\,dx' = 0" /> なので、帰納法の仮定により、<InlineMath math="\bar w \in C_c^\infty((-a, a)^{n-1}; \mathbb{R}^{n-1})" /> で <InlineMath math="\operatorname{div}'\bar w = \bar\psi" /> となるものがある。また、<InlineMath math="\displaystyle w_n(x', t) = \int_{-a}^t\bigl(\psi(x', s) - \bar\psi(x')\eta(s)\bigr)ds" /> とおくと、各 <InlineMath math="x'" /> で全体の積分が <InlineMath math="0" /> なので、<InlineMath math="w_n" /> の台はコンパクトである。<InlineMath math="w = (\bar w(x')\eta(x_n),\ w_n)" /> とすると、次が成り立つ。</p>
                <BlockMath math="\operatorname{div}w = \bar\psi(x')\eta(x_n) + \psi(x) - \bar\psi(x')\eta(x_n) = \psi(x)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像度の定義と局所一定性</h2>

            <p className="leading-relaxed">ピオラの恒等式を使うと、積分表示が、<InlineMath math="\varphi" /> の選び方によらないことが分かります。これを、<InlineMath math="C^2" /> 級の写像の写像度の定義にします。</p>

            <ContentBox type="definition" title={<span>Definition 2.2-1 (<InlineMath math="C^2" /> 級の写像の写像度)</span>}>
                <p><InlineMath math="f \in C^2(\overline{\Omega})" />（<InlineMath math="\overline{\Omega}" /> を含む開集合上で <InlineMath math="C^2" /> 級）、<InlineMath math="y \notin f(\partial\Omega)" /> とし、<InlineMath math="d = \operatorname{dist}(y, f(\partial\Omega)) > 0" />、<InlineMath math="a = d/\sqrt{n}" /> とおく。台が <InlineMath math="(-a, a)^n" /> に含まれる <InlineMath math="\varphi \in C_c^\infty(\mathbb{R}^n)" /> で、<InlineMath math="\int\varphi = 1" /> となるものを、<InlineMath math="(f, y)" /> に対する<b>許容関数</b>という。このとき、<InlineMath math="y" /> における <InlineMath math="f" /> の<b>写像度</b>を、次で定める。</p>
                <BlockMath math="\deg(f, \Omega, y) = \int_\Omega\varphi(f(x) - y)\,J_f(x)\,dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (臨界値での写像度)">
                <p>単位円板 <InlineMath math="\Omega" /> 上の <InlineMath math="f(z) = z^2" /> で、<InlineMath math="y = 0" /> は臨界値である。<InlineMath math="\partial\Omega" /> 上で <InlineMath math="|f| = 1" /> なので <InlineMath math="d = 1" /> で、許容関数 <InlineMath math="\varphi" /> に対する積分は、Theorem 2.2-1 により、<InlineMath math="|y|" /> の小さい正則値 <InlineMath math="y" /> での値と等しい。<InlineMath math="z^2 = y" /> の解は <InlineMath math="\pm\sqrt{y}" /> で、<InlineMath math="J_f = 4|z|^2 > 0" /> なので、<InlineMath math="\deg(f, \Omega, 0) = 2" /> となる。これは、<InlineMath math="z = 0" /> が、重複度 <InlineMath math="2" /> の零点であることを反映している。</p>
            </ContentBox>

            <p className="leading-relaxed">この定義が意味をもつことを、次の定理で保証します。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (写像度の well-defined 性と局所一定性)">
                <p><InlineMath math="f \in C^2(\overline{\Omega})" /> とする。このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="\deg(f, \Omega, y)" /> は、許容関数 <InlineMath math="\varphi" /> の選び方によらない。</p>
                <p>(2) <InlineMath math="y" /> が正則値なら、<InlineMath math="\deg(f, \Omega, y)" /> は Definition 2.1-2 の値に等しい。</p>
                <p>(3) <InlineMath math="\deg(f, \Omega, y)" /> は整数値で、<InlineMath math="y" /> の関数として、<InlineMath math="\mathbb{R}^n \setminus f(\partial\Omega)" /> 上で局所一定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\varphi_1" />、<InlineMath math="\varphi_2" /> を許容関数とし、<InlineMath math="\psi = \varphi_1 - \varphi_2" /> とおく。<InlineMath math="\psi \in C_c^\infty((-a, a)^n)" /> で <InlineMath math="\int\psi = 0" /> なので、Lemma 2.2-2 により、<InlineMath math="\operatorname{div}w = \psi" /> となる <InlineMath math="w \in C_c^\infty((-a, a)^n; \mathbb{R}^n)" /> が存在する。<InlineMath math="\displaystyle V_j(x) = \sum_iw_i(f(x) - y)\,C_{ij}(x)" /> とおくと、<InlineMath math="f" /> が <InlineMath math="C^2" /> 級なので、<InlineMath math="V" /> は <InlineMath math="C^1" /> 級である。Lemma 2.2-1 を用いて、次を得る。</p>
                <BlockMath math="\begin{aligned}\sum_j\partial_jV_j &= \sum_{i, k}(\partial_kw_i)(f - y)\sum_j\partial_jf_k\,C_{ij} \\ &\quad + \sum_iw_i\sum_j\partial_jC_{ij} \\ &= \sum_i(\partial_iw_i)(f - y)\,J_f \\ &= \psi(f - y)\,J_f\end{aligned}" />
                <p><InlineMath math="V" /> の台は、<InlineMath math="\{x \in \overline{\Omega} : f(x) - y \in \operatorname{supp}w\}" /> に含まれる。<InlineMath math="\operatorname{supp}w \subset (-a, a)^n \subset B_d(0)" /> なので、この集合の点では <InlineMath math="|f(x) - y| < d" /> で、<InlineMath math="\partial\Omega" /> の点を含まない。よって、<InlineMath math="V" /> の台は <InlineMath math="\Omega" /> のコンパクト部分集合で、<InlineMath math="\displaystyle \int_\Omega\operatorname{div}V\,dx = 0" />（フビニの定理と微積分学の基本定理）が成り立つ。したがって <InlineMath math="\displaystyle \int_\Omega\psi(f - y)J_f\,dx = 0" /> で、(1) を得る。</p>
                <p>(2) 正則値 <InlineMath math="y" /> に対し、台が十分小さい許容関数 <InlineMath math="\varphi" /> を取ると、Lemma 2.1-2 により、積分は Definition 2.1-2 の値に等しい。</p>
                <p>(3) <InlineMath math="y_0 \notin f(\partial\Omega)" /> とし、<InlineMath math="d_0 = \operatorname{dist}(y_0, f(\partial\Omega))" />、<InlineMath math="a_0 = d_0/\sqrt{n}" /> とする。台が <InlineMath math="(-a_0/2, a_0/2)^n" /> に含まれる許容関数 <InlineMath math="\varphi" /> を、1 つ取る。<InlineMath math="|y - y_0| < d_0/2" /> なら、<InlineMath math="\operatorname{dist}(y, f(\partial\Omega)) > d_0/2" /> なので、<InlineMath math="\varphi" /> は <InlineMath math="(f, y)" /> に対しても許容関数で、(1) により <InlineMath math="\displaystyle \deg(f, \Omega, y) = \int_\Omega\varphi(f(x) - y)J_f(x)\,dx" /> である。この積分は、<InlineMath math="y" /> について連続である。一方、Lemma 2.1-1（サードの定理）により、正則値は稠密で、そこでは (2) により <InlineMath math="\deg" /> は整数である。連続関数が、稠密な集合で整数値をとるなら、すべての点で整数値をとり、連結な球 <InlineMath math="B_{d_0/2}(y_0)" /> 上で一定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続写像への拡張</h2>

            <p className="leading-relaxed">写像度を、連続な写像に拡張します。連続な写像は、<InlineMath math="C^2" /> 級の写像で一様に近似でき、近似が十分よければ、写像度が一致するという方針です。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (連続写像の写像度)">
                <p><InlineMath math="f \in C(\overline{\Omega}; \mathbb{R}^n)" />、<InlineMath math="y \notin f(\partial\Omega)" />、<InlineMath math="d = \operatorname{dist}(y, f(\partial\Omega))" /> とする。<InlineMath math="f" /> を連続に <InlineMath math="\mathbb{R}^n" /> 全体に拡張し（ティーツェの拡張定理、2-5 位相空間論 の Theorem 6.4-1）、軟化子（5-2 偏微分方程式 の Lemma 1.3-1）で滑らかにして、<InlineMath math="\|g - f\|_\infty < d" /> を満たす <InlineMath math="g \in C^2(\overline{\Omega})" /> を取る。このとき、次で定める。</p>
                <BlockMath math="\deg(f, \Omega, y) = \deg(g, \Omega, y)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (滑らかでない写像)">
                <p><InlineMath math="f(x) = x|x|" /> は、<InlineMath math="\mathbb{R}" /> で連続（<InlineMath math="C^1" /> 級だが <InlineMath math="C^2" /> 級ではない）である。<InlineMath math="\Omega = (-1, 1)" />、<InlineMath math="y = 0" /> とすると、<InlineMath math="f(\pm 1) = \pm 1" /> なので <InlineMath math="d = 1" /> である。<InlineMath math="g(x) = x^3" /> は <InlineMath math="C^2" /> 級で、<InlineMath math="|f(x) - g(x)| = x^2(1 - |x|)" /> の最大値は <InlineMath math="4/27 < 1" /> なので、<InlineMath math="g" /> は近似として使える。</p>
                <p><InlineMath math="g" /> では、<InlineMath math="y = 0" /> は臨界値だが、<InlineMath math="y = \delta > 0" />（小さい）では、解は <InlineMath math="x = \delta^{1/3}" /> だけで <InlineMath math="J_g = 3x^2 > 0" /> なので、<InlineMath math="\deg(g, \Omega, \delta) = 1" /> である。Theorem 2.2-1 (3) により、<InlineMath math="\deg(g, \Omega, 0) = 1" /> で、<InlineMath math="\deg(f, \Omega, 0) = 1" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">この定義が、近似 <InlineMath math="g" /> の選び方によらないこと、および、写像度の基本的な性質を、次の定理で示します。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (写像度の性質)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界な開集合、<InlineMath math="f \in C(\overline{\Omega}; \mathbb{R}^n)" />、<InlineMath math="y \notin f(\partial\Omega)" /> とする。このとき、<InlineMath math="\deg(f, \Omega, y)" /> は well-defined で、次を満たす。</p>
                <p>(1) 正規性：<InlineMath math="y \in \Omega" /> ならば、<InlineMath math="\deg(\mathrm{id}, \Omega, y) = 1" /> である。</p>
                <p>(2) 解の存在：<InlineMath math="\deg(f, \Omega, y) \ne 0" /> ならば、<InlineMath math="f(x) = y" /> となる <InlineMath math="x \in \Omega" /> が存在する。</p>
                <p>(3) 加法性：<InlineMath math="\Omega_1" />、<InlineMath math="\Omega_2" /> を、<InlineMath math="\Omega" /> の互いに交わらない開部分集合とし、<InlineMath math="y \notin f(\overline{\Omega} \setminus (\Omega_1 \cup \Omega_2))" /> ならば、次が成り立つ。</p>
                <BlockMath math="\deg(f, \Omega, y) = \deg(f, \Omega_1, y) + \deg(f, \Omega_2, y)" />
                <p>(4) ホモトピー不変性：<InlineMath math="H \in C([0, 1] \times \overline{\Omega}; \mathbb{R}^n)" /> が、すべての <InlineMath math="t" /> で <InlineMath math="y \notin H(t, \partial\Omega)" /> を満たすならば、<InlineMath math="\deg(H(t, \cdot), \Omega, y)" /> は <InlineMath math="t" /> によらない。</p>
                <p>(5) 境界値への依存：<InlineMath math="f = g" /> が <InlineMath math="\partial\Omega" /> 上で成り立つならば、<InlineMath math="\deg(f, \Omega, y) = \deg(g, \Omega, y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="C^2" /> 級の写像 <InlineMath math="g_0" />、<InlineMath math="g_1" /> が、ともに <InlineMath math="\|g_i - f\|_\infty < d" /> を満たすとき、<InlineMath math="g_t = (1 - t)g_0 + tg_1" /> は、<InlineMath math="\|g_t - f\| < d" /> なので、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="|g_t - y| \ge |f - y| - |g_t - f| > 0" /> である。<InlineMath math="\displaystyle d_* = \min_{t, x \in \partial\Omega}|g_t(x) - y| > 0" /> に対し、<InlineMath math="(f, y)" /> とすべての <InlineMath math="(g_t, y)" /> に共通の許容関数 <InlineMath math="\varphi" /> を取る。<InlineMath math="\displaystyle \Phi(t) = \int_\Omega\varphi(g_t(x) - y)J_{g_t}(x)\,dx" /> は <InlineMath math="t" /> について連続で、Theorem 2.2-1 (3) により整数値なので、一定である。よって <InlineMath math="\deg(g_0, \Omega, y) = \deg(g_1, \Omega, y)" /> で、Definition 2.2-2 は well-defined である。</p>
                <p>(1) 恒等写像は <InlineMath math="J = 1" /> で、<InlineMath math="y \in \Omega" /> は正則値で、解は <InlineMath math="y" /> の 1 個だけである。(2) 解がないとすると、<InlineMath math="\delta = \operatorname{dist}(y, f(\overline{\Omega})) > 0" /> で、<InlineMath math="\|g - f\|_\infty < \delta" /> の <InlineMath math="g" /> は <InlineMath math="\overline{\Omega}" /> で <InlineMath math="y" /> をとらない。台が小さい許容関数に対し、<InlineMath math="\varphi(g - y) = 0" /> なので、<InlineMath math="\deg = 0" /> となる。</p>
                <p>(3) <InlineMath math="K = \overline{\Omega} \setminus (\Omega_1 \cup \Omega_2)" /> はコンパクトで、<InlineMath math="\delta = \operatorname{dist}(y, f(K)) > 0" /> である。<InlineMath math="\|g - f\| < \delta" /> の <InlineMath math="g \in C^2" /> を取る。<InlineMath math="\partial\Omega_1" />、<InlineMath math="\partial\Omega_2" /> は <InlineMath math="K" /> に含まれるので、<InlineMath math="g" /> は <InlineMath math="(\Omega_i, y)" /> でも近似になる。台が <InlineMath math="B_\delta(0)" /> 内の許容関数 <InlineMath math="\varphi" /> に対し、<InlineMath math="K" /> で <InlineMath math="\varphi(g - y) = 0" /> なので、<InlineMath math="\displaystyle \int_\Omega = \int_{\Omega_1} + \int_{\Omega_2}" /> である。</p>
                <p>(4) <InlineMath math="\displaystyle d_0 = \min_{t, x \in \partial\Omega}|H(t, x) - y| > 0" /> とする。<InlineMath math="H" /> は一様連続なので、<InlineMath math="|t - t'| \le 1/N" /> ならば <InlineMath math="\|H(t) - H(t')\|_\infty < d_0/4" /> となる <InlineMath math="N" /> がある。<InlineMath math="t_k = k/N" /> とし、<InlineMath math="\|g_k - H(t_k)\|_\infty < d_0/4" /> の <InlineMath math="g_k \in C^2" /> を取ると、<InlineMath math="\|g_k - g_{k+1}\|_\infty < 3d_0/4" /> である。線分 <InlineMath math="(1 - s)g_k + sg_{k+1}" /> は、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="|\cdot - y| > d_0 - d_0/4 - 3d_0/4 = 0" /> を満たす。よって、上と同様に <InlineMath math="\deg(g_k, \Omega, y) = \deg(g_{k+1}, \Omega, y)" /> で、<InlineMath math="\deg(H(t_k), \Omega, y) = \deg(g_k, \Omega, y)" /> なので、すべての <InlineMath math="k" /> で写像度が等しい。<InlineMath math="t" /> が <InlineMath math="t_k" /> に一致しない場合も、同じ議論による。</p>
                <p>(5) <InlineMath math="H(t, x) = (1 - t)f(x) + tg(x)" /> は、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="f" /> に等しく、(4) の仮定を満たすので、(4) から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像度の応用</h2>

            <p className="leading-relaxed">これらの性質から、2 つの古典的な定理が、簡潔に導かれます。まず、ブラウワーの不動点定理を、写像度で証明し直します。</p>

            <ContentBox type="theorem" title="Theorem 2.2-3 (写像度によるブラウワーの不動点定理の証明)">
                <p><InlineMath math="B" /> を <InlineMath math="\mathbb{R}^n" /> の閉球とし、<InlineMath math="f: B \to B" /> を連続とする。このとき、<InlineMath math="f" /> は不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial B" /> 上に不動点があれば終わりなので、ないとする。<InlineMath math="H(t, x) = x - tf(x)" />（<InlineMath math="0 \le t \le 1" />）とおく。<InlineMath math="\|x\| = R" />（<InlineMath math="R" /> は半径）で <InlineMath math="H(t, x) = 0" /> とすると、<InlineMath math="x = tf(x)" /> から <InlineMath math="R = t\|f(x)\| \le tR" /> なので <InlineMath math="t = 1" /> で、<InlineMath math="x = f(x)" /> となり、仮定に反する。よって <InlineMath math="0 \notin H(t, \partial B)" /> で、Theorem 2.2-2 (4)、(1) により、<InlineMath math="\deg(\mathrm{id} - f, B, 0) = \deg(\mathrm{id}, B, 0) = 1" /> である。(2) により、<InlineMath math="x - f(x) = 0" /> となる <InlineMath math="x \in B" /> が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、写像度の変形不変性だけから、もう 1 つの古典的な定理、ルーシェ型の定理を導きます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-4 (ルーシェ型定理)">
                <p><InlineMath math="f, g \in C(\overline{\Omega}; \mathbb{R}^n)" /> とし、<InlineMath math="\partial\Omega" /> 上のすべての <InlineMath math="x" /> で <InlineMath math="|g(x) - f(x)| < |f(x) - y|" /> が成り立つならば、<InlineMath math="\deg(g, \Omega, y) = \deg(f, \Omega, y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H(t, x) = (1 - t)f(x) + tg(x)" /> とおくと、<InlineMath math="\partial\Omega" /> 上で <InlineMath math="|H(t, x) - y| \ge |f(x) - y| - t|g(x) - f(x)| > 0" /> である。Theorem 2.2-2 (4) により、写像度は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ルーシェ型定理を、複素係数の多項式に適用して、零点の個数を数えます。</p>

            <ContentBox type="example" title="Example 2.2-3 (多項式の零点)">
                <p><InlineMath math="P(z) = z^5 + 3z + 1" /> を、<InlineMath math="\mathbb{R}^2 = \mathbb{C}" /> の円板 <InlineMath math="\Omega = \{|z| < 2\}" /> 上で考える。<InlineMath math="|z| = 2" /> では <InlineMath math="|P(z) - z^5| = |3z + 1| \le 7 < 32 = |z^5 - 0|" /> なので、Theorem 2.2-4 により <InlineMath math="\deg(P, \Omega, 0) = \deg(z^5, \Omega, 0)" /> である。<InlineMath math="z^5 = y" />（<InlineMath math="y \ne 0" /> は小さい）は、<InlineMath math="5" /> 個の単純な解をもち、<InlineMath math="J = |5z^4|^2 > 0" /> なので、<InlineMath math="\deg(z^5, \Omega, 0) = 5" /> である（Theorem 2.2-1 (3)）。</p>
                <p>よって <InlineMath math="\deg(P, \Omega, 0) = 5" /> で、(2) により <InlineMath math="P" /> は <InlineMath math="\Omega" /> に零点をもつ。正則関数では、<InlineMath math="J_P = |P'|^2 \ge 0" /> なので、零点が単純なら、各零点が <InlineMath math="+1" /> を与える。実際、<InlineMath math="P(z) = P'(z) = 0" /> とすると、<InlineMath math="z^4 = -3/5" /> から <InlineMath math="P(z) = \tfrac{12}{5}z + 1" /> となり <InlineMath math="z = -5/12" /> だが、<InlineMath math="(-5/12)^4 \ne -3/5" /> なので、重複する零点はない。したがって、零点は、ちょうど 5 個の単純な零点である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの結果を、複素解析との関係と合わせて整理しておきます。</p>

            <ContentBox type="remark" title="回転数と複素解析との関係">
                <p><InlineMath math="n = 2" /> で、<InlineMath math="\Omega" /> が円板、<InlineMath math="f" /> が複素数値の連続関数のとき、<InlineMath math="\deg(f, \Omega, 0)" /> は、境界の曲線 <InlineMath math="f|_{\partial\Omega}" /> が原点の周りを回る回数（回転数）に等しくなります。正則関数なら、これは零点の個数で、Theorem 2.2-4 は、複素解析のルーシェの定理（3-2 複素解析I の Rouché の定理）の一般化です。一方、<InlineMath math="n \ge 3" /> では、複素数のような構造がなく、写像度が、方程式の解の符号つきの個数を数える、唯一の道具になります。</p>
                <p>写像度は、境界での振る舞いだけで決まるので、境界での条件を調べるだけで、内部の解の存在が分かります。この考え方は、次の 2.3 節のボルスク＝ウラムの定理と、2.4 節の無限次元への拡張で使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、積分表示から、写像度を <InlineMath math="C^2" /> 級の写像、さらに連続な写像に拡張し、ホモトピー不変性などの性質を導きました。次の節では、これらの性質を使って、奇写像の写像度が奇数であることを示します。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ピオラの恒等式により、<InlineMath math="\varphi(f)J_f" /> は発散の形になる（Lemma 2.2-1）。</li>
                    <li><InlineMath math="C^2" /> 級の写像の写像度は、積分で定義でき、許容関数によらず、局所一定である（Definition 2.2-1、Theorem 2.2-1）。</li>
                    <li>連続写像への拡張により、正規性・解の存在・加法性・ホモトピー不変性・境界値への依存が成り立つ（Theorem 2.2-2）。</li>
                    <li>ブラウワーの不動点定理と、ルーシェ型定理が、写像度から従う（Theorem 2.2-3、2.2-4）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
