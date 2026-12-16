import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MonotoneConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ルベーグ積分の最大の利点は、極限と積分の順序交換が簡単な条件で正当化できることです。その最初の結果が単調収束定理です。この定理から、§3.2 では示せなかった積分の加法性や、級数の項別積分が導かれます。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調収束定理</h2>

            <p className="leading-relaxed">
                非負値可測関数の増大列であれば、極限と積分は無条件に交換できます。一様収束も、積分の有限性も必要ありません。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (単調収束定理)">
                <p><InlineMath math="f_n: X \to [0, \infty]" /> を可測関数の列とし、<InlineMath math="0 \le f_1 \le f_2 \le \cdots" />、各点で <InlineMath math="f_n \to f" /> とする。このとき</p>
                <BlockMath math="\lim_{n \to \infty} \int_X f_n \, d\mu = \int_X f \, d\mu" />
                <p>が成り立つ。この定理を<b>単調収束定理（monotone convergence theorem、MCT）</b>、または<b>ベッポ・レヴィの定理</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle f = \sup_n f_n" /> は可測である（Theorem 2.2-1）。<InlineMath math="f_n \le f_{n+1} \le f" /> と Proposition 3.2-1 (1) より、<InlineMath math="\int f_n" /> は増加し、極限 <InlineMath math="L = \lim \int f_n" /> は <InlineMath math="L \le \int f" /> を満たす。</p>
                <p>逆向きの不等式を示す。単関数 <InlineMath math="s" /> を <InlineMath math="0 \le s \le f" /> を満たすものとし、<InlineMath math="0 < c < 1" /> を固定して</p>
                <BlockMath math="E_n = \{f_n \ge cs\}" />
                <p>とおく。<InlineMath math="E_n" /> は可測で、<InlineMath math="f_n" /> が増加するので <InlineMath math="E_1 \subset E_2 \subset \cdots" /> である。<InlineMath math="\displaystyle \bigcup_n E_n = X" /> を示す。<InlineMath math="s(x) = 0" /> ならば <InlineMath math="x \in E_1" /> である。<InlineMath math="s(x) > 0" /> ならば <InlineMath math="cs(x) < s(x) \le f(x)" /> なので、十分大きい <InlineMath math="n" /> で <InlineMath math="f_n(x) > cs(x)" />、すなわち <InlineMath math="x \in E_n" /> である。</p>
                <p><InlineMath math="f_n \ge f_n \mathbf{1}_{E_n} \ge cs \mathbf{1}_{E_n}" /> と Proposition 3.2-1、Proposition 3.1-1 より</p>
                <BlockMath math="\int f_n \, d\mu \ge c \int_{E_n} s \, d\mu = c \, \nu(E_n)" />
                <p>である。ここで <InlineMath math="\displaystyle \nu(E) = \int_E s \, d\mu" /> は測度である（Proposition 3.1-2）。測度の下からの連続性（Theorem 1.2-1 (1)）より <InlineMath math="\nu(E_n) \to \nu(X) = \int s" /> なので、<InlineMath math="L \ge c \int s" /> である。<InlineMath math="c \to 1" /> として <InlineMath math="L \ge \int s" /> を得る。<InlineMath math="s" /> について上限をとれば、Definition 3.2-1 より <InlineMath math="L \ge \int f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                単調収束定理を使うと、非有界な区間上の積分を、有界区間上のリーマン積分の極限として計算できます。
            </p>

            <ContentBox type="example" title="Example 3.3-1 (単調収束の計算)">
                <p><InlineMath math="f_n(x) = \mathbf{1}_{[0, n]}(x) e^{-x}" /> は非負値可測関数の増大列で、各点で <InlineMath math="f(x) = e^{-x} \mathbf{1}_{[0, \infty)}(x)" /> に収束する。Theorem 3.2-1 より</p>
                <BlockMath math="\int f_n \, d\lambda = \int_0^n e^{-x} \, dx = 1 - e^{-n}" />
                <p>なので、単調収束定理より</p>
                <BlockMath math="\int_{[0, \infty)} e^{-x} \, d\lambda = \lim_{n \to \infty} (1 - e^{-n}) = 1" />
                <p>である。同じ議論により、非負値関数については、広義リーマン積分の値がそのままルベーグ積分の値になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (単調性が必要な例)">
                <p><InlineMath math="f_n = \mathbf{1}_{[n, n + 1]}" /> は各点で <InlineMath math="0" /> に収束するが、<InlineMath math="\int f_n \, d\lambda = 1" /> はすべての <InlineMath math="n" /> で成り立つ。極限関数の積分は <InlineMath math="0" /> なので、</p>
                <BlockMath math="\lim_{n \to \infty} \int f_n \, d\lambda = 1 \neq 0 = \int \lim_{n \to \infty} f_n \, d\lambda" />
                <p>である。この列は増大列でないので、単調収束定理は適用できない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分の加法性と項別積分</h2>

            <p className="leading-relaxed">
                単調収束定理と単関数近似（Theorem 2.3-1）を組み合わせると、単関数で成り立つ性質を非負値可測関数に移すことができます。まず加法性です。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (積分の加法性)">
                <p><InlineMath math="f, g: X \to [0, \infty]" /> を可測関数、<InlineMath math="a, b \ge 0" /> とすると、次が成り立つ。</p>
                <BlockMath math="\int (af + bg) \, d\mu = a \int f \, d\mu + b \int g \, d\mu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.3-1 より、非負値単関数の増大列 <InlineMath math="s_n \uparrow f" />、<InlineMath math="t_n \uparrow g" /> がとれる。<InlineMath math="as_n + bt_n" /> は非負値単関数の増大列で、<InlineMath math="af + bg" /> に各点で収束する。Proposition 3.1-1 より</p>
                <BlockMath math="\int (as_n + bt_n) = a \int s_n + b \int t_n" />
                <p>であり、両辺の3つの積分に単調収束定理を適用して <InlineMath math="n \to \infty" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                加法性と測度の対称性を組み合わせると、原始関数を使わずに積分を求められることがあります。
            </p>

            <ContentBox type="example" title="Example 3.3-3 (加法性による計算)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="\displaystyle I = \int_{[0, 1]} x \, d\lambda" />、<InlineMath math="\displaystyle J = \int_{[0, 1]} (1 - x) \, d\lambda" /> とおく。</p>
                <p>(1) 加法性（Corollary 3.3-1）より <InlineMath math="\displaystyle I + J = \int_{[0, 1]} 1 \, d\lambda = 1" /> である。</p>
                <p>(2) 鏡映 <InlineMath math="r(x) = 1 - x" /> について、<InlineMath math="A \subset [0, 1]" /> ならば <InlineMath math="r(A) = -A + 1" /> であり、Proposition 1.4-2 より <InlineMath math="\lambda(r(A)) = \lambda(A)" /> である。非負値単関数 <InlineMath math="s = \sum a_i \mathbf{1}_{A_i}" /> について <InlineMath math="s \circ r = \sum a_i \mathbf{1}_{r(A_i)}" /> なので <InlineMath math="\int s \circ r = \int s" /> である。<InlineMath math="s_n \uparrow x" /> を単関数近似とすると <InlineMath math="s_n \circ r \uparrow 1 - x" /> なので、単調収束定理より <InlineMath math="J = I" /> である。</p>
                <p>よって <InlineMath math="2I = 1" />、すなわち <InlineMath math="\displaystyle \int_{[0, 1]} x \, d\lambda = 1/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                加法性を無限和に拡張したものが項別積分です。非負値関数であれば、無条件に和と積分を交換できます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-2 (項別積分)">
                <p><InlineMath math="g_n: X \to [0, \infty]" /> を可測関数の列とすると、次が成り立つ。</p>
                <BlockMath math="\int \sum_{n=1}^\infty g_n \, d\mu = \sum_{n=1}^\infty \int g_n \, d\mu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分和 <InlineMath math="\displaystyle S_N = \sum_{n=1}^N g_n" /> は非負値可測関数の増大列で、<InlineMath math="\displaystyle \sum_{n=1}^\infty g_n" /> に各点で収束する。Corollary 3.3-1 より <InlineMath math="\displaystyle \int S_N = \sum_{n=1}^N \int g_n" /> であり、単調収束定理で <InlineMath math="N \to \infty" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                項別積分を使うと、積分の値を級数の和として求めることができます。
            </p>

            <ContentBox type="example" title="Example 3.3-4 (級数の項別積分)">
                <p><InlineMath math="0 < x < 1" /> では <InlineMath math="\displaystyle \frac{1}{1 - x} = \sum_{n \ge 0} x^n" /> なので、</p>
                <BlockMath math="\frac{-\log x}{1 - x} = \sum_{n=0}^\infty x^n (-\log x)" />
                <p>であり、各項は <InlineMath math="(0, 1)" /> 上で非負である。各項の積分は、単調収束定理で <InlineMath math="[1/k, 1]" /> 上の積分の極限として求められる。部分積分により</p>
                <BlockMath math="\begin{aligned} &\int_{1/k}^1 x^n (-\log x) \, dx \\ &\quad = \Bigl[-\frac{x^{n+1} \log x}{n + 1}\Bigr]_{1/k}^1 + \int_{1/k}^1 \frac{x^n}{n + 1} \, dx \end{aligned}" />
                <p>であり、<InlineMath math="k \to \infty" /> で第1項は <InlineMath math="0" />、第2項は <InlineMath math="1/(n + 1)^2" /> に収束する。Corollary 3.3-2 より</p>
                <BlockMath math="\int_0^1 \frac{-\log x}{1 - x} \, dx = \sum_{n=0}^\infty \frac{1}{(n + 1)^2} = \frac{\pi^2}{6}" />
                <p>である（最後の等式はバーゼル問題の答えとして知られている）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                §3.1 で、単関数を「密度」とする測度を作りました。単調収束定理を使うと、これを一般の非負値可測関数に拡張できます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-3 (密度をもつ測度)">
                <p><InlineMath math="f: X \to [0, \infty]" /> を可測関数とし、<InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" />（<InlineMath math="E \in \mathcal{A}" />）とおく。このとき <InlineMath math="\nu" /> は測度であり、任意の可測関数 <InlineMath math="g: X \to [0, \infty]" /> について次が成り立つ。</p>
                <BlockMath math="\int g \, d\nu = \int g f \, d\mu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>測度であること</b>：<InlineMath math="\nu(\emptyset) = 0" /> である。<InlineMath math="\displaystyle E = \bigcup_n E_n" />（互いに素）ならば <InlineMath math="\displaystyle f \mathbf{1}_E = \sum_n f \mathbf{1}_{E_n}" /> なので、Corollary 3.3-2 より <InlineMath math="\displaystyle \nu(E) = \sum_n \nu(E_n)" /> である。</p>
                <p><b>積分の等式</b>：<InlineMath math="g = \mathbf{1}_E" /> のときは <InlineMath math="\nu" /> の定義そのものである。<InlineMath math="g" /> が非負値単関数のときは、両辺がともに <InlineMath math="g" /> について線形なので成り立つ（左辺は Proposition 3.1-1、右辺は Corollary 3.3-1）。一般の <InlineMath math="g" /> については、単関数 <InlineMath math="s_n \uparrow g" /> をとると <InlineMath math="s_n f \uparrow gf" /> なので、両辺に単調収束定理を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                確率論で最もよく使われる連続分布の1つが、この形の測度です。
            </p>

            <ContentBox type="example" title="Example 3.3-5 (指数分布)">
                <p><InlineMath math="f(x) = e^{-x} \mathbf{1}_{[0, \infty)}(x)" /> を密度とする測度 <InlineMath math="\displaystyle \nu(E) = \int_E f \, d\lambda" /> を考える。Example 3.3-1 より <InlineMath math="\nu(\mathbb{R}) = 1" /> なので、<InlineMath math="\nu" /> は確率測度である。</p>
                <BlockMath math="\nu([0, 1]) = \int_0^1 e^{-x} \, dx = 1 - e^{-1}" />
                <p>である。また Corollary 3.3-3 で <InlineMath math="g(x) = x \mathbf{1}_{[0, \infty)}" /> とすると、単調収束定理と部分積分により</p>
                <BlockMath math="\int x \, d\nu = \lim_{n \to \infty} \int_0^n x e^{-x} \, dx = \lim_{n \to \infty} \bigl(1 - (n + 1)e^{-n}\bigr) = 1" />
                <p>である。これは指数分布の平均が <InlineMath math="1" /> であることを表す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単調収束定理は、リーマン積分にはない強力な道具です。
            </p>

            <ContentBox type="remark" title="リーマン積分に対する本質的な強み">
                <p>リーマン積分で極限と積分を交換するには、通常は一様収束を仮定する必要がありました。単調収束定理は、非負性と単調性だけで交換を保証します。積分の値が <InlineMath math="\infty" /> でもかまいません。さらに、リーマン積分可能な関数の増大列の極限がリーマン積分可能でない場合（有理数を1つずつ加えた特性関数の列がディリクレ関数に近づく場合など）も、ルベーグ積分では極限の積分が自然に定まります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「単調収束定理（MCT）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「ファトゥの補題」を扱います。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非負値可測関数の増大列では、極限と積分を交換できる（単調収束定理）。</li>
                    <li>単調収束定理と単関数近似から、非負値関数の積分の加法性が従う。</li>
                    <li>非負値関数の級数は、無条件に項別積分できる。</li>
                    <li>非負値可測関数 <InlineMath math="f" /> を密度とする測度 <InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" /> について、<InlineMath math="\int g \, d\nu = \int gf \, d\mu" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
