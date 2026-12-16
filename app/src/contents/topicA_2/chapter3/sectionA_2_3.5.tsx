import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MobiusInversion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">関数 <InlineMath math="g" /> から、「<InlineMath math="x" /> 以下のすべての <InlineMath math="y" /> について <InlineMath math="g(y)" /> を足す」ことで新しい関数 <InlineMath math="f" /> を作ったとします。<InlineMath math="f" /> だけが分かっているとき、もとの <InlineMath math="g" /> を取り戻せるでしょうか。数列の部分和から元の数列を取り戻すには差をとればよいのですが、一般の半順序集合ではどうすればよいでしょうか。</p>

            <p className="leading-relaxed">答えを与えるのがメビウス反転公式です。前の節で示した <InlineMath math="\mu * \zeta = \zeta * \mu = \delta" /> を、関数の言葉に翻訳したものにほかなりません。この節ではまず一般形を証明し、次に約数の半順序集合に当てはめて、整数論で古くから知られたメビウス関数と反転公式を導きます。応用として、オイラーの <InlineMath math="\phi" /> 関数の公式をもう一度得ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">メビウス反転公式</h2>

            <p className="leading-relaxed">和が有限であるために、<InlineMath math="x" /> 以下の元が有限個しかないことを仮定します。自然数の大小や、正の整数の約数、有限集合の部分集合などは、この仮定をみたします。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (メビウス反転公式（下向きの和）)">
                <p>半順序集合 <InlineMath math="P" /> で、各 <InlineMath math="x" /> について <InlineMath math="\{y \mid y \le x\}" /> が有限集合であるとする。関数 <InlineMath math="f, g \colon P \to \mathbb{R}" /> について、次の2条件は同値である。</p>
                <BlockMath math="\text{(a)}\quad f(x) = \sum_{y \le x}g(y) \quad (\text{すべての } x)" />
                <BlockMath math="\text{(b)}\quad g(x) = \sum_{y \le x}\mu(y, x)\,f(y) \quad (\text{すべての } x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(a) を仮定し、(b) の右辺に代入して和の順序を入れ替える（和はすべて有限である）。</p>
                <BlockMath math="\begin{aligned} &\sum_{y \le x}\mu(y, x)\sum_{z \le y}g(z) \\ &= \sum_{z \le x}g(z)\sum_{z \le y \le x}\zeta(z,y)\mu(y, x) \\ &= \sum_{z \le x}g(z)\,(\zeta * \mu)(z, x) = g(x) \end{aligned}" />
                <p>最後は Theorem 3.4-1 の <InlineMath math="\zeta * \mu = \delta" /> による。逆に (b) を仮定すると、同様に次を得る。</p>
                <BlockMath math="\begin{aligned} \sum_{y \le x}g(y) &= \sum_{z \le x}f(z)\sum_{z \le y \le x}\mu(z, y)\zeta(y,x) \\ &= \sum_{z \le x}f(z)\,(\mu * \zeta)(z, x) = f(x) \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">包除原理のように、「<InlineMath math="x" /> 以上の元について足す」形の和もよく現れます。その場合は、メビウス関数の引数の順序が入れ替わります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (メビウス反転公式（上向きの和）)">
                <p>半順序集合 <InlineMath math="P" /> で、各 <InlineMath math="x" /> について <InlineMath math="\{y \mid y \ge x\}" /> が有限集合であるとする。関数 <InlineMath math="f, g \colon P \to \mathbb{R}" /> について、次の2条件は同値である。</p>
                <BlockMath math="\text{(a)}\quad f(x) = \sum_{y \ge x}g(y) \quad (\text{すべての } x)" />
                <BlockMath math="\text{(b)}\quad g(x) = \sum_{y \ge x}\mu(x, y)\,f(y) \quad (\text{すべての } x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(a) を仮定すると、和の順序を入れ替えて次を得る。</p>
                <BlockMath math="\begin{aligned} \sum_{y \ge x}\mu(x, y)\sum_{z \ge y}g(z) &= \sum_{z \ge x}g(z)\sum_{x \le y \le z}\mu(x, y) \\ &= \sum_{z \ge x}g(z)\,(\mu * \zeta)(x, z) = g(x) \end{aligned}" />
                <p>逆に (b) を仮定すると、<InlineMath math="\displaystyle \sum_{y \ge x}g(y) = \sum_{z \ge x}f(z)\,(\zeta * \mu)(x, z) = f(x)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な半順序集合である鎖で、反転公式が何を言っているかを見ます。</p>

            <ContentBox type="example" title="Example 3.5-1 (鎖での反転は差分)">
                <p><InlineMath math="P = \{0, 1, 2, \ldots\}" /> を通常の大小で順序づける。Example 3.4-1 (1) より、<InlineMath math="\mu(n-1, n) = -1" />、<InlineMath math="\mu(n, n) = 1" /> で、他の <InlineMath math="\mu(m, n)" /> は <InlineMath math="0" /> である。よって <InlineMath math="f(n) = g(0) + g(1) + \cdots + g(n)" /> ならば、Theorem 3.5-1 より次が成り立つ（<InlineMath math="f(-1) = 0" /> とする）。</p>
                <BlockMath math="g(n) = f(n) - f(n-1)" />
                <p>部分和から元の数列を差で取り戻すという、よく知られた事実である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整数論のメビウス関数との対応</h2>

            <p className="leading-relaxed">メビウス関数という名前は、もともと整数論の関数につけられたものです。19世紀にメビウスは、約数についての和を逆に解くために、次の関数を導入しました。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (整数論のメビウス関数)">
                <p>正の整数 <InlineMath math="n" /> に対して、<InlineMath math="\mu(n)" /> を次で定める。</p>
                <BlockMath math="\mu(n) = \begin{cases} 1 & (n = 1) \\ (-1)^r & (n \text{ が相異なる } r \text{ 個の素数の積}) \\ 0 & (n \text{ がある素数の2乗で割り切れる}) \end{cases}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.5-2 (<InlineMath math="\mu(1), \ldots, \mu(12)" />)</span>}>
                <p><InlineMath math="n = 1, 2, \ldots, 12" /> に対する値は次のとおりである。</p>
                <BlockMath math="1, -1, -1, 0, -1, 1, -1, 0, 0, 1, -1, 0" />
                <p>たとえば <InlineMath math="6 = 2 \cdot 3" /> で <InlineMath math="\mu(6) = 1" />、<InlineMath math="12 = 2^2 \cdot 3" /> で <InlineMath math="\mu(12) = 0" /> である。これらは Example 3.4-1 (2) の <InlineMath math="\mu(1, d)" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この一致がいつも成り立つことを示します。鍵になるのは、<InlineMath math="\mu(n)" /> を約数について足すと、ほとんど打ち消し合うという性質です。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (約数についての和)">
                <p>正の整数 <InlineMath math="n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\sum_{d \mid n}\mu(d) = \begin{cases} 1 & (n = 1) \\ 0 & (n \ge 2) \end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 1" /> では明らかである。<InlineMath math="n \ge 2" /> の相異なる素因数を <InlineMath math="p_1, \ldots, p_r" />（<InlineMath math="r \ge 1" />）とする。<InlineMath math="\mu(d) \ne 0" /> となる約数 <InlineMath math="d" /> は、素因数の部分集合 <InlineMath math="S \subset [r]" /> について <InlineMath math="\displaystyle d = \prod_{i \in S}p_i" /> の形のものだけで、そのとき <InlineMath math="\mu(d) = (-1)^{|S|}" /> である。Lemma 1.1-1 より、次を得る。</p>
                <BlockMath math="\sum_{d \mid n}\mu(d) = \sum_{S \subset [r]}(-1)^{|S|} = 0" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、半順序集合のメビウス関数と整数論のメビウス関数を結びつけられます。ここで使うのは、メビウス関数の値が区間の形だけで決まるという事実です。定義の漸化式は区間 <InlineMath math="[x, y]" /> の元しか使わないので、順序を保つ全単射で写り合う2つの区間では、端点でのメビウス関数の値が等しくなります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-3 (整除による半順序集合のメビウス関数)">
                <p>正の整数全体を整除関係 <InlineMath math="d \mid n" /> で順序づけた半順序集合を <InlineMath math="D" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="d \mid n" /> のとき、<InlineMath math="D" /> のメビウス関数について次が成り立つ。</p>
                <BlockMath math="\mu_D(d, n) = \mu(n/d)" />
                <p>(2) 関数 <InlineMath math="f, g" /> について、すべての <InlineMath math="n" /> で <InlineMath math="\displaystyle f(n) = \sum_{d \mid n}g(d)" /> が成り立つことと、すべての <InlineMath math="n" /> で次が成り立つことは同値である（古典的なメビウス反転公式）。</p>
                <BlockMath math="g(n) = \sum_{d \mid n}\mu(n/d)\,f(d)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="e \mapsto e/d" /> は、区間 <InlineMath math="[d, n]" /> から区間 <InlineMath math="[1, n/d]" /> への全単射で、<InlineMath math="e \mid e'" /> と <InlineMath math="e/d \mid e'/d" /> は同値なので、順序を保つ。よって <InlineMath math="\mu_D(d, n) = \mu_D(1, n/d)" /> である。</p>
                <p className="mt-2">あとは <InlineMath math="\mu_D(1, m) = \mu(m)" /> を <InlineMath math="m" /> に関する帰納法で示せばよい。<InlineMath math="m = 1" /> では両辺とも <InlineMath math="1" /> である。<InlineMath math="m \ge 2" /> で、<InlineMath math="m" /> の真の約数 <InlineMath math="e" /> について成り立つとすると、Definition 3.4-1 と Proposition 3.5-1 より次を得る。</p>
                <BlockMath math="\mu_D(1, m) = -\sum_{e \mid m,\ e \ne m}\mu(e) = -\bigl(0 - \mu(m)\bigr) = \mu(m)" />
                <p>(2) <InlineMath math="D" /> では <InlineMath math="\{d \mid d \le n\}" /> は <InlineMath math="n" /> の約数の全体で有限なので、Theorem 3.5-1 と (1) から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">古典的なメビウス反転公式を使うには、約数について足した形の関係が必要です。オイラーの <InlineMath math="\phi" /> 関数には、ガウスが示した次の関係があります。</p>

            <ContentBox type="proposition" title="Proposition 3.5-2 (ガウスの等式)">
                <p>正の整数 <InlineMath math="n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\sum_{d \mid n}\phi(d) = n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k \in [n]" /> を、<InlineMath math="g = \gcd(k, n)" /> で分類する。<InlineMath math="g" /> は <InlineMath math="n" /> の約数である。<InlineMath math="\gcd(k, n) = g" /> となるのは、<InlineMath math="k = gk'" /> と書いたとき <InlineMath math="1 \le k' \le n/g" /> かつ <InlineMath math="\gcd(k', n/g) = 1" /> となるときで、そのような <InlineMath math="k" /> は <InlineMath math="\phi(n/g)" /> 個ある。和の法則より <InlineMath math="\displaystyle n = \sum_{g \mid n}\phi(n/g)" /> で、<InlineMath math="d = n/g" /> とおけば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ガウスの等式は、約数について足した形の関係です。これにメビウス反転公式を使うと、<InlineMath math="\phi" /> の公式が出てきます。</p>

            <ContentBox type="example" title={<span>Example 3.5-3 (<InlineMath math="\phi" /> の公式を反転で導く)</span>}>
                <p>Proposition 3.5-2 は <InlineMath math="f(n) = n" />、<InlineMath math="g = \phi" /> とした (2) の関係なので、Theorem 3.5-3 より <InlineMath math="\displaystyle \phi(n) = \sum_{d \mid n}\mu(n/d)\,d" /> である。<InlineMath math="n = 12" /> では、約数 <InlineMath math="d = 1, 2, 3, 4, 6, 12" /> に対する <InlineMath math="\mu(12/d)" /> が <InlineMath math="0, 1, 0, -1, -1, 1" /> なので、次のようになる。</p>
                <BlockMath math="\phi(12) = 2 - 4 - 6 + 12 = 4" />
                <p>これは Example 3.2-3 の値と一致する。一般の <InlineMath math="n" /> でも、和を素因数ごとにまとめると Theorem 3.2-2 の公式 <InlineMath math="\displaystyle n\prod(1 - 1/p)" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">整数論のメビウス関数とメビウス反転公式は、解析的な数論とも深く結びついています。</p>

            <ContentBox type="remark" title="リーマンのゼータ関数との関係">
                <p><InlineMath math="s > 1" /> に対して <InlineMath math="\displaystyle \zeta(s) = \sum_{n \ge 1}n^{-s}" /> をリーマンのゼータ関数といいます。2つの級数 <InlineMath math="\displaystyle \sum a_n n^{-s}" /> と <InlineMath math="\displaystyle \sum b_n n^{-s}" /> を掛けると、<InlineMath math="n^{-s}" /> の係数は <InlineMath math="\displaystyle \sum_{d \mid n}a_d b_{n/d}" /> になります。これは約数の半順序集合での畳み込みとほぼ同じ形です。このため Proposition 3.5-1 は <InlineMath math="\displaystyle \zeta(s)\sum_n \mu(n)n^{-s} = 1" /> と言い換えられます。半順序集合のゼータ関数・メビウス関数という名前は、この類似から来ています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、メビウス反転公式を上向きと下向きの和について証明し、約数の半順序集合では古典的なメビウス関数が現れることを示しました。次の節では、部分集合や集合の分割の半順序集合でもメビウス関数を計算し、包除原理がメビウス反転の特別な場合であることを確かめます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\displaystyle f(x) = \sum_{y \le x}g(y)" /> と <InlineMath math="\displaystyle g(x) = \sum_{y \le x}\mu(y,x)f(y)" /> は同値である（上向きの和でも同様）</li>
                    <li>鎖でのメビウス反転は、部分和から差をとる操作である</li>
                    <li>整除による半順序集合では <InlineMath math="\mu_D(d, n) = \mu(n/d)" /> で、整数論のメビウス関数が現れる</li>
                    <li><InlineMath math="\displaystyle \sum_{d \mid n}\phi(d) = n" /> を反転すると、<InlineMath math="\phi" /> の公式が得られる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
