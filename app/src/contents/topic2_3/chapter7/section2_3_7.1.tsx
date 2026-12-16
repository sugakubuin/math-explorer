import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function PointwiseConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまでの章では「単一の関数」が持つ性質（連続性や微分可能性など）について深く掘り下げてきました。
                本章からは視点を広げ、「関数の列（関数の集まり）」がどのように極限を持つのか、というテーマを扱います。
                関数列の極限を考えることは、微分方程式の解の定義や、次章で学ぶ「関数を無限の多項式の和で表す（ベキ級数）」といった解析学の最も強力な手法の土台となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">各点収束の定義</h2>

            <p>
                関数の列 <InlineMath math="f_1(x), f_2(x), f_3(x), \dots" /> があるとき、最も自然な極限の考え方は「ある特定の点 <InlineMath math="x" /> を固定したときに、その点での値の数列がどこかに収束するか」を見ることです。これをもとに定義されるのが<strong>各点収束</strong>（pointwise convergence）です。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (関数列の各点収束)">
                <p>
                    区間 <InlineMath math="I" /> 上で定義された関数列 <InlineMath math="\{f_n(x)\}_{n=1}^{\infty}" /> と、同じく <InlineMath math="I" /> 上で定義された関数 <InlineMath math="f(x)" /> について考える。<br />
                    区間内の<strong>すべての点 <InlineMath math="x \in I" /> に対して</strong>、数列としての極限
                </p>
                <BlockMath math="\lim_{n \to \infty} f_n(x) = f(x)" />
                <p>
                    が成り立つとき、関数列 <InlineMath math="\{f_n\}" /> は関数 <InlineMath math="f" /> に <InlineMath math="I" /> 上で<strong>各点収束</strong>するという。この極限関数 <InlineMath math="f" /> を各点極限と呼ぶ。
                </p>
            </ContentBox>

            <p>
                数列の極限の <InlineMath math="\varepsilon" />-<InlineMath math="N" /> 論法の記号を用いてこの条件を書き下すと、次のような量化子の順序になります。
            </p>
            <BlockMath math="\begin{aligned} &\forall x \in I, \forall \varepsilon > 0, \exists N \in \mathbb{N} \text{ s.t. } \\ &\quad \forall n \geq N, \, |f_n(x) - f(x)| < \varepsilon \end{aligned}" />
            <p>
                ここで重要なのは、「十分先（<InlineMath math="N" />）」を決める際、<InlineMath math="\varepsilon" /> だけでなく、<strong>いまどの点 <InlineMath math="x" /> を見ているかによって番号 <InlineMath math="N" /> を変えてよい（<InlineMath math="N = N(\varepsilon, x)" />）</strong>という事実です。点 <InlineMath math="A" /> ではすぐに収束しても、点 <InlineMath math="B" /> ではなかなか収束しなくてもよい、という「各個撃破」のルールです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">各点収束の代表的な例（連続性の喪失）</h2>

            <p>
                各点収束は最も素朴な極限の定義ですが、実は解析学においては「弱すぎる」という致命的な欠陥を持っています。それを如実に示すのが次の有名な例です。
            </p>

            <ContentBox type="example" title={<span>Example 7.1-1 (<InlineMath math="x^n" /> の各点収束と連続性の喪失)</span>}>
                <p>
                    閉区間 <InlineMath math="[0, 1]" /> 上で定義された連続関数の列 <InlineMath math="f_n(x) = x^n" /> （<InlineMath math="n = 1, 2, 3, \ldots" />）を考える。
                    この関数列の各点極限 <InlineMath math="\displaystyle f(x) = \lim_{n \to \infty} x^n" /> を求めよ。
                </p>
                <div className="mt-4 font-semibold">解答:</div>
                <p className="mt-2">
                    任意の点 <InlineMath math="x \in [0, 1]" /> を固定して数列 <InlineMath math="\{x^n\}" /> の極限を調べる。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2">
                    <li>
                        <InlineMath math="0 \leq x < 1" /> の場合：<br />
                        底の絶対値が1未満の等比数列の極限であるから、<InlineMath math="\displaystyle \lim_{n \to \infty} x^n = 0" />。
                    </li>
                    <li>
                        <InlineMath math="x = 1" /> の場合：<br />
                        常に <InlineMath math="1^n = 1" /> であるから、<InlineMath math="\displaystyle \lim_{n \to \infty} 1^n = 1" />。
                    </li>
                </ul>
                <p className="mt-4">
                    したがって、極限関数 <InlineMath math="f(x)" /> は次のように定義される。
                </p>
                <BlockMath math="f(x) = \begin{cases} 0 & (0 \leq x < 1) \\ 1 & (x = 1) \end{cases}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="f_n(x)=x^n" /> の各点収束。<InlineMath math="n" /> が大きくなるにつれ、グラフは <InlineMath math="x=1" /> の近くで急に立ち上がる。極限は不連続である。</>}>
                <Fig7_1_1 />
            </Figure>

            <p className="mt-4">
                この結果は衝撃的です。元の関数列 <InlineMath math="f_n(x) = x^n" /> は、どの <InlineMath math="n" /> を取ってもすべて滑らかに繋がった「連続関数」でした。
                しかし、その到着点である極限関数 <InlineMath math="f(x)" /> は、<InlineMath math="x=1" /> で値が <InlineMath math="0" /> から <InlineMath math="1" /> ヘジャンプする<strong>不連続関数になってしまっています</strong>。
            </p>
            <p>
                すなわち、各点収束する関数列において、「連続性」という良い性質は一般には保存されない（遺伝しない）ことが示されました。<br />
                これは関数の極限と、点の極限（<InlineMath math="\displaystyle \lim_{x \to 1}" /> と <InlineMath math="\displaystyle \lim_{n \to \infty}" />）の<strong>交換法則が成り立たなかった</strong>ことを意味します。
            </p>
            <BlockMath math="\lim_{x \to 1} \left( \lim_{n \to \infty} f_n(x) \right) = \lim_{x \to 1} f(x) = 0" />
            <BlockMath math="\lim_{n \to \infty} \left( \lim_{x \to 1} f_n(x) \right) = \lim_{n \to \infty} f_n(1) = 1" />


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">各点収束の例</h2>

            <p>
                各点収束の極限関数は、点ごとに数列の極限を計算することで求められます。いくつかの例を計算しておきます。
            </p>

            <ContentBox type="example" title="Example 7.1-2 (各点極限の計算)">
                <p>(1) <InlineMath math="f_n(x) = x/n" /> は、各 <InlineMath math="x \in \mathbb{R}" /> について <InlineMath math="f_n(x) \to 0" /> であるから、<InlineMath math="\mathbb{R}" /> 上で <InlineMath math="0" /> に各点収束する。</p>
                <p className="mt-2">(2) <InlineMath math="f_n(x) = \dfrac{nx}{1 + n^2x^2}" /> は、<InlineMath math="x = 0" /> では <InlineMath math="f_n(0) = 0" />、<InlineMath math="x \neq 0" /> では</p>
                <BlockMath math="0 \le f_n(x) \le \dfrac{nx}{n^2x^2} = \dfrac{1}{n|x|} \to 0" />
                <p className="mt-2">であるから、<InlineMath math="\mathbb{R}" /> 上で <InlineMath math="0" /> に各点収束する。ただし <InlineMath math="f_n(1/n) = \dfrac{1}{2}" /> であり、<InlineMath math="f_n" /> の最大値は <InlineMath math="n" /> によらず <InlineMath math="1/2" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="f_n(x) = \dfrac{\sin(nx)}{n}" /> は、<InlineMath math="|f_n(x)| \le 1/n" /> であるから、<InlineMath math="\mathbb{R}" /> 上で <InlineMath math="0" /> に各点収束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (極限の繰り返しとディリクレ関数)">
                <p><InlineMath math="g_{m,n}(x) = (\cos(m!\,\pi x))^{2n}" /> は連続関数である。<InlineMath math="\displaystyle f_m(x) = \lim_{n \to \infty}g_{m,n}(x)" /> とすると、<InlineMath math="m!\,x" /> が整数のとき <InlineMath math="|\cos(m!\,\pi x)| = 1" /> であるから <InlineMath math="f_m(x) = 1" />、そうでないとき <InlineMath math="|\cos(m!\,\pi x)| < 1" /> であるから <InlineMath math="f_m(x) = 0" /> である。ここで <InlineMath math="\displaystyle \lim_{m \to \infty}f_m(x)" /> を調べる。<InlineMath math="x = p/q" /> が有理数ならば、<InlineMath math="m \ge q" /> のとき <InlineMath math="m!\,x" /> は整数であるから <InlineMath math="f_m(x) = 1" /> となり、極限は <InlineMath math="1" /> である。<InlineMath math="x" /> が無理数ならば、どの <InlineMath math="m" /> についても <InlineMath math="m!\,x" /> は整数でないので <InlineMath math="f_m(x) = 0" /> であり、極限は <InlineMath math="0" /> である。したがって、連続関数 <InlineMath math="g_{m,n}" /> の極限を2回繰り返すことで、有理数で <InlineMath math="1" />、無理数で <InlineMath math="0" /> となるディリクレ関数が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「各点収束と極限の交換」について補足しておきます。
            </p>

            <ContentBox type="remark" title="各点収束と極限の交換">
                <p>各点収束だけでは、連続性は極限に保存されません。ここで見た例から、積分や微分も同様に、極限との交換が一般には成り立たないことが予想されます。これらの交換が成り立つ条件を調べるために、次節で一様収束を導入します。</p>
            </ContentBox>

            <p>
                そこで、各点収束よりもさらに強い極限の概念が必要になります。次節では、この問題を解決する「一様収束」を導入します。
            </p>
            {/* まとめ */}
            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>各点収束は、<InlineMath math="x" /> を固定したときの「数列としての極限」がすべての点で存在することである。</li>
                    <li>極限の速度（<InlineMath math="N" />のとり方）が場所 <InlineMath math="x" /> によってバラバラであってもよい。</li>
                    <li>各点収束では、元の関数列がすべて連続であっても、極限関数が連続になるとは限らない（反例：<InlineMath math="f_n(x) = x^n" />）。</li>
                    <li>各点極限は点ごとの数列の極限として計算でき、連続関数の極限を繰り返すだけでディリクレ関数のような不連続な関数も得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
