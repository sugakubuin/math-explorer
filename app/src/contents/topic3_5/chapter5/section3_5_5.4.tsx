import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EigenfunctionExpansionCompleteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                分離変数法を一般の初期値や右辺に使うには、関数を SL 問題の固有関数で展開できる必要があります。この節では、展開係数を定義し、部分和が最良近似になることを示します。そして、固有関数系が完全である（任意の関数を展開できる）という定理を述べ、PDE と境界値問題の解の構成に応用します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有関数展開の収束</h2>

            <p className="leading-relaxed">
                直交性を内積の言葉で表すために、重み付きの内積を導入します。以下、<InlineMath math="\phi_1, \phi_2, \ldots" /> を正則な SL 問題の実数値の固有関数（異なる固有値に対応）とします。
            </p>

            <ContentBox type="definition" title={<span>Definition 5.4-1 (重み付き <InlineMath math="L^2" /> 空間と展開係数)</span>}>
                <p><InlineMath math="\displaystyle \int_a^bf^2w\,dx < \infty" /> となる関数 <InlineMath math="f" /> の全体を <InlineMath math="L^2_w(a, b)" /> と書き、内積とノルムを</p>
                <BlockMath math="\langle f, g\rangle_w = \int_a^bfgw\,dx, \qquad \|f\|_w = \sqrt{\langle f, f\rangle_w}" />
                <p>で定める。<InlineMath math="f \in L^2_w" /> の固有関数 <InlineMath math="\phi_n" /> についての<b>展開係数</b>を <InlineMath math="c_n = \langle f, \phi_n\rangle_w/\|\phi_n\|_w^2" /> とし、形式的な級数 <InlineMath math="\sum c_n\phi_n" /> を <InlineMath math="f" /> の<b>固有関数展開</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (1 次関数の正弦展開)">
                <p><InlineMath math="w = 1" />、<InlineMath math="\phi_n = \sin n\pi x" />（<InlineMath math="[0, 1]" />）では <InlineMath math="\|\phi_n\|^2 = 1/2" /> である。<InlineMath math="f(x) = x" /> について部分積分すると</p>
                <BlockMath math="\int_0^1x\sin n\pi x\,dx = \frac{(-1)^{n+1}}{n\pi}" />
                <p>なので、<InlineMath math="c_n = 2(-1)^{n+1}/(n\pi)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                展開の部分和は、同じ固有関数の有限個の線形結合の中で、<InlineMath math="f" /> に最も近いものになっています。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (最良近似とベッセルの不等式)">
                <p><InlineMath math="f \in L^2_w" /> とし、<InlineMath math="\displaystyle S_N = \sum_{n=1}^Nc_n\phi_n" /> とする。任意の実数 <InlineMath math="d_1, \ldots, d_N" /> に対して</p>
                <BlockMath math="\Big\|f - \sum_{n=1}^Nd_n\phi_n\Big\|_w \ge \|f - S_N\|_w" />
                <p>であり、等号は <InlineMath math="d_n = c_n" /> のときに限る。また</p>
                <BlockMath math="\sum_{n=1}^{\infty}c_n^2\|\phi_n\|_w^2 \le \|f\|_w^2" />
                <p>が成り立つ（ベッセルの不等式）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直交性（Theorem 5.3-2）と <InlineMath math="\langle f, \phi_n\rangle_w = c_n\|\phi_n\|_w^2" /> から</p>
                <BlockMath math="\begin{aligned} &\Big\|f - \sum d_n\phi_n\Big\|_w^2 \\ &= \|f\|_w^2 - 2\sum d_nc_n\|\phi_n\|_w^2 + \sum d_n^2\|\phi_n\|_w^2 \\ &= \|f\|_w^2 - \sum c_n^2\|\phi_n\|_w^2 \\ &\quad + \sum(d_n - c_n)^2\|\phi_n\|_w^2 \end{aligned}" />
                <p>である（和は <InlineMath math="n \le N" />）。最後の和は 0 以上で、<InlineMath math="d_n = c_n" /> のときに限り 0 なので、最良近似の主張を得る。<InlineMath math="d_n = c_n" /> とすると <InlineMath math="\displaystyle 0 \le \|f - S_N\|_w^2 = \|f\|_w^2 - \sum_{n\le N}c_n^2\|\phi_n\|_w^2" /> であり、<InlineMath math="N \to \infty" /> としてベッセルの不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 5.4-1 の展開で、近似の誤差を計算します。
            </p>

            <ContentBox type="example" title="Example 5.4-2 (近似誤差とパーセヴァルの等式)">
                <p><InlineMath math="f(x) = x" /> では <InlineMath math="c_n^2\|\phi_n\|^2 = 2/(n^2\pi^2)" /> なので、<InlineMath math="\sum 1/n^2 = \pi^2/6" /> から</p>
                <BlockMath math="\sum_{n=1}^{\infty}\frac{2}{n^2\pi^2} = \frac{1}{3} = \int_0^1x^2\,dx" />
                <p>となり、ベッセルの不等式で等号が成り立つ。<InlineMath math="N = 5" /> の部分和の 2 乗誤差は、Proposition 5.4-1 の証明の式から</p>
                <BlockMath math="\|f - S_5\|^2 = \frac{1}{3} - \frac{2}{\pi^2}\sum_{n=1}^{5}\frac{1}{n^2} \approx 0.037" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ベッセルの不等式で常に等号が成り立つこと、すなわち固有関数で任意の関数を近似できることが、次の完全性定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (固有関数系の完全性)">
                <p>正則な SL 問題の固有値を <InlineMath math="\lambda_1 < \lambda_2 < \cdots" />、対応する固有関数を <InlineMath math="\phi_n" /> とする。任意の <InlineMath math="f \in L^2_w(a, b)" /> に対して <InlineMath math="\|f - S_N\|_w \to 0" />（<InlineMath math="N \to \infty" />）であり、パーセヴァルの等式</p>
                <BlockMath math="\sum_{n=1}^{\infty}c_n^2\|\phi_n\|_w^2 = \|f\|_w^2" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="\lambda" /> をずらして、0 が固有値でないと仮定してよい。このとき境界値問題 <InlineMath math="-\ell[u] = wf" /> は、グリーン関数 <InlineMath math="G(x, s)" />（連続で <InlineMath math="G(x, s) = G(s, x)" />）を使って <InlineMath math="\displaystyle u = \int_a^bG(x, s)f(s)w(s)\,ds" /> と解ける。この積分作用素 <InlineMath math="T" /> は <InlineMath math="L^2_w" /> 上のコンパクトな自己共役作用素で、<InlineMath math="T\phi = \mu\phi" /> と <InlineMath math="\phi" /> が固有値 <InlineMath math="1/\mu" /> の固有関数であることは同値である。コンパクト自己共役作用素のスペクトル定理から、<InlineMath math="T" /> の固有関数は <InlineMath math="T" /> の値域の閉包の完全直交系をなし、<InlineMath math="T" /> は単射なので値域は稠密である。よって <InlineMath math="\{\phi_n\}" /> は完全であり、パーセヴァルの等式は Proposition 5.4-1 の証明の式で <InlineMath math="N \to \infty" /> とすれば得られる。コンパクト作用素の理論は関数解析（4-1）で扱う。なお <InlineMath math="\phi_n = \sin n\pi x" /> の場合は、3-4 フーリエ解析で示したフーリエ級数の完全性から直接従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">PDE の解の構成への応用</h2>

            <p className="leading-relaxed">
                固有関数展開を使うと、非斉次の境界値問題は各係数についての代数方程式になります。
            </p>

            <ContentBox type="example" title="Example 5.4-3 (非斉次境界値問題)">
                <p><InlineMath math="u'' + \lambda u = f" />、<InlineMath math="u(0) = u(1) = 0" /> を考える。<InlineMath math="u = \sum c_n\sin n\pi x" />、<InlineMath math="f = \sum f_n\sin n\pi x" /> を代入すると <InlineMath math="(\sin n\pi x)'' = -n^2\pi^2\sin n\pi x" /> から</p>
                <BlockMath math="c_n = \frac{f_n}{\lambda - n^2\pi^2}" />
                <p>を得る（<InlineMath math="\lambda \neq n^2\pi^2" />）。<InlineMath math="\lambda = 0" />、<InlineMath math="f = 1" /> では <InlineMath math="f_n = 4/(n\pi)" />（<InlineMath math="n" /> 奇数）なので <InlineMath math="c_n = -4/(n^3\pi^3)" /> である。一方、直接解くと <InlineMath math="u = (x^2 - x)/2" /> であり、その正弦係数は</p>
                <BlockMath math="2\int_0^1\frac{x^2 - x}{2}\sin n\pi x\,dx = -\frac{4}{n^3\pi^3}" />
                <p>（<InlineMath math="n" /> 奇数、偶数では 0）で一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-4 (共鳴とフレドホルムの択一定理)">
                <p>Example 5.4-3 で <InlineMath math="\lambda = \pi^2" />（第 1 固有値）とすると、<InlineMath math="n = 1" /> の式は <InlineMath math="0\cdot c_1 = f_1" /> になる。よって解が存在するのは <InlineMath math="\displaystyle f_1 = 2\int_0^1f\sin\pi x\,dx = 0" /> のときに限り、そのとき <InlineMath math="c_1" /> は任意である。たとえば <InlineMath math="f = \sin 2\pi x" /> なら</p>
                <BlockMath math="u = \frac{\sin 2\pi x}{\pi^2 - 4\pi^2} + C\sin\pi x" />
                <p>である。「斉次問題が非自明な解を持たなければ一意に解け、持つならば右辺がその解と直交するときに限り解ける」という性質をフレドホルムの択一定理という。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上のように、完全性は固有関数展開による解法の正当性を支えています。
            </p>

            <ContentBox type="remark" title="完全性の意義">
                <p>完全性定理がなければ、固有関数展開で表せない初期値や右辺が存在するかもしれず、分離変数法で得た解が一般解である保証がありません。完全性は、熱方程式（§7.4）や波動方程式（§6.3）の解がすべて固有関数展開で表せることを保証します。証明に使ったコンパクト作用素のスペクトル理論は、行列の対角化を無限次元に拡張したもので、量子力学の数学的基礎でもあります（関数解析（4-1））。</p>
            </ContentBox>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>固有関数展開の係数は <InlineMath math="c_n = \langle f, \phi_n\rangle_w/\|\phi_n\|_w^2" /> で、部分和は <InlineMath math="L^2_w" /> の意味の最良近似である。</li>
                    <li>ベッセルの不等式 <InlineMath math="\sum c_n^2\|\phi_n\|_w^2 \le \|f\|_w^2" /> が成り立つ。</li>
                    <li>正則な SL 問題の固有関数系は完全で、パーセヴァルの等式が成り立つ（証明はコンパクト作用素の理論による）。</li>
                    <li>非斉次の境界値問題は係数ごとに解け、固有値と共鳴する場合はフレドホルムの択一定理に従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
