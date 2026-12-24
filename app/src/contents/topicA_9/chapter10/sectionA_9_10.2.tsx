import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9j } from '../figures/Figures';

export default function SecondOrderCone() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、一般の錐 <InlineMath math="K" /> に対する、錐計画問題の双対理論を作りました。この節では、最初の具体的な錐として、二次錐を調べます。二次錐は、アイスクリームコーンのような形の錐で、ベクトルの長さ（ユークリッドノルム）が、ある数以下であるという条件を、表します。</p>

            <p className="leading-relaxed">二次錐上の最適化問題を、二次錐計画問題といいます。線形計画問題より表現力が高く、最小二乗法、距離の最小化、不確実なデータをもつ問題（ロバスト最適化）などを、そのまま表せます。この節では、二次錐が自己双対であることと、二次錐での相補性条件を証明し、双曲型の制約と、ロバスト線形計画問題が、二次錐計画問題に帰着することを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次錐</h2>

            <ContentBox type="definition" title="Definition 10.2-1 (二次錐)">
                <p><InlineMath math="k \ge 1" /> に対し、次の集合を、<b>二次錐</b>（second-order cone、ローレンツ錐）という。</p>
                <BlockMath math="\mathcal{Q}^{k+1} = \{ (t, u) \in \mathbb{R} \times \mathbb{R}^{k} \mid \|u\| \le t \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.2-1 (二次錐の点)">
                <p><InlineMath math="\mathcal{Q}^3" /> で、<InlineMath math="(5, (3, 4))" /> は、<InlineMath math="\|(3, 4)\| = 5 \le 5" /> なので、境界の点である。<InlineMath math="(1, (1, 1))" /> は、<InlineMath math="\|(1, 1)\| = \sqrt{2} > 1" /> なので、二次錐に属さない。<InlineMath math="(2, (1, 1))" /> は、<InlineMath math="\sqrt{2} < 2" /> なので、内部の点である。</p>
            </ContentBox>

            <Figure label="Figure 10.2-1" caption={<>二次錐 <InlineMath math="\mathcal{Q}^3" /> を、<InlineMath math="\|u\|" /> を横軸、<InlineMath math="t" /> を縦軸にして見た図。<InlineMath math="(5, (3, 4))" /> は境界、<InlineMath math="(1, (1, 1))" /> は外、<InlineMath math="(2, (1, 1))" /> は内部の点である。</>}>
                <FigA9j />
            </Figure>

            <p className="leading-relaxed">二次錐は、固有錐で、しかも自己双対です。この性質のおかげで、双対問題も、同じ形の二次錐で書けます。</p>

            <ContentBox type="proposition" title="Proposition 10.2-1 (二次錐は自己双対な固有錐)">
                <p><InlineMath math="\mathcal{Q}^{k+1}" /> は固有錐で、<InlineMath math="(\mathcal{Q}^{k+1})^{*} = \mathcal{Q}^{k+1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>固有錐であること：<InlineMath math="(t, u), (t', u') \in \mathcal{Q}" /> に対し、三角不等式により、<InlineMath math="\|u + u'\| \le \|u\| + \|u'\| \le t + t'" /> である。非負倍で閉じ、閉集合であることも、定義から明らかである。<InlineMath math="(1, 0)" /> は、<InlineMath math="\|0\| < 1" /> なので内点で、<InlineMath math="t \ge \|u\| \ge 0" /> と <InlineMath math="-t \ge \|u\|" /> から <InlineMath math="(t, u) = 0" /> である。</p>
                <p className="mt-2">自己双対性：<InlineMath math="(t, u), (\tau, v) \in \mathcal{Q}" /> ならば、コーシー・シュワルツの不等式により、<InlineMath math="\tau t + v^{\top} u \ge \tau t - \|v\| \|u\| \ge 0" /> なので、<InlineMath math="\mathcal{Q} \subseteq \mathcal{Q}^{*}" /> である。逆に、<InlineMath math="(\tau, v) \in \mathcal{Q}^{*}" /> とする。<InlineMath math="(t, u) = (\|v\|, -v) \in \mathcal{Q}" /> を代入すると、<InlineMath math="\tau \|v\| - \|v\|^2 \ge 0" /> で、<InlineMath math="v \ne 0" /> ならば <InlineMath math="\tau \ge \|v\|" /> である。<InlineMath math="v = 0" /> のときは、<InlineMath math="(1, 0)" /> を代入して <InlineMath math="\tau \ge 0" /> を得る。どちらでも、<InlineMath math="(\tau, v) \in \mathcal{Q}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次錐計画問題</h2>

            <p className="leading-relaxed">二次錐の直積 <InlineMath math="K = \mathcal{Q}^{k_1} \times \cdots \times \mathcal{Q}^{k_r}" /> も、固有錐で、自己双対です。この錐に対する錐計画問題を、二次錐計画問題といいます。</p>

            <ContentBox type="definition" title="Definition 10.2-2 (二次錐計画問題)">
                <p>二次錐の直積 <InlineMath math="K" /> に対する、Definition 10.1-3 の錐計画問題 (CP) を、<b>二次錐計画問題</b>（second-order cone programming、SOCP）という。<InlineMath math="K" /> が自己双対なので、双対問題は、次のように書ける。</p>
                <BlockMath math="\text{maximize } b^{\top} y \ \text{ subject to } c - A^{\top} y \in K" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.2-2 (超平面までの距離)">
                <p>原点から、超平面 <InlineMath math="3 x_1 + 4 x_2 = 10" /> までの距離は、次の二次錐計画問題の最適値である。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & t \\ \text{subject to} \quad & 3 x_1 + 4 x_2 = 10 \\ & (t, x_1, x_2) \in \mathcal{Q}^3 \end{aligned}" />
                <p>最適解は、<InlineMath math="(t, x_1, x_2) = (2, 1.2, 1.6)" /> で、最適値は 2 である。双対問題は、<InlineMath math="\max \{ 10 y \mid (1, -3y, -4y) \in \mathcal{Q}^3 \}" /> で、条件は <InlineMath math="5 |y| \le 1" /> なので、最適解は <InlineMath math="y = 1/5" />、最適値は 2 で、一致する。内部の実行可能解 <InlineMath math="(3, 1.2, 1.6)" /> があるので、Theorem 10.1-2 が適用できる。</p>
            </ContentBox>

            <p className="leading-relaxed">二次錐での相補性条件 <InlineMath math="s^{\top} x = 0" /> は、具体的に、次のように書けます。内点法の解析でも、最適解の構造を調べるのにも、使われます。</p>

            <ContentBox type="proposition" title="Proposition 10.2-2 (二次錐の相補性)">
                <p><InlineMath math="x = (t, u)" />、<InlineMath math="s = (\tau, v)" /> を <InlineMath math="\mathcal{Q}" /> の点とする。<InlineMath math="s^{\top} x = 0" /> ならば、<InlineMath math="x = 0" />、<InlineMath math="s = 0" />、または、次のいずれかが成り立つ。</p>
                <BlockMath math="\|u\| = t > 0, \quad \|v\| = \tau > 0, \quad v = -\frac{\tau}{t} u" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 = \tau t + v^{\top} u \ge \tau t - \|v\| \|u\| \ge \tau t - \tau t = 0" /> なので、すべてが等号である。<InlineMath math="\tau t = 0" /> ならば、<InlineMath math="\tau = 0" />（このとき <InlineMath math="\|v\| \le 0" /> で <InlineMath math="s = 0" />）または <InlineMath math="t = 0" />（<InlineMath math="x = 0" />）である。<InlineMath math="\tau t > 0" /> ならば、<InlineMath math="\|v\| \|u\| = \tau t" /> と <InlineMath math="\|v\| \le \tau" />、<InlineMath math="\|u\| \le t" /> から、<InlineMath math="\|v\| = \tau" />、<InlineMath math="\|u\| = t" /> である。また、<InlineMath math="v^{\top} u = -\|v\| \|u\|" /> で、コーシー・シュワルツの不等式の等号条件から、<InlineMath math="v" /> と <InlineMath math="u" /> は逆向きで、<InlineMath math="v = -(\tau / t) u" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この相補性条件を、Example 10.2-2 の最適解で確かめます。</p>

            <ContentBox type="example" title="Example 10.2-3 (相補性の確認)">
                <p>Example 10.2-2 の最適解 <InlineMath math="x = (2, (1.2, 1.6))" /> と、<InlineMath math="s = c - A^{\top} y = (1, (-0.6, -0.8))" /> では、<InlineMath math="s^{\top} x = 2 - 0.72 - 1.28 = 0" /> で、<InlineMath math="\|u\| = 2 = t" />、<InlineMath math="\|v\| = 1 = \tau" />、<InlineMath math="v = -(1/2) u" /> である。どちらも二次錐の境界にあり、方向が逆向きである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次錐で表せる問題</h2>

            <p className="leading-relaxed">二次錐計画問題の表現力の、第 1 の例は、双曲型の制約です。2 次の制約 <InlineMath math="x^2 \le y z" /> は、形のうえでは、線形ではありませんが、二次錐の条件に書き換えられます。</p>

            <ContentBox type="proposition" title="Proposition 10.2-3 (双曲型の制約)">
                <p>実数 <InlineMath math="x, y, z" /> について、<InlineMath math="y, z \ge 0" /> かつ <InlineMath math="x^2 \le y z" /> であることは、次と同値である。</p>
                <BlockMath math="\left( y + z, \ (2x, \, y - z) \right) \in \mathcal{Q}^3" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y + z \ge 0" /> のとき、条件は <InlineMath math="4 x^2 + (y - z)^2 \le (y + z)^2" /> と同値で、<InlineMath math="(y + z)^2 - (y - z)^2 = 4 y z" /> から、<InlineMath math="x^2 \le y z" /> と同値である。<InlineMath math="x^2 \le y z" /> ならば <InlineMath math="y z \ge 0" /> なので、<InlineMath math="y, z" /> は同符号で、<InlineMath math="y + z \ge 0" /> とあわせて、<InlineMath math="y, z \ge 0" /> である。逆も明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">双曲型の制約が、二次錐の境界に対応することを、数値で確かめます。</p>

            <ContentBox type="example" title="Example 10.2-4 (双曲型の制約の確認)">
                <p><InlineMath math="(x, y, z) = (2, 4, 1)" /> は、<InlineMath math="x^2 = 4 = y z" /> で、境界の点である。<InlineMath math="(y + z, (2x, y - z)) = (5, (4, 3))" /> で、<InlineMath math="\|(4, 3)\| = 5" /> となり、二次錐の境界の点になる。</p>
            </ContentBox>

            <p className="leading-relaxed">第 2 の例は、係数に不確かさをもつ線形計画問題です。係数が、楕円体の中のどこにあっても、制約が満たされるように、解を決める問題を、ロバスト線形計画問題といいます。これは、二次錐の条件で、表せます。</p>

            <ContentBox type="theorem" title="Theorem 10.2-1 (ロバスト制約の二次錐表現)">
                <p><InlineMath math="\bar{a} \in \mathbb{R}^n" />、行列 <InlineMath math="P" /> について、集合 <InlineMath math="\mathcal{E} = \{ \bar{a} + P u \mid \|u\| \le 1 \}" /> のすべての <InlineMath math="a" /> で <InlineMath math="a^{\top} x \le \beta" /> が成り立つことは、次と同値である。</p>
                <BlockMath math="\bar{a}^{\top} x + \|P^{\top} x\| \le \beta" />
                <p>これは、<InlineMath math="(\beta - \bar{a}^{\top} x, \, P^{\top} x) \in \mathcal{Q}" /> という二次錐の条件である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = \bar{a} + P u" /> なので、<InlineMath math="a^{\top} x = \bar{a}^{\top} x + u^{\top} (P^{\top} x)" /> である。<InlineMath math="\|u\| \le 1" /> での最大値は、コーシー・シュワルツの不等式により <InlineMath math="\|P^{\top} x\|" /> で、<InlineMath math="P^{\top} x \ne 0" /> のとき <InlineMath math="u = P^{\top} x / \|P^{\top} x\|" /> で達成される（<InlineMath math="P^{\top} x = 0" /> のときは 0）。したがって、すべての <InlineMath math="a \in \mathcal{E}" /> で成り立つことは、最大値が <InlineMath math="\beta" /> 以下であること、すなわち、与式と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不確かさを考えると、公称値では満たされる解が、許されなくなることを、数値で確かめます。</p>

            <ContentBox type="example" title="Example 10.2-5 (ロバスト制約)">
                <p><InlineMath math="\bar{a} = (1, 2)" />、<InlineMath math="P = \tfrac{1}{2} I" />、<InlineMath math="\beta = 4" /> とする。制約は <InlineMath math="x_1 + 2 x_2 + \tfrac{1}{2} \sqrt{x_1^2 + x_2^2} \le 4" /> である。<InlineMath math="x = (0, 2)" /> は、公称値 <InlineMath math="\bar{a}" /> では <InlineMath math="\bar{a}^{\top} x = 4 \le 4" /> を満たすが、ロバスト制約では <InlineMath math="4 + 1 = 5 > 4" /> で、満たさない。<InlineMath math="x = (0, 1.6)" /> では、<InlineMath math="3.2 + 0.8 = 4 \le 4" /> で、ちょうど満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">二次錐計画問題の、解法と応用を、備考にまとめます。</p>

            <ContentBox type="remark" title="二次錐計画問題の解法と応用">
                <p>二次錐計画問題には、第9章の内点法が、そのまま拡張できます。二次錐の対数障壁関数は <InlineMath math="-\ln (t^2 - \|u\|^2)" /> で、中心路は、Proposition 10.2-2 の相補性条件の、<InlineMath math="s^{\top} x = 0" /> を、<InlineMath math="s^{\top} x = 2\mu" /> に置き換えたものです（二次錐 1 個あたりの係数が 2）。そのため、反復回数は、錐の個数 <InlineMath math="r" /> に対して <InlineMath math="O(\sqrt{r})" /> で、線形計画問題より、はるかに少なくて済みます。二次錐計画問題は、ロバスト最適化、ポートフォリオ最適化、ロボットの把持の力の計算、ノルムを含む最小化問題など、幅広く応用されています。次の節では、さらに表現力の高い、半正定値錐を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、二次錐と二次錐計画問題を導入しました。</p>

            <ContentBox type="note" title="§10.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二次錐 <InlineMath math="\mathcal{Q}^{k+1} = \{ (t, u) \mid \|u\| \le t \}" /> は、自己双対な固有錐で、二次錐計画問題の双対問題も、二次錐で書ける。</li>
                    <li>相補性条件 <InlineMath math="s^{\top} x = 0" /> は、自明な場合を除いて、<InlineMath math="x, s" /> がともに境界上にあり、<InlineMath math="v = -(\tau/t) u" /> であることを意味する。</li>
                    <li>双曲型の制約 <InlineMath math="x^2 \le y z" /> や、楕円体の不確かさをもつ線形制約は、二次錐の条件で表せる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
