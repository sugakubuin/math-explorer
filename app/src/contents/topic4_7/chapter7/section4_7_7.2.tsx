import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrincipalBundles() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ベクトル束のファイバーには、座標のとり方の自由度（<InlineMath math="GL(r)" /> の作用）があります。この自由度を、ファイバー自体として取り出したものが、主ファイバー束です。主束の上でなら、接続や曲率を、すっきりした形で定式化できます。本節では、そのために必要なリー群のリー代数と随伴表現を導入し、主束の定義、フレーム束、および主束に付随するベクトル束を調べます。リー群は、行列群として扱います（リー群の定義は、4-6 多様体論 の Definition 1.4-2）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リー群のリー代数と随伴表現</h2>
            <p className="leading-relaxed">リー群 <InlineMath math="G" /> は、左移動 <InlineMath math="L_g(h) = gh" /> で自分自身に作用します。左移動で不変なベクトル場を使って、単位元での接空間に、括弧積を入れます。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (リー代数)">
                <p>リー群 <InlineMath math="G" /> の単位元 <InlineMath math="e" /> での接空間 <InlineMath math="\mathfrak{g} = T_eG" /> の元 <InlineMath math="\xi" /> に対し、<InlineMath math="X_\xi(g) = d(L_g)_e\,\xi" /> を<b>左不変ベクトル場</b>という。左不変ベクトル場の括弧積は、再び左不変なので、次で <InlineMath math="\mathfrak{g}" /> に括弧積を定める。<InlineMath math="\mathfrak{g}" /> をこの括弧積とともに、<InlineMath math="G" /> の<b>リー代数（Lie algebra）</b>という。</p>
                <BlockMath math="[\xi,\eta] = [X_\xi,X_\eta](e)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (一般線形群のリー代数)">
                <p><InlineMath math="G = GL(n,\mathbb{K})" /> は、行列の空間 <InlineMath math="M_n(\mathbb{K})" /> の開集合なので、<InlineMath math="\mathfrak{g} = M_n(\mathbb{K}) = \mathfrak{gl}(n)" /> である。<InlineMath math="A \in \mathfrak{gl}(n)" /> に対し、<InlineMath math="X_A(g) = gA" />（行列の積）である。</p>
            </ContentBox>
            <p className="leading-relaxed">行列群のリー代数は、行列の交換子で与えられます。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (行列群のリー代数)">
                <p>(1) <InlineMath math="\mathfrak{gl}(n,\mathbb{K})" /> の括弧積は、交換子 <InlineMath math="[A,B] = AB - BA" /> である。</p>
                <p>(2) 閉部分群 <InlineMath math="G \subset GL(n,\mathbb{K})" /> のリー代数 <InlineMath math="\mathfrak{g} = T_IG" /> は、<InlineMath math="\mathfrak{gl}(n,\mathbb{K})" /> の部分空間で、交換子で閉じる。</p>
                <p>(3) <InlineMath math="O(n)" />、<InlineMath math="U(n)" />、<InlineMath math="SU(n)" /> のリー代数は、それぞれ、歪対称行列 <InlineMath math="\mathfrak{o}(n)" />、歪エルミート行列 <InlineMath math="\mathfrak{u}(n)" />、トレースが <InlineMath math="0" /> の歪エルミート行列 <InlineMath math="\mathfrak{su}(n)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle X_A = \sum_{i,j}(gA)_{ij}\,\partial/\partial g_{ij}" /> で、<InlineMath math="X_B(gA)_{ij} = (gBA)_{ij}" /> なので、<InlineMath math="[X_A,X_B]_{ij} = X_A(gB)_{ij} - X_B(gA)_{ij} = (gAB - gBA)_{ij}" /> である。<InlineMath math="g = I" /> で <InlineMath math="[A,B] = AB - BA" /> である。</p>
                <p>(2) 部分多様体上のベクトル場の括弧積は、はめ込みの像のベクトル場の括弧積の制限なので、<InlineMath math="G" /> 上の左不変ベクトル場 <InlineMath math="X_A" />（<InlineMath math="A \in T_IG" />）は <InlineMath math="GL" /> 上の <InlineMath math="X_A" /> の制限で、括弧積は (1) と一致し、<InlineMath math="T_IG" /> に値をとる。</p>
                <p>(3) <InlineMath math="O(n)" /> の曲線 <InlineMath math="g(t)" />、<InlineMath math="g(0) = I" /> に対し、<InlineMath math="g^Tg = I" /> を微分して <InlineMath math="g'(0)^T + g'(0) = 0" /> である。逆に、歪対称行列 <InlineMath math="A" /> に対し、<InlineMath math="e^{tA}" /> は <InlineMath math="O(n)" /> の曲線で、<InlineMath math="(e^{tA})^Te^{tA} = e^{-tA}e^{tA} = I" /> を満たし、微分は <InlineMath math="A" /> である。よって <InlineMath math="\mathfrak{o}(n)" /> は、歪対称行列の空間に等しい。<InlineMath math="U(n)" />、<InlineMath math="SU(n)" /> も同様に、<InlineMath math="g^*g = I" />、<InlineMath math="\det g = 1" /> を微分すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、リー代数の例を見ます。</p>

            <ContentBox type="example" title="Example 7.2-2 (リー代数の例)">
                <p><InlineMath math="U(1) = \{e^{i\varphi}\}" /> のリー代数は <InlineMath math="\mathfrak{u}(1) = i\mathbb{R}" /> で、括弧積は <InlineMath math="0" />（可換）である。<InlineMath math="SU(2)" /> のリー代数 <InlineMath math="\mathfrak{su}(2)" /> は <InlineMath math="3" /> 次元で、基底 <InlineMath math="e_1 = \begin{pmatrix}i&0\\0&-i\end{pmatrix}" />、<InlineMath math="e_2 = \begin{pmatrix}0&1\\-1&0\end{pmatrix}" />、<InlineMath math="e_3 = \begin{pmatrix}0&i\\i&0\end{pmatrix}" /> は、<InlineMath math="[e_1,e_2] = 2e_3" /> などを満たす。</p>
            </ContentBox>
            <p className="leading-relaxed">群の元による共役は、リー代数への作用を与えます。</p>

            <ContentBox type="definition" title="Definition 7.2-2 (随伴表現)">
                <p><InlineMath math="g \in G" /> に対し、共役 <InlineMath math="c_g(h) = ghg^{-1}" /> の単位元での微分を、<InlineMath math="\mathrm{Ad}_g = d(c_g)_e : \mathfrak{g} \to \mathfrak{g}" /> と書き、<b>随伴表現（adjoint representation）</b>という。行列群では、次のとおりである。</p>
                <BlockMath math="\mathrm{Ad}_g\,A = gAg^{-1}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-3 (可換群での随伴表現)">
                <p><InlineMath math="G" /> が可換ならば <InlineMath math="c_g = \mathrm{id}" /> なので <InlineMath math="\mathrm{Ad}_g = \mathrm{id}" /> である。特に <InlineMath math="U(1)" /> で自明である。<InlineMath math="SO(3)" /> では、<InlineMath math="\mathrm{Ad}_g" /> は、<InlineMath math="\mathfrak{so}(3) \cong \mathbb{R}^3" /> 上の回転 <InlineMath math="g" /> そのものである。</p>
            </ContentBox>
            <p className="leading-relaxed">リー群上には、リー代数に値をとる、標準的な1次微分形式があります。</p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (マウラー＝カルタン形式)">
                <p>行列群 <InlineMath math="G" /> 上の <InlineMath math="\mathfrak{g}" /> 値1次形式 <InlineMath math="\theta = g^{-1}dg" />（<InlineMath math="\theta_g = d(L_{g^{-1}})_g" />）は、次を満たす。</p>
                <BlockMath math="d\theta + \theta\wedge\theta = 0, \qquad R_h^*\theta = \mathrm{Ad}_{h^{-1}}\theta" />
                <p>ここで、行列値の形式の積は <InlineMath math="(\alpha\wedge\beta)(X,Y) = \alpha(X)\beta(Y) - \alpha(Y)\beta(X)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d(g^{-1}) = -g^{-1}dg\,g^{-1}" /> より、<InlineMath math="d\theta = d(g^{-1})\wedge dg = -g^{-1}dg\,g^{-1}\wedge dg = -\theta\wedge\theta" /> である。また、<InlineMath math="R_h(g) = gh" /> に対し、<InlineMath math="R_h^*\theta = (gh)^{-1}d(gh) = h^{-1}g^{-1}(dg)h = h^{-1}\theta h = \mathrm{Ad}_{h^{-1}}\theta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">主ファイバー束の定義と例</h2>
            <p className="leading-relaxed">ファイバーが、リー群 <InlineMath math="G" /> そのものであるような束を考えます。</p>

            <ContentBox type="definition" title="Definition 7.2-3 (主ファイバー束)">
                <p>多様体 <InlineMath math="P" /> と、リー群 <InlineMath math="G" /> の右作用 <InlineMath math="P\times G \to P" />（自由）、および沈め込み <InlineMath math="\pi : P \to M" /> が、次を満たすとき、<InlineMath math="\pi : P \to M" /> を、構造群 <InlineMath math="G" /> の<b>主ファイバー束（principal fiber bundle）</b>という。<InlineMath math="M" /> の各点の近傍 <InlineMath math="U" /> に対し、微分同相 <InlineMath math="\Psi : \pi^{-1}(U) \to U\times G" /> で、<InlineMath math="\Psi(pg) = (x,\,hg)" />（<InlineMath math="\Psi(p) = (x,h)" />）を満たすものがある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-4 (自明な主束とホップ束)">
                <p><InlineMath math="P = M\times G" />（<InlineMath math="(x,h)g = (x,hg)" />）は、自明な主束である。</p>
                <p><InlineMath math="S^3 = \{|z_1|^2 + |z_2|^2 = 1\} \subset \mathbb{C}^2" /> に、<InlineMath math="U(1)" /> が <InlineMath math="(z_1,z_2)e^{i\varphi} = (e^{i\varphi}z_1,e^{i\varphi}z_2)" /> で右作用する。<InlineMath math="\pi(z_1,z_2) = [z_1:z_2] \in \mathbb{C}P^1 = S^2" /> は、<InlineMath math="U(1)" /> の主束で、<InlineMath math="U_1 = \{z_1 \ne 0\}" /> 上の自明化は <InlineMath math="\Psi(z) = (\pi(z),z_1/|z_1|)" /> である（<InlineMath math="\Psi(ze^{i\varphi}) = (\pi(z),e^{i\varphi}z_1/|z_1|)" /> で、同変）。これを<b>ホップ束（Hopf bundle）</b>という。</p>
            </ContentBox>
            <p className="leading-relaxed">主束が自明であることは、大域的な切断の存在で判定できます。</p>

            <ContentBox type="proposition" title="Proposition 7.2-3 (主束の自明性)">
                <p>主束 <InlineMath math="P \to M" /> が自明であるための必要十分条件は、大域的な切断 <InlineMath math="\sigma : M \to P" /> が存在することである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自明ならば、<InlineMath math="\sigma(x) = \Psi^{-1}(x,e)" /> が切断である。逆に、切断 <InlineMath math="\sigma" /> があるとき、<InlineMath math="\Phi : M\times G \to P" />、<InlineMath math="\Phi(x,g) = \sigma(x)g" /> は、<InlineMath math="G" /> の作用が各ファイバーで自由かつ推移的なので、全単射で、局所自明化から滑らかな逆写像をもち、同変な微分同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、ホップ束は自明でないを見ます。</p>

            <ContentBox type="example" title="Example 7.2-5 (ホップ束は自明でない)">
                <p>ホップ束が自明であるとすると、<InlineMath math="S^3 \cong S^2\times U(1) = S^2\times S^1" /> となる。しかし、<InlineMath math="S^3" /> は単連結で、<InlineMath math="S^2\times S^1" /> の基本群は <InlineMath math="\mathbb{Z}" /> なので、矛盾する。よって、ホップ束は自明でない。</p>
            </ContentBox>
            <p className="leading-relaxed">主束の局所自明化の変換関数は、<InlineMath math="G" /> に値をとります。<InlineMath math="\sigma_\alpha" /> を <InlineMath math="U_\alpha" /> 上の切断とすると、<InlineMath math="U_\alpha\cap U_\beta" /> で <InlineMath math="\sigma_\beta = \sigma_\alpha\,g_{\alpha\beta}" /> となる、<InlineMath math="G" /> 値の関数 <InlineMath math="g_{\alpha\beta}" /> が定まり、コサイクル条件を満たします。逆に、<InlineMath math="G" /> 値のコサイクルから、貼り合わせによって、主束が構成されます（Definition 7.1-1 と同じ議論）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フレーム束と付随するベクトル束</h2>
            <p className="leading-relaxed">ベクトル束から、その標構の全体として、主束が得られます。</p>

            <ContentBox type="definition" title="Definition 7.2-4 (フレーム束)">
                <p>階数 <InlineMath math="r" /> のベクトル束 <InlineMath math="E \to M" /> に対し、<InlineMath math="\mathrm{Fr}(E) = \{(x,e) : x \in M,\ e : \mathbb{K}^r \xrightarrow{\ \cong\ } E_x\}" /> に、<InlineMath math="GL(r,\mathbb{K})" /> の右作用 <InlineMath math="(x,e)\cdot g = (x,e\circ g)" /> を入れた、構造群 <InlineMath math="GL(r,\mathbb{K})" /> の主束を、<b>フレーム束（frame bundle）</b>という。<InlineMath math="E" /> に内積があるときは、直交フレームだけを集めて、構造群 <InlineMath math="O(r)" />（複素ならば <InlineMath math="U(r)" />）の主束 <InlineMath math="O(E)" /> を得る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-6 (リーマン多様体の直交フレーム束)">
                <p>リーマン多様体 <InlineMath math="(M,g)" /> の接束 <InlineMath math="TM" /> の直交フレーム束 <InlineMath math="O(M) = O(TM)" /> は、構造群 <InlineMath math="O(n)" /> の主束で、点 <InlineMath math="x" /> でのファイバーは、<InlineMath math="T_xM" /> の正規直交基底の全体である。<InlineMath math="O(M)" /> の局所切断は、<InlineMath math="M" /> の開集合上の、正規直交標構 <InlineMath math="(e_1,\ldots,e_n)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">逆に、主束から、リー群の表現を使って、ベクトル束を作れます。</p>

            <ContentBox type="definition" title="Definition 7.2-5 (付随ベクトル束)">
                <p>主束 <InlineMath math="P \to M" /> と、表現 <InlineMath math="\rho : G \to GL(V)" /> に対し、<InlineMath math="P\times V" /> を、<InlineMath math="(p,v) \sim (pg,\rho(g)^{-1}v)" /> で割った商を、<b>付随ベクトル束（associated vector bundle）</b>といい、<InlineMath math="P\times_\rho V" /> と書く。<InlineMath math="[p,v]" /> でその元を表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-7 (ホップ束に付随する直線束)">
                <p>ホップ束 <InlineMath math="S^3 \to S^2" /> と、表現 <InlineMath math="\rho(e^{i\varphi}) = e^{i\varphi}" />（<InlineMath math="V = \mathbb{C}" />）に対し、写像 <InlineMath math="S^3\times_\rho\mathbb{C} \to \gamma" />、<InlineMath math="[z,\lambda] \mapsto (\pi(z),\lambda z)" /> は、<InlineMath math="[ze^{i\varphi},e^{-i\varphi}\lambda] \mapsto \lambda z" /> と同じ値なので、well-defined で、各ファイバーで線形同型である。よって <InlineMath math="S^3\times_\rho\mathbb{C} \cong \gamma = L_{-1}" /> である（Example 7.1-6）。</p>
            </ContentBox>
            <p className="leading-relaxed">付随ベクトル束は、変換関数 <InlineMath math="\rho(g_{\alpha\beta})" /> のベクトル束で、フレーム束の付随束は、元のベクトル束を復元します。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (フレーム束と付随束)">
                <p>(1) 主束 <InlineMath math="P" /> の変換関数が <InlineMath math="g_{\alpha\beta}" /> のとき、<InlineMath math="P\times_\rho V" /> は、ベクトル束で、変換関数は <InlineMath math="\rho(g_{\alpha\beta})" /> である。</p>
                <p>(2) ベクトル束 <InlineMath math="E" /> に対し、<InlineMath math="\mathrm{Fr}(E)\times_{GL}\mathbb{K}^r \cong E" /> である。</p>
                <p>(3) <InlineMath math="P\times_\rho V" /> の切断は、同変写像 <InlineMath math="s : P \to V" />（<InlineMath math="s(pg) = \rho(g)^{-1}s(p)" />）と、1対1に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="U_\alpha" /> 上の切断 <InlineMath math="\sigma_\alpha" /> に対し、<InlineMath math="(x,v) \mapsto [\sigma_\alpha(x),v]" /> が局所自明化である。<InlineMath math="\sigma_\beta = \sigma_\alpha g_{\alpha\beta}" /> より <InlineMath math="[\sigma_\beta,v_\beta] = [\sigma_\alpha g_{\alpha\beta},v_\beta] = [\sigma_\alpha,\rho(g_{\alpha\beta})v_\beta]" /> なので、変換関数は <InlineMath math="\rho(g_{\alpha\beta})" /> である。</p>
                <p>(2) <InlineMath math="\Phi([(x,e),v]) = e(v) \in E_x" /> は、<InlineMath math="[(x,e\circ g),g^{-1}v] \mapsto e(gg^{-1}v)" /> と一致するので well-defined で、各ファイバーで線形同型である。</p>
                <p>(3) 切断 <InlineMath math="\tau" /> に対し、<InlineMath math="\tau(\pi(p)) = [p,s(p)]" /> で <InlineMath math="s" /> を定める。<InlineMath math="[pg,s(pg)] = [p,s(p)]" /> より <InlineMath math="s(pg) = \rho(g)^{-1}s(p)" /> である。逆も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、接束と1次形式を見ます。</p>

            <ContentBox type="example" title="Example 7.2-8 (接束と1次形式)">
                <p><InlineMath math="TM = \mathrm{Fr}(M)\times_{GL(n)}\mathbb{R}^n" /> で、<InlineMath math="T^*M" /> は、<InlineMath math="\rho(g) = (g^{-1})^T" /> に付随する。計量 <InlineMath math="g" /> が与えられると、<InlineMath math="TM = O(M)\times_{O(n)}\mathbb{R}^n" /> と書け、<InlineMath math="O(n)" /> の表現から、テンソル束 <InlineMath math="\Lambda^kT^*M" /> などが得られる。</p>
            </ContentBox>
            <p className="leading-relaxed">この対応の意味について、補足します。</p>

            <ContentBox type="remark" title="ベクトル束と主束の対応">
                <p>Theorem 7.2-1 は、階数 <InlineMath math="r" /> のベクトル束と、構造群 <InlineMath math="GL(r)" /> の主束が、同じ情報をもつことを意味します。ベクトル束に、内積やその他の構造（複素構造、体積形式）が加わると、構造群が小さくなります（<InlineMath math="O(r)" />、<InlineMath math="U(r)" />、<InlineMath math="SL(r)" />）。リーマン幾何では、<InlineMath math="O(n)" /> の主束 <InlineMath math="O(M)" /> を使うと、レビ＝チビタ接続が、<InlineMath math="O(n)" /> の接続として、特徴づけられます（§7.3）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>行列群のリー代数は交換子で閉じ、随伴表現は <InlineMath math="\mathrm{Ad}_gA = gAg^{-1}" /> である。マウラー＝カルタン形式は <InlineMath math="d\theta + \theta\wedge\theta = 0" /> を満たす（Definition 7.2-1、Definition 7.2-2、Proposition 7.2-2）。</li>
                    <li>主束は、自由な右作用をもつ局所自明な束で、切断をもてば自明である（Definition 7.2-3、Proposition 7.2-3）。</li>
                    <li>フレーム束と付随束を使って、ベクトル束と主束が、対応する（Definition 7.2-4、Definition 7.2-5、Theorem 7.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
