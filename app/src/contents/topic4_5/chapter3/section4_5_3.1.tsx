import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function ConvexFunctionsAndExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">1変数の解析では、区間上の凸関数が現れます。ここでは定義域を <InlineMath math="\mathbb{R}^n" /> の凸集合に広げます。グラフの2点を結ぶ線分がグラフより上にある、という条件が基本です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">凸関数が重要なのは、局所的に最小の点がそのまま全体の最小の点になるからです。一般の関数では、谷がいくつもあって、どれが最も深いかを調べるのが困難ですが、凸関数ではその心配がありません。</p>
            <p className="leading-relaxed">ノルムやアフィン関数は、その基本的な例です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定義とイェンセンの不等式</h2>

            <ContentBox type="definition" title="Definition 3.1-1 (凸関数)">
                <p>凸集合 <InlineMath math="C \subset \mathbb{R}^n" /> 上の関数 <InlineMath math="f : C \to \mathbb{R}" /> が、<InlineMath math="x, y \in C" /> と <InlineMath math="t \in [0,1]" /> に対して</p>
                <BlockMath math="\begin{aligned} &f((1-t)x + ty) \\ &\quad \le (1-t)f(x) + tf(y) \end{aligned}" />
                <p>を満たすとき、<InlineMath math="f" /> を<b>凸関数（convex function）</b>という。<InlineMath math="x \ne y" />、<InlineMath math="0 < t < 1" /> でつねに真の不等号が成り立つとき狭義凸（strictly convex）という。<InlineMath math="-f" /> が凸のとき <InlineMath math="f" /> を凹関数（concave function）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (ノルムと1次関数)">
                <p>任意のノルムは、三角不等式と斉次性より凸である。アフィン関数 <InlineMath math="\langle a, x\rangle + \beta" /> は等号が成り立つので凸かつ凹である。<InlineMath math="x^2" /> は狭義凸、<InlineMath math="|x|" /> は凸だが狭義凸でない。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>凸関数のグラフと弦。一般の場合を示した。</>}>
                <Fig3_1_1 />
            </Figure>
            <p className="leading-relaxed">2点の不等式は、そのまま有限個の点に広がります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (イェンセンの不等式)">
                <p><InlineMath math="f" /> を <InlineMath math="C" /> 上の凸関数、<InlineMath math="x_i \in C" />、<InlineMath math="\lambda_i \ge 0" />、<InlineMath math="\displaystyle \sum\lambda_i = 1" /> とすると、次が成り立つ。</p>
                <BlockMath math="f\Bigl(\sum_{i=1}^m \lambda_i x_i\Bigr) \le \sum_{i=1}^m \lambda_i f(x_i)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m" /> に関する帰納法で示す。<InlineMath math="\lambda_m < 1" /> のとき、<InlineMath math="\displaystyle y = \sum_{i<m}\lambda_i x_i/(1-\lambda_m)" /> とおくと、左辺は <InlineMath math="f((1-\lambda_m)y + \lambda_m x_m)" /> である。凸性と、<InlineMath math="y" /> に対する帰納法の仮定を使う。<InlineMath math="\lambda_m = 1" /> の場合は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">古典的な不等式の多くは、この形から導けます。</p>

            <ContentBox type="example" title="Example 3.1-2 (相加平均と相乗平均)">
                <p><InlineMath math="-\log" /> は <InlineMath math="(0,\infty)" /> で凸である。<InlineMath math="x_i > 0" /> に対しイェンセンの不等式を <InlineMath math="\lambda_i = 1/m" /> で使うと、<InlineMath math="\displaystyle \log(\sum x_i/m) \ge \sum\log x_i/m" /> となる。指数をとれば、相加平均は相乗平均以上であることがわかる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">イェンセンの不等式は、平均をとってから関数に代入した値が、代入してから平均した値を超えないという形をしています。確率論では期待値について同じ不等式が成り立ち、広く使われます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">微分による判定</h2>
            <p className="leading-relaxed">微分できる場合は、凸性を導関数で判定できます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (1階の条件)">
                <p><InlineMath math="C" /> を開凸集合、<InlineMath math="f" /> を <InlineMath math="C" /> で微分可能とする。次は同値である。</p>
                <p>(1) <InlineMath math="f" /> は凸である。</p>
                <p>(2) すべての <InlineMath math="x, y \in C" /> で次が成り立つ。</p>
                <BlockMath math="f(y) \ge f(x) + \langle\nabla f(x), y - x\rangle" />
                <p>(3) すべての <InlineMath math="x, y \in C" /> で次が成り立つ。</p>
                <BlockMath math="\langle \nabla f(x) - \nabla f(y), x - y\rangle \ge 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)<InlineMath math="\Rightarrow" />(2): 凸性より <InlineMath math="f(x + t(y-x)) - f(x) \le t(f(y) - f(x))" /> である。<InlineMath math="t" /> で割って <InlineMath math="t \to 0" /> とする。</p>
                <p>(2)<InlineMath math="\Rightarrow" />(3): (2) と、<InlineMath math="x, y" /> を入れ替えた式を足す。</p>
                <p>(3)<InlineMath math="\Rightarrow" />(1): <InlineMath math="g(t) = f(x + t(y - x))" /> とする。(3) より <InlineMath math="g'(t) = \langle\nabla f(x + t(y-x)), y - x\rangle" /> は単調非減少である。<InlineMath math="0 < t < 1" /> に対し、平均値の定理より <InlineMath math="(g(t) - g(0))/t = g'(c_1)" />、<InlineMath math="(g(1) - g(t))/(1-t) = g'(c_2)" />（<InlineMath math="c_1 < c_2" />）となる。<InlineMath math="g'(c_1) \le g'(c_2)" /> を整理すると <InlineMath math="g(t) \le (1-t)g(0) + tg(1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">不等式 (2) は、グラフがどの接平面よりも上にあることを意味します。とくに <InlineMath math="\nabla f(x) = 0" /> ならば、<InlineMath math="x" /> は <InlineMath math="C" /> 全体での最小点です。</p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (2階の条件)">
                <p><InlineMath math="C" /> を開凸集合、<InlineMath math="f \in C^2(C)" /> とする。<InlineMath math="f" /> が凸であることは、ヘッセ行列 <InlineMath math="\nabla^2 f(x)" /> がすべての <InlineMath math="x \in C" /> で半正定値であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>凸性は、<InlineMath math="C" /> に含まれる各直線上の制限が凸であることと同じである。<InlineMath math="g(t) = f(x + td)" /> の2階導関数は <InlineMath math="g''(t) = \langle\nabla^2 f(x + td)d, d\rangle" /> である。1変数では、凸性は <InlineMath math="g'' \ge 0" /> と同値である（2-3 実解析 の Proposition 6.2-3）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ヘッセ行列を計算して凸性を確かめます。</p>

            <ContentBox type="example" title="Example 3.1-3 (2次形式と log-sum-exp)">
                <p>対称行列 <InlineMath math="Q" /> に対し <InlineMath math="f(x) = \langle Qx, x\rangle/2" /> のヘッセ行列は <InlineMath math="Q" /> なので、<InlineMath math="f" /> が凸であることは <InlineMath math="Q" /> が半正定値であることと同値である。また <InlineMath math="\displaystyle f(x) = \log\sum e^{x_i}" /> では、<InlineMath math="\displaystyle p_i = e^{x_i}/\sum_j e^{x_j}" /> とすると</p>
                <BlockMath math="\langle\nabla^2 f(x)d, d\rangle = \sum p_i d_i^2 - \Bigl(\sum p_i d_i\Bigr)^2" />
                <p>である。右辺はコーシー＝シュワルツの不等式より非負なので、<InlineMath math="f" /> は凸である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2階の条件は、具体的な関数を調べるときに便利です。ただし、微分できない凸関数もたくさんあります。ノルムや最大値で表される関数は、定義や操作の規則から凸性を確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">凸性を保つ操作</h2>
            <p className="leading-relaxed">例を増やすには、操作の規則が便利です。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (和とアフィン写像との合成)">
                <p><InlineMath math="f, g" /> が凸、<InlineMath math="\alpha, \beta \ge 0" /> ならば <InlineMath math="\alpha f + \beta g" /> は凸である。また <InlineMath math="\Phi" /> がアフィン写像ならば、<InlineMath math="f \circ \Phi" /> は <InlineMath math="\Phi^{-1}(C)" /> 上で凸である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は定義の不等式の非負係数の和である。後半は <InlineMath math="\Phi((1-t)x + ty) = (1-t)\Phi x + t\Phi y" /> を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="凸関数はどこに現れるか">
                <p>最小2乗法の目的関数 <InlineMath math="\|Ax - b\|^2" />、統計の対数尤度（ゆうど）の符号を変えたもの、機械学習のロジスティック損失は、いずれも凸関数です。凸であれば、見つけた局所的な最小値が全体の最小値であることが保証されます。</p>
            </ContentBox>
            <p className="leading-relaxed">本節の判定法をまとめると、定義の不等式、接平面の不等式、ヘッセ行列、操作の規則の4つになります。扱う関数の形に応じて、使いやすいものを選んでください。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>凸関数は、線分上で端点の値の1次補間以下になる関数である（Definition 3.1-1）。</li>
                    <li>イェンセンの不等式は有限個の凸結合で成り立つ（Proposition 3.1-1）。</li>
                    <li>微分可能な場合、凸性は接平面の不等式や勾配の単調性と同値である（Theorem 3.1-1）。</li>
                    <li><InlineMath math="C^2" /> 級では、ヘッセ行列の半正定値性と同値である（Theorem 3.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
