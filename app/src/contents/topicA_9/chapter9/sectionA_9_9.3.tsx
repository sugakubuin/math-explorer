import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PathFollowing() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、中心路が、連立方程式 <InlineMath math="A x = b" />、<InlineMath math="A^{\top} y + s = c" />、<InlineMath math="x_j s_j = \mu" /> で定まることを示しました。この節では、この方程式に、ニュートン法を適用して、中心路の近くの点を、次々に求める算法を作ります。各反復では、<InlineMath math="\mu" /> を、少しだけ小さくした中心路上の点を目標にして、ニュートン法を 1 回だけ行います。</p>

            <p className="leading-relaxed">この算法が、必ず中心路の近くにとどまり、双対ギャップが一定の割合で減ることを、証明します。そのために、中心路の近傍という集合を、導入します。以下では、<InlineMath math="X = \operatorname{diag}(x)" />、<InlineMath math="S = \operatorname{diag}(s)" />、<InlineMath math="e = (1, \ldots, 1)" /> と書き、点 <InlineMath math="(x, y, s)" /> での <InlineMath math="x_j s_j" /> の平均を <InlineMath math="\bar{\mu} = x^{\top} s / n" /> と書きます。また、記号 <InlineMath math="\|\cdot\|" /> はユークリッドノルムで、<InlineMath math="X S e" /> は、成分が <InlineMath math="x_j s_j" /> のベクトルです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ニュートン方向</h2>

            <p className="leading-relaxed">厳密に実行可能な点 <InlineMath math="(x, y, s)" /> から、目標 <InlineMath math="\sigma \bar{\mu}" />（<InlineMath math="0 < \sigma < 1" />）の中心路上の点に向かう、ニュートン方向を求めます。方程式の非線形な部分は <InlineMath math="x_j s_j = \sigma \bar{\mu}" /> だけで、これを、<InlineMath math="(x + \Delta x)_j (s + \Delta s)_j = \sigma \bar{\mu}" /> の左辺の、2 次の項 <InlineMath math="\Delta x_j \Delta s_j" /> を無視して、線形化します。</p>

            <ContentBox type="definition" title="Definition 9.3-1 (主双対ニュートン方向)">
                <p>厳密に実行可能な <InlineMath math="(x, y, s)" /> と、<InlineMath math="\sigma \in (0, 1)" /> に対し、次の連立 1 次方程式の解 <InlineMath math="(\Delta x, \Delta y, \Delta s)" /> を、<b>主双対ニュートン方向</b>という。<InlineMath math="\sigma" /> を、<b>中心化パラメータ</b>という。</p>
                <BlockMath math="\begin{aligned} A \Delta x &= 0 \\ A^{\top} \Delta y + \Delta s &= 0 \\ S \Delta x + X \Delta s &= \sigma \bar{\mu} e - X S e \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-1 (1 回のニュートン方向)">
                <p>Example 9.1-2 の問題（<InlineMath math="n = 2" />）を、<InlineMath math="\mu = 1" /> の中心路上の点から始める。<InlineMath math="x \approx (0.3820, 0.6180)" />、<InlineMath math="y \approx -1.6180" />、<InlineMath math="s \approx (2.6180, 1.6180)" /> で、<InlineMath math="\bar{\mu} = 1" /> である。<InlineMath math="\sigma = 1 - 0.4/\sqrt{2} \approx 0.7172" /> とすると、解は <InlineMath math="\Delta x \approx (-0.02986, 0.02986)" />、<InlineMath math="\Delta y \approx 0.5358" />、<InlineMath math="\Delta s \approx (-0.5358, -0.5358)" /> で、新しい点は <InlineMath math="x^{+} \approx (0.3521, 0.6479)" />、<InlineMath math="s^{+} \approx (2.0822, 1.0822)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ニュートン方向の第 1 式と第 2 式から、<InlineMath math="\Delta x" /> は <InlineMath math="A" /> の零空間に、<InlineMath math="\Delta s" /> は <InlineMath math="A^{\top}" /> の像に入ります。この 2 つの空間は、互いに直交するので、<InlineMath math="\Delta x^{\top} \Delta s = 0" /> が成り立ちます。これが、ギャップの正確な計算を、可能にします。</p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (ニュートン方向の性質)">
                <p>主双対ニュートン方向は、次を満たす。</p>
                <p className="mt-2">(1) <InlineMath math="\Delta x^{\top} \Delta s = 0" /> である。</p>
                <p className="mt-2">(2) 全ステップ進んだ点 <InlineMath math="(x + \Delta x, y + \Delta y, s + \Delta s)" /> では、<InlineMath math="(x + \Delta x)^{\top} (s + \Delta s) = \sigma \, x^{\top} s" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="(x_j + \Delta x_j)(s_j + \Delta s_j) = \sigma \bar{\mu} + \Delta x_j \Delta s_j" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Delta s = -A^{\top} \Delta y" /> なので、<InlineMath math="\Delta x^{\top} \Delta s = -(A \Delta x)^{\top} \Delta y = 0" /> である。</p>
                <p className="mt-2">(3) 第 3 式の成分は、<InlineMath math="s_j \Delta x_j + x_j \Delta s_j = \sigma \bar{\mu} - x_j s_j" /> である。これを、<InlineMath math="(x_j + \Delta x_j)(s_j + \Delta s_j) = x_j s_j + (s_j \Delta x_j + x_j \Delta s_j) + \Delta x_j \Delta s_j" /> に代入すると、(3) を得る。</p>
                <p className="mt-2">(2) (3) を <InlineMath math="j" /> について足し、(1) を使うと、<InlineMath math="(x + \Delta x)^{\top} (s + \Delta s) = n \sigma \bar{\mu} + \Delta x^{\top} \Delta s = \sigma \, x^{\top} s" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中心路の近傍と短ステップ法</h2>

            <p className="leading-relaxed">ニュートン法が、線形化の誤差 <InlineMath math="\Delta x_j \Delta s_j" /> を無視していることが、問題です。点が、中心路から遠いと、この誤差が大きくなり、次の点が、実行可能領域の外に出たり、中心路から離れすぎたりします。そこで、中心路に近い点だけを許す、近傍を導入します。</p>

            <ContentBox type="definition" title="Definition 9.3-2 (中心路の近傍)">
                <p><InlineMath math="\theta \in (0, 1)" /> に対し、厳密に実行可能な <InlineMath math="(x, y, s)" /> のうち、次を満たすものの集合を、<b>中心路の近傍</b> <InlineMath math="\mathcal{N}(\theta)" /> という。</p>
                <BlockMath math="\| X S e - \bar{\mu} e \| \le \theta \bar{\mu}" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-2 (近傍に入ることの確認)">
                <p>Example 9.3-1 の更新後の点では、<InlineMath math="X^{+} S^{+} e \approx (0.7332, 0.7012)" /> で、<InlineMath math="\bar{\mu}^{+} = 0.7172" /> である。<InlineMath math="\|X^{+} S^{+} e - \bar{\mu}^{+} e\| \approx 0.0226" /> は、<InlineMath math="0.4 \bar{\mu}^{+} \approx 0.2869" /> 以下で、更新後の点は <InlineMath math="\mathcal{N}(0.4)" /> に入っている。</p>
            </ContentBox>

            <p className="leading-relaxed">全ステップの誤差項 <InlineMath math="\Delta X \Delta S e" /> の大きさを、評価するために、次の補題を使います。</p>

            <ContentBox type="lemma" title="Lemma 9.3-1 (成分ごとの積の評価)">
                <p><InlineMath math="u, v \in \mathbb{R}^n" /> が <InlineMath math="u^{\top} v = 0" /> を満たすならば、成分が <InlineMath math="u_j v_j" /> のベクトルについて、次が成り立つ。</p>
                <BlockMath math="\| (u_j v_j)_{j} \| \le 2^{-3/2} \| u + v \|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P = \{ j \mid u_j v_j > 0 \}" /> とし、<InlineMath math="N" /> をその補集合とする。<InlineMath math="u^{\top} v = 0" /> なので、<InlineMath math="\displaystyle a = \sum_{j \in P} u_j v_j = -\sum_{j \in N} u_j v_j \ge 0" /> である。<InlineMath math="u_j v_j \le \tfrac{1}{4} (u_j + v_j)^2" /> から、<InlineMath math="a \le \tfrac{1}{4} \|u + v\|^2" /> である。一方、<InlineMath math="\displaystyle \sum_j (u_j v_j)^2 \le (\sum_{P} u_j v_j)^2 + (\sum_{N} |u_j v_j|)^2 = 2 a^2" /> なので、<InlineMath math="\|(u_j v_j)\| \le \sqrt{2} \, a \le \tfrac{\sqrt{2}}{4} \|u + v\|^2 = 2^{-3/2} \|u + v\|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、近傍 <InlineMath math="\mathcal{N}(0.4)" /> から出発して、中心化パラメータを <InlineMath math="\sigma = 1 - 0.4/\sqrt{n}" /> にとると、全ステップが、近傍にとどまることを示します。この算法を、1 回の反復で、<InlineMath math="\mu" /> を少ししか減らさないことから、短ステップ法と呼びます。</p>

            <ContentBox type="definition" title="Definition 9.3-3 (短ステップ主双対パス追跡法)">
                <p><InlineMath math="(x_0, y_0, s_0) \in \mathcal{N}(0.4)" /> から始め、<InlineMath math="\sigma = 1 - 0.4/\sqrt{n}" /> として、各反復で、主双対ニュートン方向を求め、全ステップ進む算法を、<b>短ステップ主双対パス追跡法</b>という。</p>
                <BlockMath math="(x_{k+1}, y_{k+1}, s_{k+1}) = (x_k, y_k, s_k) + (\Delta x, \Delta y, \Delta s)" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-3 (短ステップ法の 1 反復)">
                <p>Example 9.3-1 は、<InlineMath math="n = 2" /> で、<InlineMath math="\sigma = 1 - 0.4/\sqrt{2}" /> の、短ステップ法の 1 回の反復である。<InlineMath math="\bar{\mu}" /> は、<InlineMath math="1" /> から <InlineMath math="0.7172 = \sigma" /> に、ちょうど <InlineMath math="\sigma" /> 倍になり、双対ギャップは <InlineMath math="2 \bar{\mu} = 2" /> から <InlineMath math="1.4343" /> になった。</p>
            </ContentBox>

            <p className="leading-relaxed">この算法が、近傍から出ないことを、次の定理で示します。</p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (短ステップ法の不変性)">
                <p><InlineMath math="(x, y, s) \in \mathcal{N}(0.4)" /> から、短ステップ法の 1 回の反復で得られる点 <InlineMath math="(x^{+}, y^{+}, s^{+})" /> は、厳密に実行可能で、<InlineMath math="\mathcal{N}(0.4)" /> に属し、次を満たす。</p>
                <BlockMath math="\bar{\mu}^{+} = \left( 1 - \frac{0.4}{\sqrt{n}} \right) \bar{\mu}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta = \delta = 0.4" /> とおく。Proposition 9.3-1 (2) により、<InlineMath math="\bar{\mu}^{+} = \sigma \bar{\mu}" /> である。<InlineMath math="r = \sigma \bar{\mu} e - X S e" /> とおく。<InlineMath math="w = X S e - \bar{\mu} e" /> は、<InlineMath math="\|w\| \le \theta \bar{\mu}" /> で、<InlineMath math="e^{\top} w = x^{\top} s - n \bar{\mu} = 0" /> なので、次が成り立つ。</p>
                <BlockMath math="\|r\|^2 = (1 - \sigma)^2 n \bar{\mu}^2 + \|w\|^2 \le (\delta^2 + \theta^2) \bar{\mu}^2" />
                <p className="mt-2">また、<InlineMath math="x_j s_j \ge \bar{\mu} - \|w\| \ge (1 - \theta) \bar{\mu}" /> である。<InlineMath math="D = X^{1/2} S^{-1/2}" /> とし、<InlineMath math="u = D^{-1} \Delta x" />、<InlineMath math="v = D \Delta s" /> とおくと、<InlineMath math="u^{\top} v = \Delta x^{\top} \Delta s = 0" />、<InlineMath math="u_j v_j = \Delta x_j \Delta s_j" />、<InlineMath math="u + v = (X S)^{-1/2} r" /> である。Lemma 9.3-1 により、次を得る。</p>
                <BlockMath math="\begin{aligned} \| \Delta X \Delta S e \| &\le 2^{-3/2} \frac{\|r\|^2}{(1 - \theta) \bar{\mu}} \\ &\le \frac{\theta^2 + \delta^2}{2^{3/2} (1 - \theta)} \, \bar{\mu} < 0.19 \, \bar{\mu} \end{aligned}" />
                <p className="mt-2"><InlineMath math="\sigma \ge 0.6" /> なので、<InlineMath math="0.19 \bar{\mu} \le 0.4 \sigma \bar{\mu}" /> である。Proposition 9.3-1 (3) により、<InlineMath math="X^{+} S^{+} e - \bar{\mu}^{+} e = \Delta X \Delta S e" /> なので、<InlineMath math="\| X^{+} S^{+} e - \bar{\mu}^{+} e \| \le \theta \bar{\mu}^{+}" /> を得る。</p>
                <p className="mt-2">正値性：<InlineMath math="t \in [0, 1]" /> について、<InlineMath math="(x_j + t \Delta x_j)(s_j + t \Delta s_j) = (1 - t) x_j s_j + t \sigma \bar{\mu} + t^2 \Delta x_j \Delta s_j \ge (1 - t) \, 0.6 \bar{\mu} + t (0.6 - 0.19) \bar{\mu} > 0" /> である。したがって、<InlineMath math="x_j + t \Delta x_j" /> と <InlineMath math="s_j + t \Delta s_j" /> は、<InlineMath math="t \in [0, 1]" /> で 0 にならず、出発点で正なので、<InlineMath math="x^{+}, s^{+} > 0" /> である。実行可能性は、<InlineMath math="A \Delta x = 0" /> と <InlineMath math="A^{\top} \Delta y + \Delta s = 0" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実際の算法で使われる、より大胆な方法を、備考にまとめます。</p>

            <ContentBox type="remark" title="短ステップ法と実用的な内点法">
                <p>短ステップ法は、<InlineMath math="\mu" /> を、1 回に <InlineMath math="1 - 0.4/\sqrt{n}" /> 倍にしか減らさないので、理論の保証は強いものの、実際には遅い算法です。実用の算法は、<InlineMath math="\sigma" /> をもっと小さくして、大きなステップで進み、近傍をはるかに広くとります（長ステップ法）。また、予測子・修正子法（マヘロトラの方法）は、まず <InlineMath math="\sigma = 0" /> でニュートン方向を求め、その結果から、<InlineMath math="\sigma" /> を決め直します。さらに、実際の算法では、初期点が、実行可能であることを仮定せず（非実行可能な初期点）、反復の中で、実行可能性の誤差も、同じ割合で減らします。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ニュートン法を、中心路の近くの点に適用する、短ステップ法を作り、近傍にとどまることを示しました。</p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>主双対ニュートン方向は、中心路の方程式を線形化した連立 1 次方程式の解で、<InlineMath math="\Delta x^{\top} \Delta s = 0" /> を満たし、全ステップでギャップは <InlineMath math="\sigma" /> 倍になる。</li>
                    <li>近傍 <InlineMath math="\mathcal{N}(0.4)" /> から、<InlineMath math="\sigma = 1 - 0.4/\sqrt{n}" /> で全ステップ進むと、厳密に実行可能なまま、近傍にとどまり、<InlineMath math="\bar{\mu}" /> は <InlineMath math="\sigma" /> 倍になる。</li>
                    <li>証明の鍵は、<InlineMath math="\|\Delta X \Delta S e\| \le 2^{-3/2} \|(XS)^{-1/2} r\|^2" /> という評価である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
