import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_2 } from '../figures/Figures';

export default function OrthonormalSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">有限次元では、正規直交基底を使うとベクトルは座標で表せます。無限次元でも、互いに直交する単位ベクトルの列を使って座標を考えます。本節では、その座標の2乗和が元の長さの2乗を超えないことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規直交系</h2>
            <p className="leading-relaxed">長さ <InlineMath math="1" /> で互いに直交するベクトルの族を考えます。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (正規直交系とフーリエ係数)">
                <p>内積空間の族 <InlineMath math="(e_\lambda)" /> が</p>
                <BlockMath math="\langle e_\lambda, e_\mu\rangle = \delta_{\lambda\mu}" />
                <p>を満たすとき、<b>正規直交系（orthonormal system, ONS）</b>という。<InlineMath math="\langle x, e_\lambda\rangle" /> を、<InlineMath math="x" /> のこの系に関する<b>フーリエ係数（Fourier coefficient）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (標準的な正規直交系)">
                <p><InlineMath math="\ell^2" /> の標準ベクトル <InlineMath math="(e_n)" />、<InlineMath math="L^2(0,2\pi)" /> の <InlineMath math="e^{int}/\sqrt{2\pi}" />（<InlineMath math="n \in \mathbb{Z}" />）は正規直交系である。実の三角関数系 <InlineMath math="1/\sqrt{2\pi}" />、<InlineMath math="\cos nt/\sqrt{\pi}" />、<InlineMath math="\sin nt/\sqrt{\pi}" /> も同様である。</p>
            </ContentBox>
            <p className="leading-relaxed">線形独立な列からは、グラム＝シュミットの方法で正規直交系を作れます。この方法では、<InlineMath math="x_n" /> から、それまでに作った <InlineMath math="e_1, \ldots, e_{n-1}" /> の方向の成分を引き、残りを長さ <InlineMath math="1" /> に正規化します。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (グラム＝シュミットの直交化)">
                <p><InlineMath math="(x_n)" /> を内積空間の1次独立な列とする。正規直交系 <InlineMath math="(e_n)" /> で、すべての <InlineMath math="n" /> について <InlineMath math="e_1, \ldots, e_n" /> と <InlineMath math="x_1, \ldots, x_n" /> が同じ部分空間を張るものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e_1 = x_1/\|x_1\|" /> とする。<InlineMath math="e_1, \ldots, e_{n-1}" /> まで作れたとして</p>
                <BlockMath math="v_n = x_n - \sum_{k<n} \langle x_n, e_k\rangle e_k" />
                <p>とおく。1次独立性より <InlineMath math="v_n \ne 0" /> であり、<InlineMath math="v_n" /> は各 <InlineMath math="e_k" />（<InlineMath math="k<n" />）に直交する。<InlineMath math="e_n = v_n/\|v_n\|" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">多項式の列に適用してみます。</p>

            <ContentBox type="example" title="Example 7.3-2 (ルジャンドル多項式)">
                <p><InlineMath math="L^2(-1,1)" /> で <InlineMath math="1, t, t^2" /> を直交化すると <InlineMath math="1/\sqrt{2}" />、<InlineMath math="\sqrt{3/2}\,t" />、<InlineMath math="\sqrt{45/8}\,(t^2 - 1/3)" /> を得る。</p>
            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>直交化で得られる 3 つの関数。</>}>
                <Fig7_3_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベッセルの不等式</h2>
            <p className="leading-relaxed">正規直交系で <InlineMath math="x" /> を近似するとき、最良の係数はフーリエ係数です。有限次元でいえば、<InlineMath math="x" /> をいくつかの直交する方向に正射影して足し合わせたものが、それらの方向で作れる点のうち <InlineMath math="x" /> に最も近い点になる、ということです。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (最良近似とベッセルの不等式)">
                <p><InlineMath math="e_1, \ldots, e_n" /> を正規直交系とする。任意の <InlineMath math="x" /> とスカラー <InlineMath math="c_k" /> に対して</p>
                <BlockMath math="\begin{aligned} &\Bigl\|x - \sum_{k=1}^n c_k e_k\Bigr\|^2 \\ &\quad = \|x\|^2 - \sum_{k=1}^n |\langle x, e_k\rangle|^2 \\ &\qquad + \sum_{k=1}^n |c_k - \langle x, e_k\rangle|^2 \end{aligned}" />
                <p>が成り立つ。とくに可算な正規直交系に対して、次の<b>ベッセルの不等式（Bessel inequality）</b>が成り立つ。</p>
                <BlockMath math="\sum_{k=1}^\infty |\langle x, e_k\rangle|^2 \le \|x\|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a_k = \langle x, e_k\rangle" /> とおくと、左辺は <InlineMath math="\displaystyle \|x\|^2 - 2\,\mathrm{Re}\sum \overline{c_k} a_k + \sum|c_k|^2" /> である。これは <InlineMath math="\displaystyle \|x\|^2 - \sum|a_k|^2 + \sum|c_k - a_k|^2" /> に等しい。<InlineMath math="c_k = a_k" /> とすると左辺は非負なので <InlineMath math="\displaystyle \sum_{k\le n}|a_k|^2 \le \|x\|^2" /> となる。<InlineMath math="n \to \infty" /> とすればベッセルの不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この等式は、<InlineMath math="\displaystyle \sum c_k e_k" /> による近似の誤差が <InlineMath math="c_k = \langle x, e_k\rangle" /> のとき最小になることを示します。不等式からは、係数が小さくなることもわかります。</p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (フーリエ係数の消滅)">
                <p>ヒルベルト空間の可算な正規直交系に対し、<InlineMath math="k \to \infty" /> で</p>
                <BlockMath math="\langle x, e_k\rangle \to 0" />
                <p>となる。すなわち <InlineMath math="e_k \rightharpoonup 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>収束級数の一般項は <InlineMath math="0" /> に収束するので、<InlineMath math="\langle x, e_k\rangle \to 0" /> である。したがって、すべての <InlineMath math="x" /> で <InlineMath math="\langle e_k, x\rangle \to 0" /> となる。これが弱収束 <InlineMath math="e_k \rightharpoonup 0" /> であることは、ヒルベルト空間の有界線形汎関数がすべて内積で表されること（Theorem 7.5-1）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">三角関数系に適用すると、次の事実になります。</p>

            <ContentBox type="example" title="Example 7.3-3 (リーマン＝ルベーグの補題の特別な場合)">
                <p><InlineMath math="f \in L^2(0,2\pi)" /> に対し、<InlineMath math="\displaystyle \int_0^{2\pi} f(t)e^{-int}\,dt \to 0" />（<InlineMath math="|n| \to \infty" />）となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フーリエ級数の収束</h2>
            <p className="leading-relaxed">係数の2乗和が有限なら、級数はヒルベルト空間で収束します。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (正規直交級数の収束)">
                <p><InlineMath math="(e_k)" /> をヒルベルト空間 <InlineMath math="H" /> の正規直交系とし、<InlineMath math="E" /> をその張る閉部分空間とする。任意の <InlineMath math="x" /> に対し級数 <InlineMath math="\displaystyle \sum \langle x, e_k\rangle e_k" /> は収束し、次が成り立つ。</p>
                <BlockMath math="P_E x = \sum_{k=1}^\infty \langle x, e_k\rangle e_k" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ベッセルの不等式より <InlineMath math="\displaystyle \sum|\langle x,e_k\rangle|^2 < \infty" /> なので、Theorem 6.4-1 より級数は収束する。和を <InlineMath math="y" /> とすると <InlineMath math="y \in E" /> である。内積の連続性より <InlineMath math="\langle x - y, e_j\rangle = 0" /> がすべての <InlineMath math="j" /> で成り立つ。よって <InlineMath math="x - y \in E^\perp" /> となり、Theorem 7.2-1 より <InlineMath math="y = P_E x" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">系が小さすぎると、和は <InlineMath math="x" /> に戻りません。</p>

            <ContentBox type="example" title="Example 7.3-4 (ベッセルの不等式が真の不等号になる例)">
                <p><InlineMath math="\ell^2" /> で <InlineMath math="e_1" /> を除いた系 <InlineMath math="(e_2, e_3, \ldots)" /> を考える。<InlineMath math="x = e_1" /> はすべてのフーリエ係数が <InlineMath math="0" /> で、<InlineMath math="\displaystyle \sum|\langle x,e_k\rangle|^2 = 0 < 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="非可算な正規直交系">
                <p>添字集合が非可算でも、<InlineMath math="x" /> に対し <InlineMath math="\langle x, e_\lambda\rangle \ne 0" /> となる <InlineMath math="\lambda" /> は高々可算個です。ベッセルの不等式を有限部分和に使うと、絶対値が <InlineMath math="1/m" /> より大きい係数は <InlineMath math="m^2\|x\|^2" /> 個未満だからです。したがって、本節の結果は一般の正規直交系にも拡張できます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規直交系に関する内積をフーリエ係数という（Definition 7.3-1）。</li>
                    <li>フーリエ係数は最良近似を与え、ベッセルの不等式が成り立つ（Theorem 7.3-1）。</li>
                    <li><InlineMath math="\displaystyle \sum\langle x,e_k\rangle e_k" /> は、系が張る閉部分空間への射影である（Theorem 7.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
