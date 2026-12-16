import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AlgebraicPropertiesOfContinuousFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節 §4.1 では点における連続性の厳密な定義とその不連続性の分類を見ました。
                本節では、連続な関数同士を足したり掛けたり組み合わたりしたときに、その結果の関数もまた連続になるという、連続関数の重要な代数的性質について学びます。
                これにより、基本的な連続関数（多項式など）から、複雑な連続関数を構成することが可能になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数的性質</h2>

            <p>
                初めに、関数の四則演算（和、差、積、商）および合成演算が、連続性を保存することを示します。
                この命題の証明の多くは、Chapter 3 §3.1 で学んだ数列の極限における代数演算の性質や極限の基本性質から直接導かれます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (連続関数の和・積・商・合成は連続)">
                <p>
                    関数 <InlineMath math="f, g" /> が点 <InlineMath math="a" /> において連続であるとする。このとき、次の関数も点 <InlineMath math="a" /> において連続である。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-2">
                    <li><strong>定数倍と和・差</strong>: <InlineMath math="cf" />（<InlineMath math="c \in \mathbb{R}" /> は定数）、<InlineMath math="f \pm g" /></li>
                    <li><strong>積</strong>: <InlineMath math="fg" /></li>
                    <li><strong>商</strong>: <InlineMath math="\frac{f}{g}" /> （ただし、<InlineMath math="g(a) \neq 0" /> とする）</li>
                </ol>
                <p className="mt-4">
                    さらに、関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> で連続であり、関数 <InlineMath math="g" /> が点 <InlineMath math="f(a)" /> で連続であるならば、合成関数 <InlineMath math="g \circ f" /> は点 <InlineMath math="a" /> において連続である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f, g" /> が <InlineMath math="a" /> で連続であるとし、<InlineMath math="a" /> に収束する定義域内の任意の数列 <InlineMath math="\{x_n\}" /> をとる。Proposition 4.1-1 により <InlineMath math="f(x_n) \to f(a)" />、<InlineMath math="g(x_n) \to g(a)" /> である。極限の四則演算（Theorem 3.1-2）により、<InlineMath math="cf(x_n) \to cf(a)" />、<InlineMath math="f(x_n) \pm g(x_n) \to f(a) \pm g(a)" />、<InlineMath math="f(x_n)g(x_n) \to f(a)g(a)" /> が従う。<InlineMath math="g(a) \neq 0" /> のとき、商の極限も <InlineMath math="f(x_n)/g(x_n) \to f(a)/g(a)" /> となる。したがって、<InlineMath math="cf" />、<InlineMath math="f \pm g" />、<InlineMath math="fg" />、<InlineMath math="f/g" /> はそれぞれ <InlineMath math="a" /> で連続である。</p>
                <p className="mt-2">合成については、<InlineMath math="f" /> が <InlineMath math="a" /> で連続、<InlineMath math="g" /> が <InlineMath math="f(a)" /> で連続とし、<InlineMath math="x_n \to a" /> とする。<InlineMath math="f(x_n) \to f(a)" /> であり、<InlineMath math="g" /> は <InlineMath math="f(a)" /> で連続であるから、Proposition 4.1-1 により <InlineMath math="g(f(x_n)) \to g(f(a))" /> となる。よって <InlineMath math="g \circ f" /> は <InlineMath math="a" /> で連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 4.2-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.2-1 (連続関数の例)">
                <p>定数関数と <InlineMath math="f(x) = x" /> は連続であるから、積と和により多項式はすべて連続であり、商により有理関数は分母が零でない点で連続である。また、<InlineMath math="||x| - |a|| \le |x - a|" /> であるから <InlineMath math="|x|" /> は連続であり、<InlineMath math="\sin(x^2 + 1)" /> は連続関数 <InlineMath math="x^2 + 1" /> と <InlineMath math="\sin" /> の合成として連続である。</p>
            </ContentBox>

            <p>
                この性質の強力なところは、証明を一つ一つ行わなくとも、複雑な関数の連続性を一瞬で言えるようになる点です。
                例えば、<InlineMath math="h(x) = \frac{\sin(x^2 + 1)}{x^2 - 4}" /> という関数が与えられた場合、定数関数や多項式が連続であり、サイン関数が連続であることが既知であれば、<InlineMath math="x \neq \pm 2" /> の範囲で <InlineMath math="h(x)" /> が連続であると即座に結論付けられます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (局所有界性と符号の保存)">
                <p><InlineMath math="f" /> が <InlineMath math="a" /> で連続ならば、<InlineMath math="a" /> の近くで <InlineMath math="f" /> は有界であり、<InlineMath math="f(a) > 0" /> ならば <InlineMath math="a" /> の近くで</p>
                <BlockMath math="f(x) > f(a)/2" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon = |f(a)|/2 + 1" /> とおくと、ある <InlineMath math="\delta > 0" /> があって <InlineMath math="|x - a| < \delta" /> ならば <InlineMath math="|f(x) - f(a)| < \varepsilon" /> となり、<InlineMath math="|f(x)| < |f(a)| + \varepsilon" /> である。よって <InlineMath math="a" /> の近くで有界である。<InlineMath math="f(a) > 0" /> のときは <InlineMath math="\varepsilon = f(a)/2" /> をとれば、<InlineMath math="|x - a| < \delta" /> のとき <InlineMath math="f(x) > f(a) - f(a)/2 = f(a)/2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 4.2-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (符号の保存の確認)">
                <p><InlineMath math="f(x) = x^2 - 2" /> は <InlineMath math="f(2) = 2 > 0" /> である。<InlineMath math="|x - 2| < 1/5" /> のとき <InlineMath math="|x + 2| < 21/5" /> であるから</p>
                <BlockMath math="\begin{aligned} |f(x) - f(2)| &= |x - 2||x + 2| \\ &< \dfrac{1}{5}\cdot\dfrac{21}{5} < 1 = f(2)/2 \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="f(x) > f(2)/2 = 1" /> が成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">区間による違い</h2>

            <p>
                関数の連続性は各点での局所的な性質ですが、関数が定義されている全体（区間）の性質と結びつくことで、大域的な振る舞いに大きな違いをもたらします。
                特に、定義域が「開区間」であるか「閉区間」であるかによって、連続関数の有界性（関数値がいくらでも大きく／小さくならないか）に決定的な違いが生じます。
            </p>

            <ContentBox type="remark" title="開区間上の連続関数と有界性">
                <p>
                    連続関数だからといって、その関数が有界（値域が有界）になるとは限りません。
                    特に、定義域が開区間（端点を含まない区間）である場合、連続関数でも無限大に発散する（有界でない）ことがあり得ます。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                    <li>
                        <strong>開区間の例</strong>: <InlineMath math="f(x) = \frac{1}{x}" /> を半開区間 <InlineMath math="(0, 1]" /> で考える。
                        この関数は区間内のすべての点で連続であるが、<InlineMath math="x \to 0" /> とすると <InlineMath math="f(x) \to \infty" /> となるため、有界ではない。
                    </li>
                    <li>
                        <strong>全実数の例</strong>: <InlineMath math="g(x) = x^2" /> を <InlineMath math="\mathbb{R}" /> 全体で考える。これも連続関数であるが、上に有界ではない。
                    </li>
                </ul>
                <p className="mt-4">
                    一方で、後の §4.4 で証明する「最大値・最小値定理」により、定義域が有界な<strong>閉区間</strong>（端点を含む、<InlineMath math="[a, b]" /> のような区間）の場合、その上の連続関数は必ず有界となり、さらに最大値と最小値を持つことが保証されます。
                </p>
            </ContentBox>

            <p>
                ここで確認した「開区間と閉区間の違い」は、解析学全体において「コンパクト性」というより深い概念へと繋がっていきます。
                次節 §4.3 では、実数の完備性（上限公理）の威力が存分に発揮される「中間値の定理」の厳密な証明について詳しく見ていきます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続関数の四則演算（分母が0の点を除く）および合成をしても、結果はやはり連続関数になる。</li>
                    <li>極限の基本性質から直ちに連続性の代数的性質を証明できる。</li>
                    <li>連続な関数であっても定義域が開区間や非有界な領域であれば有界とは限らない（閉区間との対比が重要）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
