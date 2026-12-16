import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LpSpaceDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §3.5 では、可積分関数を a.e. で同一視して <InlineMath math="L^1" /> 空間を作りました。この章では、<InlineMath math="|f|^p" /> が可積分な関数の空間 <InlineMath math="L^p" /> を導入し、それが完備なノルム空間（バナッハ空間）になることを示します。<InlineMath math="L^p" /> 空間は、関数解析・偏微分方程式・確率論で、関数を「空間の点」として扱うための基本的な舞台です。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^p" /> 空間の定義</h2>

            <p className="leading-relaxed">
                <InlineMath math="L^1" /> と同じく、a.e. で等しい関数を同じ元とみなします。
            </p>

            <ContentBox type="definition" title={<span>Definition 4.1-1 (<InlineMath math="L^p" /> 空間)</span>}>
                <p><InlineMath math="1 \le p < \infty" /> とする。可測関数 <InlineMath math="f: X \to \mathbb{R}" /> で</p>
                <BlockMath math="\int_X |f|^p \, d\mu < \infty" />
                <p>を満たすもの全体を、a.e. で等しい関数どうしを同一視して得られる空間を <InlineMath math="L^p(\mu)" />、<InlineMath math="L^p(X)" />、<InlineMath math="L^p(X, \mathcal{A}, \mu)" /> などと書き、<b><InlineMath math="L^p" /> 空間（ルベーグ空間、Lebesgue space）</b>という。<InlineMath math="f \in L^p" /> について</p>
                <BlockMath math="\|f\|_p = \Bigl(\int_X |f|^p \, d\mu\Bigr)^{1/p}" />
                <p>とおき、<InlineMath math="f" /> の <b><InlineMath math="L^p" /> ノルム</b>という。この値は代表元のとり方によらない（Proposition 3.5-1 (3)）。<InlineMath math="p = 1" /> のときは §3.5 の <InlineMath math="L^1" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (べき関数の判定)">
                <p><InlineMath math="\alpha > 0" />、<InlineMath math="1 \le p < \infty" /> とする。<InlineMath math="|x^{-\alpha}|^p = x^{-\alpha p}" /> なので、Example 3.5-1 を指数 <InlineMath math="\alpha p" /> で使うと次がわかる。</p>
                <p>(1) <InlineMath math="x^{-\alpha} \in L^p((0, 1])" /> であるのは <InlineMath math="\alpha p < 1" /> のときであり、そのとき <InlineMath math="\|x^{-\alpha}\|_p^p = 1/(1 - \alpha p)" /> である。</p>
                <p>(2) <InlineMath math="x^{-\alpha} \in L^p([1, \infty))" /> であるのは <InlineMath math="\alpha p > 1" /> のときであり、そのとき <InlineMath math="\|x^{-\alpha}\|_p^p = 1/(\alpha p - 1)" /> である。</p>
                <p>たとえば <InlineMath math="x^{-1/2}" /> は <InlineMath math="L^1((0, 1])" /> に属するが <InlineMath math="L^2((0, 1])" /> には属さない。逆に <InlineMath math="x^{-1}" /> は <InlineMath math="L^2([1, \infty))" /> に属するが <InlineMath math="L^1([1, \infty))" /> には属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^p" /> がベクトル空間であることは、関数 <InlineMath math="t \mapsto t^p" /> の凸性から従います。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 4.1-1 (<InlineMath math="L^p" /> はベクトル空間)</span>}>
                <p><InlineMath math="1 \le p < \infty" />、<InlineMath math="f, g \in L^p" />、<InlineMath math="c \in \mathbb{R}" /> ならば <InlineMath math="cf, f + g \in L^p" /> であり、次が成り立つ。</p>
                <BlockMath math="\|f + g\|_p^p \le 2^{p - 1}\bigl(\|f\|_p^p + \|g\|_p^p\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|cf|^p = |c|^p |f|^p" /> なので <InlineMath math="cf \in L^p" /> である。<InlineMath math="p \ge 1" /> のとき <InlineMath math="t \mapsto t^p" /> は <InlineMath math="[0, \infty)" /> 上の凸関数なので、<InlineMath math="a, b \ge 0" /> について</p>
                <BlockMath math="\Bigl(\frac{a + b}{2}\Bigr)^p \le \frac{a^p + b^p}{2}" />
                <p>すなわち <InlineMath math="(a + b)^p \le 2^{p-1}(a^p + b^p)" /> である。<InlineMath math="a = |f(x)|" />、<InlineMath math="b = |g(x)|" /> とすると、各点で</p>
                <BlockMath math="|f + g|^p \le (|f| + |g|)^p \le 2^{p-1}(|f|^p + |g|^p)" />
                <p>であり、両辺を積分すれば（Proposition 3.2-1、Corollary 3.3-1）主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この評価は三角不等式より粗いものですが、等号が成り立つ場合もあります。
            </p>

            <ContentBox type="example" title="Example 4.1-2 (和の評価)">
                <p><InlineMath math="f = g = \mathbf{1}_{[0, 1]}" />、<InlineMath math="p = 2" /> とする。<InlineMath math="f + g = 2 \cdot \mathbf{1}_{[0, 1]}" /> なので <InlineMath math="\|f + g\|_2^2 = 4" /> である。右辺は <InlineMath math="2^{1}(1 + 1) = 4" /> であり、等号が成り立つ。凸性の不等式 <InlineMath math="((a + b)/2)^2 \le (a^2 + b^2)/2" /> は <InlineMath math="a = b" /> のとき等号になるからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数列空間と同一視の意味</h2>

            <p className="leading-relaxed">
                測度を数え上げ測度にとると、<InlineMath math="L^p" /> 空間は数列の空間になります。
            </p>

            <ContentBox type="example" title={<span>Example 4.1-3 (数列空間 <InlineMath math="\ell^p" />)</span>}>
                <p><InlineMath math="\mathbb{N}" /> 上の数え上げ測度 <InlineMath math="\#" /> について、関数 <InlineMath math="f(n) = a_n" /> の積分は級数 <InlineMath math="\sum a_n" /> である（Example 3.2-2）。よって <InlineMath math="L^p(\mathbb{N}, 2^{\mathbb{N}}, \#)" /> は</p>
                <BlockMath math="\ell^p = \Bigl\{(a_n) \Bigm| \sum_{n=1}^\infty |a_n|^p < \infty\Bigr\}" />
                <p>であり、<InlineMath math="\|(a_n)\|_p = (\sum |a_n|^p)^{1/p}" /> である。数え上げ測度の零集合は空集合だけなので、同一視は起こらない。<InlineMath math="(1/n)" /> は <InlineMath math="\sum 1/n^2 < \infty" /> より <InlineMath math="\ell^2" /> に属するが、<InlineMath math="\sum 1/n = \infty" /> より <InlineMath math="\ell^1" /> には属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ノルムの公理のうち、正定値性と斉次性はすぐに確かめられます。正定値性は同一視によって初めて成り立ちます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 4.1-2 (<InlineMath math="\|\cdot\|_p" /> の基本性質)</span>}>
                <p><InlineMath math="1 \le p < \infty" />、<InlineMath math="f \in L^p" />、<InlineMath math="c \in \mathbb{R}" /> とする。</p>
                <p>(1) <InlineMath math="\|f\|_p = 0" /> であることと、<InlineMath math="f = 0" /> a.e.（すなわち <InlineMath math="f" /> が <InlineMath math="L^p" /> の零元）であることは同値である。</p>
                <p>(2) <InlineMath math="\|cf\|_p = |c| \|f\|_p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\|f\|_p = 0 \iff \int |f|^p = 0" /> であり、Corollary 3.2-1 (1) より、これは <InlineMath math="|f|^p = 0" /> a.e.、すなわち <InlineMath math="f = 0" /> a.e. と同値である。</p>
                <p>(2) <InlineMath math="\int |cf|^p = |c|^p \int |f|^p" />（Corollary 3.3-1）の両辺の <InlineMath math="1/p" /> 乗をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                同一視をしないと、(1) がどう崩れるかを具体的に見ます。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (同一視が必要な理由)">
                <p><InlineMath math="\mathbb{R}" /> 上の <InlineMath math="f = \mathbf{1}_{\{0\}}" /> は、<InlineMath math="\lambda(\{0\}) = 0" /> より <InlineMath math="\|f\|_p = 0" /> である。しかし関数としては <InlineMath math="f(0) = 1 \neq 0" /> である。関数そのものの空間で <InlineMath math="\|\cdot\|_p" /> を考えると、「<InlineMath math="\|f\| = 0" /> ならば <InlineMath math="f = 0" />」というノルムの条件が崩れる。<InlineMath math="L^p" /> では <InlineMath math="f" /> は零元と同じ元なので、この問題は起こらない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ノルムの公理のうち、三角不等式だけはこの段階では示せません。
            </p>

            <ContentBox type="remark" title="三角不等式は §4.3 で示すこと">
                <p><InlineMath math="\|f + g\|_p \le \|f\|_p + \|g\|_p" /> は、<InlineMath math="p = 1" /> では <InlineMath math="|f + g| \le |f| + |g|" /> を積分するだけで得られますが、<InlineMath math="p > 1" /> では自明ではありません。Proposition 4.1-1 の評価には定数 <InlineMath math="2^{p-1}" /> が付いており、三角不等式にはなっていません。§4.3 で、ヘルダーの不等式を経由してミンコフスキーの不等式として証明します。なお <InlineMath math="0 < p < 1" /> では三角不等式は成り立たず（Example 4.3-4）、<InlineMath math="\|\cdot\|_p" /> はノルムになりません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「<InlineMath math="L^p" />空間の定義とノルム」の内容を、次にまとめます。続く §4.2 では「本質的上限と<InlineMath math="L^{\infty}" />空間」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="1 \le p < \infty" /> について、<InlineMath math="\int |f|^p < \infty" /> となる可測関数を a.e. で同一視した空間を <InlineMath math="L^p" /> といい、<InlineMath math="\|f\|_p = (\int |f|^p)^{1/p}" /> とおく。</li>
                    <li><InlineMath math="L^p" /> はベクトル空間であり、<InlineMath math="\|f + g\|_p^p \le 2^{p-1}(\|f\|_p^p + \|g\|_p^p)" /> が成り立つ。</li>
                    <li>数え上げ測度の <InlineMath math="L^p" /> は数列空間 <InlineMath math="\ell^p" /> である。</li>
                    <li><InlineMath math="\|\cdot\|_p" /> の正定値性は同一視によって成り立ち、三角不等式は §4.3 で示す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
