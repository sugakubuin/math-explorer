import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_3 } from '../figures/Figures';

export default function HopfBifurcation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">線形化の固有値の組が、パラメータの変化とともに虚軸を横切るとき、平衡点の近くに周期軌道が生まれます。これがホップ分岐で、化学反応の振動や、神経細胞の発火など、自励振動の発生を説明する基本的な機構です。本節では、ホップ分岐の条件を述べ、標準形から周期軌道の存在と安定性を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホップ分岐の条件</h2>
            <p className="leading-relaxed">平面上の系 <InlineMath math="\dot x = f(x,\mu)" />（<InlineMath math="x\in\mathbb{R}^2,\ \mu\in\mathbb{R}" />）で、すべての <InlineMath math="\mu" /> について <InlineMath math="f(0,\mu) = 0" /> とし、原点でのヤコビ行列の固有値を <InlineMath math="\alpha(\mu)\pm i\omega(\mu)" /> とします。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (ホップ分岐の条件)">
                <p>次の3つの条件を、<b>ホップ分岐の条件</b>という。ここで <InlineMath math="f" /> は <InlineMath math="C^5" /> 級とする。</p>
                <p>(H1) <InlineMath math="\alpha(0) = 0,\ \omega(0) = \omega_0>0" />（固有値が虚軸上にある）。</p>
                <p>(H2) <InlineMath math="\alpha'(0)\ne0" />（固有値が虚軸を横断する）。</p>
                <p>(H3) <InlineMath math="\ell_1\ne0" />。ここで <InlineMath math="\ell_1" /> は、<InlineMath math="\mu = 0" /> の系を、Proposition 4.3-1 の標準形 <InlineMath math="\dot z = i\omega_0z+c_1z|z|^2+\cdots" /> にしたときの <InlineMath math="\ell_1 = \mathrm{Re}\,c_1" />（<b>第1リャプノフ係数</b>）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (標準形での確認)">
                <p><InlineMath math="\dot z = (\mu+i)z+c_1z|z|^2" /> は、<InlineMath math="\alpha(\mu) = \mu,\ \omega = 1" /> で、(H1) と (H2) を満たす。第1リャプノフ係数は <InlineMath math="\ell_1 = \mathrm{Re}\,c_1" /> である。<InlineMath math="c_1 = -1" /> のとき <InlineMath math="\ell_1 = -1<0" /> で、<InlineMath math="c_1 = 1+2i" /> のとき <InlineMath math="\ell_1 = 1>0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">標準形の極座標表示から、周期軌道の存在が読み取れます。極座標では、<InlineMath math="r" /> の方程式が <InlineMath math="\theta" /> を含まないので、<InlineMath math="r" /> が一定の値にとどまる解、すなわち円の形をした周期軌道を、1 変数の方程式の零点として求められます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (標準形の周期軌道)">
                <p>系 <InlineMath math="\dot r = \alpha r+\ell_1r^3,\ \dot\theta = \omega+\beta r^2" />（<InlineMath math="\ell_1\ne0" />）では、<InlineMath math="-\alpha/\ell_1>0" /> のとき、半径 <InlineMath math="r_* = \sqrt{-\alpha/\ell_1}" /> の周期軌道がただ1つ存在し、<InlineMath math="\ell_1<0" /> なら安定、<InlineMath math="\ell_1>0" /> なら不安定である。<InlineMath math="-\alpha/\ell_1\le0" /> のときは、周期軌道は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>円周 <InlineMath math="r = r_*>0" /> が閉軌道であることは、<InlineMath math="\dot r = 0" />、<InlineMath math="\dot\theta = \omega+\beta r_*^2\ne0" />（<InlineMath math="r_*" /> が小さいとき）から従う。<InlineMath math="r>0" /> で <InlineMath math="\dot r = r(\alpha+\ell_1r^2) = 0" /> となる <InlineMath math="r" /> は、<InlineMath math="r_*" /> のみで、これが存在する条件は <InlineMath math="-\alpha/\ell_1>0" /> である。安定性は <InlineMath math="g(r) = \alpha r+\ell_1r^3" /> の導関数 <InlineMath math="g'(r_*) = \alpha+3\ell_1r_*^2 = -2\alpha" /> の符号による。<InlineMath math="-\alpha/\ell_1>0" /> で <InlineMath math="\ell_1<0" /> なら <InlineMath math="\alpha>0" /> で、<InlineMath math="g'(r_*)<0" />（安定）、<InlineMath math="\ell_1>0" /> なら <InlineMath math="\alpha<0" /> で <InlineMath math="g'(r_*)>0" />（不安定）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホップ分岐定理</h2>
            <p className="leading-relaxed">もとの系の高次の項があっても、標準形の結論は保たれます。周期軌道が <InlineMath math="\mu" /> のどちらの側に生まれるか、またそれが安定か不安定かは、固有値が虚軸を横切る向き <InlineMath math="\alpha'(0)" /> と、第1リャプノフ係数 <InlineMath math="\ell_1" /> の符号で決まります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (ホップ分岐定理)">
                <p>(H1)(H2)(H3) が成り立つとする。このとき原点の近傍と <InlineMath math="\mu = 0" /> の近傍で、<InlineMath math="\mu\alpha'(0)\ell_1<0" /> の側に、周期軌道 <InlineMath math="\Gamma_\mu" /> がただ1つ存在し、次が成り立つ。</p>
                <BlockMath math="r(\Gamma_\mu) = \sqrt{-\frac{\alpha'(0)\,\mu}{\ell_1}}+O(|\mu|), \qquad T(\Gamma_\mu) = \frac{2\pi}{\omega_0}+O(\mu)" />
                <p><InlineMath math="\ell_1<0" /> なら、<InlineMath math="\Gamma_\mu" /> は安定で（<b>超臨界ホップ分岐</b>）、<InlineMath math="\ell_1>0" /> なら不安定である（<b>劣臨界ホップ分岐</b>）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>複素座標 <InlineMath math="z" /> をとり、Theorem 4.3-1 により、<InlineMath math="N = 5" /> までの標準形を、パラメータ <InlineMath math="\mu" /> に依存させて作る。</p>
                <BlockMath math="\begin{aligned}\dot z = \bigl(\alpha(\mu)+i\omega(\mu)\bigr)z&+c_1(\mu)z|z|^2\\&+c_2(\mu)z|z|^4+O(|z|^6)\end{aligned}" />
                <p>極座標では <InlineMath math="\dot r = \alpha r+\ell_1r^3+\ell_2r^5+O(r^6)" />、<InlineMath math="\dot\theta = \omega+O(r^2)" /> となる。<InlineMath math="r = \sqrt{|\mu|}\,\rho" /> と尺度を変え、時間を <InlineMath math="|\mu|" /> 倍して整理すると、<InlineMath math="\rho" /> の方程式は <InlineMath math="\dot\rho = \rho\bigl(\mathrm{sgn}(\mu)\alpha'(0)+\ell_1\rho^2\bigr)+O(\sqrt{|\mu|})" /> の形になる。<InlineMath math="O(\sqrt{|\mu|})" /> の項は、<InlineMath math="\theta" /> に依存するので、<InlineMath math="\theta" /> を独立変数として、ポアンカレ写像（§6.1）を、<InlineMath math="\sqrt{|\mu|}" /> について摂動の形で表す。<InlineMath math="\sqrt{|\mu|} = 0" /> の極限で、Proposition 5.3-1 の単純な零点 <InlineMath math="\rho_* = \sqrt{-\mathrm{sgn}(\mu)\alpha'(0)/\ell_1}" /> が現れる。この零点は、非退化（微分が <InlineMath math="-2\mathrm{sgn}(\mu)\alpha'(0)\ne0" />）なので、陰関数定理により、<InlineMath math="\sqrt{|\mu|}" /> が小さいとき、ポアンカレ写像の不動点がただ1つ存在する。その安定性は、不動点での微分の符号が保たれるので、Proposition 5.3-1 と同じになる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な化学反応のモデルで、ホップ分岐の条件を確かめます。</p>

            <ContentBox type="example" title="Example 5.3-2 (ブラッセレーター)">
                <p><InlineMath math="\dot x = A-(B+1)x+x^2y,\ \dot y = Bx-x^2y" />（<InlineMath math="A>0" />）の平衡点は <InlineMath math="(x_0,y_0) = (A,B/A)" /> で、これを原点に移して考える。ヤコビ行列は、次のとおりである。</p>
                <BlockMath math="\begin{pmatrix}B-1&A^2\\-B&-A^2\end{pmatrix}" />
                <p>跡は <InlineMath math="\tau = B-1-A^2" />、行列式は <InlineMath math="\Delta = A^2>0" /> である。<InlineMath math="B_0 = 1+A^2" /> で <InlineMath math="\tau = 0" /> となり、固有値は <InlineMath math="\pm i\sqrt\Delta = \pm iA" /> である。固有値の実部は <InlineMath math="\alpha = \tau/2" /> で、<InlineMath math="\mu = B-B_0" /> に対し <InlineMath math="\alpha'(0) = 1/2\ne0" /> で、横断性が成り立つ。したがって、<InlineMath math="\ell_1\ne0" /> であれば、<InlineMath math="B = B_0" /> でホップ分岐が起こる。</p>
            </ContentBox>
            <p className="leading-relaxed">定理の仮定 (H3) が本質的であることを、反例で見ます。</p>

            <ContentBox type="example" title="Example 5.3-3 (ファン・デル・ポール方程式)">
                <p><InlineMath math="\dot x = y,\ \dot y = -x+\mu(1-x^2)y" /> のヤコビ行列は、原点で <InlineMath math="\begin{pmatrix}0&1\\-1&\mu\end{pmatrix}" /> で、固有値は <InlineMath math="\mu/2\pm i\sqrt{1-\mu^2/4}" /> である。(H1)(H2) は成り立つが、<InlineMath math="\mu = 0" /> で系は線形（<InlineMath math="\ddot x = -x" />）なので、<InlineMath math="c_1 = 0" />、すなわち <InlineMath math="\ell_1 = 0" /> で、(H3) が成り立たない。実際、<InlineMath math="\mu>0" /> が小さいときの周期軌道の半径は、<InlineMath math="\mu\to0" /> で <InlineMath math="2" /> に近づき、<InlineMath math="0" /> には収束しない。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>ファン・デル・ポール方程式の軌道（<InlineMath math="\mu=0.3" /> の場合）。</>}>
                <Fig5_3_3 />
            </Figure>

            <p className="leading-relaxed">最後に、離散時間への拡張に触れます。</p>

            <ContentBox type="remark" title="離散時間のホップ分岐と周期軌道の現れ方">
                <p>写像の不動点の固有値が、複素共役の組として単位円周を横切るとき、ナイマルク＝サッカー分岐が起こり、不動点のまわりに閉曲線（不変円）が生まれます。この閉曲線上の動きは、円周上の写像として、回転数（§2.3）で特徴づけられ、回転数が有理数のところで周期軌道が、無理数のところで準周期的な運動が現れます。また、劣臨界の場合は、不安定な周期軌道が、平衡点が安定な側に生まれます。パラメータが臨界値を超えると、系は小さな振動に移らず、遠くにある別の安定な状態に飛びます（硬い励起とヒステリシスの原因です）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ホップ分岐は、固有値の横断条件と、第1リャプノフ係数が <InlineMath math="0" /> でないことで特徴づけられる（Definition 5.3-1）。</li>
                    <li>標準形の動径方程式から、周期軌道の半径と安定性が決まる（Proposition 5.3-1）。</li>
                    <li>高次の項があっても、周期軌道は、半径 <InlineMath math="O(\sqrt{|\mu|})" /> で一意に存在し、<InlineMath math="\ell_1" /> の符号で安定性が決まる（Theorem 5.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
