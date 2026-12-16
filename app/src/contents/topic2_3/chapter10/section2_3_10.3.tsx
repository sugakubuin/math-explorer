import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConvergenceTests() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                広義積分 <InlineMath math="\displaystyle \int_a^\infty f(x) dx" /> などが収束するかどうかは、原始関数を求めてから極限をとることで判定できます。しかし、多くの場合、被積分関数 <InlineMath math="f(x)" /> の<strong>原始関数は初等関数で表せません</strong>。
            </p>
            <p>
                そこで、無限級数の収束判定法（Chapter 3）と同様に、<strong>「積分の値を直接計算することなく、収束・発散の事実だけを判定する」</strong>強力な定理群が必要になります。これが比較判定法をはじめとする収束判定法です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">比較判定法</h2>

            <p>
                最も基本となるのは「すでに収束（または発散）が分かっている関数」と大きさを比べる方法です。通常、比較の基準としては前節で計算した <InlineMath math="1/x^p" /> （<InlineMath math="p > 1" /> なら収束、<InlineMath math="p \leq 1" /> なら発散）が用いられます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.3-1 (広義積分の比較判定法)">
                <p>
                    2つの関数 <InlineMath math="f, g" /> が区間 <InlineMath math="[a, \infty)" /> で定義され、任意の <InlineMath math="R > a" /> で可積分であり、常に
                </p>
                <BlockMath math="0 \leq f(x) \leq g(x)" />
                <p>
                    を満たすとする。このとき、次が成り立つ。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-2 ml-4">
                    <li>
                        大きい方の関数 <InlineMath math="g" /> の広義積分 <InlineMath math="\displaystyle \int_a^\infty g(x) dx" /> が収束するならば、小さい方の関数 <InlineMath math="f" /> の広義積分 <InlineMath math="\displaystyle \int_a^\infty f(x) dx" /> も<strong>収束する</strong>。
                    </li>
                    <li>
                        小さい方の関数 <InlineMath math="f" /> の広義積分 <InlineMath math="\displaystyle \int_a^\infty f(x) dx" /> が発散（<InlineMath math="\infty" />）するならば、大きい方の関数 <InlineMath math="g" /> の広義積分 <InlineMath math="\displaystyle \int_a^\infty g(x) dx" /> も<strong>発散する</strong>。
                    </li>
                </ol>
                <p className="mt-4">
                    ※ どちらの関数も非負（<InlineMath math="0 \leq f(x)" />）であることが成立の前提として必須である（マイナスに発散していないことを保証するため）。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    積分の上限関数を <InlineMath math="\displaystyle F(R) = \int_a^R f(x) dx" />、<InlineMath math="\displaystyle G(R) = \int_a^R g(x) dx" /> とおく。
                </p>
                <p className="mt-4">
                    <InlineMath math="f(x) \geq 0" /> より、<InlineMath math="F(R)" /> は <InlineMath math="R" /> について単調増加関数である。<br />
                    <span className="font-bold">(1.)</span><br />
                    <InlineMath math="\displaystyle \int_a^\infty g(x) dx" /> が収束して極限値 <InlineMath math="I" /> を持つとすると、<InlineMath math="g(x) \geq 0" /> より <InlineMath math="G(R)" /> も単調増加であるから、常に <InlineMath math="G(R) \leq I" />（上に有界）である。<br />
                    条件 <InlineMath math="f(x) \leq g(x)" /> について両辺を定積分すると、積分の単調性（Proposition 9.3-2）より、
                </p>
                <BlockMath math="F(R) \leq G(R) \leq I" />
                <p>
                    が成り立つ。ゆえに、単調増加関数 <InlineMath math="F(R)" /> は上界 <InlineMath math="I" /> を持つ。<br />
                    実数の公理（上限公理、単調増加で上に有界な関数は極限を持つ）により、<InlineMath math="\displaystyle \lim_{R \to \infty} F(R)" /> は収束する。
                </p>
                <p className="mt-4">
                    <span className="font-bold">(2.)</span><br />
                    対偶をとれば自明である。「<InlineMath math="\int g" /> が収束するなら <InlineMath math="\int f" /> も収束する」の対偶は、「<InlineMath math="\int f" /> が収束しない（発散する）なら <InlineMath math="\int g" /> も収束しない（発散する）」である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 10.3-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 10.3-1 (比較による判定)">
                <p><InlineMath math="\displaystyle \int_0^{\infty}e^{-x^2}\,dx" /> は、<InlineMath math="[0, 1]" /> では連続関数の通常の積分であり、<InlineMath math="x \ge 1" /> では <InlineMath math="0 < e^{-x^2} \le e^{-x}" /> かつ <InlineMath math="\displaystyle \int_1^{\infty}e^{-x}\,dx" /> が収束するので、比較判定法により収束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.3-2 (ガンマ関数・ベータ関数の収束域)">
                <BlockMath math="\Gamma(s) = \int_0^{\infty}t^{s-1}e^{-t}\,dt" />
                <p>は <InlineMath math="s > 0" /> で収束する。<InlineMath math="t \to 0" /> の側では <InlineMath math="t^{s-1}e^{-t} \le t^{s-1}" /> であり、<InlineMath math="\displaystyle \int_0^1t^{s-1}\,dt" /> は <InlineMath math="s > 0" /> で収束する（Example 10.2-1）。<InlineMath math="t \to \infty" /> の側では、<InlineMath math="t^{s-1}e^{-t/2}" /> は有界で <InlineMath math="t^{s-1}e^{-t} \le Ce^{-t/2}" /> であるから収束する。なお、特異点における広義積分についても、同様の比較判定法が成り立つ。同様に、</p>
                <BlockMath math="B(p, q) = \int_0^1t^{p-1}(1 - t)^{q-1}\,dt" />
                <p className="mt-2">は、<InlineMath math="t = 0" /> の近くで <InlineMath math="t^{p-1}" />、<InlineMath math="t = 1" /> の近くで <InlineMath math="(1 - t)^{q-1}" /> と比較して、<InlineMath math="p, q > 0" /> で収束する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">積分判定法</h2>

            <p>
                広義積分と無限級数の関係を与えるのが、次の積分判定法です。
            </p>

            <ContentBox type="theorem" title="Theorem 10.3-2 (積分判定法（Integral test）)">
                <p><InlineMath math="f" /> が <InlineMath math="[1, \infty)" /> 上で非負かつ単調減少ならば、<InlineMath math="\displaystyle \sum_{n=1}^{\infty}f(n)" /> と <InlineMath math="\displaystyle \int_1^{\infty}f(x)\,dx" /> は、同時に収束するか同時に発散する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は単調であるから各 <InlineMath math="[1, R]" /> で可積分である（Theorem 9.2-3）。<InlineMath math="f" /> が単調減少であるから、<InlineMath math="n \le x \le n + 1" /> で <InlineMath math="f(n + 1) \le f(x) \le f(n)" /> であり、</p>
                <BlockMath math="f(n + 1) \le \int_n^{n+1}f(x)\,dx \le f(n)" />
                <p className="mt-2"><InlineMath math="n = 1, \dots, N" /> について足すと、</p>
                <BlockMath math="\sum_{n=2}^{N+1}f(n) \le \int_1^{N+1}f(x)\,dx \le \sum_{n=1}^{N}f(n)" />
                <p className="mt-2">である。<InlineMath math="f \ge 0" /> であるから、両辺は単調増加であり、有界であることと収束することが同値である。したがって、<InlineMath math="\sum f(n)" /> が収束すれば <InlineMath math="\displaystyle \int_1^{N+1}f" /> は有界で、積分が収束する。逆に積分が収束すれば <InlineMath math="\displaystyle \sum_{n=2}^{N+1}f(n)" /> は有界で、級数が収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 10.3-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 10.3-3 (積分判定法の適用)">
                <p><InlineMath math="n \ge 2" /> について <InlineMath math="\sum\frac{1}{n\ln n}" /> は、</p>
                <BlockMath math="\int_2^R\frac{dx}{x\ln x} = \ln\ln R - \ln\ln 2 \to \infty" />
                <p className="mt-2">であるから発散する。<InlineMath math="\sum\frac{1}{n(\ln n)^2}" /> は、</p>
                <BlockMath math="\int_2^R\frac{dx}{x(\ln x)^2} = \frac{1}{\ln 2} - \frac{1}{\ln R} \to \frac{1}{\ln 2}" />
                <p className="mt-2">であるから収束する。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">絶対値の評価による条件収束の判定への限界</h2>

            <p>
                比較判定法は「非負関数」を対象としますが、符号が変わる関数にも「絶対収束」を仲介させることで適用できます。<InlineMath math="|f(x)| \leq g(x)" /> が成り立つような収束する <InlineMath math="g" /> が見つかれば、<InlineMath math="\int |f| dx" /> が収束し、Proposition 10.1-1 によって <InlineMath math="\int f dx" /> 自身も（絶対）収束することが言えるからです。
            </p>
            <p>
                しかし、ディリクレ積分として有名な
            </p>
            <BlockMath math="\int_0^\infty \frac{\sin x}{x} dx" />
            <p>
                のような積分は、全体としてはプラスマイナスの山が打ち消し合って収束（条件収束）しますが、絶対値 <InlineMath math="\left|\frac{\sin x}{x}\right|" /> にしてしまうと、その面積の合計は <InlineMath math="\infty" /> に発散するため、比較判定法（絶対収束の証明）では手も足も出ません。
            </p>
            <p>
                このように「振動しながら減衰する関数」の条件収束を判定するために編み出されたのが、次のディリクレとアーベルの判定法です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディリクレとアーベルの判定法</h2>

            <p>
                これらは、無限級数における「交替級数定理（ライプニッツの定理）」を、積分（連続関数）の世界へ一般化したものです。積分の部分積分公式（極限操作込み）の巧みな応用によって証明されます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.3-3 (ディリクレの判定法)">
                <p>
                    区間 <InlineMath math="[a, \infty)" /> 上の2つの関数 <InlineMath math="f(x), g(x)" /> に対して以下が成り立つとする。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-2 ml-4">
                    <li>
                        <InlineMath math="f" /> の積分（面積）が<strong>有界</strong>である。すなわち、ある定数 <InlineMath math="M > 0" /> が存在して、すべての <InlineMath math="R > a" /> で<BlockMath math="\left| \int_a^R f(x) dx \right| \leq M" />が成り立つ。（例えば <InlineMath math="f(x) = \sin x" /> など）
                    </li>
                    <li>
                        <InlineMath math="g" /> は <InlineMath math="C^1" /> 級（微分可能で導関数が連続）の<strong>単調減少</strong>関数であり、かつ <InlineMath math="\displaystyle \lim_{x \to \infty} g(x) = 0" /> を満たす。（例えば <InlineMath math="g(x) = 1/x" /> など）
                    </li>
                </ol>
                <p className="mt-4">
                    このとき、広義積分 <InlineMath math="\displaystyle \int_a^\infty f(x) g(x) dx" /> は<strong>収束</strong>する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="\displaystyle F(x) = \int_a^x f(t) dt" /> とおく。仮定 1 より関数 <InlineMath math="F(x)" /> 全体は有界（<InlineMath math="|F(x)| \leq M" />）であり、微分すれば <InlineMath math="F'(x) = f(x)" /> である。<br />
                    ここで部分積分（Theorem 11.3-1）を用いると、
                </p>
                <BlockMath math="\begin{aligned} \int_a^R f(x) g(x) dx &= \int_a^R F'(x) g(x) dx \\ &= \left[ F(x) g(x) \right]_a^R - \int_a^R F(x) g'(x) dx \\ &= F(R) g(R) - F(a) g(a) \\ &\quad - \int_a^R F(x) g'(x) dx \end{aligned}" />
                <p>
                    となる。<InlineMath math="\displaystyle F(a) = \int_a^a f = 0" /> なので第2項は消える。
                </p>
                <p className="mt-4">
                    <InlineMath math="R \to \infty" /> の極限を考える。<br />
                    まず第1項について。<InlineMath math="F(R)" /> は有界（<InlineMath math="\pm M" />の範囲）であり、仮定 2 より <InlineMath math="g(R) \to 0" /> であるから、両者の積は
                    <BlockMath math="\lim_{R \to \infty} F(R) g(R) = 0" />
                    となる。
                </p>
                <p className="mt-4">
                    残る積分項 <InlineMath math="\displaystyle \int_a^\infty F(x) g'(x) dx" /> の収束を絶対収束性によって示す。<br />
                    仮定 2 より <InlineMath math="g" /> は単調減少なので、その導関数は常にゼロ以下の負の値 <InlineMath math="g'(x) \leq 0" /> をとる。したがって <InlineMath math="|g'(x)| = -g'(x)" /> である。<br />
                    絶対値を積分の内側に入れると、
                </p>
                <BlockMath math="\begin{aligned} \int_a^R |F(x) g'(x)| dx &\leq \int_a^R M |g'(x)| dx \\ &= M \int_a^R (-g'(x)) dx \\ &= M \left( -g(R) + g(a) \right) \end{aligned}" />
                <p>
                    <InlineMath math="R \to \infty" /> で <InlineMath math="g(R) \to 0" /> なので、この式の右辺は <InlineMath math="M g(a)" /> （有限の定数）に収束する。<br />
                    すなわち被積分関数は比較判定法（<InlineMath math="M|g'|" /> による優関数）により絶対収束し、積分全体も収束する。
                </p>
                <p className="mt-4">
                    すべての項が収束するため、元の広義積分 <InlineMath math="\displaystyle \int_a^\infty f(x) g(x) dx" /> は極限を持ち、収束することが示された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                続いて、次の定理を示します。
            </p>

            <ContentBox type="theorem" title="Theorem 10.3-4 (アーベルの判定法)">
                <p>
                    区間 <InlineMath math="[a, \infty)" /> 上の2つの関数 <InlineMath math="f(x), g(x)" /> に対して以下が成り立つとする。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-2 ml-4">
                    <li>
                        <InlineMath math="f" /> の広義積分 <InlineMath math="\displaystyle \int_a^\infty f(x) dx" /> は<strong>収束</strong>する。（有界よりも強い条件）
                    </li>
                    <li>
                        <InlineMath math="g" /> は <InlineMath math="C^1" /> 級の<strong>単調</strong>（増加でも減少でもよい）かつ<strong>有界</strong>な関数である。（ゼロに収束しなくてもよい）
                    </li>
                </ol>
                <p className="mt-4">
                    このとき、広義積分 <InlineMath math="\displaystyle \int_a^\infty f(x) g(x) dx" /> は<strong>収束</strong>する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> は単調かつ有界であるから、<InlineMath math="\displaystyle g_\infty = \lim_{x \to \infty}g(x)" /> が存在する。<InlineMath math="fg = f\,g_\infty + f\,(g - g_\infty)" /> と分ける。<InlineMath math="\displaystyle \int_a^{\infty}f\,g_\infty" /> は仮定 1 により収束する。<InlineMath math="h = g - g_\infty" /> は <InlineMath math="C^1" /> 級で単調であり、<InlineMath math="0" /> に収束する。<InlineMath math="g" /> が減少ならば <InlineMath math="h" /> は減少して <InlineMath math="0" /> に収束し、<InlineMath math="g" /> が増加ならば <InlineMath math="-h" /> が減少して <InlineMath math="0" /> に収束する。<InlineMath math="\displaystyle F(x) = \int_a^xf" /> は収束するので有界であるから、ディリクレの判定法（Theorem 10.3-3）により <InlineMath math="\displaystyle \int_a^{\infty}f\,h" /> が収束する。したがって <InlineMath math="\displaystyle \int_a^{\infty}fg" /> は収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 10.3-4 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 10.3-4 (ディリクレ積分の条件収束)">
                <p><InlineMath math="\displaystyle \int_0^{\infty}\frac{\sin x}{x}\,dx" /> について、<InlineMath math="[0, 1]" /> では <InlineMath math="\dfrac{\sin x}{x}" /> は連続関数（<InlineMath math="x = 0" /> で <InlineMath math="1" />）である。<InlineMath math="[1, \infty)" /> では、<InlineMath math="f(x) = \sin x" /> の <InlineMath math="\displaystyle \int_1^x\sin t\,dt = \cos 1 - \cos x" /> が有界であり、<InlineMath math="g(x) = 1/x" /> は <InlineMath math="C^1" /> 級で単調減少、<InlineMath math="g \to 0" /> であるから、ディリクレの判定法により収束する。一方、<InlineMath math="\displaystyle \int_0^{\infty}\frac{|\sin x|}{x}\,dx" /> は発散する。実際、</p>
                <BlockMath math="\begin{aligned} \int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,dx &\ge \frac{1}{(k + 1)\pi}\int_{k\pi}^{(k+1)\pi}|\sin x|\,dx \\ &= \frac{2}{(k + 1)\pi} \end{aligned}" />
                <p className="mt-2">であり、調和級数 <InlineMath math="\sum\dfrac{1}{k + 1}" /> が発散するので、積分も発散する。したがって条件収束である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.3-5 (フレネル積分)">
                <p><InlineMath math="\displaystyle \int_0^{\infty}\sin(x^2)\,dx" /> は、<InlineMath math="t = x^2" /> の置換により</p>
                <BlockMath math="\int_0^{\infty}\frac{\sin t}{2\sqrt{t}}\,dt" />
                <p className="mt-2"><InlineMath math="[0, 1]" /> では被積分関数は有界（<InlineMath math="\left|\dfrac{\sin t}{2\sqrt{t}}\right| \le \dfrac{\sqrt{t}}{2}" />）であり、<InlineMath math="[1, \infty)" /> では <InlineMath math="f(t) = \sin t" /> の積分が有界、<InlineMath math="g(t) = \dfrac{1}{2\sqrt{t}}" /> は <InlineMath math="C^1" /> 級で単調減少、<InlineMath math="g \to 0" /> であるから、ディリクレの判定法により収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「判定法の使い分け」について補足しておきます。
            </p>

            <ContentBox type="remark" title="判定法の使い分け">
                <p>被積分関数が非負のときは、比較判定法や積分判定法が基本となります。符号が振動する関数、たとえば <InlineMath math="\sin x / x" /> のように絶対収束しないが条件収束する広義積分には、ディリクレの判定法やアーベルの判定法を用います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「収束判定法」の内容を、次にまとめます。続く §10.4 では「パラメータ依存積分の微分」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>比較判定法：</strong> 非負関数の広義積分の収束・発散を、既知の関数の大小関係と「絶対収束」を通じて判定する最も基本的な手法。</li>
                    <li><strong>ディリクレの判定法：</strong> 有界な振動関数とゼロへ単調減少する関数の積の積分に用いる。比較判定法では証明できない条件収束の判定に用いる。</li>
                    <li><strong>アーベルの判定法：</strong> 広義積分が収束する関数とC1級の有界で単調な関数の積の積分に用いる。元の積分の収束性を壊さないための条件。</li>
                    <li>積分判定法により級数と広義積分の収束が結びつき、ディリクレの判定法・アーベルの判定法により条件収束する広義積分も扱える (Theorem 10.3-2、Theorem 10.3-3、Theorem 10.3-4)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
