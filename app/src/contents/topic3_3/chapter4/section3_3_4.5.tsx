import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_5_1 } from '../figures/Figures';

export default function LpDensity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="L^p" /> の元は抽象的な同値類ですが、単関数や連続関数のような扱いやすい関数でいくらでもよく近似できます。この「稠密性」を使うと、<InlineMath math="L^p" /> の一般の元についての主張を、扱いやすい関数の場合に帰着できます。この節では、単関数の稠密性と、<InlineMath math="L^p(\mathbb{R})" /> におけるコンパクト台連続関数の稠密性を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単関数の稠密性</h2>

            <p className="leading-relaxed">
                ノルム空間 <InlineMath math="V" /> の部分集合 <InlineMath math="D" /> が<b>稠密（dense）</b>であるとは、任意の <InlineMath math="f \in V" /> と <InlineMath math="\varepsilon > 0" /> について <InlineMath math="\|f - g\| < \varepsilon" /> となる <InlineMath math="g \in D" /> があることです。まず、単関数近似（Corollary 2.3-1）が <InlineMath math="L^p" /> の意味でも近似になっていることを示します。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (単関数の稠密性)">
                <p>(1) <InlineMath math="1 \le p < \infty" /> のとき、単関数 <InlineMath math="s" /> で <InlineMath math="\mu(\{s \neq 0\}) < \infty" /> を満たすもの全体は、<InlineMath math="L^p(\mu)" /> で稠密である。</p>
                <p>(2) <InlineMath math="p = \infty" /> のとき、単関数全体は <InlineMath math="L^\infty(\mu)" /> で稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f \in L^p" /> とする。Corollary 2.3-1 より、単関数 <InlineMath math="s_n" /> で <InlineMath math="|s_n| \le |f|" />、各点で <InlineMath math="s_n \to f" /> となるものがある。<InlineMath math="|s_n - f|^p \le (2|f|)^p" /> であり、右辺は可積分、左辺は各点で <InlineMath math="0" /> に収束するので、優収束定理より <InlineMath math="\|s_n - f\|_p \to 0" /> である。また <InlineMath math="s_n" /> の値 <InlineMath math="a \neq 0" /> について、マルコフの不等式より</p>
                <BlockMath math="\mu(\{s_n = a\}) \le \mu(\{|s_n|^p \ge |a|^p\}) \le \frac{1}{|a|^p}\int |f|^p < \infty" />
                <p>であり、<InlineMath math="s_n" /> がとる値は有限個なので <InlineMath math="\mu(\{s_n \neq 0\}) < \infty" /> である。</p>
                <p>(2) <InlineMath math="f \in L^\infty" /> とする。零集合上で値を <InlineMath math="0" /> に変えて、すべての点で <InlineMath math="|f| \le M" /> としてよい（Proposition 4.2-1）。<InlineMath math="f^+" /> と <InlineMath math="f^-" /> は有界なので、Theorem 2.3-1 の近似は一様収束する。その差 <InlineMath math="s_n" /> は <InlineMath math="\sup |f - s_n| \to 0" /> を満たし、特に <InlineMath math="\|f - s_n\|_\infty \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                近似の誤差を具体的に計算してみます。
            </p>

            <ContentBox type="example" title="Example 4.5-1 (単関数近似の誤差)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f(x) = x" /> について、<InlineMath math="s_n(x) = \lfloor 2^n x \rfloor / 2^n" />（Theorem 2.3-1 の近似、<InlineMath math="n \ge 1" />）とする。各小区間 <InlineMath math="[k2^{-n}, (k+1)2^{-n})" /> の上で <InlineMath math="f - s_n" /> は <InlineMath math="0" /> から <InlineMath math="2^{-n}" /> まで一次関数で増えるので、その積分は三角形の面積 <InlineMath math="\frac{1}{2}(2^{-n})^2" /> である。小区間は <InlineMath math="2^n" /> 個あるので</p>
                <BlockMath math="\|f - s_n\|_1 = 2^n \cdot \frac{1}{2} \cdot 2^{-2n} = 2^{-n-1}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (測度有限の条件が必要な理由)">
                <p><InlineMath math="\mathbb{R}" /> 上の定数関数 <InlineMath math="1 = \mathbf{1}_{\mathbb{R}}" /> は単関数だが、<InlineMath math="\displaystyle \int_{\mathbb{R}} 1^p \, d\lambda = \infty" /> なので <InlineMath math="L^p(\mathbb{R})" />（<InlineMath math="p < \infty" />）に属さない。<InlineMath math="L^p" /> に属する単関数は、<InlineMath math="0" /> でない値をとる集合の測度が有限なものに限られる。Theorem 4.5-1 (1) の条件はこのことを反映している。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続関数の稠密性</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{R}" /> 上の関数 <InlineMath math="g" /> の台 <InlineMath math="\operatorname{supp} g" /> は <InlineMath math="\{g \neq 0\}" /> の閉包です。台がコンパクトな連続関数全体を <InlineMath math="C_c(\mathbb{R})" /> と書きます。正則性（Theorem 1.4-2）を使うと、測度有限な集合の特性関数を <InlineMath math="C_c(\mathbb{R})" /> の関数で近似できます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (連続関数の稠密性)">
                <p><InlineMath math="1 \le p < \infty" /> のとき、<InlineMath math="C_c(\mathbb{R})" /> は <InlineMath math="L^p(\mathbb{R})" /> で稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.5-1 (1) とミンコフスキーの不等式により、<InlineMath math="\lambda(A) < \infty" /> となる <InlineMath math="A \in \mathcal{L}" /> の特性関数 <InlineMath math="\mathbf{1}_A" /> を近似すればよい（単関数はそのような特性関数の有限な線形結合である）。<InlineMath math="\varepsilon > 0" /> とする。</p>
                <p><b>Step 1（コンパクト集合と開集合）</b>：正則性（Theorem 1.4-2）より、閉集合 <InlineMath math="F \subset A" /> と開集合 <InlineMath math="U \supset A" /> で <InlineMath math="\lambda(U \setminus F) < \varepsilon/2" /> となるものがある。<InlineMath math="\lambda(F) < \infty" /> なので、測度の連続性より <InlineMath math="\lambda(F \setminus [-n, n]) < \varepsilon/2" /> となる <InlineMath math="n" /> がある。<InlineMath math="K = F \cap [-n, n]" /> はコンパクトで、<InlineMath math="U_0 = U \cap (-n - 1, n + 1)" /> は <InlineMath math="K" /> を含む有界な開集合であり、</p>
                <BlockMath math="\lambda(U_0 \setminus K) \le \lambda(U \setminus F) + \lambda(F \setminus [-n, n]) < \varepsilon" />
                <p>である。</p>
                <p><b>Step 2（連続関数の構成）</b>：<InlineMath math="\displaystyle d(x, S) = \inf_{y \in S} |x - y|" /> は <InlineMath math="x" /> の連続関数である。<InlineMath math="K" /> はコンパクト、<InlineMath math="U_0^c" /> は閉集合で互いに素なので、すべての <InlineMath math="x" /> で <InlineMath math="d(x, K) + d(x, U_0^c) > 0" /> である。</p>
                <BlockMath math="g(x) = \frac{d(x, U_0^c)}{d(x, K) + d(x, U_0^c)}" />
                <p>とおくと、<InlineMath math="g" /> は連続で <InlineMath math="0 \le g \le 1" />、<InlineMath math="K" /> 上で <InlineMath math="1" />、<InlineMath math="U_0" /> の外で <InlineMath math="0" /> である。台は <InlineMath math="[-n - 1, n + 1]" /> に含まれるので、<InlineMath math="g \in C_c(\mathbb{R})" /> である。</p>
                <p><b>Step 3（誤差の評価）</b>：<InlineMath math="\mathbf{1}_A" /> と <InlineMath math="g" /> は <InlineMath math="K" /> 上ではともに <InlineMath math="1" />、<InlineMath math="U_0" /> の外ではともに <InlineMath math="0" /> なので、<InlineMath math="|\mathbf{1}_A - g| \le \mathbf{1}_{U_0 \setminus K}" /> である。よって</p>
                <BlockMath math="\|\mathbf{1}_A - g\|_p \le \lambda(U_0 \setminus K)^{1/p} < \varepsilon^{1/p}" />
                <p>であり、<InlineMath math="\varepsilon" /> は任意なので主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                区間の特性関数の場合は、台形の関数で具体的に近似できます。
            </p>

            <ContentBox type="example" title="Example 4.5-3 (区間の特性関数の近似)">
                <p><InlineMath math="g_n" /> を、<InlineMath math="[0, 1]" /> で <InlineMath math="1" />、<InlineMath math="[-1/n, 0]" /> と <InlineMath math="[1, 1 + 1/n]" /> で一次関数、それ以外で <InlineMath math="0" /> とする台形の関数とする。<InlineMath math="g_n \in C_c(\mathbb{R})" /> であり、<InlineMath math="|\mathbf{1}_{[0, 1]} - g_n|" /> は長さ <InlineMath math="1/n" /> の2つの区間の外で <InlineMath math="0" />、その上で <InlineMath math="1" /> 以下なので</p>
                <BlockMath math="\|\mathbf{1}_{[0, 1]} - g_n\|_p^p \le \frac{2}{n} \to 0" />
                <p>である。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<>区間の特性関数の近似。<InlineMath math="\mathbf{1}_{[0,1]}" /> と台形の関数 <InlineMath math="g_n" />（図は <InlineMath math="n=4" />）は、長さ <InlineMath math="1/n" /> の2つの区間の上だけで異なる。</>}>
                <Fig4_5_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、<InlineMath math="p = \infty" /> の場合を調べます。</p>

            <ContentBox type="example" title={<span>Example 4.5-4 (<InlineMath math="p = \infty" /> で崩れる例)</span>}>
                <p><InlineMath math="g" /> を任意の連続関数とする。<InlineMath math="g(1) \ge 1/2" /> ならば、<InlineMath math="g" /> の連続性より、任意の <InlineMath math="\eta > 0" /> について <InlineMath math="1" /> の右側の区間 <InlineMath math="(1, 1 + \delta)" /> 上で <InlineMath math="g > 1/2 - \eta" /> であり、そこで <InlineMath math="\mathbf{1}_{[0, 1]} = 0" /> である。<InlineMath math="g(1) < 1/2" /> ならば、<InlineMath math="1" /> の左側の区間で <InlineMath math="g < 1/2 + \eta" />、<InlineMath math="\mathbf{1}_{[0, 1]} = 1" /> である。どちらの場合も、正の測度の集合上で <InlineMath math="|\mathbf{1}_{[0, 1]} - g| > 1/2 - \eta" /> なので、<InlineMath math="\|\mathbf{1}_{[0, 1]} - g\|_\infty \ge 1/2" /> である。よって連続関数は <InlineMath math="L^\infty(\mathbb{R})" /> で稠密でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                稠密性の典型的な応用として、<InlineMath math="L^p" /> 関数の平行移動が連続であることを示します。<InlineMath math="f_h(x) = f(x + h)" /> と書きます。ルベーグ測度の平行移動不変性（Proposition 1.4-2）から、単関数、さらに単調収束定理を経て <InlineMath math="\int |f_h|^p = \int |f|^p" /> が成り立つことに注意します。
            </p>

            <ContentBox type="corollary" title="Corollary 4.5-1 (平行移動の連続性)">
                <p><InlineMath math="1 \le p < \infty" />、<InlineMath math="f \in L^p(\mathbb{R})" /> について次が成り立つ。</p>
                <BlockMath math="\lim_{h \to 0} \|f_h - f\|_p = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b><InlineMath math="g \in C_c(\mathbb{R})" /> の場合</b>：<InlineMath math="\operatorname{supp} g \subset [-R, R]" /> とする。<InlineMath math="g" /> は一様連続なので、<InlineMath math="h \to 0" /> で <InlineMath math="\displaystyle \omega(h) = \sup_x |g(x + h) - g(x)| \to 0" /> である。<InlineMath math="|h| \le 1" /> のとき <InlineMath math="g_h - g" /> は <InlineMath math="[-R - 1, R + 1]" /> の外で <InlineMath math="0" /> なので</p>
                <BlockMath math="\|g_h - g\|_p \le \omega(h)\,(2R + 2)^{1/p} \to 0" />
                <p>である。</p>
                <p><b>一般の場合</b>：<InlineMath math="\varepsilon > 0" /> とし、Theorem 4.5-2 より <InlineMath math="\|f - g\|_p < \varepsilon/3" /> となる <InlineMath math="g \in C_c(\mathbb{R})" /> をとる。平行移動不変性より <InlineMath math="\|f_h - g_h\|_p = \|f - g\|_p" /> なので、ミンコフスキーの不等式より</p>
                <BlockMath math="\begin{aligned} \|f_h - f\|_p &\le \|f_h - g_h\|_p + \|g_h - g\|_p + \|g - f\|_p \\ &< \frac{2\varepsilon}{3} + \|g_h - g\|_p \end{aligned}" />
                <p>である。<InlineMath math="|h|" /> が十分小さければ <InlineMath math="\|g_h - g\|_p < \varepsilon/3" /> なので、<InlineMath math="\|f_h - f\|_p < \varepsilon" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                不連続な関数でも、<InlineMath math="L^p" /> ノルムの意味では平行移動が連続であることを確かめます。
            </p>

            <ContentBox type="example" title="Example 4.5-5 (平行移動の計算)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" />、<InlineMath math="0 < h \le 1" /> とすると、<InlineMath math="f_h = \mathbf{1}_{[-h, 1 - h]}" /> なので、<InlineMath math="|f_h - f| = \mathbf{1}_{[-h, 0)} + \mathbf{1}_{(1 - h, 1]}" /> である。よって</p>
                <BlockMath math="\|f_h - f\|_1 = h + h = 2h" />
                <p>であり、<InlineMath math="h < 0" /> の場合も同様に <InlineMath math="2|h|" /> となる。<InlineMath math="h \to 0" /> で <InlineMath math="0" /> に収束する。一方 <InlineMath math="\|f_h - f\|_\infty = 1" />（<InlineMath math="h \neq 0" />）なので、<InlineMath math="p = \infty" /> では平行移動は連続でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で使った証明の型は、解析学の多くの場面で繰り返し現れます。
            </p>

            <ContentBox type="remark" title="稠密論法">
                <p>Corollary 4.5-1 の証明は、(i) 扱いやすい関数（連続関数）で主張を示し、(ii) 一般の関数を扱いやすい関数で近似し、(iii) 主張に現れる量がノルムについて連続であることを使って誤差を抑える、という3段階からなります。これを<b>稠密論法</b>と呼ぶことがあります。フーリエ変換の性質、畳み込みによる近似、リーマン＝ルベーグの補題など、多くの結果がこの型で証明されます（フーリエ解析）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「稠密性」の内容を、次にまとめます。続く §4.6 では「ヒルベルト空間としての<InlineMath math="L^2" />」に進みます。
            </p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="1 \le p < \infty" /> では、測度有限な集合の外で <InlineMath math="0" /> になる単関数が <InlineMath math="L^p" /> で稠密である。<InlineMath math="L^\infty" /> では単関数全体が稠密である。</li>
                    <li>正則性と距離関数を使うと、<InlineMath math="C_c(\mathbb{R})" /> が <InlineMath math="L^p(\mathbb{R})" />（<InlineMath math="1 \le p < \infty" />）で稠密であることが示せる。<InlineMath math="p = \infty" /> では成り立たない。</li>
                    <li><InlineMath math="L^p" /> 関数の平行移動は、<InlineMath math="1 \le p < \infty" /> でノルムについて連続である。証明は稠密論法による。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
