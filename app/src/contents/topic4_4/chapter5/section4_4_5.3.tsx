import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function BesselZerosAndOrthogonality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">円形の膜の固有振動数は、ベッセル関数の零点で決まります。本節では零点の分布を調べ、零点を使って作る直交関数系による展開を扱います。次数 <InlineMath math="\nu" /> は実数とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">弦の固有振動数は、正弦関数の零点から決まり、等間隔に並びました。円形の膜では、ベッセル関数の零点が同じ役割を果たします。零点は等間隔ではないので、太鼓の倍音は整数比になりません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">零点の存在と配置</h2>
            <p className="leading-relaxed">零点が現れることは、次の比較の原理で確かめます。</p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (スツルムの比較定理)">
                <p><InlineMath math="k > 0" /> とする。<InlineMath math="u" /> が <InlineMath math="[\alpha, \alpha+\pi/k]" /> で <InlineMath math="u'' + q(x)\,u = 0" /> を満たし、そこで <InlineMath math="q" /> が連続で <InlineMath math="q \ge k^2" /> ならば、<InlineMath math="u" /> はこの区間に零点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零点がないとすると、<InlineMath math="u > 0" /> としてよい。<InlineMath math="v = \sin k(x-\alpha)" />、<InlineMath math="W = u'v - uv'" /> とおくと、区間内で</p>
                <BlockMath math="W' = u''v - uv'' = (k^2 - q)\,uv \le 0" />
                <p>である。一方 <InlineMath math="W(\alpha) = -k\,u(\alpha) < 0" />、<InlineMath math="W(\alpha+\pi/k) = k\,u(\alpha+\pi/k) > 0" /> なので、<InlineMath math="W" /> が増加しないことに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これをベッセル関数に適用します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (零点の無限性)">
                <p><InlineMath math="J_\nu" /> は正の零点を無限個もち、正の零点はすべて単根である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u = \sqrt{x}\,J_\nu(x)" /> は次の方程式を満たす。</p>
                <BlockMath math="u'' + \left(1 - \frac{\nu^2 - 1/4}{x^2}\right)u = 0" />
                <p>十分大きい <InlineMath math="x" /> では <InlineMath math="u" /> の係数は <InlineMath math="1/4" /> 以上である。Lemma 5.3-1 を <InlineMath math="k = 1/2" /> として使うと、そのような範囲の長さ <InlineMath math="2\pi" /> の区間には必ず <InlineMath math="u" /> の零点がある。また <InlineMath math="x_0 > 0" /> で <InlineMath math="J_\nu = J_\nu' = 0" /> ならば、解の一意性から <InlineMath math="J_\nu = 0" /> となってしまう。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">零点を番号で表す記号を用意します。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (零点の記号)">
                <p><InlineMath math="J_\nu" /> の正の零点を小さい順に並べ、第 <InlineMath math="k" /> 番目を <InlineMath math="j_{\nu,k}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (数値)">
                <p><InlineMath math="J_{1/2}" /> の零点は <InlineMath math="j_{1/2,k} = k\pi" /> である。また <InlineMath math="j_{0,1} \approx 2.4048" />、<InlineMath math="j_{0,2} \approx 5.5201" />、<InlineMath math="j_{1,1} \approx 3.8317" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<><InlineMath math="J_0" /> と <InlineMath math="J_1" /> の零点。</>}>
                <Fig5_3_1 />
            </Figure>
            <p className="leading-relaxed">次数が1つ違う関数の零点は、交互に並びます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (零点の交錯)">
                <p><InlineMath math="\nu > -1" /> のとき、<InlineMath math="J_\nu" /> と <InlineMath math="J_{\nu+1}" /> の正の零点は交互に現れる。最も小さいものは <InlineMath math="J_\nu" /> の零点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x^{-\nu}J_\nu" /> の導関数は <InlineMath math="-x^{-\nu}J_{\nu+1}" /> なので、ロルの定理により、<InlineMath math="J_\nu" /> の隣り合う零点の間に <InlineMath math="J_{\nu+1}" /> の零点がある。<InlineMath math="x^{\nu+1}J_{\nu+1}" /> の導関数は <InlineMath math="x^{\nu+1}J_\nu" /> なので、<InlineMath math="J_{\nu+1}" /> の隣り合う零点の間に <InlineMath math="J_\nu" /> の零点がある。<InlineMath math="x^{\nu+1}J_{\nu+1}" /> は <InlineMath math="x \to 0" /> で <InlineMath math="0" /> に近づくので、<InlineMath math="0" /> と <InlineMath math="J_{\nu+1}" /> の最初の零点の間にも <InlineMath math="J_\nu" /> の零点がある。単根性から、共通の正の零点はない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">比較定理は、解の振動の速さを係数の大きさで比べる方法です。変数が大きいところでは、変形した方程式の係数は <InlineMath math="1" /> に近づきます。そのため、解は正弦関数と同じくらいの間隔で零点をもちます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">直交性</h2>
            <p className="leading-relaxed">区間 <InlineMath math="(0,1)" /> で、零点を使って伸縮した関数を考えます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (直交関係)">
                <p><InlineMath math="\nu > -1" /> とし、<InlineMath math="j_k = j_{\nu,k}" /> と書く。次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\int_0^1J_\nu(j_mx)\,J_\nu(j_nx)\,x\,dx \\ &= \frac{\delta_{mn}}{2}\,J_{\nu+1}(j_n)^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u = J_\nu(\alpha x)" /> は <InlineMath math="(xu')' + (\alpha^2x - \nu^2/x)u = 0" /> を満たす。<InlineMath math="v = J_\nu(\beta x)" /> の式と組み合わせると</p>
                <BlockMath math="\bigl(x(u'v - uv')\bigr)' = (\beta^2-\alpha^2)\,x\,uv" />
                <p>となる。<InlineMath math="\nu > -1" /> なので左辺の括弧は <InlineMath math="x \to 0" /> で <InlineMath math="0" /> になる。<InlineMath math="\alpha" />、<InlineMath math="\beta" /> が異なる零点なら、<InlineMath math="x = 1" /> でも <InlineMath math="0" /> となり直交する。<InlineMath math="\alpha = j_n" /> に固定して <InlineMath math="\beta \to \alpha" /> とすると、積分は <InlineMath math="J_\nu'(j_n)^2/2" /> に近づく。Theorem 5.2-1 より <InlineMath math="J_\nu'(j_n) = -J_{\nu+1}(j_n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">直交性から、零点がすべて実数であることもわかります。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (零点の実数性)">
                <p><InlineMath math="\nu > -1" /> のとき、<InlineMath math="z^{-\nu}J_\nu(z)" /> の零点はすべて実数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実数でない零点 <InlineMath math="\alpha" /> があれば、係数が実数なので <InlineMath math="\bar\alpha" /> も零点である。<InlineMath math="\alpha" /> が純虚数 <InlineMath math="iy" /> の場合、級数の各項は正になり、零にならない。それ以外では <InlineMath math="\alpha^2 \ne \bar\alpha^2" /> なので、上の証明の等式から <InlineMath math="\displaystyle \int_0^1|J_\nu(\alpha x)|^2x\,dx = 0" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">直交性は、同じ次数で異なる零点を使った関数の間に成り立ちます。次数そのものは固定されていることに注意してください。重みの <InlineMath math="x" /> は、極座標の面積要素に由来します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">フーリエ＝ベッセル展開</h2>

            <ContentBox type="theorem" title="Theorem 5.3-4 (完全性)">
                <p><InlineMath math="\nu \ge 0" /> のとき、<InlineMath math="\{J_\nu(j_{\nu,k}x)\}_{k\ge1}" /> は <InlineMath math="L^2((0,1), x\,dx)" /> の完全直交系である。<InlineMath math="f" /> の展開を<b>フーリエ＝ベッセル級数</b>といい、係数は次の通りである。</p>
                <BlockMath math="c_k = \frac{2}{J_{\nu+1}(j_k)^2} \int_0^1f(x)\,J_\nu(j_kx)\,x\,dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>係数の式は Theorem 5.3-3 による。完全性を示すために、作用素 <InlineMath math="Ly = -(xy')'/x + \nu^2y/x^2" /> を、原点で有界、<InlineMath math="y(1) = 0" /> の条件で考える。<InlineMath math="x" />、<InlineMath math="t" /> の小さい方を <InlineMath math="x_<" />、大きい方を <InlineMath math="x_>" /> と書き、次の核を定める。</p>
                <BlockMath math="\begin{aligned} G &= \frac{x_<^{\nu}\,(x_>^{-\nu} - x_>^{\nu})}{2\nu} \quad (\nu > 0) \\ G &= -\log x_> \quad (\nu = 0) \end{aligned}" />
                <p><InlineMath math="\displaystyle (Tf)(x) = \int_0^1G(x,t)f(t)\,t\,dt" /> とおくと、<InlineMath math="u = Tf" /> は <InlineMath math="Lu = f" />、<InlineMath math="u(1) = 0" /> を満たし、原点で有界である。<InlineMath math="G" /> は対称で2乗可積分である。<InlineMath math="u = 0" /> ならば <InlineMath math="f = Lu = 0" /> なので <InlineMath math="T" /> は単射である。よって 3-5 微分方程式II の Lemma 5.4-1 により、<InlineMath math="T" /> の固有関数は完全である。固有値 <InlineMath math="\mu \ne 0" /> の固有関数 <InlineMath math="\phi" /> は、<InlineMath math="L\phi = \phi/\mu" /> の原点で有界な解で <InlineMath math="\phi(1) = 0" /> を満たす。<InlineMath math="1/\mu \le 0" /> ではそのような解はないので、<InlineMath math="\phi" /> は <InlineMath math="J_\nu(x/\sqrt{\mu})" /> の定数倍で、<InlineMath math="1/\sqrt{\mu}" /> は <InlineMath math="J_\nu" /> の零点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定数関数を展開してみます。</p>

            <ContentBox type="example" title="Example 5.3-2 (定数関数の展開)">
                <p><InlineMath math="\nu = 0" /> では、<InlineMath math="(xJ_1)' = xJ_0" /> より <InlineMath math="\displaystyle \int_0^1J_0(j_kx)\,x\,dx = J_1(j_k)/j_k" /> である。したがって <InlineMath math="L^2" /> の意味で次が成り立つ。</p>
                <BlockMath math="1 = \sum_{k=1}^\infty\frac{2}{j_k\,J_1(j_k)}\,J_0(j_kx)" />
            </ContentBox>
            <p className="leading-relaxed">展開の係数は、直交性を使って積分で求まります。展開は区間の端で <InlineMath math="0" /> になる関数の和なので、端で値が <InlineMath math="0" /> でない関数では、端の近くの収束が遅くなります。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="零点の漸近的な間隔">
                <p>大きな零点では、<InlineMath math="J_\nu" /> は余弦関数に近づくため、隣り合う零点の間隔は <InlineMath math="\pi" /> に近づきます。固有振動数が整数比にならないことが、太鼓の音が弦楽器のように明確な音程をもちにくい理由です。</p>
            </ContentBox>
            <p className="leading-relaxed">本節の結果により、円形の領域でのフーリエ級数にあたる道具がそろいました。次節では、第2の解と、指数的にふるまう変形ベッセル関数を導入します。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="J_\nu" /> は無限個の単純な正の零点をもち、次数が1つ違う関数と交錯する（Theorem 5.3-1、Theorem 5.3-2）。</li>
                    <li><InlineMath math="J_\nu(j_{\nu,k}x)" /> は重み <InlineMath math="x" /> で直交する（Theorem 5.3-3）。</li>
                    <li>フーリエ＝ベッセル系は完全である（Theorem 5.3-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
