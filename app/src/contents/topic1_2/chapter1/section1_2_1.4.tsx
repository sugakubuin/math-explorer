import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function ContinuousFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.3 で関数の極限を定義したので、グラフが「つながっている」ことを極限の言葉で述べられるようになりました。
                本節では<b>連続性</b>を定義し、連続関数が四則演算や合成で閉じること、
                さらに閉区間上では最大値・最小値を持ち、中間の値を必ず取ることを学びます。
                これらは第2章の微分可能性の議論（Theorem 2.1-1）の前提になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続性の定義</h2>

            <p className="leading-relaxed">
                直感的には、鉛筆を紙から離さずにグラフが描けることが連続です。
                極限を使うと、「近づいた先の値」と「その点での関数値」が一致する、と言い換えられます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 （点における連続性）">
                <p>
                    関数 <InlineMath math="f" /> が <InlineMath math="x = a" /> で<b>連続（continuous）</b>であるとは、次の 3 条件がすべて成り立つことをいう。
                </p>
                <ol className="list-decimal pl-6 mt-2 space-y-1">
                    <li><InlineMath math="f(a)" /> が定義されている</li>
                    <li><InlineMath math="\displaystyle\lim_{x \to a} f(x)" /> が存在する</li>
                    <li><InlineMath math="\displaystyle\lim_{x \to a} f(x) = f(a)" /></li>
                </ol>
                <p className="mt-3">
                    区間 <InlineMath math="I" /> のすべての点で連続なとき、<InlineMath math="f" /> は <InlineMath math="I" /> 上の<b>連続関数</b>という。
                    端点を含む区間では、端点での連続性は片側極限で判定する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                3 番目の条件が本質です。極限が存在しても、関数値がそれと食い違えばグラフに「穴を塞ぎ損ねた点」が残ります。
            </p>

            <ContentBox type="example" title="Example 1.4-1">
                <div className="space-y-4">
                    <div>
                        <p><strong>(1)</strong> <InlineMath math="f(x) = x^2 + 1" /> は <InlineMath math="x = 3" /> で連続か。</p>
                        <p className="mt-1">
                            多項式は四則演算で組み立てられるので、後述の Proposition 1.4-1 からも連続である。直接確認すると
                        </p>
                        <BlockMath math="f(3) = 10, \quad \lim_{x \to 3}(x^2 + 1) = 10" />
                        <p>より連続である。</p>
                    </div>
                    <div>
                        <p>
                            <strong>(2)</strong>{' '}
                            <InlineMath math="g(x) = \begin{cases} x + 1 & (x < 1) \\ 3 & (x = 1) \\ x^2 & (x > 1) \end{cases}" />
                            {' '}は <InlineMath math="x = 1" /> で連続か。
                        </p>
                        <p className="mt-1">片側極限は</p>
                        <BlockMath math="\lim_{x \to 1-} g(x) = 2, \quad \lim_{x \to 1+} g(x) = 1" />
                        <p>
                            Theorem 1.3-1 より <InlineMath math="\displaystyle \lim_{x \to 1} g(x)" /> は存在しない。よって不連続である。
                        </p>
                    </div>
                    <div>
                        <p>
                            <strong>(3)</strong>{' '}
                            <InlineMath math="h(x) = \begin{cases} (x^2-4)/(x-2) & (x \neq 2) \\ a & (x = 2) \end{cases}" />
                            {' '}が <InlineMath math="x = 2" /> で連続になる <InlineMath math="a" /> を求めよ。
                        </p>
                        <BlockMath math="\lim_{x \to 2} \frac{(x-2)(x+2)}{x-2} = 4" />
                        <p>
                            <InlineMath math="h(2) = a" /> なので、連続性の条件 3 より <InlineMath math="a = 4" />。
                        </p>
                    </div>
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) は極限が存在しない不連続、(3) は極限はあるが関数値の設定次第で連続にも不連続にもなる例です。
                穴を正しい値で埋めれば連続になり、放置すれば不連続のままです。
            </p>

            <ContentBox type="remark" title="極限があっても連続とは限らない">
                <p className="leading-relaxed">
                    §1.3 で見たように、極限 <InlineMath math="\displaystyle \lim_{x \to a} f(x)" /> は <InlineMath math="f(a)" /> とは無関係に決まります。
                    穴あきの有理式 <InlineMath math="(x^2-1)/(x-1)" /> は <InlineMath math="x \to 1" /> で極限 2 を持ちますが、
                    <InlineMath math="x = 1" /> で定義しなければ連続ではありません。
                    「極限の計算が代入で済む」のは、連続だと分かっている関数に限った話です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続関数の演算</h2>

            <p className="leading-relaxed">
                連続性は、すでに持っている連続関数から新しい連続関数を作るときにも保たれます。
                根拠は §1.3 の極限の算術（Proposition 1.3-1）です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 （和・積・商・合成の連続性）">
                <p>
                    <InlineMath math="f" /> と <InlineMath math="g" /> が <InlineMath math="x = a" /> で連続であるとする。このとき
                </p>
                <ol className="list-decimal pl-6 mt-2 space-y-1">
                    <li><InlineMath math="f \pm g" />、<InlineMath math="cf" />（<InlineMath math="c" /> は定数）、<InlineMath math="fg" /> も <InlineMath math="x = a" /> で連続</li>
                    <li><InlineMath math="g(a) \neq 0" /> ならば <InlineMath math="f/g" /> も <InlineMath math="x = a" /> で連続</li>
                    <li>
                        <InlineMath math="f" /> が <InlineMath math="x = a" /> で連続、<InlineMath math="h" /> が <InlineMath math="u = f(a)" /> で連続ならば、合成 <InlineMath math="h \circ f" /> も <InlineMath math="x = a" /> で連続
                    </li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                合成の連続性は「内側の関数で近づいてから、外側の関数で値を読む」操作がつながっている、ということです。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    連続性より <InlineMath math="\displaystyle \lim_{x \to a} f(x) = f(a)" />、<InlineMath math="\displaystyle \lim_{x \to a} g(x) = g(a)" />。
                    Proposition 1.3-1 を各演算に適用すれば (1)(2) を得る。
                </p>
                <p className="mt-2">
                    (3) について。<InlineMath math="x \to a" /> のとき <InlineMath math="f(x) \to f(a)" />。
                    <InlineMath math="h" /> は <InlineMath math="u = f(a)" /> で連続なので
                    <InlineMath math="h\bigl(f(x)\bigr) \to h\bigl(f(a)\bigr)" />。
                    すなわち <InlineMath math="(h \circ f)(x) \to (h \circ f)(a)" />。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題を繰り返し使えば、多項式・有理関数（分母が 0 でない点）・三角関数・指数関数・対数関数が、
                それぞれの定義域で連続であることが分かります。高校まで「代入してよい」としてきた根拠がこれです。
            </p>

            <ContentBox type="example" title="Example 1.4-2">
                <ul className="list-disc pl-6 space-y-2">
                    <li>
                        <InlineMath math="p(x) = 3x^4 - 2x + 1" /> は、定数関数と恒等関数 <InlineMath math="x" /> の和・積の繰り返しなので <InlineMath math="\mathbb{R}" /> 全体で連続。
                    </li>
                    <li>
                        <InlineMath math="q(x) = (x^2+1)/(x-1)" /> は <InlineMath math="x \neq 1" /> で連続。<InlineMath math="x = 1" /> では分母が 0 なので定義されない。
                    </li>
                    <li>
                        <InlineMath math="\sin(x^2)" /> は、<InlineMath math="x^2" /> の連続性と <InlineMath math="\sin" /> の連続性の合成なので <InlineMath math="\mathbb{R}" /> 全体で連続。
                    </li>
                </ul>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉区間上の連続関数</h2>

            <p className="leading-relaxed">
                開区間上の連続関数は、いくらでも大きくなったり、最大値を持たなかったりします。
                両端が閉じた区間 <InlineMath math="[a,b]" /> に制限すると、状況は一変します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 （最大値・最小値の定理）">
                <p>
                    <InlineMath math="f" /> が閉区間 <InlineMath math="[a,b]" /> 上で連続ならば、<InlineMath math="f" /> は <InlineMath math="[a,b]" /> 上で最大値と最小値を取る。
                    すなわち、ある <InlineMath math="x_{\max}, x_{\min} \in [a,b]" /> が存在して、すべての <InlineMath math="x \in [a,b]" /> に対し
                </p>
                <BlockMath math="f(x_{\min}) \le f(x) \le f(x_{\max})" />
                <p>が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                「閉じた有限の区間」と「途切れないグラフ」が揃うと、山の頂上と谷の底が必ず区間内に現れます。
                開区間 <InlineMath math="(0,1)" /> 上の <InlineMath math="1/x" /> のように端が欠けると、この保証は消えます。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    ここでは方針のみを述べる。完全な証明は、有界閉区間のコンパクト性（位相空間論）または実数の完備性（実解析）を用いる。
                </p>
                <p className="mt-2">
                    まず <InlineMath math="f([a,b])" /> が有界であることを示す。もし上に有界でなければ、
                    <InlineMath math="f(x_n) > n" /> となる点列 <InlineMath math="\{x_n\} \subset [a,b]" /> が取れる。
                    <InlineMath math="[a,b]" /> の点列は収束部分列を持つ（ボルツァーノ＝ワイエルシュトラスの定理）。
                    その極限を <InlineMath math="c" /> とすると連続性より <InlineMath math="f(x_{n_k}) \to f(c)" /> となり、無限大に発散することと矛盾する。
                    下に有界であることも同様である。
                </p>
                <p className="mt-2">
                    したがって上限 <InlineMath math="M = \sup f([a,b])" /> が存在する。
                    <InlineMath math="f(y_n) \to M" /> となる点列をとり、再び収束部分列の極限 <InlineMath math="x_{\max}" /> を取れば、連続性より <InlineMath math="f(x_{\max}) = M" />。
                    最小値も同様である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                方針に出てきた「有界閉区間の点列は収束部分列を持つ」は、ボルツァーノ＝ワイエルシュトラスの定理と呼ばれる実数の基本事実です。
                微分積分学ではこれを認めて使い、証明は実解析に譲ります。
            </p>

            <ContentBox type="example" title="Example 1.4-3">
                <p>
                    <InlineMath math="f(x) = x^3 - x" /> を <InlineMath math="[-1,1]" /> 上で考える。
                    この区間は閉かつ有界で、<InlineMath math="f" /> は多項式なので連続である。Theorem 1.4-1 より最大値・最小値は必ず存在する。
                </p>
                <p className="mt-2">
                    実際、最大値は <InlineMath math="x = -1/\sqrt{3}" /> でとる <InlineMath math="f(-1/\sqrt{3}) = 2\sqrt{3}/9" />、
                    最小値は <InlineMath math="x = 1/\sqrt{3}" /> でとる <InlineMath math="f(1/\sqrt{3}) = -2\sqrt{3}/9" /> である。
                    これらの点の見つけ方は、§2.7 で微分を使って学ぶ。
                </p>
                <p className="mt-2">
                    一方、<InlineMath math="g(x) = x" /> を開区間 <InlineMath math="(-1,1)" /> 上で考えると、値域は <InlineMath math="(-1,1)" /> であり、最大値も最小値も持たない。
                    <InlineMath math="g" /> は連続であるが、区間が閉じていないので Theorem 1.4-1 は使えない。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                開区間では、最大値・最小値を持つ場合（<InlineMath math="(-1,1)" /> 上の <InlineMath math="x^3 - x" /> は内部の点で最大・最小をとります）も、持たない場合もあります。
                閉区間なら必ず持つことを保証するのが Theorem 1.4-1 です。定理の仮定から「閉」を外すと、結論は保てません。
            </p>

            <ContentBox type="remark" title="閉じていなければ最大値は逃げられる">
                <p className="leading-relaxed">
                    <InlineMath math="f(x) = x" /> を <InlineMath math="(0,1)" /> 上で考えると、値は 1 にいくらでも近づきますが 1 には到達しません。
                    Theorem 1.4-1 の「閉区間」は、この逃げ場を塞ぐ条件です。
                    位相空間の言葉では、これはコンパクト集合上の連続関数が最大値を持つ、という定理（位相空間論）の 1 次元版です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中間値の定理</h2>

            <p className="leading-relaxed">
                閉区間上の連続関数は、両端の値のあいだにある数を必ず通過します。
                「途切れない曲線は、高さ <InlineMath math="f(a)" /> から <InlineMath math="f(b)" /> へ行く途中で、その間の高さすべてを通る」という主張です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-2 （中間値の定理）">
                <p>
                    <InlineMath math="f" /> を閉区間 <InlineMath math="[a,b]" /> 上の連続関数とし、<InlineMath math="f(a) \neq f(b)" /> とする。
                    このとき、<InlineMath math="f(a)" /> と <InlineMath math="f(b)" /> の間にある任意の値 <InlineMath math="k" /> に対して、
                    次を満たす <InlineMath math="\xi \in (a,b)" /> が少なくとも 1 つ存在する。
                </p>
                <BlockMath math="f(\xi) = k" />
            </ContentBox>

            <p className="leading-relaxed">
                とくに <InlineMath math="f(a)" /> と <InlineMath math="f(b)" /> の符号が異なれば、<InlineMath math="k = 0" /> と取ることにより根の存在が分かります。
            </p>

            <ContentBox type="proof" title="Proof">
                <p>
                    一般性を失わず <InlineMath math="f(a) < k < f(b)" /> とする。
                    集合 <InlineMath math="S = \{x \in [a,b] \mid f(x) \le k\}" /> は空でなく（<InlineMath math="a \in S" />）、上に有界である。
                    実数の完備性より上限 <InlineMath math="\xi = \sup S" /> が存在し、<InlineMath math="\xi \in [a,b]" />。
                </p>
                <p className="mt-2">
                    連続性より <InlineMath math="f(\xi) = k" /> となることを示す。
                    もし <InlineMath math="f(\xi) < k" /> なら、連続性から <InlineMath math="\xi" /> の右側でも値が <InlineMath math="k" /> 以下の点が取れ、<InlineMath math="\xi" /> が上限であることに反する。
                    もし <InlineMath math="f(\xi) > k" /> なら、<InlineMath math="\xi" /> の左側に <InlineMath math="S" /> の点が取れなくなり、やはり上限であることに反する。
                    よって <InlineMath math="f(\xi) = k" />。
                    <InlineMath math="f(a) < k < f(b)" /> より <InlineMath math="\xi" /> は端点ではありえないので <InlineMath math="\xi \in (a,b)" />。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>中間値の定理。<InlineMath math="f(a)" /> と <InlineMath math="f(b)" /> の間の値 <InlineMath math="c" /> を、連続な曲線は必ず通る（交点は複数あってもよい）。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">
                存在は保証しますが、根が何個あるか、どこにあるかの近似値までは教えません。
                具体的な数値計算には二分法など、この定理を繰り返し使うアルゴリズムを用います。
            </p>

            <ContentBox type="example" title="Example 1.4-4">
                <p>
                    方程式 <InlineMath math="x^3 - 4x + 1 = 0" /> が区間 <InlineMath math="(0,1)" /> に実数解を持つことを示す。
                </p>
                <p className="mt-2">
                    <InlineMath math="f(x) = x^3 - 4x + 1" /> とおく。多項式なので <InlineMath math="[0,1]" /> 上連続である。
                </p>
                <BlockMath math="f(0) = 1 > 0, \qquad f(1) = -2 < 0" />
                <p>
                    <InlineMath math="f(0)" /> と <InlineMath math="f(1)" /> の間に 0 があるので、Theorem 1.4-2 より
                    <InlineMath math="f(\xi) = 0" /> となる <InlineMath math="\xi \in (0,1)" /> が存在する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                根の場所は分からなくても、符号が変わる閉区間さえ見つければ存在は保証されます。
                連続性が欠けると、この議論は使えません。
            </p>

            <ContentBox type="remark" title="不連続なら飛び越えられる">
                <p className="leading-relaxed">
                    階段関数のように途中で跳びがあると、飛び越えた高さは一度も実現されません。
                    中間値の定理は連続性なしには成り立たない、というのがこの対比です。
                    逆に、中間値の性質だけでは連続性は出てきません（将来実解析で扱う、やや病的な例があります）。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                次章 §2.1 では、差分商の極限として導関数を定義します。微分可能な関数は自動的に連続になる（Theorem 2.1-1）ので、本節の連続性がその前提です。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>
                        点 <InlineMath math="a" /> での連続性は <InlineMath math="\displaystyle \lim_{x\to a} f(x) = f(a)" /> である（Definition 1.4-1）。
                    </li>
                    <li>連続関数の和・積・商（分母 <InlineMath math="\neq 0" />）・合成は再び連続である（Proposition 1.4-1）。</li>
                    <li>閉区間上の連続関数は最大値と最小値を取る（Theorem 1.4-1）。</li>
                    <li>閉区間上の連続関数は両端の値の間をすべて通る（Theorem 1.4-2）。方程式の根の存在証明に使える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
