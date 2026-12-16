import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IntegrationOfForms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">向き付けられた多様体の上では、<InlineMath math="n" />-形式を積分できます。局所的には通常の重積分で定め、1の分割で足し合わせます。座標の取り方によらないことは、変数変換公式が保証します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積分を定義するときの難しさは、座標の取り方によらないことを保証する点にあります。<InlineMath math="n" /> 次の形式は、座標変換でヤコビ行列式が掛かるので、変数変換の公式とちょうど合います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">準備：累次積分</h2>
            <p className="leading-relaxed">累次積分は、長方形の上の場合がよく知られています。ここでは <InlineMath math="n" /> 変数の場合を確かめておきます。</p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (直方体上の累次積分)">
                <p><InlineMath math="f" /> を直方体 <InlineMath math="Q = Q' \times [a,b] \subset \mathbb{R}^n" /> 上の連続関数とすると、次が成り立つ。</p>
                <BlockMath math="\int_Qf = \int_{Q'}\Bigl(\int_a^bf(x', t)\,dt\Bigr)dx'" />
                <p>とくに、連続関数の直方体上の積分は、1変数の積分を任意の順で繰り返して計算できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle g(x') = \int_a^bf(x',t)\,dt" /> は、<InlineMath math="f" /> の一様連続性より連続である。<InlineMath math="Q'" /> の分割の代表点 <InlineMath math="\xi_i" /> と、<InlineMath math="[a,b]" /> の分割の小区間 <InlineMath math="I_j" /> をとる。積分の平均値の定理より、<InlineMath math="\displaystyle \int_{I_j}f(\xi_i,t)\,dt = f(\xi_i, \tau_{ij})|I_j|" /> となる <InlineMath math="\tau_{ij}" /> がある。これを足すと、<InlineMath math="g" /> のリーマン和は <InlineMath math="f" /> のリーマン和に一致する。分割を細かくした極限をとる。変数の順番は入れ替えられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">累次積分の補題は、後でストークスの定理を証明するときに使います。1つの変数について先に積分し、微積分の基本定理を適用するためです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">形式の積分</h2>
            <p className="leading-relaxed">台がコンパクトな <InlineMath math="n" />-形式の全体を <InlineMath math="\Omega^n_c" /> と書きます。<InlineMath math="\mathbb{R}^n" /> の開集合の <InlineMath math="\omega = f\,dx^1 \wedge \cdots \wedge dx^n \in \Omega^n_c" /> には、<InlineMath math="\int\omega = \int f\,dx^1 \cdots dx^n" /> を対応させます。積分は、台を含む直方体の上でとります。</p>

            <ContentBox type="lemma" title="Lemma 7.3-2 (微分同相による不変性)">
                <p><InlineMath math="F : U \to V" /> を <InlineMath math="\mathbb{R}^n" /> の開集合の間の微分同相写像で、ヤコビ行列式が正とする。<InlineMath math="\omega \in \Omega^n_c(V)" /> に対して次が成り立つ。</p>
                <BlockMath math="\int_UF^*\omega = \int_V\omega" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\omega = g\,dy^1 \wedge \cdots \wedge dy^n" /> とする。<InlineMath math="F^{-1}(\mathrm{supp}\,g)" /> はコンパクトなので、これを内部に含む有限個の閉立方体の和 <InlineMath math="E \subset U" /> がとれ、<InlineMath math="E" /> の境界の体積は <InlineMath math="0" /> である。微分積分学の変数変換公式（2-2 微分積分学II の Theorem 10.4-1）より</p>
                <BlockMath math="\int_{F(E)}g = \int_E(g \circ F)\,|\det DF|" />
                <p>である。<InlineMath math="\det DF > 0" /> なので、右辺は Proposition 6.4-1 より <InlineMath math="\int F^*\omega" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">向きを保つという条件は、行列式の絶対値を外すために必要です。向きを逆にする座標では、積分の符号が反対になります。</p>
            <p className="leading-relaxed">定義では1の分割を使いますが、実際の計算では、測度が <InlineMath math="0" /> の部分を除いた1つか2つのチャートで済むことが多いです。除いた部分は、積分の値に影響しないからです。この方法は、球面やトーラスの積分でよく使われます。</p>

            <p className="leading-relaxed">この不変性があるので、局所的な積分を貼り合わせられます。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (形式の積分)">
                <p>向き付けられた <InlineMath math="n" /> 次元多様体 <InlineMath math="M" />（<InlineMath math="n \ge 1" />）と <InlineMath math="\omega \in \Omega^n_c(M)" /> に対し、正の向きのチャート <InlineMath math="(U_\alpha,\varphi_\alpha)" /> の被覆と、従属する1の分割 <InlineMath math="\psi_\alpha" /> をとり</p>
                <BlockMath math="\int_M\omega = \sum_\alpha\int_{\varphi_\alpha(U_\alpha)} (\varphi_\alpha^{-1})^*(\psi_\alpha\omega)" />
                <p>と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (円周の積分)">
                <p><InlineMath math="S^1" /> を2つの開弧で覆い、1の分割を <InlineMath math="\rho" />、<InlineMath math="1-\rho" /> とする。<InlineMath math="\omega = x\,dy - y\,dx" /> は、角座標で <InlineMath math="d\theta" /> である。2つの項は <InlineMath math="\int\rho\,d\theta" /> と <InlineMath math="\int(1-\rho)\,d\theta" /> で、周期性より1周分の積分にまとめられる。よって <InlineMath math="\displaystyle \int_{S^1}\omega = \int_0^{2\pi}d\theta = 2\pi" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">台がコンパクトで1の分割は局所有限なので、和は有限和です。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (定義の整合性)">
                <p><InlineMath math="\displaystyle \int_M\omega" /> は、チャートと1の分割の選び方によらない。また積分は線形で、向きを反対にすると符号が変わり、向きを保つ微分同相写像 <InlineMath math="F" /> に対して <InlineMath math="\int F^*\omega = \int\omega" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>別の組 <InlineMath math="(V_\beta, \chi_\beta)" />、<InlineMath math="\sigma_\beta" /> をとる。<InlineMath math="\psi_\alpha\sigma_\beta\omega" /> の台は <InlineMath math="U_\alpha \cap V_\beta" /> に含まれ、座標変換のヤコビ行列式は正なので、Lemma 7.3-2 より、どちらの座標で積分しても値は同じである。よって</p>
                <BlockMath math="\sum_\alpha\int\psi_\alpha\omega = \sum_{\alpha,\beta}\int\psi_\alpha\sigma_\beta\omega = \sum_\beta\int\sigma_\beta\omega" />
                <p>となる。線形性は定義から従う。向きを反対にするには座標の1つの符号を変えればよく、そのとき係数の符号が変わる。<InlineMath math="F" /> に関する主張は、チャートと分割を <InlineMath math="F" /> で引き戻せば定義の式が一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="向きと符号">
                <p><InlineMath math="\displaystyle \int_a^bf\,dx = -\int_b^af\,dx" /> という約束は、区間の向きを考えていたことになります。絶対値つきの変数変換公式を使う重積分と違い、形式の積分は向きの情報を保ちます。ストークスの定理で境界との関係が簡潔になるのは、このためです。</p>
            </ContentBox>
            <p className="leading-relaxed">本節により、多様体の上の積分が座標に依存しない形で定まりました。次節では、端のある多様体を導入して、基本定理の舞台を整えます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>向きを保つ変数変換で、形式の積分は不変である（Lemma 7.3-2）。</li>
                    <li>多様体上の積分は、1の分割で局所的な積分を足し合わせて定める（Definition 7.3-1）。</li>
                    <li>値はチャートと分割の選び方によらない（Theorem 7.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
