import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExamplesOfCompleteMetricSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                完備性は解析学において強力な武器となります。
                ここでは、私たちが頻繁に利用する主要な空間が完備であることを確認し、その威力を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユークリッド空間の完備性</h2>

            <p>
                実数全体の集合 <InlineMath math="\mathbb{R}" /> の完備性は、実数の連続性公理と同値な非常に基本的な事実です。
                これが多次元のユークリッド空間にも遺伝することを確認します。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 10.2-1 (<InlineMath math="\mathbb{R}^n" /> の完備性)</span>}>
                <p>
                    ユークリッド空間 <InlineMath math="\mathbb{R}^n" /> は、通常の距離に関して完備である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(Step 1: <InlineMath math="n = 1" />) <InlineMath math="\{x_k\}" /> を <InlineMath math="\mathbb{R}" /> のコーシー列とする。Proposition 10.1-1 (2) より有界であるから、ボルツァーノ＝ワイエルシュトラスの定理により収束する部分列をもつ。Proposition 10.1-2 より、<InlineMath math="\{x_k\}" /> 自身も収束する。よって <InlineMath math="\mathbb{R}" /> は完備である。</p>
                <p className="mt-2">(Step 2: 一般の <InlineMath math="n" />) <InlineMath math="\mathbb{R}^n" /> のコーシー列 <InlineMath math="\{\mathbf{x}_k\}" />、<InlineMath math="\mathbf{x}_k = (x_{k,1}, \dots, x_{k,n})" /> をとる。各成分について</p>
                <BlockMath math="|x_{k,i} - x_{m,i}| \leq \sqrt{\sum_{j=1}^{n} (x_{k,j} - x_{m,j})^2} = d(\mathbf{x}_k, \mathbf{x}_m)" />
                <p className="mt-2">が成り立つから、各成分の列 <InlineMath math="\{x_{k,i}\}_{k}" /> は <InlineMath math="\mathbb{R}" /> のコーシー列であり、Step 1 より <InlineMath math="\displaystyle a_i = \lim_{k \to \infty} x_{k,i}" /> が存在する。<InlineMath math="\mathbf{a} = (a_1, \dots, a_n)" /> とおく。</p>
                <p className="mt-2"><InlineMath math="\varepsilon > 0" /> を任意にとる。各 <InlineMath math="i" /> について、<InlineMath math="k > N_i" /> ならば <InlineMath math="|x_{k,i} - a_i| < \varepsilon/\sqrt{n}" /> となる <InlineMath math="N_i" /> がある。<InlineMath math="\displaystyle N = \max_i N_i" /> とすると、<InlineMath math="k > N" /> のとき</p>
                <BlockMath math="d(\mathbf{x}_k, \mathbf{a})^2 = \sum_{i=1}^{n} (x_{k,i} - a_i)^2 < n \cdot \frac{\varepsilon^2}{n} = \varepsilon^2" />
                <p className="mt-2">となる。よって <InlineMath math="\mathbf{x}_k \to \mathbf{a}" /> であり、<InlineMath math="\mathbb{R}^n" /> は完備である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数空間の完備性</h2>

            <p>
                個々の点だけでなく、関数そのものを「点」とみなす関数空間においても、完備性は重要な関心事です。
                特に、関数の収束様式（一様収束か各点収束か）が完備性に直結します。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 10.2-2 (連続関数空間 <InlineMath math="C[a, b]" /> の完備性)</span>}>
                <p>有限閉区間 <InlineMath math="[a, b]" /> 上の実数値連続関数全体 <InlineMath math="C[a, b]" /> に、一様距離</p>
                <BlockMath math="d_\infty(f, g) = \max_{x \in [a, b]} |f(x) - g(x)|" />
                <p className="mt-2">を与えた距離空間は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{f_n\}" /> を <InlineMath math="C[a, b]" /> のコーシー列とする。</p>
                <p className="mt-2">各 <InlineMath math="x \in [a, b]" /> について、<InlineMath math="|f_n(x) - f_m(x)| \leq d_\infty(f_n, f_m)" /> であるから、<InlineMath math="\{f_n(x)\}" /> は <InlineMath math="\mathbb{R}" /> のコーシー列であり、Theorem 10.2-1 より収束する。その極限を <InlineMath math="f(x)" /> と定める。</p>
                <p className="mt-2"><InlineMath math="\varepsilon > 0" /> を任意にとり、<InlineMath math="n, m > N" /> ならば <InlineMath math="d_\infty(f_n, f_m) < \varepsilon" /> となる <InlineMath math="N" /> をとる。各 <InlineMath math="x" /> について</p>
                <BlockMath math="|f_n(x) - f_m(x)| < \varepsilon \quad (n, m > N)" />
                <p className="mt-2">であるから、<InlineMath math="m \to \infty" /> とすると <InlineMath math="|f_n(x) - f(x)| \leq \varepsilon" /> <InlineMath math="(n > N)" /> を得る。<InlineMath math="x" /> は任意なので、<InlineMath math="n > N" /> ならば <InlineMath math="\displaystyle \sup_x |f_n(x) - f(x)| \leq \varepsilon" /> である。すなわち <InlineMath math="f_n" /> は <InlineMath math="f" /> に一様収束する。</p>
                <p className="mt-2"><InlineMath math="f" /> が連続であることを示す。<InlineMath math="x_0 \in [a, b]" /> と <InlineMath math="\varepsilon > 0" /> をとる。上の結果より、すべての <InlineMath math="x" /> について <InlineMath math="|f_n(x) - f(x)| \leq \varepsilon/3" /> となる <InlineMath math="n" /> がある。<InlineMath math="f_n" /> は連続なので、<InlineMath math="|x - x_0| < \delta" /> ならば <InlineMath math="|f_n(x) - f_n(x_0)| < \varepsilon/3" /> となる <InlineMath math="\delta > 0" /> がある。このとき</p>
                <BlockMath math="\begin{aligned} |f(x) - f(x_0)| &\leq |f(x) - f_n(x)| \\ &\quad + |f_n(x) - f_n(x_0)| + |f_n(x_0) - f(x_0)| < \varepsilon \end{aligned}" />
                <p className="mt-2">となるから、<InlineMath math="f" /> は <InlineMath math="x_0" /> で連続である。よって <InlineMath math="f \in C[a, b]" /> であり、<InlineMath math="d_\infty(f_n, f) \leq \varepsilon" /> <InlineMath math="(n > N)" /> より <InlineMath math="f_n \to f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                次に、有限次元のユークリッド空間を無限次元に拡張した空間として、2乗和が有限な数列の空間を考えます。この空間は、量子力学や信号処理などでも基本的な役割を果たします。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 10.2-3 (数列空間 <InlineMath math="\ell^2" /> の完備性)</span>}>
                <p>2乗可和な実数列全体</p>
                <BlockMath math="\ell^2 = \left\{ a = (a_n)_{n \geq 1} \;\middle|\; \sum_{n=1}^{\infty} a_n^2 < \infty \right\}" />
                <p className="mt-2">に、距離</p>
                <BlockMath math="d(a, b) = \left( \sum_{n=1}^{\infty} (a_n - b_n)^2 \right)^{1/2}" />
                <p className="mt-2">を与えた距離空間は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{a^{(k)}\}" /> を <InlineMath math="\ell^2" /> のコーシー列とし、<InlineMath math="a^{(k)} = (a^{(k)}_n)_{n}" /> と書く。各 <InlineMath math="n" /> について <InlineMath math="|a^{(k)}_n - a^{(m)}_n| \leq d(a^{(k)}, a^{(m)})" /> であるから、<InlineMath math="\{a^{(k)}_n\}_k" /> は <InlineMath math="\mathbb{R}" /> のコーシー列であり、Theorem 10.2-1 より収束する。その極限を <InlineMath math="a_n" /> とし、<InlineMath math="a = (a_n)" /> とおく。</p>
                <p className="mt-2"><InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="k, m > N" /> ならば <InlineMath math="d(a^{(k)}, a^{(m)}) < \varepsilon" /> となる <InlineMath math="N" /> をとる。任意の <InlineMath math="M" /> について</p>
                <BlockMath math="\sum_{n=1}^{M} (a^{(k)}_n - a^{(m)}_n)^2 \leq d(a^{(k)}, a^{(m)})^2 < \varepsilon^2" />
                <p className="mt-2">である。左辺は有限和なので <InlineMath math="m \to \infty" /> とすると <InlineMath math="\displaystyle \sum_{n=1}^{M} (a^{(k)}_n - a_n)^2 \leq \varepsilon^2" /> を得る。さらに <InlineMath math="M \to \infty" /> とすると、<InlineMath math="k > N" /> ならば</p>
                <BlockMath math="\sum_{n=1}^{\infty} (a^{(k)}_n - a_n)^2 \leq \varepsilon^2" />
                <p className="mt-2">となる。</p>
                <p className="mt-2">特に <InlineMath math="a - a^{(k)} \in \ell^2" /> である。不等式 <InlineMath math="a_n^2 \leq 2(a_n - a^{(k)}_n)^2 + 2(a^{(k)}_n)^2" /> より <InlineMath math="\sum a_n^2 < \infty" /> であるから <InlineMath math="a \in \ell^2" /> であり、上の評価は <InlineMath math="d(a^{(k)}, a) \leq \varepsilon" /> <InlineMath math="(k > N)" /> を意味する。よって <InlineMath math="a^{(k)} \to a" /> であり、<InlineMath math="\ell^2" /> は完備である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一方、同じ連続関数の集合でも、距離を取り替えると完備性は失われます。完備性が距離の選び方に依存することを、次の例で確認します。
            </p>

            <ContentBox type="example" title={<span>Example 10.2-1 (完備でない距離：<InlineMath math="C[0, 1]" /> の <InlineMath math="L^1" /> 距離)</span>}>
                <p><InlineMath math="C[0, 1]" /> に距離</p>
                <BlockMath math="d_1(f, g) = \int_0^1 |f(x) - g(x)|\, dx" />
                <p className="mt-2">を与える。<InlineMath math="n \geq 2" /> に対し、<InlineMath math="f_n(x) = 0" /> <InlineMath math="(0 \leq x \leq 1/2)" />、<InlineMath math="f_n(x) = n(x - 1/2)" /> <InlineMath math="(1/2 \leq x \leq 1/2 + 1/n)" />、<InlineMath math="f_n(x) = 1" /> <InlineMath math="(1/2 + 1/n \leq x \leq 1)" /> と定める。</p>
                <p className="mt-2"><InlineMath math="n < m" /> のとき、<InlineMath math="f_n" /> と <InlineMath math="f_m" /> はともに <InlineMath math="[0, 1/2]" /> で <InlineMath math="0" />、<InlineMath math="[1/2 + 1/n, 1]" /> で <InlineMath math="1" /> であり、<InlineMath math="[1/2, 1/2 + 1/n]" /> では <InlineMath math="|f_n - f_m| \leq 1" /> である。よって <InlineMath math="d_1(f_n, f_m) \leq 1/n" /> となり、<InlineMath math="\{f_n\}" /> はコーシー列である。</p>
                <p className="mt-2">しかし、<InlineMath math="\{f_n\}" /> は収束しない。仮に <InlineMath math="g \in C[0, 1]" /> が <InlineMath math="d_1(f_n, g) \to 0" /> をみたすとする。<InlineMath math="\displaystyle \int_0^{1/2} |g| = \int_0^{1/2} |g - f_n| \leq d_1(f_n, g) \to 0" /> より <InlineMath math="\displaystyle \int_0^{1/2} |g| = 0" /> であり、<InlineMath math="g" /> は連続なので <InlineMath math="[0, 1/2]" /> 上で <InlineMath math="g = 0" /> である。また、<InlineMath math="1/2 < c < 1" /> とすると、<InlineMath math="n > 1/(c - 1/2)" /> のとき <InlineMath math="[c, 1]" /> 上で <InlineMath math="f_n = 1" /> であるから、<InlineMath math="\displaystyle \int_c^1 |g - 1| \leq d_1(f_n, g) \to 0" /> となり、<InlineMath math="[c, 1]" /> 上で <InlineMath math="g = 1" /> である。<InlineMath math="c" /> は任意なので、<InlineMath math="(1/2, 1]" /> 上で <InlineMath math="g = 1" /> である。すると <InlineMath math="g(1/2) = 0" /> かつ <InlineMath math="\displaystyle \lim_{x \to 1/2 + 0} g(x) = 1" /> となり、<InlineMath math="g" /> の連続性に反する。したがって、<InlineMath math="(C[0, 1], d_1)" /> は完備でない。</p>
            </ContentBox>


            <p>
                ここまでに現れた空間は、いずれもベクトル空間の構造と距離が結びついています。このような空間は、解析学で特別な名前で呼ばれます。
            </p>
            <ContentBox type="remark" title="バナッハ空間とヒルベルト空間">
                <p>ベクトル空間 <InlineMath math="V" /> に、距離 <InlineMath math="d(x, y) = \|x - y\|" /> を定める <b>ノルム</b> <InlineMath math="\|\cdot\|" /> が与えられたものを <b>ノルム空間（normed space）</b> といいます。<InlineMath math="\mathbb{R}^n" /> のユークリッドノルム、<InlineMath math="C[a, b]" /> の一様ノルム <InlineMath math="\|f\|_\infty = \max |f|" /> はその例です。</p>
                <p className="mt-2">完備なノルム空間を <b>バナッハ空間（Banach space）</b>、完備な内積空間（内積から定まるノルムに関するもの）を <b>ヒルベルト空間（Hilbert space）</b> といいます。<InlineMath math="\mathbb{R}^n" /> と <InlineMath math="\ell^2" /> はヒルベルト空間、<InlineMath math="C[a, b]" /> はバナッハ空間です。これらは現代解析学の主役であり、距離空間における完備性の議論がその土台となっています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「完備な距離空間の例」について見てきました。最後に、要点をまとめておきます。次の §10.3 では「完備化の構成」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>有限次元</strong>： <InlineMath math="\mathbb{R}^n" /> は常に完備。成分ごとの収束に帰着できる。</li>
                    <li><strong>無限次元</strong>： 関数空間 <InlineMath math="C[a, b]" /> なども適切な距離（一様距離）のもとで完備。</li>
                    <li><strong>数学的意義</strong>： 完備性は、近似計算や極限操作の結果が「同じ世界」に留まることを保証する。</li>
                    <li>完備でない距離：同じ関数空間でも、<InlineMath math="d_1" /> のような別の距離では完備性が失われる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
