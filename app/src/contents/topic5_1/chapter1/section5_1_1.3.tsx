import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HausdorffYoungInequality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、端の評価から途中の評価を導く、リース＝トーリンの補間定理を証明しました。フーリエ変換には、<InlineMath math="L^1 \to L^\infty" /> と <InlineMath math="L^2 \to L^2" /> の 2 つの端の評価があります。この節では、これを補間して、<InlineMath math="1 < p < 2" /> の <InlineMath math="L^p" /> 関数の変換が <InlineMath math="L^{p'}" />（<InlineMath math="p'" /> は共役指数）に入るという、ハウスドルフ＝ヤングの不等式を証明します。</p>

            <p className="leading-relaxed">同じ方法は、畳み込みにも使えます。端の評価として、ミンコフスキーの不等式とヘルダーの不等式を使うと、畳み込みの <InlineMath math="L^p" /> ノルムの評価である、ヤングの不等式が出ます。最後に、この不等式が <InlineMath math="p > 2" /> では成り立たないこと、指数が <InlineMath math="p'" /> に決まることを確かめて、結果の限界を見ます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^p" /> 関数のフーリエ変換</h2>

            <p className="leading-relaxed">まず、<InlineMath math="1 \le p \le 2" /> の <InlineMath math="L^p" /> 関数が、Definition 1.1-1 の <InlineMath math="L^1 + L^2" /> に入ること、すなわち変換が定まることを確かめます。</p>

            <ContentBox type="lemma" title={<span>Lemma 1.3-1 (<InlineMath math="L^p" /> と <InlineMath math="L^1 + L^2" />)</span>}>
                <p><InlineMath math="1 \le p \le 2" /> ならば、<InlineMath math="L^p(\mathbb{R}^n) \subset L^1(\mathbb{R}^n) + L^2(\mathbb{R}^n)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \in L^p" /> に対して、<InlineMath math="f = f \mathbf{1}_{\{|f| > 1\}} + f \mathbf{1}_{\{|f| \le 1\}}" /> と分ける。<InlineMath math="|f| > 1" /> では <InlineMath math="|f| \le |f|^p" />（<InlineMath math="p \ge 1" />）なので、第 1 項の <InlineMath math="L^1" /> ノルムは <InlineMath math="\|f\|_p^p" /> 以下である。<InlineMath math="|f| \le 1" /> では <InlineMath math="|f|^2 \le |f|^p" />（<InlineMath math="p \le 2" />）なので、第 2 項の <InlineMath math="L^2" /> ノルムの 2 乗は <InlineMath math="\|f\|_p^p" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、この包含が真であることを確かめます。</p>

            <ContentBox type="example" title={<span>Example 1.3-1 (<InlineMath math="L^p" /> に入らない <InlineMath math="L^1 + L^2" /> の関数)</span>}>
                <p><InlineMath math="n = 1" />、<InlineMath math="f(x) = |x|^{-3/4}" /> とする。<InlineMath math="|x| < 1" /> の部分は <InlineMath math="\displaystyle \int_{-1}^{1} |x|^{-3/4}\, dx = 8" /> で、<InlineMath math="L^1" /> に属する。<InlineMath math="|x| \ge 1" /> の部分は <InlineMath math="\displaystyle \int_{|x| \ge 1} |x|^{-3/2}\, dx = 4" /> で、<InlineMath math="L^2" /> に属する。よって <InlineMath math="f \in L^1 + L^2" /> である。一方、<InlineMath math="\displaystyle \int |x|^{-3p/4}\, dx" /> は、<InlineMath math="p \ge 4/3" /> なら原点で、<InlineMath math="p \le 4/3" /> なら無限遠で発散するので、<InlineMath math="f" /> はどの <InlineMath math="L^p" /> にも属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 1.3-1 のように、<InlineMath math="L^1 + L^2" /> は、<InlineMath math="1 \le p \le 2" /> の <InlineMath math="L^p" /> をすべて合わせたものより広い空間です。それでも、<InlineMath math="L^p" /> の関数には、変換の大きさについての、より鋭い評価が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (ハウスドルフ＝ヤングの不等式)">
                <p><InlineMath math="1 \le p \le 2" /> とし、<InlineMath math="p' = p/(p-1)" /> を共役指数とする。<InlineMath math="f \in L^p(\mathbb{R}^n)" /> ならば、<InlineMath math="\hat{f} \in L^{p'}(\mathbb{R}^n)" /> であり、次が成り立つ。</p>
                <BlockMath math="\|\hat{f}\|_{p'} \le (2\pi)^{n/p'}\, \|f\|_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = 1" />（<InlineMath math="p' = \infty" />）は、<InlineMath math="|\hat{f}| \le \|f\|_1" /> である。<InlineMath math="p = 2" /> は、プランシュレルの等式 <InlineMath math="\|\hat{f}\|_2 = (2\pi)^{n/2} \|f\|_2" /> である。<InlineMath math="1 < p < 2" /> とする。</p>
                <p className="mt-2">作用素 <InlineMath math="T" /> を、単関数 <InlineMath math="f" /> に対する <InlineMath math="Tf = \hat{f}" /> とする（単関数は <InlineMath math="L^1 \cap L^2" /> に属するので、積分で定まる）。<InlineMath math="p_0 = 1" />、<InlineMath math="q_0 = \infty" /> で <InlineMath math="M_0 = 1" />、<InlineMath math="p_1 = q_1 = 2" /> で <InlineMath math="M_1 = (2\pi)^{n/2}" /> である。<InlineMath math="\theta = 2/p' = 2(1 - 1/p)" /> とおくと、<InlineMath math="0 < \theta < 1" /> で、次が成り立つ。</p>
                <BlockMath math="\frac{1}{p} = \frac{1 - \theta}{1} + \frac{\theta}{2}, \qquad \frac{1}{q} = \frac{1 - \theta}{\infty} + \frac{\theta}{2} = \frac{1}{p'}" />
                <p className="mt-2">Theorem 1.2-1 により、単関数 <InlineMath math="f" /> について <InlineMath math="\|\hat{f}\|_{p'} \le M_0^{1-\theta} M_1^{\theta} \|f\|_p = (2\pi)^{n\theta/2} \|f\|_p = (2\pi)^{n/p'} \|f\|_p" /> である。</p>
                <p className="mt-2">一般の <InlineMath math="f \in L^p" /> に対しては、単関数 <InlineMath math="f_k \to f" />（<InlineMath math="L^p" /> で）をとる。<InlineMath math="\hat{f_k}" /> は <InlineMath math="L^{p'}" /> のコーシー列で、ある <InlineMath math="G \in L^{p'}" /> に収束し、<InlineMath math="\|G\|_{p'} \le (2\pi)^{n/p'} \|f\|_p" /> である。一方、Lemma 1.3-1 の分解により、<InlineMath math="f_k \to f" /> は <InlineMath math="L^1 + L^2" /> の意味でも成り立つ。よって <InlineMath math="\hat{f_k} \to \hat{f}" /> は <InlineMath math="L^\infty + L^2" /> の意味で成り立つ。2 つの収束から、部分列がほとんどすべての点で収束するので、<InlineMath math="G = \hat{f}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不等式の数値を、ガウス関数で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-2 (ガウス関数での確認)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f(x) = e^{-x^2/2}" />、<InlineMath math="p = 4/3" />（<InlineMath math="p' = 4" />）とする。<InlineMath math="\hat{f}(\xi) = \sqrt{2\pi}\, e^{-\xi^2/2}" /> なので、次のように計算できる。</p>
                <BlockMath math="\begin{aligned} \|\hat{f}\|_4 &= \sqrt{2\pi} \left( \int e^{-2\xi^2} d\xi \right)^{1/4} \\ &= \sqrt{2\pi}\, (\pi/2)^{1/8} \approx 2.652 \end{aligned}" />
                <p>一方、<InlineMath math="\|f\|_{4/3} = (3\pi/2)^{3/8}" /> で、Theorem 1.3-1 の右辺は <InlineMath math="(2\pi)^{1/4} (3\pi/2)^{3/8} \approx 2.831" /> である。不等式は成り立つが、等号ではない。補間で得られる定数は、ガウス関数でも最良でないことが、この例からわかる。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、同じ補間の方法を、畳み込みに適用します。端の評価が、フビニの定理とヘルダーの不等式だけで得られる点が、フーリエ変換との違いです。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤングの畳み込み不等式</h2>

            <ContentBox type="theorem" title="Theorem 1.3-2 (ヤングの畳み込み不等式)">
                <p><InlineMath math="1 \le p, q, r \le \infty" /> が次を満たすとする。</p>
                <BlockMath math="\frac{1}{p} + \frac{1}{q} = 1 + \frac{1}{r}" />
                <p><InlineMath math="f \in L^p(\mathbb{R}^n)" />、<InlineMath math="g \in L^q(\mathbb{R}^n)" /> ならば、<InlineMath math="f * g(x) = \displaystyle \int f(x - y)\, g(y)\, dy" /> はほとんどすべての <InlineMath math="x" /> で定まり、次が成り立つ。</p>
                <BlockMath math="\|f * g\|_r \le \|f\|_p\, \|g\|_q" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q = 1" />、<InlineMath math="r = \infty" />（このとき <InlineMath math="p = \infty" />）のときは、ヘルダーの不等式の <InlineMath math="L^\infty" /> と <InlineMath math="L^1" /> の場合である。以下はそれ以外のときで、<InlineMath math="1/p > 0" /> である。</p>
                <p className="mt-2"><InlineMath math="g \in L^q" /> を固定し、単関数 <InlineMath math="f" /> に対して <InlineMath math="Tf = f * g" /> とおく。端の評価を 2 つ示す。(a) 任意の <InlineMath math="h \in L^{q'}" />（<InlineMath math="\|h\|_{q'} \le 1" />）に対して、トネリの定理とヘルダーの不等式により、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \int |f * g|\, |h|\, dx &\le \int |f(y)| \left( \int |g(x - y)| |h(x)|\, dx \right) dy \\ &\le \|f\|_1 \|g\|_q \end{aligned}" />
                <p className="mt-2">よって <InlineMath math="\|f * g\|_q \le \|g\|_q \|f\|_1" /> である（<InlineMath math="p_0 = 1" />、<InlineMath math="q_0 = q" />）。(b) ヘルダーの不等式により、<InlineMath math="|f * g(x)| \le \|f\|_{q'} \|g\|_q" /> である（<InlineMath math="p_1 = q'" />、<InlineMath math="q_1 = \infty" />）。どちらの定数も <InlineMath math="M_0 = M_1 = \|g\|_q" /> である。</p>
                <p className="mt-2"><InlineMath math="\theta = 1 - q/r" /> とおくと、<InlineMath math="0 \le \theta < 1" />（<InlineMath math="r \ge q" /> による）で、補間の指数は、次のようになる。</p>
                <BlockMath math="\frac{1}{p_\theta} = (1 - \theta) + \frac{\theta}{q'} = \frac{1}{p}, \qquad \frac{1}{q_\theta} = \frac{1 - \theta}{q} = \frac{1}{r}" />
                <p className="mt-2"><InlineMath math="\theta = 0" /> のときは (a) そのものである。<InlineMath math="0 < \theta < 1" /> のときは、Theorem 1.2-1 により、単関数 <InlineMath math="f" /> について <InlineMath math="\|f * g\|_r \le \|g\|_q \|f\|_p" /> を得る。一般の <InlineMath math="f \in L^p" /> には、単関数による近似とファトゥの補題で拡張する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不等式を、区間の指示関数で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-3 (ヤングの不等式の数値確認)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f = g = \mathbf{1}_{[0, 1]}" />、<InlineMath math="p = q = 4/3" /> とすると、<InlineMath math="1/p + 1/q = 3/2 = 1 + 1/r" /> より <InlineMath math="r = 2" /> である。<InlineMath math="f * g(x) = \max(\min(x, 2 - x), 0)" /> は三角形の関数で、次が成り立つ。</p>
                <BlockMath math="\|f * g\|_2^2 = 2 \int_0^1 x^2\, dx = \frac{2}{3}" />
                <p>よって <InlineMath math="\|f * g\|_2 = \sqrt{2/3} \approx 0.816" /> で、これは <InlineMath math="\|f\|_{4/3} \|g\|_{4/3} = 1" /> 以下である。</p>
            </ContentBox>

            <p className="leading-relaxed">ヤングの不等式から、<InlineMath math="L^1" /> の関数との畳み込みで <InlineMath math="L^p" /> が保たれること（<InlineMath math="q = 1" />、<InlineMath math="r = p" />）が出ます。この事実は、次の章で、群環 <InlineMath math="L^1(G)" /> の構造を調べるときの基本になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数の限界</h2>

            <p className="leading-relaxed">ハウスドルフ＝ヤングの不等式では、<InlineMath math="p \le 2" /> と、<InlineMath math="q = p'" /> という制限がつきます。これらは、証明の都合ではなく、本質的な条件です。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (ハウスドルフ＝ヤングの不等式の限界)">
                <p><InlineMath math="1 \le p, q \le \infty" /> とする。ある定数 <InlineMath math="C" /> が存在して、すべての <InlineMath math="f \in \mathcal{S}(\mathbb{R}^n)" /> について <InlineMath math="\|\hat{f}\|_q \le C \|f\|_p" /> が成り立つならば、<InlineMath math="q = p'" /> かつ <InlineMath math="1 \le p \le 2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(i) スケール変換：<InlineMath math="f_\lambda(x) = f(\lambda x)" />（<InlineMath math="\lambda > 0" />）とすると、<InlineMath math="\|f_\lambda\|_p = \lambda^{-n/p} \|f\|_p" />、<InlineMath math="\widehat{f_\lambda}(\xi) = \lambda^{-n} \hat{f}(\xi / \lambda)" /> で、<InlineMath math="\|\widehat{f_\lambda}\|_q = \lambda^{-n + n/q} \|\hat{f}\|_q" /> である。<InlineMath math="\hat{f} \ne 0" /> の <InlineMath math="f" /> をとり、不等式を <InlineMath math="f_\lambda" /> に適用すると、すべての <InlineMath math="\lambda > 0" /> で次が成り立つ。</p>
                <BlockMath math="\lambda^{-n + n/q} \le C'\, \lambda^{-n/p}" />
                <p className="mt-2"><InlineMath math="\lambda \to 0" /> と <InlineMath math="\lambda \to \infty" /> の両方で成り立つのは、指数が等しいときに限るので、<InlineMath math="-1 + 1/q = -1/p" />、すなわち <InlineMath math="1/q = 1 - 1/p" /> で、<InlineMath math="q = p'" /> である。</p>
                <p className="mt-2">(ii) 位相をもつガウス関数：<InlineMath math="a \in \mathbb{R}" /> に対して <InlineMath math="f_a(x) = e^{-(1 - ia)|x|^2/2}" /> とおく。<InlineMath math="|f_a| = e^{-|x|^2/2}" /> なので、<InlineMath math="\|f_a\|_p" /> は <InlineMath math="a" /> によらない。ガウス関数の変換の式 <InlineMath math="\mathcal{F}[e^{-s|x|^2/2}] = (2\pi/s)^{n/2} e^{-|\xi|^2/(2s)}" />（<InlineMath math="s > 0" />）は、両辺が <InlineMath math="\mathrm{Re}\, s > 0" /> で正則なので、一致の定理により <InlineMath math="s = 1 - ia" /> でも成り立つ。<InlineMath math="\mathrm{Re}\, (1/(1 - ia)) = 1/(1 + a^2)" /> より、次を得る。</p>
                <BlockMath math="\begin{aligned} |\widehat{f_a}(\xi)| = \frac{(2\pi)^{n/2}}{(1 + a^2)^{n/4}}\, \\ \times e^{-|\xi|^2/(2(1 + a^2))} \end{aligned}" />
                <p className="mt-2">したがって <InlineMath math="\|\widehat{f_a}\|_q = c_q (1 + a^2)^{-n/4 + n/(2q)}" />（<InlineMath math="c_q" /> は <InlineMath math="a" /> によらない）である。<InlineMath math="a \to \infty" /> で有界であるためには、<InlineMath math="-1/4 + 1/(2q) \le 0" />、すなわち <InlineMath math="q \ge 2" /> が必要である。(i) の <InlineMath math="q = p'" /> から <InlineMath math="p' \ge 2" />、すなわち <InlineMath math="p \le 2" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上の条件が必要であることを、具体的な指数で確かめます。</p>

            <ContentBox type="example" title={<span>Example 1.3-4 (<InlineMath math="p > 2" /> の例)</span>}>
                <p><InlineMath math="p = 4" />、<InlineMath math="q = 4/3" /> とする。(i) の関係 <InlineMath math="q = p'" /> は成り立つが、(ii) により、不等式は成り立たない。実際、<InlineMath math="f_a" /> の変換は <InlineMath math="\|\widehat{f_a}\|_{4/3} = c\, (1 + a^2)^{-1/4 + 3/8} = c\, (1 + a^2)^{1/8}" /> で、<InlineMath math="a \to \infty" /> で発散するのに対し、<InlineMath math="\|f_a\|_4" /> は一定である。<InlineMath math="p > 2" /> の関数の変換が関数にならないことは、超関数の理論（第 3 章）で扱う。</p>
            </ContentBox>

            <p className="leading-relaxed">例で見たように、不等式の定数には、改良の余地があります。</p>

            <ContentBox type="remark" title="最良定数とベックナーの定理">
                <p>Example 1.3-2 で見たように、補間で得られる定数 <InlineMath math="(2\pi)^{n/p'}" /> は最良ではありません。ベックナーは 1975 年に、<InlineMath math="1 < p < 2" /> での最良定数が、ガウス関数で達成され、<InlineMath math="(2\pi)^{n/p'} \bigl( p^{1/p} / p'^{1/p'} \bigr)^{n/2}" /> になることを示しました。この係数は 1 より小さく、Example 1.3-2 の 2.652 と 2.831 の差を説明します。また、ヤングの不等式にも、同様に、最良定数が知られています（ブラスカンプ＝リープの不等式）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、フーリエ変換が <InlineMath math="L^p" />（<InlineMath math="1 \le p \le 2" />）から <InlineMath math="L^{p'}" /> への有界作用素であることを示しました。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="1 \le p \le 2" /> の <InlineMath math="L^p" /> は <InlineMath math="L^1 + L^2" /> に含まれ、変換が定まる（Lemma 1.3-1）。</li>
                    <li>ハウスドルフ＝ヤングの不等式：<InlineMath math="\|\hat{f}\|_{p'} \le (2\pi)^{n/p'} \|f\|_p" />（<InlineMath math="1 \le p \le 2" />）（Theorem 1.3-1）。</li>
                    <li>ヤングの畳み込み不等式：<InlineMath math="1/p + 1/q = 1 + 1/r" /> のとき <InlineMath math="\|f * g\|_r \le \|f\|_p \|g\|_q" />（Theorem 1.3-2）。</li>
                    <li><InlineMath math="q = p'" /> と <InlineMath math="p \le 2" /> は、この型の不等式に必要な条件である（Proposition 1.3-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
