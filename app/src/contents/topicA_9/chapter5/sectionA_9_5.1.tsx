import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConvexSetsAndFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第1章から第4章では、目的関数も制約も 1 次式である線形計画問題と、それに整数条件を加えた問題を調べました。この章からは、目的関数が線形とは限らない問題に進みます。一般の非線形な最適化問題は、局所的な最小点が複数あり、大域的な最小点を見つけるのが困難です。しかし、目的関数が凸関数で、実行可能領域が凸集合であるとき、局所的な最小点が、そのまま大域的な最小点になり、扱いが格段に楽になります。LP は、この凸最適化の特別な場合です。</p>

            <p className="leading-relaxed">この節では、凸集合の復習と凸結合・凸包の導入、凸関数とその例を調べ、凸性が保たれる演算を整理します。凸関数をエピグラフ（関数のグラフの上側の集合）の凸性として言い換える見方は、次の節以降で何度も使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凸結合と凸包</h2>

            <p className="leading-relaxed">凸集合は、Definition 1.1-3 で定義しました。すなわち、<InlineMath math="C \subseteq \mathbb{R}^n" /> が凸集合であるとは、<InlineMath math="x, y \in C" /> と <InlineMath math="\theta \in [0, 1]" /> について <InlineMath math="\theta x + (1 - \theta) y \in C" /> が成り立つことでした。2 点の凸結合を、有限個の点に広げます。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (凸結合と凸包)">
                <p>点 <InlineMath math="x_1, \ldots, x_k \in \mathbb{R}^n" /> と、<InlineMath math="\theta_i \ge 0" />、<InlineMath math="\theta_1 + \cdots + \theta_k = 1" /> を満たす <InlineMath math="\theta_i" /> に対し、次の点を <InlineMath math="x_1, \ldots, x_k" /> の<b>凸結合</b>（convex combination）という。</p>
                <BlockMath math="\theta_1 x_1 + \cdots + \theta_k x_k" />
                <p>集合 <InlineMath math="S" /> の点の凸結合全体を、<InlineMath math="S" /> の<b>凸包</b>（convex hull）といい、<InlineMath math="\operatorname{conv}(S)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (三角形)">
                <p><InlineMath math="\mathbb{R}^2" /> の 3 点 <InlineMath math="(0, 0)" />、<InlineMath math="(2, 0)" />、<InlineMath math="(0, 2)" /> の凸包は、これらを頂点とする三角形の内部と周である。たとえば <InlineMath math="\theta = (1/2, 1/4, 1/4)" /> の凸結合は <InlineMath math="\tfrac{1}{2}(0, 0) + \tfrac{1}{4}(2, 0) + \tfrac{1}{4}(0, 2) = (1/2, 1/2)" /> で、三角形の内部の点である。</p>
            </ContentBox>

            <p className="leading-relaxed">凸集合は、有限個の点の凸結合についても閉じています。また、凸包は、その点集合を含む最小の凸集合です。</p>

            <p className="leading-relaxed">凸結合と凸集合の関係を、命題としてまとめます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (凸集合と凸包)">
                <p>(1) 集合 <InlineMath math="C" /> が凸集合であることと、<InlineMath math="C" /> の任意の有限個の点の凸結合が <InlineMath math="C" /> に属することは、同値である。</p>
                <p className="mt-2">(2) <InlineMath math="\operatorname{conv}(S)" /> は <InlineMath math="S" /> を含む凸集合で、<InlineMath math="S" /> を含むどの凸集合にも含まれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 十分性は、<InlineMath math="k = 2" /> の場合である。必要性を、点の個数 <InlineMath math="k" /> に関する帰納法で示す。<InlineMath math="k = 1" /> は明らか。<InlineMath math="k \ge 2" /> で、<InlineMath math="x = \displaystyle\sum_{i=1}^{k} \theta_i x_i" /> とする。<InlineMath math="\theta_k = 1" /> ならば <InlineMath math="x = x_k \in C" />。そうでなければ、<InlineMath math="\sigma = 1 - \theta_k > 0" /> として、次のように書ける。</p>
                <BlockMath math="x = \sigma \, y + \theta_k x_k, \qquad y = \sum_{i=1}^{k-1} \frac{\theta_i}{\sigma} x_i" />
                <p className="mt-2"><InlineMath math="y" /> は <InlineMath math="k - 1" /> 個の点の凸結合なので、帰納法の仮定で <InlineMath math="y \in C" /> で、<InlineMath math="x" /> は <InlineMath math="y, x_k" /> の凸結合なので、<InlineMath math="x \in C" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="S" /> の点の凸結合は、<InlineMath math="S" /> の点の凸結合の凸結合で、これも <InlineMath math="S" /> の点の凸結合（係数を掛けて足す）なので、<InlineMath math="\operatorname{conv}(S)" /> は凸集合で、<InlineMath math="S" /> を含む。<InlineMath math="C" /> が <InlineMath math="S" /> を含む凸集合ならば、(1) により、<InlineMath math="S" /> の点の凸結合は <InlineMath math="C" /> に属するので、<InlineMath math="\operatorname{conv}(S) \subseteq C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凸関数とエピグラフ</h2>

            <p className="leading-relaxed">関数が凸であるとは、グラフ上の任意の 2 点を結ぶ線分が、グラフより上にあることです。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (凸関数)">
                <p><InlineMath math="C \subseteq \mathbb{R}^n" /> を凸集合とする。関数 <InlineMath math="f : C \to \mathbb{R}" /> が<b>凸関数</b>（convex function）であるとは、任意の <InlineMath math="x, y \in C" /> と <InlineMath math="\theta \in [0, 1]" /> について、次が成り立つことをいう。</p>
                <BlockMath math="f(\theta x + (1 - \theta) y) \le \theta f(x) + (1 - \theta) f(y)" />
                <p><InlineMath math="x \ne y" /> と <InlineMath math="\theta \in (0, 1)" /> で、等号がつねに成り立たない（真の不等号 <InlineMath math="<" />）とき、<b>狭義凸関数</b>という。<InlineMath math="-f" /> が凸関数であるとき、<InlineMath math="f" /> を<b>凹関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (2 次関数と絶対値)">
                <p><InlineMath math="f(x) = x^2" /> は、次の恒等式により、狭義凸関数である。</p>
                <BlockMath math="\theta x^2 + (1 - \theta) y^2 - (\theta x + (1 - \theta) y)^2 = \theta (1 - \theta) (x - y)^2" />
                <p>右辺は、<InlineMath math="x \ne y" />、<InlineMath math="0 < \theta < 1" /> で正である。</p>
                <p className="mt-2"><InlineMath math="f(x) = |x|" /> は、三角不等式 <InlineMath math="|\theta x + (1 - \theta) y| \le \theta |x| + (1 - \theta) |y|" /> により、凸関数である。<InlineMath math="x" /> と <InlineMath math="y" /> が同符号ならば等号が成り立つので、狭義凸ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">凸関数を、集合の凸性として言い換えられます。関数のグラフの上側の集合をエピグラフといいます。</p>

            <ContentBox type="definition" title="Definition 5.1-3 (エピグラフ)">
                <p>関数 <InlineMath math="f : C \to \mathbb{R}" /> に対し、次の集合を <InlineMath math="f" /> の<b>エピグラフ</b>（epigraph）という。</p>
                <BlockMath math="\operatorname{epi} f = \{ (x, t) \in C \times \mathbb{R} \mid f(x) \le t \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (エピグラフの例)">
                <p><InlineMath math="f(x) = x^2" /> のエピグラフは、放物線 <InlineMath math="t = x^2" /> とその上側の領域 <InlineMath math="\{ (x, t) \mid t \ge x^2 \}" /> である。この領域は凸集合である。たとえば <InlineMath math="(0, 1)" /> と <InlineMath math="(2, 5)" /> は属し、中点 <InlineMath math="(1, 3)" /> も <InlineMath math="3 \ge 1" /> で属する。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、凸関数のエピグラフは凸集合になります。逆も成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (凸関数とエピグラフ)">
                <p><InlineMath math="C" /> を凸集合とする。<InlineMath math="f : C \to \mathbb{R}" /> が凸関数であることと、<InlineMath math="\operatorname{epi} f" /> が <InlineMath math="\mathbb{R}^{n+1}" /> の凸集合であることは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が凸関数とする。<InlineMath math="(x, s), (y, t) \in \operatorname{epi} f" /> と <InlineMath math="\theta \in [0, 1]" /> に対し、<InlineMath math="f(\theta x + (1 - \theta) y) \le \theta f(x) + (1 - \theta) f(y) \le \theta s + (1 - \theta) t" /> なので、<InlineMath math="\theta (x, s) + (1 - \theta)(y, t) \in \operatorname{epi} f" /> である。</p>
                <p className="mt-2">逆に、<InlineMath math="\operatorname{epi} f" /> が凸集合とする。<InlineMath math="x, y \in C" /> に対し、<InlineMath math="(x, f(x))" /> と <InlineMath math="(y, f(y))" /> は <InlineMath math="\operatorname{epi} f" /> に属し、その凸結合 <InlineMath math="(\theta x + (1 - \theta) y, \ \theta f(x) + (1 - \theta) f(y))" /> も属する。これは、<InlineMath math="f(\theta x + (1 - \theta) y) \le \theta f(x) + (1 - \theta) f(y)" /> を意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いくつかの演算で、凸性が保たれます。これにより、簡単な凸関数から、複雑な凸関数を作れます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-3 (凸性を保つ演算)">
                <p><InlineMath math="f, f_1, \ldots, f_k : C \to \mathbb{R}" /> が凸関数とする。</p>
                <p>(1) <InlineMath math="\alpha_i \ge 0" /> のとき、<InlineMath math="\alpha_1 f_1 + \cdots + \alpha_k f_k" /> は凸関数である。</p>
                <p className="mt-2">(2) <InlineMath math="\max \{ f_1, \ldots, f_k \}" /> は凸関数である。</p>
                <p className="mt-2">(3) <InlineMath math="A" /> が行列、<InlineMath math="d" /> がベクトルのとき、<InlineMath math="x \mapsto f(A x + d)" /> は凸関数である（<InlineMath math="A x + d \in C" /> となる <InlineMath math="x" /> の集合上で）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 各 <InlineMath math="f_i" /> の凸性の不等式に <InlineMath math="\alpha_i \ge 0" /> を掛けて足せばよい。</p>
                <p className="mt-2">(2) 各 <InlineMath math="j" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} f_j(\theta x + (1 - \theta) y) &\le \theta f_j(x) + (1 - \theta) f_j(y) \\ &\le \theta \max_i f_i(x) + (1 - \theta) \max_i f_i(y) \end{aligned}" />
                <p className="mt-2">左辺の <InlineMath math="j" /> について最大をとればよい。</p>
                <p className="mt-2">(3) <InlineMath math="A (\theta x + (1 - \theta) y) + d = \theta (A x + d) + (1 - \theta)(A y + d)" /> なので、<InlineMath math="f" /> の凸性の不等式を、点 <InlineMath math="A x + d" /> と <InlineMath math="A y + d" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これらの演算を使って、具体的な凸関数を作ります。</p>

            <ContentBox type="example" title="Example 5.1-4 (区分線形な凸関数とノルム)">
                <p>Proposition 5.1-3 (2) により、<InlineMath math="f(x) = \displaystyle\max_i (a_i^{\top} x + b_i)" /> は、1 次関数の最大として、凸関数である。第3章の最適値関数 <InlineMath math="v(b)" />（Theorem 3.5-1）は、<InlineMath math="v(b) = \displaystyle\max_k y_k^{\top} b" /> の形（双対問題の頂点 <InlineMath math="y_k" /> についての最大）に書けるので、この形の凸関数である。</p>
                <p className="mt-2">また、<InlineMath math="\|x\|_1 = |x_1| + \cdots + |x_n|" /> は、Example 5.1-2 の <InlineMath math="|x|" /> の凸性と、(1) により、凸関数である。<InlineMath math="\|x\|_2" /> は、三角不等式と同次性から、凸関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">凸関数の定義域や値の取り扱いについて、補足します。</p>

            <ContentBox type="remark" title="拡張実数値の凸関数">
                <p>最適化では、制約を目的関数に組み込むために、定義域の外で <InlineMath math="+\infty" /> の値をとる関数もよく使います。たとえば、凸集合 <InlineMath math="C" /> の外で <InlineMath math="+\infty" />、<InlineMath math="C" /> の中で 0 とする関数（指示関数）は、拡張実数値の凸関数で、エピグラフは <InlineMath math="C \times [0, \infty)" /> です。この見方では、制約付きの問題 <InlineMath math="\displaystyle\min_{x \in C} f(x)" /> を、制約なしの問題 <InlineMath math="\min (f + \delta_C)" /> として扱えます。この章では、簡単のため、実数値の関数を中心に扱い、必要なときに定義域を明示します。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、凸関数の局所最適解が大域最適解であることと、微分可能な凸関数の特徴づけを調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>凸結合は、係数が非負で和が 1 の一次結合である。凸包は、点集合を含む最小の凸集合である。</li>
                    <li>凸関数は、グラフ上の 2 点を結ぶ線分が、グラフの上にある関数である。エピグラフが凸集合であることと同値である。</li>
                    <li>非負係数の和、最大、アフィン写像との合成で、凸性は保たれる。</li>
                    <li>区分線形凸関数やノルムは、凸関数の代表例である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
