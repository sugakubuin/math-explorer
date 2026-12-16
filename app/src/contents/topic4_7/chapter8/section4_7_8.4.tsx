import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_3 } from '../figures/Figures';

export default function EulerClassAndGaussBonnetChern() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">向き付けられた偶数階の実ベクトル束には、曲率形式のパフィアンから作られる、オイラー類という特性類があります。リーマン多様体の接束に適用すると、その積分がオイラー標数に等しい、というガウス＝ボンネ＝チャーンの定理が得られます。これは、2次元のガウス＝ボンネの定理（3-14 微分幾何I の Theorem 7.3-1）を、任意の偶数次元に拡張したものです。本節では、オイラー形式を定義し、定理を述べて証明し、帰結を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー形式</h2>
            <p className="leading-relaxed"><InlineMath math="2m" /> 次の歪対称行列 <InlineMath math="X = (X_{ij})" /> に対し、<InlineMath math="\displaystyle \omega_X = \tfrac12\sum_{i,j}X_{ij}\,e^i\wedge e^j" /> とおき、次でパフィアン <InlineMath math="\mathrm{Pf}(X)" /> を定めます。成分が偶数次形式の場合にも、同じ式で定めます。</p>
            <BlockMath math="\frac{1}{m!}\,\omega_X^{\,m} = \mathrm{Pf}(X)\,e^1\wedge\cdots\wedge e^{2m}" />

            <ContentBox type="definition" title="Definition 8.4-1 (オイラー形式)">
                <p>向き付けられた階数 <InlineMath math="2m" /> の実ベクトル束 <InlineMath math="E" /> に、計量と、計量と両立する接続 <InlineMath math="\nabla" /> を与える。向きと両立する正規直交標構で、曲率を <InlineMath math="F = (F^i{}_j)" />（<InlineMath math="\mathfrak{so}(2m)" /> 値の2次形式）と書き、次の <InlineMath math="2m" /> 次形式を、<b>オイラー形式（Euler form）</b>という。そのコホモロジー類 <InlineMath math="e(E)" /> を、<b>オイラー類（Euler class）</b>という。</p>
                <BlockMath math="e(\nabla) = \frac{1}{(2\pi)^m}\,\mathrm{Pf}(F)" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 8.4-1 (<InlineMath math="m = 1" /> と <InlineMath math="TS^2" />)</span>}>
                <p><InlineMath math="m = 1" /> では、<InlineMath math="\mathrm{Pf}(X) = X_{12}" /> なので、<InlineMath math="e(\nabla) = F^1{}_2/2\pi" /> である。単位球面 <InlineMath math="S^2" /> の接束では、Example 7.3-6 の標構で、<InlineMath math="F^1{}_2 = -F^2{}_1 = \sin\theta\,d\theta\wedge d\varphi" /> である。次を得る。</p>
                <BlockMath math="\int_{S^2}e(TS^2) = \frac{1}{2\pi}\int_0^{2\pi}\!\!\int_0^\pi\sin\theta\,d\theta\,d\varphi = 2" />
                <p>これは <InlineMath math="\chi(S^2) = 2" /> に等しい。</p>
            </ContentBox>
            <p className="leading-relaxed">オイラー形式は、標構の取り方や接続によらない、閉形式を与えます。</p>

            <ContentBox type="proposition" title="Proposition 8.4-1 (オイラー類の性質)">
                <p>(1) <InlineMath math="e(\nabla)" /> は、標構（向きと両立する正規直交なもの）の取り方によらず定まる。</p>
                <p>(2) <InlineMath math="e(\nabla)" /> は閉形式で、そのコホモロジー類は、接続の選び方によらない。</p>
                <p>(3) <InlineMath math="e(E)^2 = p_m(E)" /> である。</p>
                <p>(4) 向きを反対にすると <InlineMath math="e" /> は <InlineMath math="-e" /> になり、自明な直線束を直和因子にもつ束では <InlineMath math="e = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>(1) 標構の変換 <InlineMath math="g \in SO(2m)" /> で <InlineMath math="F \mapsto g^{-1}Fg = g^TFg" /> となる。<InlineMath math="\omega_{g^TXg}" /> は、<InlineMath math="\omega_X" /> を線形変換 <InlineMath math="g" /> で引き戻したものなので、<InlineMath math="e^1\wedge\cdots\wedge e^{2m}" /> の係数は <InlineMath math="\det g = 1" /> 倍される。よって <InlineMath math="\mathrm{Pf}(g^TXg) = \mathrm{Pf}(X)" /> である。</p>
                <p>(2) <InlineMath math="\mathrm{Pf}" /> は、<InlineMath math="SO(2m)" /> のもとで不変な、<InlineMath math="m" /> 次の多項式なので、Theorem 8.2-1、Theorem 8.2-2 の証明と同じ計算が適用できる。それらの証明で使ったのは、<InlineMath math="\mathrm{tr}(X^j)" /> のトレースの巡回性だが、一般の不変多項式 <InlineMath math="P" /> では、<InlineMath math="P" /> の不変性を微分した関係式 <InlineMath math="\displaystyle \sum_iP(X_1,\ldots,[X_i,Y],\ldots,X_m) = 0" /> が、その役割を担う。</p>
                <p>(3) 歪対称行列は、<InlineMath math="SO(2m)" /> の共役で、<InlineMath math="\mathrm{diag}(a_1J,\ldots,a_mJ)" />（<InlineMath math="J = \begin{pmatrix}0&1\\-1&0\end{pmatrix}" />）にできて、そこでは <InlineMath math="\mathrm{Pf} = a_1\cdots a_m" />、<InlineMath math="\det = a_1^2\cdots a_m^2" /> である。両辺は共役で不変な多項式なので、<InlineMath math="\mathrm{Pf}(X)^2 = \det X" /> がいつでも成り立つ。<InlineMath math="p_m(\nabla)" /> は、<InlineMath math="\det(I - F/2\pi)" /> の <InlineMath math="2m" /> 次の部分 <InlineMath math="\det(F)/(2\pi)^{2m}" /> なので、<InlineMath math="e(\nabla)^2 = p_m(\nabla)" /> である。</p>
                <p>(4) 逆向きの標構は、<InlineMath math="\det g = -1" /> の変換なので符号が変わる。自明な直線束を因子にもつときは、接続を、自明な接続との直和にとれて、<InlineMath math="F" /> に零の行があり、<InlineMath math="\mathrm{Pf}(F)^2 = \det F = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス＝ボンネ＝チャーンの定理</h2>
            <p className="leading-relaxed">オイラー標数 <InlineMath math="\chi(M)" /> は、ベッティ数の交代和 <InlineMath math="\sum(-1)^k\dim H^k_{\mathrm{dR}}(M)" /> です。ベクトル場の零点との関係は、次のポアンカレ＝ホップの定理で与えられます。</p>

            <ContentBox type="proposition" title="Proposition 8.4-2 (ポアンカレ＝ホップの定理)">
                <p>閉多様体 <InlineMath math="M" /> 上の、孤立した零点のみをもつベクトル場 <InlineMath math="V" /> に対し、零点での指数の和は、<InlineMath math="\chi(M)" /> に等しい。ここで、零点 <InlineMath math="p" /> での指数は、局所座標での写像 <InlineMath math="V/|V| : S^{n-1} \to S^{n-1}" /> の写像度である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>モース関数 <InlineMath math="f" /> の勾配ベクトル場 <InlineMath math="V = \nabla f" /> を考える。零点は臨界点で、指数 <InlineMath math="\lambda" /> の臨界点では、局所指数が <InlineMath math="(-1)^\lambda" /> である。モース理論により、<InlineMath math="\displaystyle \sum_p(-1)^{\lambda(p)} = \chi(M)" /> である。一般のベクトル場は、零点の近くで、勾配ベクトル場とホモトピックで、指数の和はホモトピーで不変（零点以外で非零なベクトル場の変形で、<InlineMath math="V/|V|" /> の写像度の和は保たれる）である。詳細は、微分トポロジーで扱う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">主定理を述べます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (ガウス＝ボンネ＝チャーンの定理)">
                <p>向き付けられた閉リーマン多様体 <InlineMath math="(M^{2m},g)" /> に対し、レビ＝チビタ接続のオイラー形式の積分は、オイラー標数に等しい。</p>
                <BlockMath math="\int_Me(\nabla) = \chi(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="m = 1" /> の場合は完全に証明できる。標構 <InlineMath math="(e_1,e_2)" /> に対し、Proposition 7.3-3 から <InlineMath math="\displaystyle R(e_1,e_2)e_j = \sum_ie_iF^i{}_j(e_1,e_2)" /> で、ガウス曲率は <InlineMath math="K = \langle R(e_1,e_2)e_2,e_1\rangle = F^1{}_2(e_1,e_2)" /> なので、<InlineMath math="e(\nabla) = K\,dA/2\pi" /> である。よって、3-14 微分幾何I の Theorem 7.3-1 により、<InlineMath math="\displaystyle \int_Me = \frac{1}{2\pi}\int_MK\,dA = \chi(M)" /> である。</p>
                <p>一般の <InlineMath math="m" /> では、チャーンの方法による。単位球面束 <InlineMath math="\pi : S(TM) \to M" /> の上で、<InlineMath math="\pi^*e(\nabla)" /> は、Theorem 8.2-2 の、接続の差の議論により完全形式 <InlineMath math="d\Pi" /> となる（<InlineMath math="\pi^*TM" /> は、タウトロジカルな切断で、自明な直線束を含むので、Proposition 8.4-1 (4) と同様）。ベクトル場 <InlineMath math="V" /> を、孤立した零点 <InlineMath math="p_1,\ldots,p_N" /> をもつようにとり、小さな球 <InlineMath math="B_\varepsilon(p_i)" /> を除いた領域で、<InlineMath math="V/|V|" /> による <InlineMath math="\Pi" /> の引き戻しにストークスの定理を用いると、<InlineMath math="\displaystyle \int_{M\setminus\cup B_\varepsilon}e = -\sum_i\int_{\partial B_\varepsilon(p_i)}(V/|V|)^*\Pi" /> である。<InlineMath math="\varepsilon \to 0" /> で、各項は <InlineMath math="p_i" /> での指数に収束する（<InlineMath math="\Pi" /> の球面上の積分が <InlineMath math="1" /> に正規化されることによる）。Proposition 8.4-2 により、和は <InlineMath math="\chi(M)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定曲率の場合は、オイラー形式が、体積形式の定数倍になります。</p>

            <ContentBox type="corollary" title="Corollary 8.4-1 (定曲率多様体のオイラー標数)">
                <p>断面曲率が定数 <InlineMath math="\kappa" /> の、向き付けられた閉リーマン多様体 <InlineMath math="M^{2m}" /> に対し、次が成り立つ。</p>
                <BlockMath math="\chi(M) = \frac{(2m)!}{(4\pi)^m\,m!}\,\kappa^m\,\mathrm{vol}(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定曲率では、<InlineMath math="R(X,Y)e_j = \kappa(\langle Y,e_j\rangle X - \langle X,e_j\rangle Y)" /> なので、<InlineMath math="F^i{}_j = \kappa\,e^i\wedge e^j" /> である。パフィアンの定義 <InlineMath math="\omega_X^m/m!" /> を展開すると、次の式を得る。</p>
                <BlockMath math="\mathrm{Pf}(X) = \frac{1}{2^mm!}\sum_{\sigma}\mathrm{sgn}(\sigma)\prod_{i=1}^mX_{\sigma(2i-1)\sigma(2i)}" />
                <p>ここで <InlineMath math="\sigma" /> は <InlineMath math="2m" /> 文字の置換である。<InlineMath math="X = F" /> を代入すると、各項は <InlineMath math="\kappa^m\,e^{\sigma(1)}\wedge e^{\sigma(2)}\wedge\cdots\wedge e^{\sigma(2m)}\cdot\mathrm{sgn}(\sigma)" /> なので、<InlineMath math="\mathrm{sgn}(\sigma)^2 = 1" /> から、すべて <InlineMath math="\kappa^m\,e^1\wedge\cdots\wedge e^{2m}" /> に等しく、<InlineMath math="(2m)!" /> 個の項の和は、次になる。</p>
                <BlockMath math="\mathrm{Pf}(F) = \frac{(2m)!}{2^mm!}\,\kappa^m\,d\mathrm{vol}" />
                <p>よって <InlineMath math="e(\nabla) = \dfrac{(2m)!}{(4\pi)^mm!}\kappa^m\,d\mathrm{vol}" /> で、Theorem 8.4-1 より主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面・射影空間・双曲曲面を見ます。</p>

            <ContentBox type="example" title="Example 8.4-2 (球面・射影空間・双曲曲面)">
                <p>単位球面 <InlineMath math="S^{2m}" /> では <InlineMath math="\kappa = 1" /> で、<InlineMath math="\mathrm{vol}(S^{2m}) = \dfrac{2^{2m+1}\pi^mm!}{(2m)!}" /> なので、次を得る。</p>
                <BlockMath math="\chi(S^{2m}) = \frac{(2m)!}{(4\pi)^mm!}\cdot\frac{2^{2m+1}\pi^mm!}{(2m)!} = 2" />
                <p>実射影空間 <InlineMath math="\mathbb{R}P^{2m}" /> は向き付け不可能で、定理は直接は使えない。しかし、2重被覆 <InlineMath math="S^{2m} \to \mathbb{R}P^{2m}" /> により体積が半分になるので、同じ計算が成り立つとすれば <InlineMath math="\chi(\mathbb{R}P^{2m}) = 1" /> となり、<InlineMath math="\chi(S^{2m}) = 2\chi(\mathbb{R}P^{2m})" /> と整合する。<InlineMath math="m = 1" />、<InlineMath math="\kappa = -1" /> の種数 <InlineMath math="g \ge 2" /> の閉曲面では、<InlineMath math="\chi = -\mathrm{vol}/2\pi" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相的な帰結</h2>
            <p className="leading-relaxed">オイラー類の非零性は、束の位相的な非自明性を保証します。</p>

            <ContentBox type="corollary" title="Corollary 8.4-2 (消えないベクトル場の非存在)">
                <p>向き付けられた閉リーマン多様体 <InlineMath math="M^{2m}" /> で、<InlineMath math="\chi(M) \ne 0" /> ならば、どこでも <InlineMath math="0" /> でないベクトル場は存在しない。特に、<InlineMath math="TM" /> は自明でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>消えないベクトル場 <InlineMath math="V" /> があれば、<InlineMath math="TM = \mathbb{R}V\oplus V^\perp" /> で、自明な直線束を直和因子にもつ。Proposition 8.4-1 (4) により <InlineMath math="e(TM) = 0" /> で、Theorem 8.4-1 により <InlineMath math="\displaystyle \chi(M) = \int_Me = 0" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、毛玉の定理とトーラスを見ます。</p>

            <ContentBox type="example" title="Example 8.4-3 (毛玉の定理とトーラス)">
                <p><InlineMath math="\chi(S^{2m}) = 2 \ne 0" /> なので、偶数次元球面には、消えないベクトル場がない（毛玉の定理。4-6 多様体論 の Theorem 8.4-2）。向き付けられた閉曲面では、種数 <InlineMath math="g \ne 1" /> ならば <InlineMath math="\chi = 2 - 2g \ne 0" /> で、消えないベクトル場がなく、トーラス（<InlineMath math="\chi = 0" />）には存在する（座標ベクトル場 <InlineMath math="\partial_x" />）。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>平坦トーラスの消えないベクトル場。</>}>
                <Fig8_4_3 />
            </Figure>
            <p className="leading-relaxed">補足を述べます。</p>

            <ContentBox type="remark" title="オイラー類の意味と指数定理へ">
                <p>オイラー類は、「一般の切断が零になる点の個数」（ポアンカレ双対）という幾何的な意味をもち、ポアンカレ＝ホップの定理は、その接束への適用です。ガウス＝ボンネ＝チャーンの定理は、局所的な量（曲率）の積分が、大域的な量（オイラー標数）に等しいことを述べ、これと同じ型の等式を、より一般の作用素に対して主張するのが、次章のアティヤ＝シンガーの指数定理です。そこでは、オイラー標数、符号数、正則オイラー標数が、すべて特別な場合として現れます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>オイラー形式は <InlineMath math="e = (2\pi)^{-m}\mathrm{Pf}(F)" /> で、閉形式で、<InlineMath math="e^2 = p_m" /> である（Definition 8.4-1、Proposition 8.4-1）。</li>
                    <li>ガウス＝ボンネ＝チャーンの定理 <InlineMath math="\displaystyle \int_Me = \chi(M)" /> が成り立つ。<InlineMath math="m = 1" /> は微分幾何Iのガウス＝ボンネの定理に一致する（Theorem 8.4-1）。</li>
                    <li>定曲率空間ではオイラー標数が体積で表され、<InlineMath math="\chi \ne 0" /> の閉多様体には、消えないベクトル場がない（Corollary 8.4-1、Corollary 8.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
