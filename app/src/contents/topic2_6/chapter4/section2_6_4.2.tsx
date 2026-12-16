import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RepeatedRoots() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.1 では、特性方程式の根が相異なる場合に基本解系を作りました。根が重なると、指数関数だけでは <InlineMath math="n" /> 個の解が揃いません。本節では、指数関数に多項式を掛けた関数が新たな解になることを示し、重根がある場合にも基本解系を構成します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">重根に対応する解</h2>

            <p>
                <InlineMath math="p(D)" /> を「指数関数 × 別の関数」に作用させたとき、指数関数をくくり出せると計算が楽になります。そのための公式を準備します。
            </p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (指数シフト公式)">
                <p><InlineMath math="\lambda" /> を実数、<InlineMath math="u" /> を <InlineMath math="n" /> 回微分可能な関数とすると</p>
                <BlockMath math="p(D)\bigl(u\,e^{\lambda x}\bigr) = e^{\lambda x}\,p(D + \lambda)u" />
                <p className="mt-2">が成り立つ。ここで <InlineMath math="p(D + \lambda)" /> は、多項式 <InlineMath math="p(\mu + \lambda)" /> の <InlineMath math="\mu" /> に <InlineMath math="D" /> を代入した微分作用素である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積の微分法より</p>
                <BlockMath math="D(ue^{\lambda x}) = u'e^{\lambda x} + \lambda ue^{\lambda x} = e^{\lambda x}(D + \lambda)u" />
                <p className="mt-2">である。これを繰り返し使うと、帰納法により <InlineMath math="D^k(ue^{\lambda x}) = e^{\lambda x}(D + \lambda)^ku" /> がわかる。実際、<InlineMath math="k" /> で成り立てば</p>
                <BlockMath math="D^{k+1}(ue^{\lambda x}) = D\bigl(e^{\lambda x}(D + \lambda)^ku\bigr) = e^{\lambda x}(D + \lambda)^{k+1}u" />
                <p className="mt-2">となる。両辺に <InlineMath math="a_k" /> を掛けて足し合わせれば、<InlineMath math="p(D)(ue^{\lambda x}) = e^{\lambda x}p(D + \lambda)u" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                シフト公式を使うと、<InlineMath math="e^{\lambda x}" /> を作用素の外に出す代わりに、<InlineMath math="D" /> が <InlineMath math="D + \lambda" /> に「ずれる」ことになります。具体例で確かめましょう。
            </p>

            <ContentBox type="example" title="Example 4.2-1 (シフト公式の確認)">
                <p><InlineMath math="p(D) = (D - 1)^2" />、<InlineMath math="\lambda = 1" />、<InlineMath math="u = x" /> とすると <InlineMath math="p(D + 1) = D^2" /> であるから</p>
                <BlockMath math="(D - 1)^2(xe^x) = e^xD^2x = 0" />
                <p className="mt-2">となる。直接計算すると、<InlineMath math="y = xe^x" /> について <InlineMath math="y' = (x + 1)e^x" />、<InlineMath math="y'' = (x + 2)e^x" /> であり</p>
                <BlockMath math="y'' - 2y' + y = (x + 2 - 2x - 2 + x)e^x = 0" />
                <p className="mt-2">となって一致する。</p>

            </ContentBox>

            <p>
                Example 4.2-1 では、<InlineMath math="xe^x" /> が <InlineMath math="(D - 1)^2y = 0" /> の解であることがわかりました。一般の重根に対しても同じことが成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (重根に対応する解)">
                <p>実数 <InlineMath math="\lambda" /> が特性多項式 <InlineMath math="p" /> の <InlineMath math="m" /> 重根ならば、<InlineMath math="m" /> 個の関数</p>
                <BlockMath math="e^{\lambda x}, \ xe^{\lambda x}, \ \ldots, \ x^{m-1}e^{\lambda x}" />
                <p className="mt-2">はいずれも <InlineMath math="p(D)y = 0" /> の解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda" /> は <InlineMath math="m" /> 重根なので、多項式 <InlineMath math="q" /> を用いて <InlineMath math="p(\mu) = q(\mu)(\mu - \lambda)^m" /> と書ける。<InlineMath math="\mu" /> を <InlineMath math="\mu + \lambda" /> に置き換えると <InlineMath math="p(\mu + \lambda) = q(\mu + \lambda)\mu^m" /> である。<InlineMath math="0 \leq k \leq m - 1" /> とし、Lemma 4.2-1 を <InlineMath math="u = x^k" /> として使うと</p>
                <BlockMath math="p(D)(x^ke^{\lambda x}) = e^{\lambda x}\,p(D + \lambda)x^k = e^{\lambda x}\,q(D + \lambda)D^mx^k" />
                <p className="mt-2">となる。<InlineMath math="k < m" /> なので <InlineMath math="D^mx^k = 0" /> であり、右辺は 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                2階の方程式で、重根の場合の基本解系と初期値問題を確かめましょう。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (2階の重根の例)">
                <p><InlineMath math="y'' - 2y' + y = 0" /> の特性多項式は <InlineMath math="(\lambda - 1)^2" /> で、<InlineMath math="\lambda = 1" /> が2重根である。Theorem 4.2-1 より <InlineMath math="e^x" />、<InlineMath math="xe^x" /> は解であり、ロンスキアンは</p>
                <BlockMath math="W[e^x, xe^x] = e^x(x + 1)e^x - xe^x \cdot e^x = e^{2x} \neq 0" />
                <p className="mt-2">であるから基本解系である。一般解は <InlineMath math="y = (c_1 + c_2x)e^x" /> である。初期条件 <InlineMath math="y(0) = 1" />、<InlineMath math="y'(0) = 0" /> を課すと、<InlineMath math="y' = (c_1 + c_2 + c_2x)e^x" /> より <InlineMath math="c_1 = 1" />、<InlineMath math="c_1 + c_2 = 0" /> となり、解は <InlineMath math="y = (1 - x)e^x" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本解系の一次独立性</h2>

            <p>
                一般の場合、相異なる根ごとに Theorem 4.2-1 の解を集めると、重複度の合計 <InlineMath math="n" /> 個の解が得られます。これらが一次独立であることを示せば、基本解系の構成が完成します。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (重根がある場合の基本解系)">
                <p>特性多項式 <InlineMath math="p" /> の根がすべて実数であるとし、相異なる根を <InlineMath math="\lambda_1, \ldots, \lambda_r" />、その重複度を <InlineMath math="m_1, \ldots, m_r" />（<InlineMath math="m_1 + \cdots + m_r = n" />）とする。<InlineMath math="n" /> 個の関数</p>
                <BlockMath math="x^ke^{\lambda_jx} \quad (1 \leq j \leq r, \ 0 \leq k \leq m_j - 1)" />
                <p className="mt-2">は一次独立であり、<InlineMath math="p(D)y = 0" /> の基本解系をなす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次の主張を、相異なる指数の個数 <InlineMath math="r" /> についての帰納法で示す。</p>
                <p className="mt-2">（主張）<InlineMath math="\lambda_1, \ldots, \lambda_r" /> が相異なり、多項式 <InlineMath math="P_1, \ldots, P_r" /> について区間上で <InlineMath math="\displaystyle \sum_{j=1}^{r}P_j(x)e^{\lambda_jx} = 0" /> ならば、<InlineMath math="P_1 = \cdots = P_r = 0" /> である。</p>
                <p className="mt-2"><InlineMath math="r = 1" /> のとき、<InlineMath math="e^{\lambda_1x} \neq 0" /> より区間上で <InlineMath math="P_1(x) = 0" /> であり、無限個の根をもつ多項式は 0 である。<InlineMath math="r - 1" /> 個で主張が成り立つとする。関係式に <InlineMath math="e^{-\lambda_1x}" /> を掛けると、<InlineMath math="\mu_j = \lambda_j - \lambda_1" />（<InlineMath math="j \geq 2" />、どれも 0 でない）として</p>
                <BlockMath math="P_1(x) + \sum_{j=2}^{r}P_j(x)e^{\mu_jx} = 0" />
                <p className="mt-2">となる。<InlineMath math="d" /> を <InlineMath math="P_1" /> の次数より大きい整数とし、両辺を <InlineMath math="d" /> 回微分すると、<InlineMath math="D^dP_1 = 0" /> であり、Lemma 4.2-1 より</p>
                <BlockMath math="\sum_{j=2}^{r}Q_j(x)e^{\mu_jx} = 0, \quad Q_j = (D + \mu_j)^dP_j" />
                <p className="mt-2">を得る。<InlineMath math="\mu_j \neq 0" /> のとき、多項式 <InlineMath math="P" /> に対して <InlineMath math="(D + \mu_j)P = \mu_jP + P'" /> は <InlineMath math="P" /> と同じ次数をもち（<InlineMath math="P'" /> は次数が下がるため）、<InlineMath math="P \neq 0" /> なら <InlineMath math="(D + \mu_j)P \neq 0" /> である。よって <InlineMath math="P_j \neq 0" /> ならば <InlineMath math="Q_j \neq 0" /> である。帰納法の仮定より <InlineMath math="Q_j = 0" />（<InlineMath math="j \geq 2" />）なので <InlineMath math="P_j = 0" />（<InlineMath math="j \geq 2" />）となり、最初の関係式から <InlineMath math="P_1e^{\lambda_1x} = 0" />、したがって <InlineMath math="P_1 = 0" /> である。</p>
                <p className="mt-2">さて、<InlineMath math="\displaystyle \sum_{j, k}c_{jk}x^ke^{\lambda_jx} = 0" /> とすると、<InlineMath math="\displaystyle P_j(x) = \sum_kc_{jk}x^k" /> とおけば主張より <InlineMath math="P_j = 0" />、すなわちすべての <InlineMath math="c_{jk} = 0" /> である。よって <InlineMath math="n" /> 個の関数は一次独立である。Theorem 4.2-1 よりどれも解であり、解空間は <InlineMath math="n" /> 次元なので、これらは基本解系をなす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この証明で使ったのは、Lemma 4.2-1 と「<InlineMath math="\mu \neq 0" /> なら <InlineMath math="D + \mu" /> が多項式の次数を変えない」という事実だけです。§4.3 で見るように、どちらも <InlineMath math="\lambda" /> が複素数でも成り立つので、証明は複素数の根に対してもそのまま通用します。4階の方程式で計算してみましょう。
            </p>

            <ContentBox type="example" title="Example 4.2-3 (4階の方程式)">
                <p><InlineMath math="y^{(4)} - 4y'' + 4y = 0" /> の特性多項式は</p>
                <BlockMath math="\lambda^4 - 4\lambda^2 + 4 = (\lambda^2 - 2)^2 = (\lambda - \sqrt{2})^2(\lambda + \sqrt{2})^2" />
                <p className="mt-2">であり、<InlineMath math="\pm\sqrt{2}" /> がそれぞれ2重根である。Theorem 4.2-2 より基本解系は <InlineMath math="\{e^{\sqrt{2}x}, xe^{\sqrt{2}x}, e^{-\sqrt{2}x}, xe^{-\sqrt{2}x}\}" /> であり、一般解は</p>
                <BlockMath math="y = (c_1 + c_2x)e^{\sqrt{2}x} + (c_3 + c_4x)e^{-\sqrt{2}x}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                重根のときになぜ多項式が掛かるのかを、§4.1 の Remark とつなげて説明しておきます。
            </p>

            <ContentBox type="remark" title="重根の解は差商の極限">
                <p>特性根 <InlineMath math="\lambda" /> と <InlineMath math="\mu" /> が相異なれば、<InlineMath math="e^{\lambda x}" /> と <InlineMath math="e^{\mu x}" /> はともに解であり、その線形結合</p>
                <BlockMath math="\frac{e^{\mu x} - e^{\lambda x}}{\mu - \lambda}" />
                <p className="mt-2">も解です。<InlineMath math="\mu \to \lambda" /> とすると、これは <InlineMath math="e^{\lambda x}" /> を <InlineMath math="\lambda" /> で微分したもの、すなわち <InlineMath math="xe^{\lambda x}" /> に近づきます。2つの根が合流して重根になるとき、失われた解の代わりに、この極限が新しい解として現れると考えられます。<InlineMath math="m" /> 重根の場合は、高階の差商の極限として <InlineMath math="x^ke^{\lambda x}" /> が現れます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「重根の場合」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「複素根の場合」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数シフト公式 <InlineMath math="p(D)(ue^{\lambda x}) = e^{\lambda x}p(D + \lambda)u" /> により、作用素の計算が多項式への作用に帰着する（Lemma 4.2-1）。</li>
                    <li><InlineMath math="\lambda" /> が <InlineMath math="m" /> 重根ならば、<InlineMath math="x^ke^{\lambda x}" />（<InlineMath math="0 \leq k \leq m - 1" />）は解である（Theorem 4.2-1）。</li>
                    <li>相異なる根ごとに集めた <InlineMath math="n" /> 個の関数 <InlineMath math="x^ke^{\lambda_jx}" /> は一次独立で、基本解系をなす（Theorem 4.2-2）。</li>
                    <li>重根の解 <InlineMath math="xe^{\lambda x}" /> は、近い2根の解の差商の極限として理解できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
