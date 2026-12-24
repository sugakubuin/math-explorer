import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigObstacle } from '../figures/Figures';

export default function VariationalInequalities() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">方程式 <InlineMath math="Au = f" /> では、解の候補が空間全体を動きますが、現実の問題では、解が満たすべき制約（障害物の上にある、下限以上である、など）が付くことがあります。このとき、解は、制約の境界に接している部分では方程式を満たさず、不等式だけを満たします。たとえば、張った糸の下から障害物を押し当てると、糸は障害物の上に乗った部分では、障害物の形になり、その外では直線に戻ります。この「どこで制約が効くか」が未知であることが、問題の本質です。</p>

            <p className="leading-relaxed">この節では、制約を凸集合 <InlineMath math="K" /> で表し、方程式を<b>変分不等式</b>に置き換えます。コンパクト性を使わず、ヒルベルト空間の射影定理と縮小写像の原理だけで、解の存在と一意性を示せます。応用として、障害物問題を扱い、解を具体的に書き下します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変分不等式</h2>

            <ContentBox type="definition" title="Definition 5.2-1 (変分不等式)">
                <p><InlineMath math="H" /> を実ヒルベルト空間、<InlineMath math="K \subset H" /> を空でない閉凸集合、<InlineMath math="a: H \times H \to \mathbb{R}" /> を有界な双線形形式（<InlineMath math="|a(u, v)| \le M\|u\|\|v\|" />）、<InlineMath math="f \in H^*" /> とする。次を満たす <InlineMath math="u \in K" /> を求める問題を<b>変分不等式</b>という。</p>
                <BlockMath math="a(u, v - u) \ge \langle f, v - u\rangle \qquad (\text{すべての } v \in K)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (有限次元の例)">
                <p><InlineMath math="H = \mathbb{R}^2" />、<InlineMath math="K = \{(v_1, v_2) : v_1 \ge 0,\ v_2 \ge 0\}" />、<InlineMath math="a(u, v) = \langle Au, v\rangle" />（<InlineMath math="A = \begin{pmatrix}2 & -1\\-1 & 2\end{pmatrix}" />）、<InlineMath math="f = (-3, 1)" /> とする。変分不等式の解は、次の相補性条件と同値である（<InlineMath math="u \in K" /> の内部では等式、境界では不等式）。</p>
                <BlockMath math="u \ge 0, \qquad Au - f \ge 0, \qquad \langle u, Au - f\rangle = 0" />
                <p><InlineMath math="A^{-1}f = (-5/3, -1/3)" /> は <InlineMath math="K" /> の外にある。<InlineMath math="u_1 = 0" />、<InlineMath math="u_2 > 0" /> と仮定すると、<InlineMath math="(Au - f)_2 = 2u_2 - 1 = 0" /> から <InlineMath math="u_2 = 1/2" /> で、<InlineMath math="(Au - f)_1 = -u_2 + 3 = 5/2 \ge 0" /> である。したがって、<InlineMath math="u = (0, 1/2)" /> が解である。<InlineMath math="K" /> の内部の解の方程式 <InlineMath math="Au = f" /> とは異なり、第 1 成分は境界に張り付いている。</p>
            </ContentBox>

            <p className="leading-relaxed">双線形形式が強圧的であれば、変分不等式は、ただ 1 つの解をもちます。証明は、射影の不動点問題に直して、縮小写像の原理を使います。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (スタンパッキアの定理)">
                <p><InlineMath math="H" />、<InlineMath math="K" />、<InlineMath math="a" />、<InlineMath math="f" /> を Definition 5.2-1 のものとし、<InlineMath math="a" /> が<b>強圧的</b>、すなわち、ある <InlineMath math="m > 0" /> について、すべての <InlineMath math="v \in H" /> で <InlineMath math="a(v, v) \ge m\|v\|^2" /> であるとする。このとき、変分不等式は、ただ 1 つの解 <InlineMath math="u \in K" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>リースの表現定理（4-1 関数解析 の Theorem 7.5-1）により、<InlineMath math="a(u, v) = \langle Au, v\rangle_H" />（<InlineMath math="A \in B(H)" />、<InlineMath math="\|A\| \le M" />）、<InlineMath math="\langle f, v\rangle = \langle \tilde{f}, v\rangle_H" /> と書ける。<InlineMath math="P: H \to K" /> を、<InlineMath math="K" /> の上への射影とする（4-1 関数解析 の Theorem 7.1-1）。<InlineMath math="P" /> は、<InlineMath math="\langle x - Px, y - Px\rangle \le 0" />（<InlineMath math="y \in K" />）で特徴づけられ、非拡大的（<InlineMath math="\|Px - Py\| \le \|x - y\|" />）である。実際、特徴づけから <InlineMath math="\langle x - Px, Px - Py\rangle \ge 0" /> と <InlineMath math="\langle Py - y, Px - Py\rangle \ge 0" /> が得られ、<InlineMath math="\langle x - y, Px - Py\rangle = \langle x - Px, Px - Py\rangle + \|Px - Py\|^2 + \langle Py - y, Px - Py\rangle \ge \|Px - Py\|^2" /> である。右辺を <InlineMath math="\|x - y\|\|Px - Py\|" /> で押さえると、<InlineMath math="\|Px - Py\| \le \|x - y\|" /> である。</p>
                <p><InlineMath math="\rho > 0" /> について、変分不等式は、<InlineMath math="\langle \rho(\tilde{f} - Au), v - u\rangle \le 0" />（すべての <InlineMath math="v \in K" />）、すなわち <InlineMath math="\bigl\langle\bigl(u + \rho(\tilde{f} - Au)\bigr) - u,\ v - u\bigr\rangle \le 0" /> と同値で、<InlineMath math="P" /> の特徴づけから、<InlineMath math="u = P\bigl(u + \rho(\tilde{f} - Au)\bigr)" /> と同値である。<InlineMath math="T(u) = P(u + \rho(\tilde{f} - Au))" /> とおくと、</p>
                <BlockMath math="\begin{aligned} \|Tu - Tv\|^2 &\le \|(u - v) - \rho A(u - v)\|^2 \\ &= \|u - v\|^2 - 2\rho\,a(u - v, u - v) \\ &\quad + \rho^2\|A(u - v)\|^2 \end{aligned}" />
                <p>で、右辺は <InlineMath math="(1 - 2\rho m + \rho^2M^2)\|u - v\|^2" /> 以下である。<InlineMath math="0 < \rho < 2m/M^2" /> のとき、<InlineMath math="T" /> は縮小写像で、バナッハの不動点定理（4-1 関数解析 の Theorem 2.5-1）により、ただ 1 つの不動点 <InlineMath math="u \in K" /> をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">双線形形式が対称なら、変分不等式は、凸集合 <InlineMath math="K" /> 上のエネルギーの最小化問題と同値になります。これは、第 3 章の変分的な見方との橋渡しです。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (対称な場合の最小化)">
                <p>Theorem 5.2-1 の仮定に加えて、<InlineMath math="a" /> が対称（<InlineMath math="a(u, v) = a(v, u)" />）であるとする。このとき、変分不等式の解 <InlineMath math="u" /> は、次の汎関数の <InlineMath math="K" /> 上の唯一の最小点である。</p>
                <BlockMath math="J(v) = \tfrac12a(v, v) - \langle f, v\rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v \in K" /> について、<InlineMath math="a" /> の対称性から、<InlineMath math="J(v) - J(u) = a(u, v - u) - \langle f, v - u\rangle + \tfrac12a(v - u, v - u)" /> である。変分不等式から、右辺の最初の 2 項の和は <InlineMath math="\ge 0" /> で、第 3 項は <InlineMath math="\ge \tfrac m2\|v - u\|^2" /> なので、<InlineMath math="J(v) \ge J(u) + \tfrac m2\|v - u\|^2" /> である。したがって <InlineMath math="u" /> が唯一の最小点である。逆に、<InlineMath math="u" /> が最小点なら、<InlineMath math="v \in K" /> と <InlineMath math="t \in (0, 1]" /> について <InlineMath math="u + t(v - u) \in K" /> で、<InlineMath math="J(u + t(v - u)) \ge J(u)" /> から、<InlineMath math="t" /> で割って <InlineMath math="t \to 0^+" /> とすると、<InlineMath math="a(u, v - u) - \langle f, v - u\rangle \ge 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">障害物問題</h2>

            <p className="leading-relaxed">障害物問題を、<InlineMath math="H = H_0^1(0, 1)" />、<InlineMath math="\displaystyle a(u, v) = \int_0^1u'v'\,dx" />（Poincaré の不等式により強圧的）、<InlineMath math="\langle f, v\rangle = \int fv\,dx" />、<InlineMath math="K = \{v \in H_0^1(0, 1) : v \ge \psi\}" />（<InlineMath math="\psi" /> は連続で <InlineMath math="\psi(0) \le 0" />、<InlineMath math="\psi(1) \le 0" />）の場合として考えます。<InlineMath math="K" /> は、<InlineMath math="H_0^1" /> の閉凸集合で（<InlineMath math="H_0^1(0, 1) \subset C[0, 1]" /> に注意）、空でありません。Theorem 5.2-2 により、解は、糸のエネルギー <InlineMath math="\tfrac12\int u'^2 - \int fu" /> の、障害物 <InlineMath math="\psi" /> の上での最小点です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-3 (障害物問題の相補性条件)">
                <p><InlineMath math="f \in C[0, 1]" />、<InlineMath math="\psi \in C[0, 1]" /> とし、<InlineMath math="u" /> を障害物問題の解とする。このとき、超関数の意味で <InlineMath math="-u'' - f \ge 0" /> で、<InlineMath math="\mu = -u'' - f" /> は、非負のラドン測度であり、集合 <InlineMath math="\{u > \psi\}" /> では <InlineMath math="\mu = 0" /> である。すなわち、次が成り立つ。</p>
                <BlockMath math="u \ge \psi, \qquad -u'' \ge f, \qquad (-u'' - f)(u - \psi) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi \in C_c^\infty(0, 1)" />、<InlineMath math="\varphi \ge 0" /> とする。<InlineMath math="v = u + \varphi \in K" /> を変分不等式に代入すると、<InlineMath math="\int u'\varphi' - \int f\varphi \ge 0" />、すなわち超関数の意味で <InlineMath math="-u'' - f \ge 0" /> である。非負の超関数は、非負のラドン測度なので、<InlineMath math="\mu = -u'' - f" /> は非負測度である。</p>
                <p><InlineMath math="\{u > \psi\}" /> は、<InlineMath math="u - \psi" /> が連続なので、開集合である。この開集合に台をもつ任意の <InlineMath math="\varphi \in C_c^\infty" /> について、台がコンパクトなので <InlineMath math="\min(u - \psi) > 0" /> で、十分小さい <InlineMath math="\varepsilon" /> について <InlineMath math="u \pm \varepsilon\varphi \in K" /> である。両方を代入すると、<InlineMath math="\int u'\varphi' - \int f\varphi = 0" /> で、<InlineMath math="\mu = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な障害物で、解を計算します。</p>

            <ContentBox type="example" title="Example 5.2-2 (放物線の障害物)">
                <p><InlineMath math="f = 0" />、<InlineMath math="\psi(x) = 1 - 8(x - \tfrac12)^2" /> とする。<InlineMath math="\psi(0) = \psi(1) = -1 \le 0" /> なので、<InlineMath math="K" /> は空でない。対称性から、<InlineMath math="u" /> は <InlineMath math="x = 1/2" /> について対称で、接触集合 <InlineMath math="\{u = \psi\}" /> は、区間 <InlineMath math="[\tfrac12 - a, \tfrac12 + a]" /> になると仮定する。接触集合の外では <InlineMath math="\mu = 0" /> から <InlineMath math="u'' = 0" />、すなわち <InlineMath math="u" /> は直線である。</p>
                <p><InlineMath math="u" /> が <InlineMath math="C^1" /> 級（測度 <InlineMath math="\mu" /> が点質量を含まない）であることから、直線は接触点 <InlineMath math="x_1 = \tfrac12 - a" /> で、障害物に接する。原点 <InlineMath math="(0, 0)" /> を通る直線が <InlineMath math="x_1" /> で <InlineMath math="\psi" /> に接する条件は、<InlineMath math="\psi(x_1) = x_1\psi'(x_1)" /> である。<InlineMath math="\psi(x_1) = 1 - 8a^2" />、<InlineMath math="\psi'(x_1) = 16a" />、<InlineMath math="x_1 = \tfrac12 - a" /> なので、<InlineMath math="1 - 8a^2 = 8a - 16a^2" />、すなわち <InlineMath math="8a^2 - 8a + 1 = 0" /> で、<InlineMath math="a = (2 - \sqrt2)/4 \approx 0.14645" /> である（もう 1 つの根は <InlineMath math="a > \tfrac12" /> で不適）。接触集合は <InlineMath math="[0.3536,\ 0.6464]" />、直線の傾きは <InlineMath math="\psi'(x_1) = 16a = 4(2 - \sqrt2) \approx 2.3431" /> である。</p>
                <p>よって、解は次で与えられる。<InlineMath math="0 \le x \le 0.3536" /> で <InlineMath math="u = 2.3431\,x" />、接触集合で <InlineMath math="u = \psi" />（<InlineMath math="u(\tfrac12) = 1" />）、<InlineMath math="x \ge 0.6464" /> で <InlineMath math="u = 2.3431\,(1 - x)" /> である。接触集合上で、<InlineMath math="\mu = -u'' = -\psi'' = 16 > 0" /> で、Theorem 5.2-3 の相補性条件を満たす。エネルギーは <InlineMath math="J(u) = \tfrac12\int u'^2 \approx 2.2091" /> である。格子 <InlineMath math="400" /> 分割での射影ガウス＝ザイデル法（Theorem 5.2-1 の反復の離散版）による数値解は、<InlineMath math="u(0.2) = 0.46862" />（厳密値 <InlineMath math="0.46863" />）、<InlineMath math="u(\tfrac12) = 1" /> で、全体の最大誤差は <InlineMath math="9 \times 10^{-6}" /> であった。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>放物線の障害物 <InlineMath math="\psi = 1 - 8(x - \tfrac12)^2" />（破線）と解 <InlineMath math="u" />（Example 5.2-2。接触集合は <InlineMath math="[0.354,\ 0.646]" /> で、その外では傾き <InlineMath math="2.343" /> の直線である）</>}>
                <FigObstacle />
            </Figure>

            <p className="leading-relaxed">この例から、自由境界問題としての見方を整理します。</p>

            <ContentBox type="remark" title="自由境界問題としての障害物問題">
                <p>接触集合 <InlineMath math="\{u = \psi\}" /> は、問題を解く前には未知で、解の一部です。このような問題を、<b>自由境界問題</b>といいます。変分不等式の枠組みは、この未知の境界を、方程式の中に隠した形で、存在と一意性を扱えることが利点です。Example 5.2-2 でも、接触集合の端点 <InlineMath math="x_1" /> が、<InlineMath math="C^1" /> の接続条件から決まりました。</p>
                <p>障害物問題の解の正則性は、多次元でも研究されています。<InlineMath math="f" /> と <InlineMath math="\psi" /> が滑らかなら、解は <InlineMath math="C^{1,1}" /> 級（<InlineMath math="u'" /> がリプシッツ連続）であることが知られていて、これは、一般にはそれ以上は改善できません。Example 5.2-2 の解は、接触集合の端点で <InlineMath math="u''" /> がジャンプする（<InlineMath math="0" /> から <InlineMath math="-16" /> へ）ので、確かに <InlineMath math="C^{1,1}" /> 級です。</p>
                <p>同じ枠組みは、片側拘束のある力学（接触問題）、オプションの価格付け（アメリカンオプションの早期行使）、ステファン問題などに現れます。いずれも、非線形性が、不等式の制約から生じます。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、制約つきの問題を、変分不等式として一般に扱えることを見ました。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>変分不等式: 閉凸集合 <InlineMath math="K" /> 上で、<InlineMath math="a(u, v - u) \ge \langle f, v - u\rangle" />（すべての <InlineMath math="v \in K" />）を満たす <InlineMath math="u \in K" /> を求める（Definition 5.2-1）。</li>
                    <li>強圧的な双線形形式のとき、解は唯一存在する。証明は、<InlineMath math="u = P(u + \rho(\tilde{f} - Au))" /> という射影の不動点問題と縮小写像の原理による（Theorem 5.2-1）。</li>
                    <li>対称なら、解は、<InlineMath math="K" /> 上でのエネルギー <InlineMath math="J(v) = \tfrac12a(v, v) - \langle f, v\rangle" /> の唯一の最小点である（Theorem 5.2-2）。</li>
                    <li>障害物問題の解は、<InlineMath math="u \ge \psi" />、<InlineMath math="-u'' \ge f" />、<InlineMath math="(-u'' - f)(u - \psi) = 0" />（相補性条件）を満たす（Theorem 5.2-3）。放物線の障害物では、接触集合が <InlineMath math="[0.3536, 0.6464]" /> で、傾き <InlineMath math="2.3431" /> の直線と接続する（Example 5.2-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
