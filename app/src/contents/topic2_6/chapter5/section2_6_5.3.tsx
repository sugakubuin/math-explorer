import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GeneralVariationOfParameters() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.1 の未定係数法は、右辺が特別な形をしているときにしか使えません。本節では、§3.3 で2階の場合に学んだ定数変化法を <InlineMath math="n" /> 階の方程式に一般化します。定数変化法は、斉次方程式の基本解系さえわかっていれば、右辺が任意の連続関数でも特殊解を与えます。係数が定数である必要もありません。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="n" /> 階方程式への拡張</h2>

            <p>
                <InlineMath math="n" /> 階の場合も、基本解系の係数 <InlineMath math="c_k" /> を関数 <InlineMath math="v_k(x)" /> に置き換えます。未知関数が <InlineMath math="n" /> 個あるので、方程式のほかに <InlineMath math="n - 1" /> 個の補助条件を課し、導関数の計算が簡単になるようにします。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (定数変化法の一般公式)">
                <p>区間 <InlineMath math="I" /> 上の連続関数を係数とする <InlineMath math="n" /> 階線形方程式 <InlineMath math="L[y] = y^{(n)} + p_{n-1}y^{(n-1)} + \cdots + p_0y = q" /> を考える。<InlineMath math="\{\phi_1, \ldots, \phi_n\}" /> を斉次方程式の基本解系、<InlineMath math="W" /> をそのロンスキアンとし、<InlineMath math="W_k" /> をロンスキー行列の第 <InlineMath math="k" /> 列を <InlineMath math="(0, \ldots, 0, q)^\top" /> に置き換えた行列の行列式とする。<InlineMath math="v_k" /> を</p>
                <BlockMath math="v_k' = \frac{W_k}{W} \quad (k = 1, \ldots, n)" />
                <p className="mt-2">をみたす関数とすると、<InlineMath math="y_p = v_1\phi_1 + \cdots + v_n\phi_n" /> は <InlineMath math="L[y] = q" /> の特殊解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.2-1 より <InlineMath math="W" /> は <InlineMath math="I" /> 上で 0 にならないので、<InlineMath math="W_k/W" /> は連続であり、<InlineMath math="v_k" /> は原始関数としてとれる。クラメルの公式より、<InlineMath math="(v_1', \ldots, v_n')" /> は連立1次方程式</p>
                <BlockMath math="\begin{aligned} \sum_{k=1}^{n}v_k'\phi_k^{(j)} &= 0 \ (0 \leq j \leq n - 2), \\ \sum_{k=1}^{n}v_k'\phi_k^{(n-1)} &= q \end{aligned}" />
                <p className="mt-2">の解である。</p>
                <p className="mt-2"><InlineMath math="j = 0, 1, \ldots, n - 1" /> について <InlineMath math="\displaystyle y_p^{(j)} = \sum_kv_k\phi_k^{(j)}" /> が成り立つことを帰納法で示す。<InlineMath math="j = 0" /> では定義そのものである。<InlineMath math="j - 1" />（<InlineMath math="j \leq n - 1" />）で成り立てば、積の微分法と上の連立方程式（<InlineMath math="j - 1 \leq n - 2" /> の式）により</p>
                <BlockMath math="y_p^{(j)} = \sum_kv_k\phi_k^{(j)} + \sum_kv_k'\phi_k^{(j-1)} = \sum_kv_k\phi_k^{(j)}" />
                <p className="mt-2">となる。もう一度微分すると、最後の式より</p>
                <BlockMath math="y_p^{(n)} = \sum_kv_k\phi_k^{(n)} + \sum_kv_k'\phi_k^{(n-1)} = \sum_kv_k\phi_k^{(n)} + q" />
                <p className="mt-2">である。したがって</p>
                <BlockMath math="L[y_p] = \sum_{k=1}^{n}v_kL[\phi_k] + q = q" />
                <p className="mt-2">となり、<InlineMath math="y_p" /> は特殊解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                連立方程式の係数行列はちょうどロンスキー行列であり、ロンスキアンが 0 にならないことが公式の成立を支えています。まず2階の例で使い方を確かめましょう。
            </p>

            <ContentBox type="example" title={<span>Example 5.3-1 (<InlineMath math="y'' + y = \sec x" />)</span>}>
                <p>区間 <InlineMath math="(-\pi/2, \pi/2)" /> で <InlineMath math="y'' + y = \sec x" /> を考える。<InlineMath math="\phi_1 = \cos x" />、<InlineMath math="\phi_2 = \sin x" />、<InlineMath math="W = 1" /> であり</p>
                <BlockMath math="W_1 = \det\begin{pmatrix} 0 & \sin x \\ \sec x & \cos x \end{pmatrix} = -\tan x, \quad W_2 = \det\begin{pmatrix} \cos x & 0 \\ -\sin x & \sec x \end{pmatrix} = 1" />
                <p className="mt-2">である。<InlineMath math="v_1' = -\tan x" /> より <InlineMath math="v_1 = \ln(\cos x)" />、<InlineMath math="v_2' = 1" /> より <InlineMath math="v_2 = x" /> ととれる（この区間で <InlineMath math="\cos x > 0" />）。よって特殊解は</p>
                <BlockMath math="y_p = \cos x\,\ln(\cos x) + x\sin x" />
                <p className="mt-2">である。右辺 <InlineMath math="\sec x" /> は何回微分しても有限個の関数に収まらないので、この例は未定係数法では扱えない。</p>

            </ContentBox>

            <p>
                2階の場合の公式は、§3.3 で導いたものと一致するはずです。
            </p>

            <ContentBox type="remark" title="2階の場合との整合性">
                <p><InlineMath math="n = 2" /> のとき、<InlineMath math="W_1 = \det\begin{pmatrix} 0 & \phi_2 \\ q & \phi_2' \end{pmatrix} = -\phi_2q" />、<InlineMath math="W_2 = \det\begin{pmatrix} \phi_1 & 0 \\ \phi_1' & q \end{pmatrix} = \phi_1q" /> なので、Theorem 5.3-1 の公式は <InlineMath math="v_1' = -\phi_2q/W" />、<InlineMath math="v_2' = \phi_1q/W" /> となり、Theorem 3.3-2 と一致します。また Theorem 5.3-1 の証明は、§3.3 で2階の場合に行った「補助条件を課して導関数を簡単にする」計算を、<InlineMath math="n - 1" /> 個の補助条件に一般化したものです。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">未定係数法が使えない右辺</h2>

            <p>
                定数変化法の利点は、右辺の形を選ばないことです。未定係数法では扱えない右辺と、3階の方程式の例を計算します。
            </p>

            <ContentBox type="example" title={<span>Example 5.3-2 (右辺に <InlineMath math="1/x" /> を含む場合)</span>}>
                <p><InlineMath math="y'' - 2y' + y = e^x/x" />（<InlineMath math="x > 0" />）を考える。基本解系は <InlineMath math="\phi_1 = e^x" />、<InlineMath math="\phi_2 = xe^x" />、<InlineMath math="W = e^{2x}" /> である（Example 4.2-2）。</p>
                <BlockMath math="W_1 = \det\begin{pmatrix} 0 & xe^x \\ e^x/x & (x + 1)e^x \end{pmatrix} = -e^{2x}, \quad W_2 = \det\begin{pmatrix} e^x & 0 \\ e^x & e^x/x \end{pmatrix} = \frac{e^{2x}}{x}" />
                <p className="mt-2">より <InlineMath math="v_1' = -1" />、<InlineMath math="v_2' = 1/x" /> であり、<InlineMath math="v_1 = -x" />、<InlineMath math="v_2 = \ln x" /> ととれる。<InlineMath math="y_p = -xe^x + xe^x\ln x" /> であるが、<InlineMath math="-xe^x" /> は斉次方程式の解なので、特殊解として <InlineMath math="y_p = xe^x\ln x" /> をとれる。</p>
                <p className="mt-2">シフト公式で検算する。<InlineMath math="p(D) = (D - 1)^2" /> なので <InlineMath math="p(D)(e^xu) = e^xD^2u" /> であり、<InlineMath math="u = x\ln x" /> とすると <InlineMath math="u' = \ln x + 1" />、<InlineMath math="u'' = 1/x" /> であるから、<InlineMath math="p(D)y_p = e^x/x" /> となる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.3-3 (コーシーの反復積分公式)">
                <p><InlineMath math="y''' = q(x)" /> を考える。基本解系は <InlineMath math="\{1, x, x^2\}" />、<InlineMath math="W = 2" /> である（Example 3.2-1）。第1列に沿って展開すると</p>
                <BlockMath math="W_1 = \det\begin{pmatrix} 0 & x & x^2 \\ 0 & 1 & 2x \\ q & 0 & 2 \end{pmatrix} = qx^2, \quad W_2 = \det\begin{pmatrix} 1 & 0 & x^2 \\ 0 & 0 & 2x \\ 0 & q & 2 \end{pmatrix} = -2xq, \quad W_3 = \det\begin{pmatrix} 1 & x & 0 \\ 0 & 1 & 0 \\ 0 & 0 & q \end{pmatrix} = q" />
                <p className="mt-2">である。<InlineMath math="\displaystyle v_k(x) = \int_{x_0}^{x}W_k(t)/2\,dt" /> ととると</p>
                <BlockMath math="\begin{aligned} y_p(x) &= \int_{x_0}^{x}\left(\frac{t^2}{2} - xt + \frac{x^2}{2}\right)q(t)\,dt \\ &= \frac{1}{2}\int_{x_0}^{x}(x - t)^2q(t)\,dt \end{aligned}" />
                <p className="mt-2">となる。これは <InlineMath math="q" /> を3回積分したものを1回の積分で表す公式（コーシーの反復積分公式）である。たとえば <InlineMath math="q = 1" />、<InlineMath math="x_0 = 0" /> なら <InlineMath math="\displaystyle y_p = \frac{1}{2}\int_0^x (x - t)^2\,dt = x^3/6" /> となり、確かに <InlineMath math="y_p''' = 1" /> である。</p>

            </ContentBox>

            <p>
                最後に、二つの方法の使い分けをまとめておきます。
            </p>

            <ContentBox type="remark" title="未定係数法と定数変化法の使い分け">
                <p>未定係数法は、定数係数で右辺が多項式・指数関数・三角関数とその積のときにだけ使えますが、積分を計算する必要がなく、手計算では速く確実です。定数変化法は、基本解系がわかっていれば係数が変数でも右辺が何でも使えますが、ロンスキアンと積分の計算が必要で、積分が初等関数で表せないこともあります。Example 5.3-3 のように、定数変化法の結果は積分の形の公式として表せます。この見方を推し進めたのが §5.4 のグリーン関数です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「定数変化法（一般化）」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「グリーン関数の導入」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> 階方程式の定数変化法では、<InlineMath math="n - 1" /> 個の補助条件 <InlineMath math="\displaystyle \sum_kv_k'\phi_k^{(j)} = 0" /> を課し、<InlineMath math="v_k' = W_k/W" /> で係数関数を定める（Theorem 5.3-1）。</li>
                    <li><InlineMath math="W_k" /> はロンスキー行列の第 <InlineMath math="k" /> 列を <InlineMath math="(0, \ldots, 0, q)^\top" /> に置き換えた行列式である。</li>
                    <li><InlineMath math="n = 2" /> では §3.3 の公式に一致する。</li>
                    <li>定数変化法は、<InlineMath math="\sec x" /> や <InlineMath math="e^x/x" /> のように未定係数法が使えない右辺にも使える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
