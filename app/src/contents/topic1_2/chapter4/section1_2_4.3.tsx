import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function PowerSeries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまでの級数は、各項が単なる「定数」である無限級数（<InlineMath math="\displaystyle \sum a_n" />）を扱ってきました。
                本節からは、各項が変数 <InlineMath math="x" /> を含んだ「関数」の無限級数を考えます。
                無限次数の多項式とも言える<strong>べき級数 (Power Series)</strong> は、複雑な関数を解析的に扱うための最も重要な道具の1つです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 べき級数の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">べき級数の定義</h2>

            <p className="leading-relaxed">多項式は、足し算と掛け算だけで値が計算でき、微分も積分も簡単です。そこで、項の数を無限に増やした「次数に上限のない多項式」を考えれば、扱える関数の範囲が大きく広がると期待されます。ただし、無限個の和なので、収束するかどうかが問題になります。</p>

            <ContentBox type="definition" title="Definition 4.3-1 （べき級数）">
                <p>
                    定数の数列 <InlineMath math="c_0, c_1, c_2, \dots" /> （係数）と定数 <InlineMath math="a" /> （中心）に対し、変数 <InlineMath math="x" /> の関数として
                </p>
                <BlockMath math="\begin{aligned} \sum_{n=0}^\infty c_n (x - a)^n &= c_0 + c_1(x - a) \\ &\quad + c_2(x - a)^2 + \dots \end{aligned}" />
                <p>
                    の形で表される無限級数を、<InlineMath math="x = a" /> を中心とする<strong>べき級数</strong>（冪級数、べききゅうすう、Power Series）という。ただし <InlineMath math="(x - a)^0 = 1" /> と約束する。
                </p>
                <p className="mt-2">
                    特に <InlineMath math="a = 0" /> の場合は <InlineMath math="\displaystyle \sum_{n=0}^\infty c_n x^n = c_0 + c_1 x + c_2 x^2 + \dots" /> となる。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 （べき級数の例）">
                <p>
                    すべての係数が <InlineMath math="c_n = 1" /> で中心が <InlineMath math="0" /> のべき級数 <InlineMath math="\displaystyle \sum_{n=0}^\infty x^n = 1 + x + x^2 + \cdots" /> は、公比 <InlineMath math="x" /> の等比級数である。Theorem 4.1-2 より、<InlineMath math="|x| < 1" /> のとき収束して
                </p>
                <BlockMath math="\sum_{n=0}^\infty x^n = \frac{1}{1 - x}" />
                <p>
                    となり、<InlineMath math="|x| \geq 1" /> のとき発散する。また、<InlineMath math="\displaystyle \sum_{n=0}^\infty \frac{(x - 2)^n}{3^n}" /> は中心 <InlineMath math="2" />、係数 <InlineMath math="c_n = 1/3^n" /> のべき級数で、公比 <InlineMath math="(x-2)/3" /> の等比級数なので、<InlineMath math="|x - 2| < 3" /> のとき収束する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">例のように、べき級数が収束するかどうかは <InlineMath math="x" /> の値によって変わります。</p>

            <ContentBox type="remark" title="べき級数の意味">
                <p>
                    ある特定の <InlineMath math="x" /> の値を代入すれば、ただの定数の無限級数になります。
                    したがって、「どの <InlineMath math="x" /> ならばこの級数は収束するのか？」という<strong>収束域</strong>を特定することが最初の目標になります。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 収束半径
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">収束半径と収束域</h2>

            <p>
                上の例では、どちらも収束する範囲が「中心からある距離までの範囲」になっていました。係数の比が極限をもつべき級数では、いつでもそうなることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 （収束半径の公式）">
                <p>
                    べき級数 <InlineMath math="\displaystyle \sum_{n=0}^\infty c_n (x-a)^n" /> の係数 <InlineMath math="c_n" /> が、ある番号以降すべて <InlineMath math="0" /> でなく、極限
                </p>
                <BlockMath math="L = \lim_{n \to \infty} \left| \frac{c_{n+1}}{c_n} \right|" />
                <p>
                    が存在する（<InlineMath math="L = \infty" /> も許す）とする。<InlineMath math="R = 1/L" />（<InlineMath math="L = 0" /> なら <InlineMath math="R = \infty" />、<InlineMath math="L = \infty" /> なら <InlineMath math="R = 0" />）とおくと、次が成り立つ。
                </p>
                <p>(1) <InlineMath math="|x - a| < R" /> のとき、級数は絶対収束する。</p>
                <p>(2) <InlineMath math="|x - a| > R" /> のとき、級数は発散する。</p>
                <p>
                    この <InlineMath math="R" /> を、べき級数の<strong>収束半径</strong>（Radius of Convergence）という。<InlineMath math="|x - a| = R" /> となる点（境界）での収束・発散は、級数ごとに調べる必要がある。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    係数が <InlineMath math="0" /> でなくなる番号以降だけを考える（有限個の項は、級数の収束・発散に影響しない）。<InlineMath math="x \neq a" /> とし、絶対値をとった正項級数 <InlineMath math="\displaystyle \sum |c_n| |x-a|^n" /> に比判定法（Theorem 4.2-2）を使う。隣り合う項の比は
                </p>
                <BlockMath math="\begin{aligned} \frac{|c_{n+1}| |x-a|^{n+1}}{|c_n| |x-a|^n} &= \left| \frac{c_{n+1}}{c_n} \right| |x-a| \\ &\to L |x-a| \end{aligned}" />
                <p>
                    となる。(1) <InlineMath math="|x - a| < R" /> なら <InlineMath math="L|x - a| < 1" /> なので、絶対値の級数は収束し、元の級数は絶対収束する。
                </p>
                <p>
                    (2) <InlineMath math="|x - a| > R" /> なら <InlineMath math="L|x - a| > 1" /> である（<InlineMath math="L = \infty" /> のときも、比が限りなく大きくなるので、ある番号以降は比が <InlineMath math="1" /> を超える）。比判定法の証明で見たように、このとき <InlineMath math="|c_n||x-a|^n" /> はある番号以降で増加し、<InlineMath math="0" /> に近づかない。よって <InlineMath math="c_n (x-a)^n" /> も <InlineMath math="0" /> に近づかず、Theorem 4.1-1 より級数は発散する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>べき級数の収束半径 <InlineMath math="R" />。中心 <InlineMath math="a" /> から距離 <InlineMath math="R" /> 未満の点で収束し、<InlineMath math="R" /> より大きい点で発散する。端点では、収束も発散も起こりうる。</>}>
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">収束半径の内側では絶対収束し、外側では発散します。ちょうど境界にあたる2点では、どちらの場合もあり得るので、個別に調べる必要があります。証明の要点は、比判定法を使うと、収束の条件が <InlineMath math="|x - a|" /> の大きさの条件になることです。</p>

            <ContentBox type="remark" title="一般のべき級数の収束半径">
                <p>
                    係数の比が極限をもたない場合でも、どんなべき級数にも、(1)(2) をみたす <InlineMath math="R" />（<InlineMath math="0 \leq R \leq \infty" />）がただ1つあることが知られています。その証明には実数の上限の性質が必要で、実解析で扱います。
                    また、根判定法（Theorem 4.2-3）を使うと、<InlineMath math="\displaystyle \lim_{n \to \infty} \sqrt[n]{|c_n|} = L" /> が存在するときも <InlineMath math="R = 1/L" /> となることが、同じ方法で示せます。
                </p>
            </ContentBox>

            <p className="leading-relaxed">収束する範囲を、端点での収束も含めて、次のように定めます。</p>

            <ContentBox type="definition" title="Definition 4.3-2 （収束域）">
                <p>
                    べき級数が収束するような実数 <InlineMath math="x" /> の集合を<strong>収束域 (Interval of Convergence)</strong> という。
                    収束半径を <InlineMath math="R" /> とすると、収束域は基本的には開区間 <InlineMath math="(a-R, a+R)" /> であり、
                    端点 <InlineMath math="x = a-R" /> や <InlineMath math="x = a+R" /> を含むかどうかに応じて、半開区間や閉区間になる場合がある。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 （収束半径の計算）">
                <p>
                    べき級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{x^n}{n}" /> の収束半径と収束域を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    係数は <InlineMath math="c_n = \frac{1}{n}" /> である。公式を用いて極限 <InlineMath math="L" /> を計算する：
                </p>
                <BlockMath math="\begin{aligned} L &= \lim_{n \to \infty} \left| \frac{c_{n+1}}{c_n} \right| = \lim_{n \to \infty} \frac{1/(n+1)}{1/n} \\ &= \lim_{n \to \infty} \frac{n}{n+1} = 1 \end{aligned}" />
                <p>よって収束半径は <InlineMath math="R = 1/L = 1" />。</p>
                <p>
                    次に端点 <InlineMath math="x = \pm 1" /> の場合を調べる。<br />
                    <InlineMath math="x = 1" /> のとき、級数は <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n}" /> （調和級数）となり、<strong>発散</strong>する。<br />
                    <InlineMath math="x = -1" /> のとき、級数は <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{(-1)^n}{n}" /> （交代調和級数）となり、ライプニッツの定理より<strong>収束</strong>する。
                </p>
                <p>したがって、このべき級数の収束域は半開区間 <InlineMath math="[-1, 1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例では、両端の一方では交代級数になって収束し、もう一方では調和級数になって発散します。収束域を答えるときは、収束半径を求めただけで終わりにせず、2つの端点を代入して確かめることを忘れないでください。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 べき級数の性質
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">べき級数の性質（微分と積分）</h2>

            <p>
                「有限個の多項式」は項ごとに微分・積分ができますが、「無限級数」の場合は、和の順序と極限（微分・積分）の順序が交換できるとは限りません。
                しかし、べき級数は「収束半径の内側」という条件下であれば、まるで有限次数の多項式のように自由に見通しよく扱うことができます。
            </p>

            <p className="leading-relaxed">項別に微分したり積分したりしても、収束半径は変わりません。ただし、端点での収束の様子は変わることがあります。この性質を使うと、等比級数という1つの出発点から、対数関数や逆正接関数の級数表示が得られます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 （項別微分・項別積分）">
                <p>
                    べき級数 <InlineMath math="\displaystyle f(x) = \sum_{n=0}^\infty c_n x^n" /> の収束半径を <InlineMath math="R > 0" /> とする。
                    このとき、<InlineMath math="f(x)" /> は区間 <InlineMath math="|x| < R" /> で何回でも微分可能であり、この区間で次が成り立つ。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-4">
                    <li>
                        <strong>項別微分：</strong> 各項を微分した級数も収束半径 <InlineMath math="R" /> をもち、その和は <InlineMath math="f'(x)" /> に一致する。
                        <BlockMath math="f'(x) = \sum_{n=1}^\infty n c_n x^{n-1}" />
                    </li>
                    <li>
                        <strong>項別積分：</strong> 各項を積分した級数も収束半径 <InlineMath math="R" /> をもち、次が成り立つ。
                        <BlockMath math="\int_0^x f(t) \, dt = \sum_{n=0}^\infty \frac{c_n}{n+1} x^{n+1}" />
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>
                    収束半径が変わらないことは、Theorem 4.3-1 の状況（係数の比が極限 <InlineMath math="L" /> をもつ場合）なら次のように確かめられる。項別微分した級数の係数 <InlineMath math="(n+1)c_{n+1}" /> について
                </p>
                <BlockMath math="\left| \frac{(n+2) c_{n+2}}{(n+1) c_{n+1}} \right| = \frac{n+2}{n+1} \left| \frac{c_{n+2}}{c_{n+1}} \right| \to L" />
                <p>
                    なので、収束半径は同じ <InlineMath math="1/L" /> である。項別積分も同様である。
                </p>
                <p>
                    項別に微分・積分した級数の和が、それぞれ <InlineMath math="f'(x)" />、<InlineMath math="\displaystyle \int_0^x f(t)\,dt" /> に一致することの証明には、関数の列の<strong>一様収束</strong>（いちようしゅうそく）という考え方が必要になる。これは実解析で扱うので、ここでは省略する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質により、知っている級数を微分・積分して、新しい級数を作り出せます。等比級数から、対数関数の級数を作ってみます。</p>

            <ContentBox type="example" title="Example 4.3-3 （項別積分による対数関数の級数）">
                <p>
                    <InlineMath math="|t| < 1" /> で <InlineMath math="\displaystyle \frac{1}{1 + t} = \sum_{n=0}^\infty (-t)^n = 1 - t + t^2 - \cdots" /> である（公比 <InlineMath math="-t" /> の等比級数）。収束半径は <InlineMath math="1" /> なので、<InlineMath math="|x| < 1" /> で <InlineMath math="0" /> から <InlineMath math="x" /> まで項別積分すると
                </p>
                <BlockMath math="\begin{aligned} \log(1 + x) &= \int_0^x \frac{dt}{1 + t} \\ &= x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots \\ &= \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} x^n \end{aligned}" />
                <p>
                    を得る。例えば <InlineMath math="x = 0.1" /> では、右辺の最初の3項の和は <InlineMath math="0.1 - 0.005 + 0.000333\cdots = 0.095333\cdots" /> で、<InlineMath math="\log 1.1 = 0.09531\cdots" /> とよく合う。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\displaystyle \sum_{n=0}^\infty c_n (x - a)^n" /> の形の級数を<strong>べき級数</strong>と呼ぶ（Definition 4.3-1）。</li>
                    <li>べき級数は、中心 <InlineMath math="a" /> から距離 <InlineMath math="R" />（<strong>収束半径</strong>）未満の範囲で絶対収束し、外側で発散する。係数の比が極限 <InlineMath math="L" /> をもつとき <InlineMath math="R = 1/L" /> である（Theorem 4.3-1）。</li>
                    <li>収束半径の内側では、多項式のように<strong>項ごとに微分や積分</strong>をしてもよい（Proposition 4.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
