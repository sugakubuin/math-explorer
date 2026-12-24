import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function QuasiNewtonBfgs() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ニュートン法は、速く収束しますが、各反復で、ヘッセ行列を計算し、連立 1 次方程式を解く必要があります。変数の数 <InlineMath math="n" /> が大きいと、この費用は <InlineMath math="O(n^3)" /> で、現実的ではありません。ヘッセ行列を、直接には計算せず、勾配の変化から、推定していくのが、準ニュートン法です。</p>

            <p className="leading-relaxed">この節では、準ニュートン法の基本になる割線方程式を導入し、その代表であるBFGS 公式（提案した 4 人の頭文字をとった名前）を調べます。BFGS 公式が、行列の正定値性を保つこと、そして、逆行列に対する更新式と、行列そのものに対する更新式が、同値であることを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">割線方程式</h2>

            <p className="leading-relaxed">1 変数のニュートン法は、<InlineMath math="f'(x_k) / f''(x_k)" /> を使います。<InlineMath math="f''(x_k)" /> の代わりに、直前の 2 点での傾きの差 <InlineMath math="(f'(x_k) - f'(x_{k-1})) / (x_k - x_{k-1})" /> を使う方法が、割線法です。多変数では、同じ考え方を、次の等式で表します。</p>

            <ContentBox type="definition" title="Definition 8.4-1 (割線方程式)">
                <p>反復の差を <InlineMath math="s_k = x_{k+1} - x_k" />、勾配の差を <InlineMath math="y_k = g(x_{k+1}) - g(x_k)" /> とする。対称な行列 <InlineMath math="B_{k+1}" /> が、次を満たすとき、<InlineMath math="B_{k+1}" /> は<b>割線方程式</b>（secant equation）を満たすという。</p>
                <BlockMath math="B_{k+1} s_k = y_k" />
                <p>この式を満たす <InlineMath math="B_{k+1}" /> を、ヘッセ行列の近似として使う方法を、<b>準ニュートン法</b>（quasi-Newton method）という。逆行列 <InlineMath math="H_{k+1} = B_{k+1}^{-1}" /> では、<InlineMath math="H_{k+1} y_k = s_k" /> と書ける。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (2 次関数の割線方程式)">
                <p><InlineMath math="f(x) = \tfrac{1}{2} x^{\top} Q x" /> では、<InlineMath math="g(x) = Q x" /> なので、<InlineMath math="y_k = Q s_k" /> である。つまり、ヘッセ行列 <InlineMath math="Q" /> そのものが、割線方程式を満たす。一般の関数でも、ヘッセ行列が、あまり変化しない範囲では、<InlineMath math="y_k \approx H s_k" /> が、近似的に成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">割線方程式を満たす対称行列は、無数にあります。その中から、1 つ前の行列に最も近いものを選ぶ、という考え方で、更新式が決まります。BFGS 公式は、逆行列の近似 <InlineMath math="H_k" /> に対して、次の形をとります。</p>

            <ContentBox type="definition" title="Definition 8.4-2 (BFGS 公式)">
                <p><InlineMath math="s^{\top} y > 0" /> のとき、<InlineMath math="\rho = 1 / (y^{\top} s)" /> として、逆行列の近似 <InlineMath math="H" /> を、次の <InlineMath math="H^{+}" /> に更新する式を、<b>BFGS 公式</b>という。</p>
                <BlockMath math="H^{+} = (I - \rho s y^{\top}) H (I - \rho y s^{\top}) + \rho s s^{\top}" />
                <p>これと対応する、行列そのものの近似 <InlineMath math="B = H^{-1}" /> の更新式は、次のとおりである。</p>
                <BlockMath math="B^{+} = B - \frac{B s s^{\top} B}{s^{\top} B s} + \frac{y y^{\top}}{y^{\top} s}" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-2 (BFGS 公式の計算)">
                <p><InlineMath math="f(x) = \tfrac{1}{2} (x_1^2 + 4 x_2^2)" />、<InlineMath math="x_0 = (4, 1)" />、<InlineMath math="H_0 = I" /> とする。<InlineMath math="g_0 = (4, 4)" />、<InlineMath math="d_0 = -g_0" /> で、厳密な直線探索のステップ幅は <InlineMath math="t = 32/80 = 0.4" />、<InlineMath math="x_1 = (2.4, -0.6)" />、<InlineMath math="g_1 = (2.4, -2.4)" /> である。<InlineMath math="s = (-1.6, -1.6)" />、<InlineMath math="y = (-1.6, -6.4)" />、<InlineMath math="y^{\top} s = 12.8" /> で、BFGS 公式を適用すると、次を得る。</p>
                <BlockMath math="H_1 = \begin{pmatrix} 1.48 & -0.12 \\ -0.12 & 0.28 \end{pmatrix}" />
                <p><InlineMath math="H_1 y = (-1.6, -1.6) = s" /> で、割線方程式が成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">BFGS 公式の性質</h2>

            <p className="leading-relaxed">準ニュートン法が、降下方向を与えるためには、近似行列が、正定値でなければなりません。BFGS 公式は、条件 <InlineMath math="s^{\top} y > 0" /> のもとで、これを保証します。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (BFGS 公式の性質)">
                <p><InlineMath math="H" /> が対称な正定値行列で、<InlineMath math="s^{\top} y > 0" /> ならば、<InlineMath math="H^{+}" /> は、対称な正定値行列で、割線方程式 <InlineMath math="H^{+} y = s" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対称性は、式の形から明らかである。割線方程式：<InlineMath math="(I - \rho y s^{\top}) y = y - \rho y (s^{\top} y) = 0" /> なので、第 1 項は 0 で、第 2 項は <InlineMath math="\rho s (s^{\top} y) = s" /> である。正定値性：<InlineMath math="v" /> に対し、<InlineMath math="w = (I - \rho y s^{\top}) v" /> とおくと、<InlineMath math="v^{\top} H^{+} v = w^{\top} H w + \rho (s^{\top} v)^2 \ge 0" /> である。等号なら、<InlineMath math="w = 0" /> かつ <InlineMath math="s^{\top} v = 0" /> で、<InlineMath math="w = v - \rho y (s^{\top} v) = v" /> から、<InlineMath math="v = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">条件 <InlineMath math="s^{\top} y > 0" /> は、目的関数が強凸ならば、自動的に成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 8.4-2 (曲率条件)">
                <p><InlineMath math="f" /> が <InlineMath math="m" />-強凸ならば、任意の <InlineMath math="x \ne x'" /> について、<InlineMath math="s = x' - x" />、<InlineMath math="y = g(x') - g(x)" /> は、次を満たす。</p>
                <BlockMath math="y^{\top} s \ge m \|s\|^2 > 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Definition 5.2-1 の強凸性の不等式を、<InlineMath math="(x, x')" /> と <InlineMath math="(x', x)" /> に使い、辺々を足すと、<InlineMath math="0 \ge g(x)^{\top} (x' - x) + g(x')^{\top} (x - x') + m \|x' - x\|^2" /> である。これを整理すると、<InlineMath math="(g(x') - g(x))^{\top} (x' - x) \ge m \|x' - x\|^2" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">強凸でない関数では、条件 <InlineMath math="s^{\top} y > 0" /> を保証するために、直線探索で、アルミホ条件に加えて、曲率条件を課します。次に、Definition 8.4-2 の 2 つの更新式が、同じ更新であることを証明します。逆行列の近似を更新しても、行列そのものを更新しても、同じ結果になります。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (BFGS 公式の 2 つの形)">
                <p><InlineMath math="B" /> が対称な正定値行列で、<InlineMath math="H = B^{-1}" />、<InlineMath math="s^{\top} y > 0" /> ならば、Definition 8.4-2 の <InlineMath math="B^{+}" /> と <InlineMath math="H^{+}" /> は、互いに逆行列である。</p>
                <BlockMath math="B^{+} H^{+} = I" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B^{+} H^{+}" /> が、<InlineMath math="y" /> と、<InlineMath math="s^{\top} v = 0" /> を満たすすべての <InlineMath math="v" /> に対して、恒等写像として働くことを示す。<InlineMath math="s^{\top} y > 0" /> なので、<InlineMath math="y" /> は、<InlineMath math="s^{\top} v = 0" /> の超平面に含まれず、両者で <InlineMath math="\mathbb{R}^n" /> を張る。</p>
                <p className="mt-2"><InlineMath math="y" /> について：Proposition 8.4-1 により <InlineMath math="H^{+} y = s" /> で、<InlineMath math="B^{+} s = B s - B s + y = y" /> なので、<InlineMath math="B^{+} H^{+} y = y" /> である。</p>
                <p className="mt-2"><InlineMath math="s^{\top} v = 0" /> について：<InlineMath math="H^{+} v = (I - \rho s y^{\top}) H v = H v - \rho (y^{\top} H v) s" /> である。<InlineMath math="B^{+} H v = v - B s (s^{\top} v) / (s^{\top} B s) + \rho y (y^{\top} H v) = v + \rho (y^{\top} H v) y" /> で、<InlineMath math="B^{+} s = y" /> と合わせると、<InlineMath math="B^{+} H^{+} v = v + \rho (y^{\top} H v) y - \rho (y^{\top} H v) y = v" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">BFGS 公式を使った、準ニュートン法の全体の手順を、まとめます。</p>

            <ContentBox type="definition" title="Definition 8.4-3 (BFGS 法)">
                <p>初期点 <InlineMath math="x_0" /> と、正定値の <InlineMath math="H_0" />（たとえば <InlineMath math="I" />）から、次を繰り返す算法を、<b>BFGS 法</b>という。</p>
                <p className="mt-2">(1) <InlineMath math="d_k = -H_k g(x_k)" /> を求める。</p>
                <p className="mt-2">(2) アルミホ条件と曲率条件を満たす <InlineMath math="t_k" /> を、直線探索で求め、<InlineMath math="x_{k+1} = x_k + t_k d_k" /> とする。</p>
                <p className="mt-2">(3) <InlineMath math="s_k = x_{k+1} - x_k" />、<InlineMath math="y_k = g(x_{k+1}) - g(x_k)" /> で、<InlineMath math="H_{k+1}" /> を BFGS 公式で更新する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-3 (BFGS 法の 2 回目の反復)">
                <p>Example 8.4-2 の続きで、<InlineMath math="d_1 = -H_1 g_1 = (-3.84, 0.96)" /> である。厳密な直線探索のステップ幅は、<InlineMath math="t = 11.52 / 18.432 = 0.625" /> で、<InlineMath math="x_2 = (2.4, -0.6) + 0.625 (-3.84, 0.96) = (0, 0)" /> である。2 変数の 2 次関数の最小点に、2 回の反復で、ヘッセ行列を使わずに、到達した。</p>
            </ContentBox>

            <p className="leading-relaxed">BFGS 法の収束と、実用上の点を、備考にまとめます。</p>

            <ContentBox type="remark" title="BFGS 法の収束と大規模問題への拡張">
                <p>BFGS 法の 1 回の反復の費用は、行列とベクトルの積だけで、<InlineMath math="O(n^2)" /> です。厳密な直線探索を使うと、2 次関数に対して、BFGS 法は、共役勾配法と同じ点列を作り、<InlineMath math="n" /> 回で終わることが知られています（Example 8.4-3 は、その例です）。一般の強凸な関数では、BFGS 法は超線形収束します（デニス・モレの条件）。収束は、純粋なニュートン法の二次収束よりは遅いものの、ヘッセ行列の計算が不要です。変数の数が非常に多い問題には、直近の数組の <InlineMath math="(s_k, y_k)" /> だけを保存して、<InlineMath math="H_k g" /> を再現する、L-BFGS 法が使われます。記憶量は <InlineMath math="O(n)" /> で、機械学習や大規模な科学計算で、標準的に使われています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、準ニュートン法の考え方と、BFGS 公式を調べました。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>準ニュートン法は、割線方程式 <InlineMath math="B_{k+1} s_k = y_k" /> を満たす近似を使い、ヘッセ行列を計算しない。</li>
                    <li>BFGS 公式は、<InlineMath math="s^{\top} y > 0" /> のもとで、正定値性と割線方程式を保つ。強凸な関数では、<InlineMath math="s^{\top} y \ge m \|s\|^2" /> が自動的に成り立つ。</li>
                    <li>逆行列の更新式と、行列そのものの更新式は、同値である（<InlineMath math="B^{+} H^{+} = I" />）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
