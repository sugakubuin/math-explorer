import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function ComplexRoots() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                特性多項式の係数は実数でも、その根は複素数になることがあります。たとえば <InlineMath math="y'' + y = 0" /> の特性方程式 <InlineMath math="\lambda^2 + 1 = 0" /> の根は <InlineMath math="\pm i" /> です。本節では、複素数の指数関数をオイラーの公式で定義し、複素数の根から実数値の基本解を取り出す方法を学びます。三角関数で表される振動の解は、このようにして得られます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複素指数関数とオイラーの公式</h2>

            <p>
                <InlineMath math="e^{\lambda x}" /> の <InlineMath math="\lambda" /> を複素数に広げるには、まず複素数の値をとる関数の微分を定め、そのうえで指数関数を定義する必要があります。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (複素数値関数と複素指数関数)">
                <p>実変数 <InlineMath math="x" /> の関数 <InlineMath math="z(x) = u(x) + iv(x)" />（<InlineMath math="u" />、<InlineMath math="v" /> は実数値）を<b>複素数値関数</b>という。<InlineMath math="u" />、<InlineMath math="v" /> がともに微分可能なとき <InlineMath math="z" /> は微分可能であるといい、<InlineMath math="z' = u' + iv'" /> と定める。複素数 <InlineMath math="\lambda = \alpha + i\beta" />（<InlineMath math="\alpha, \beta \in \mathbb{R}" />）に対し</p>
                <BlockMath math="e^{\lambda x} = e^{\alpha x}(\cos\beta x + i\sin\beta x)" />
                <p className="mt-2">と定め、<b>複素指数関数</b>という。特に <InlineMath math="\alpha = 0" />、<InlineMath math="x = 1" /> とした <InlineMath math="e^{i\beta} = \cos\beta + i\sin\beta" /> を<b>オイラーの公式（Euler's formula）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (複素指数関数の微分)">
                <p><InlineMath math="\lambda = \alpha + i\beta" /> とする。実部と虚部をそれぞれ微分すると</p>
                <BlockMath math="\begin{aligned} (e^{\alpha x}\cos\beta x)' &= e^{\alpha x}(\alpha\cos\beta x - \beta\sin\beta x), \\ (e^{\alpha x}\sin\beta x)' &= e^{\alpha x}(\alpha\sin\beta x + \beta\cos\beta x) \end{aligned}" />
                <p className="mt-2">である。一方</p>
                <BlockMath math="\begin{aligned} \lambda e^{\lambda x} &= (\alpha + i\beta)e^{\alpha x}(\cos\beta x + i\sin\beta x) \\ &= e^{\alpha x}\bigl[(\alpha\cos\beta x - \beta\sin\beta x) + i(\alpha\sin\beta x + \beta\cos\beta x)\bigr] \end{aligned}" />
                <p className="mt-2">であるから、<InlineMath math="(e^{\lambda x})' = \lambda e^{\lambda x}" /> が成り立つ。複素指数関数も、実数の場合と同じ微分公式をみたす。</p>

            </ContentBox>

            <p>
                複素数値関数についても、実部と虚部に分けて計算すれば、和・定数倍・積の微分法が実数の場合と同じ形で成り立ちます。また、三角関数の加法定理から <InlineMath math="e^{\lambda x}e^{\mu x} = e^{(\lambda + \mu)x}" /> も成り立ちます。したがって Proposition 4.1-1、Lemma 4.2-1、Theorem 4.2-1 の証明は、<InlineMath math="\lambda" /> を複素数にしてもそのまま通用します。複素数の解から実数の解を取り出すには、次の命題を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (実部と虚部は実数解)">
                <p>特性多項式 <InlineMath math="p" /> の係数は実数とする。複素数値関数 <InlineMath math="z = u + iv" /> が <InlineMath math="p(D)z = 0" /> をみたすならば、実部 <InlineMath math="u" /> と虚部 <InlineMath math="v" /> はそれぞれ <InlineMath math="p(D)y = 0" /> の実数値の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Definition 4.3-1 より <InlineMath math="D^kz = D^ku + iD^kv" /> である。係数 <InlineMath math="a_k" /> は実数なので</p>
                <BlockMath math="p(D)z = p(D)u + i\,p(D)v" />
                <p className="mt-2">であり、<InlineMath math="p(D)u" />、<InlineMath math="p(D)v" /> は実数値である。複素数が 0 であることは実部と虚部がともに 0 であることと同値なので、<InlineMath math="p(D)z = 0" /> から <InlineMath math="p(D)u = 0" /> かつ <InlineMath math="p(D)v = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                係数が実数であることが本質的です。係数が実数なら、特性根 <InlineMath math="\lambda" /> の複素共役 <InlineMath math="\bar{\lambda}" /> も特性根になり、根は共役な対で現れます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複素共役根の実数形表示</h2>

            <p>
                特性根 <InlineMath math="\alpha + i\beta" /> から得られる複素数の解 <InlineMath math="e^{(\alpha + i\beta)x}" /> の実部と虚部をとれば、共役な根の対一つにつき二つの実数解が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (複素共役根に対する基本解)">
                <p>特性多項式 <InlineMath math="p" /> の係数は実数とし、<InlineMath math="\alpha \pm i\beta" />（<InlineMath math="\alpha, \beta \in \mathbb{R}" />、<InlineMath math="\beta > 0" />）が特性根であるとする。このとき</p>
                <BlockMath math="e^{\alpha x}\cos\beta x, \quad e^{\alpha x}\sin\beta x" />
                <p className="mt-2">は <InlineMath math="p(D)y = 0" /> の一次独立な実数値の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda = \alpha + i\beta" /> とする。Example 4.3-1 より <InlineMath math="(e^{\lambda x})' = \lambda e^{\lambda x}" /> であり、複素数の定数倍の微分も実数の場合と同様なので、Proposition 4.1-1 の証明と同じ帰納法で <InlineMath math="D^ke^{\lambda x} = \lambda^ke^{\lambda x}" />、したがって <InlineMath math="p(D)e^{\lambda x} = p(\lambda)e^{\lambda x} = 0" /> を得る。Proposition 4.3-1 より、実部 <InlineMath math="y_1 = e^{\alpha x}\cos\beta x" /> と虚部 <InlineMath math="y_2 = e^{\alpha x}\sin\beta x" /> は実数値の解である。</p>
                <p className="mt-2">ロンスキアンを計算すると、Example 4.3-1 の導関数を使って</p>
                <BlockMath math="\begin{aligned} &W[y_1, y_2] \\ &\quad = e^{2\alpha x}\bigl[\cos\beta x(\alpha\sin\beta x + \beta\cos\beta x) \\ &\qquad - \sin\beta x(\alpha\cos\beta x - \beta\sin\beta x)\bigr] \\ &\quad = \beta e^{2\alpha x} \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="\beta > 0" /> より <InlineMath math="W \neq 0" /> であり、Theorem 3.2-1 より <InlineMath math="y_1" />、<InlineMath math="y_2" /> は一次独立である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                共役な根 <InlineMath math="\alpha - i\beta" /> からは <InlineMath math="e^{\alpha x}\cos\beta x" /> と <InlineMath math="-e^{\alpha x}\sin\beta x" /> が得られ、新しい解は増えません。したがって共役な対 <InlineMath math="\alpha \pm i\beta" /> の二つの根に、二つの実数解 <InlineMath math="e^{\alpha x}\cos\beta x" />、<InlineMath math="e^{\alpha x}\sin\beta x" /> が対応します。
            </p>

            <ContentBox type="example" title="Example 4.3-2 (減衰振動の初期値問題)">
                <p><InlineMath math="y'' + 2y' + 5y = 0" /> の特性方程式 <InlineMath math="\lambda^2 + 2\lambda + 5 = 0" /> の根は <InlineMath math="\lambda = -1 \pm 2i" /> である。Theorem 4.3-1 より一般解は</p>
                <BlockMath math="y = e^{-x}(c_1\cos 2x + c_2\sin 2x)" />
                <p className="mt-2">である。初期条件 <InlineMath math="y(0) = 1" />、<InlineMath math="y'(0) = 0" /> を課す。<InlineMath math="y(0) = c_1 = 1" /> であり</p>
                <BlockMath math="\begin{aligned} y' &= -e^{-x}(c_1\cos 2x + c_2\sin 2x) \\ &\quad + e^{-x}(-2c_1\sin 2x + 2c_2\cos 2x) \end{aligned}" />
                <p className="mt-2">より <InlineMath math="y'(0) = -c_1 + 2c_2 = 0" />、<InlineMath math="c_2 = 1/2" /> である。よって解は <InlineMath math="y = e^{-x}\left(\cos 2x + \frac{1}{2}\sin 2x\right)" /> である。</p>

            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>複素根 <InlineMath math="-1\pm 2i" /> の解 <InlineMath math="y=e^{-x}(\cos 2x+\tfrac12\sin 2x)" />。包絡線の内側で、減衰しながら振動する。</>}>
                <Fig4_3_1 />
            </Figure>

            <p>
                Example 4.3-2 の解は、振動しながら <InlineMath math="e^{-x}" /> の速さで小さくなっていきます。実部 <InlineMath math="\alpha" /> と虚部 <InlineMath math="\beta" /> の役割を物理的に解釈しておきます。
            </p>

            <ContentBox type="remark" title="減衰振動としての解釈">
                <p>解 <InlineMath math="e^{\alpha x}(c_1\cos\beta x + c_2\sin\beta x)" /> は、角振動数 <InlineMath math="\beta" />（周期 <InlineMath math="2\pi/\beta" />）で振動し、振幅が <InlineMath math="e^{\alpha x}" /> に比例して変化する関数です。<InlineMath math="\alpha < 0" /> なら減衰振動、<InlineMath math="\alpha = 0" /> なら一定の振幅の振動、<InlineMath math="\alpha > 0" /> なら振幅が増大する振動になります。抵抗のあるばねの振動や、抵抗を含む電気回路の振動電流は <InlineMath math="\alpha < 0" /> の場合にあたります。特性根の実部が解の大きさの変化を、虚部が振動の速さを決めるという見方は、§6.3 や §7.2 の連立方程式の安定性の議論でも中心になります。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複素重根の場合</h2>

            <p>
                複素数の根が重根になっている場合も、§4.2 と同じ考え方で解が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (複素重根の場合)">
                <p>特性多項式 <InlineMath math="p" /> の係数は実数とし、<InlineMath math="\alpha \pm i\beta" />（<InlineMath math="\beta > 0" />）が <InlineMath math="m" /> 重の特性根であるとする。このとき <InlineMath math="2m" /> 個の関数</p>
                <BlockMath math="x^ke^{\alpha x}\cos\beta x, \quad x^ke^{\alpha x}\sin\beta x \quad (0 \leq k \leq m - 1)" />
                <p className="mt-2">はいずれも <InlineMath math="p(D)y = 0" /> の実数値の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda = \alpha + i\beta" /> とする。Lemma 4.2-1 の証明は、積の微分法と <InlineMath math="(e^{\lambda x})' = \lambda e^{\lambda x}" /> だけを使っているので、複素数の <InlineMath math="\lambda" /> と複素数値関数 <InlineMath math="u" /> に対してもそのまま成り立つ。<InlineMath math="\lambda" /> は <InlineMath math="m" /> 重根なので、複素数を係数とする多項式 <InlineMath math="q" /> を用いて <InlineMath math="p(\mu) = q(\mu)(\mu - \lambda)^m" /> と書ける。Theorem 4.2-1 の証明と同じ計算により、<InlineMath math="0 \leq k \leq m - 1" /> について</p>
                <BlockMath math="p(D)(x^ke^{\lambda x}) = e^{\lambda x}q(D + \lambda)D^mx^k = 0" />
                <p className="mt-2">である。<InlineMath math="x^ke^{\lambda x} = x^ke^{\alpha x}\cos\beta x + i\,x^ke^{\alpha x}\sin\beta x" /> であるから、Proposition 4.3-1 より実部と虚部はそれぞれ実数値の解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                これらの <InlineMath math="2m" /> 個の解が、ほかの根に対応する解と合わせて一次独立になることは、§4.4 で示します。まずは代入で確かめられる例を見ましょう。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (複素2重根の例)">
                <p><InlineMath math="y^{(4)} + 2y'' + y = 0" /> の特性多項式は <InlineMath math="\lambda^4 + 2\lambda^2 + 1 = (\lambda^2 + 1)^2" /> であり、<InlineMath math="\pm i" /> が2重根である（<InlineMath math="\alpha = 0" />、<InlineMath math="\beta = 1" />）。Theorem 4.3-2 より <InlineMath math="\cos x" />、<InlineMath math="\sin x" />、<InlineMath math="x\cos x" />、<InlineMath math="x\sin x" /> は解である。</p>
                <p className="mt-2"><InlineMath math="y = x\cos x" /> を検算する。順に微分すると</p>
                <BlockMath math="\begin{aligned} y' &= \cos x - x\sin x, \\ y'' &= -2\sin x - x\cos x, \\ y''' &= -3\cos x + x\sin x, \\ y^{(4)} &= 4\sin x + x\cos x \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="y^{(4)} + 2y'' + y = 4\sin x + x\cos x - 4\sin x - 2x\cos x + x\cos x = 0" /> となる。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「複素根の場合」を学びました。大切な点を次に整理します。続く §4.4 では「<InlineMath math="n" />階方程式の一般解の構造」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>複素指数関数 <InlineMath math="e^{(\alpha + i\beta)x} = e^{\alpha x}(\cos\beta x + i\sin\beta x)" /> は <InlineMath math="(e^{\lambda x})' = \lambda e^{\lambda x}" /> をみたす。</li>
                    <li>係数が実数なら、複素数値の解の実部と虚部はそれぞれ実数値の解である（Proposition 4.3-1）。</li>
                    <li>特性根 <InlineMath math="\alpha \pm i\beta" /> に対し、<InlineMath math="e^{\alpha x}\cos\beta x" />、<InlineMath math="e^{\alpha x}\sin\beta x" /> が一次独立な実数解になる（Theorem 4.3-1）。</li>
                    <li><InlineMath math="m" /> 重の複素根に対しては <InlineMath math="x^ke^{\alpha x}\cos\beta x" />、<InlineMath math="x^ke^{\alpha x}\sin\beta x" />（<InlineMath math="k < m" />）が解になる（Theorem 4.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
