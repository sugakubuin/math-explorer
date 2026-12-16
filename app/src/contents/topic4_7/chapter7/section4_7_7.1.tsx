import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_4 } from '../figures/Figures';

export default function VectorBundleReview() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">接束、余接束、テンソル束など、これまで扱ってきた多様体の上の線形代数的な構造は、すべてベクトル束です。第7章では、曲率を、ベクトル束と主束の接続という一般的な枠組みで捉え直します。本節では、多様体論で学んだベクトル束の定義を、変換関数の言葉で整理し、直和・テンソル積・双対・引き戻しなどの構成を与えます。そして、後の章で特性類を計算するための、基本的な例として、複素射影直線の上のタウトロジカル束と、球面上の直線束を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトル束と変換関数</h2>
            <p className="leading-relaxed">ベクトル束の定義と、変換関数によるその記述を、確認します。階数 <InlineMath math="r" /> の（実または複素）ベクトル束 <InlineMath math="\pi : E \to M" /> は、<InlineMath math="M" /> の開被覆 <InlineMath math="\{U_\alpha\}" /> と、局所自明化 <InlineMath math="\varphi_\alpha : \pi^{-1}(U_\alpha) \to U_\alpha\times\mathbb{K}^r" />（<InlineMath math="\mathbb{K} = \mathbb{R}" /> または <InlineMath math="\mathbb{C}" />）をもち、変換関数 <InlineMath math="g_{\alpha\beta} : U_\alpha\cap U_\beta \to GL(r,\mathbb{K})" /> が、各ファイバーで線形に <InlineMath math="\varphi_\alpha\circ\varphi_\beta^{-1}(x,v) = (x,g_{\alpha\beta}(x)v)" /> として作用します（4-6 多様体論 の Definition 4.1-1、Definition 4.1-2）。変換関数は、次のコサイクル条件を満たします（4-6 多様体論 の Proposition 4.1-1）。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (コサイクルによるベクトル束)">
                <p>開被覆 <InlineMath math="\{U_\alpha\}" /> 上の、滑らかな関数の族 <InlineMath math="g_{\alpha\beta} : U_\alpha\cap U_\beta \to GL(r,\mathbb{K})" /> が、次を満たすとき、<b>コサイクル（cocycle）</b>という。</p>
                <BlockMath math="g_{\alpha\alpha} = I, \qquad g_{\alpha\beta}\,g_{\beta\gamma} = g_{\alpha\gamma} \quad (U_\alpha\cap U_\beta\cap U_\gamma \text{ 上})" />
                <p>コサイクルから、<InlineMath math="\displaystyle \bigsqcup_\alpha U_\alpha\times\mathbb{K}^r" /> を <InlineMath math="(x,v)_\beta \sim (x,g_{\alpha\beta}(x)v)_\alpha" /> で同一視して、ベクトル束 <InlineMath math="E" /> が得られる（4-6 多様体論 の Theorem 4.1-1）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (接束とその変換関数)">
                <p>多様体 <InlineMath math="M" /> の座標近傍 <InlineMath math="(U_\alpha,x_\alpha)" /> に対し、接束 <InlineMath math="TM" /> の局所自明化は、座標ベクトルの基底による。変換関数は、座標変換のヤコビ行列 <InlineMath math="g_{\alpha\beta} = \partial x_\alpha/\partial x_\beta" /> で、コサイクル条件は、連鎖律である。</p>
            </ContentBox>
            <p className="leading-relaxed">ベクトル空間に対する線形代数の構成は、変換関数に対する構成として、ベクトル束に拡張されます。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (ベクトル束の演算)">
                <p>コサイクル <InlineMath math="g_{\alpha\beta}" />（階数 <InlineMath math="r" />）、<InlineMath math="g'_{\alpha\beta}" />（階数 <InlineMath math="r'" />）で与えられるベクトル束 <InlineMath math="E,E'" /> に対し、次も、同じ開被覆上のコサイクルである。</p>
                <p>(1) 直和 <InlineMath math="E\oplus E'" />：<InlineMath math="\mathrm{diag}(g_{\alpha\beta},g'_{\alpha\beta})" /></p>
                <p>(2) テンソル積 <InlineMath math="E\otimes E'" />：<InlineMath math="g_{\alpha\beta}\otimes g'_{\alpha\beta}" />（クロネッカー積）</p>
                <p>(3) 双対束 <InlineMath math="E^*" />：<InlineMath math="(g_{\alpha\beta}^{-1})^T" /></p>
                <p>(4) 外積冪 <InlineMath math="\Lambda^kE" />：<InlineMath math="\Lambda^kg_{\alpha\beta}" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>恒等条件と積の条件は、ブロック対角行列、クロネッカー積、逆転置、外積冪が、それぞれ行列の積を保つ（<InlineMath math="\Lambda^k(AB) = \Lambda^kA\,\Lambda^kB" /> など）ことと、<InlineMath math="(AB)^{-T} = A^{-T}B^{-T}" /> から従う。たとえば、双対では <InlineMath math="(g_{\alpha\beta}^{-1})^T(g_{\beta\gamma}^{-1})^T = (g_{\beta\gamma}^{-1}g_{\alpha\beta}^{-1})^T" /> が、<InlineMath math="g_{\alpha\gamma}" /> の逆の転置、すなわち <InlineMath math="(g_{\alpha\gamma}^{-1})^T" /> と等しいことを使う（<InlineMath math="g_{\alpha\beta}g_{\beta\gamma} = g_{\alpha\gamma}" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、余接束とテンソル束を見ます。</p>

            <ContentBox type="example" title="Example 7.1-2 (余接束とテンソル束)">
                <p>余接束は <InlineMath math="T^*M = (TM)^*" /> で、変換関数は <InlineMath math="(\partial x_\beta/\partial x_\alpha)^T" /> である。型 <InlineMath math="(p,q)" /> のテンソル束は <InlineMath math="(TM)^{\otimes p}\otimes(T^*M)^{\otimes q}" /> で、微分 <InlineMath math="k" /> 次形式の束は <InlineMath math="\Lambda^kT^*M" /> である。また、リーマン計量は、<InlineMath math="T^*M\otimes T^*M" /> の切断である。</p>
            </ContentBox>
            <p className="leading-relaxed">写像による引き戻しも、変換関数を引き戻すことで定義されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">引き戻し束と束の同型</h2>

            <ContentBox type="definition" title="Definition 7.1-2 (引き戻し束)">
                <p>滑らかな写像 <InlineMath math="f : N \to M" /> と、<InlineMath math="E \to M" />（変換関数 <InlineMath math="g_{\alpha\beta}" />）に対し、<InlineMath math="N" /> の開被覆 <InlineMath math="f^{-1}(U_\alpha)" /> 上の変換関数 <InlineMath math="g_{\alpha\beta}\circ f" /> で定まるベクトル束を、<b>引き戻し束（pullback bundle）</b>といい、<InlineMath math="f^*E" /> と書く。ファイバーは <InlineMath math="(f^*E)_y = E_{f(y)}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (部分多様体への制限)">
                <p>部分多様体の包含 <InlineMath math="i : N \hookrightarrow M" /> に対し、<InlineMath math="i^*TM = TM|_N" /> は、<InlineMath math="TN" /> と法束 <InlineMath math="\nu_N" /> の直和 <InlineMath math="TN\oplus\nu_N" /> に分解する（Definition 6.1-1 の分解）。曲線 <InlineMath math="c : I \to M" /> に対しては、<InlineMath math="c^*TM" /> が、<InlineMath math="c" /> に沿うベクトル場の束である。</p>
            </ContentBox>
            <p className="leading-relaxed">2つのベクトル束が、同じものかどうかを、判定する基準を与えます。</p>

            <ContentBox type="definition" title="Definition 7.1-3 (束の同型)">
                <p>ベクトル束 <InlineMath math="E,E' \to M" /> が<b>同型（isomorphic）</b>であるとは、微分同相写像 <InlineMath math="\Phi : E \to E'" /> で、<InlineMath math="\pi'\circ\Phi = \pi" /> を満たし、各ファイバーで線形同型となるものがあることをいう。階数 <InlineMath math="r" /> の自明束 <InlineMath math="M\times\mathbb{K}^r" /> と同型なとき、<b>自明</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (自明な束の例と非自明な束の例)">
                <p><InlineMath math="TS^1" /> は自明である（円周上の単位ベクトル場 <InlineMath math="-y\partial_x + x\partial_y" /> が、至るところ零でない切断で、階数 <InlineMath math="1" />）。<InlineMath math="TS^2" /> は自明でない（球面上のいたるところ零でない連続なベクトル場は存在しない、毛玉定理）。この事実を、後に特性類（§8.4）で、オイラー数 <InlineMath math="\chi(S^2) = 2 \ne 0" /> から再証明する。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>自明な接束と自明でない接束。</>}>
                <Fig7_1_4 />
            </Figure>
            <p className="leading-relaxed">同型の条件を、変換関数の言葉で述べます。次の補題は、§7.2 以降で束を貼り合わせて作るときに使います。</p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (同型の条件)">
                <p>同じ開被覆上のコサイクル <InlineMath math="g_{\alpha\beta}" /> と <InlineMath math="g'_{\alpha\beta}" /> が定めるベクトル束が同型であるための必要十分条件は、滑らかな関数 <InlineMath math="h_\alpha : U_\alpha \to GL(r,\mathbb{K})" /> で、次を満たすものが存在することである。</p>
                <BlockMath math="g'_{\alpha\beta} = h_\alpha\,g_{\alpha\beta}\,h_\beta^{-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同型 <InlineMath math="\Phi : E \to E'" /> に対し、局所自明化での表示 <InlineMath math="\varphi'_\alpha\circ\Phi\circ\varphi_\alpha^{-1}(x,v) = (x,h_\alpha(x)v)" /> で <InlineMath math="h_\alpha" /> を定める。<InlineMath math="\varphi'_\alpha\varphi'^{-1}_\beta = g'_{\alpha\beta}" /> と <InlineMath math="\varphi_\alpha\varphi_\beta^{-1} = g_{\alpha\beta}" /> を使って、重なりでの両辺を比較すると、<InlineMath math="h_\alpha g_{\alpha\beta} = g'_{\alpha\beta}h_\beta" /> を得る。逆に、<InlineMath math="h_\alpha" /> から、各 <InlineMath math="U_\alpha" /> 上の <InlineMath math="(x,v) \mapsto (x,h_\alpha(x)v)" /> を貼り合わせたものが、重なりで一致して、<InlineMath math="E \to E'" /> の同型を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直線束の例</h2>
            <p className="leading-relaxed">階数 <InlineMath math="1" /> のベクトル束を、<b>直線束</b>といいます。複素直線束の変換関数は、<InlineMath math="\mathbb{C}^\times" /> に値をとる関数なので、可換で、計算がしやすい対象です。最も基本的な非自明な例は、複素射影直線の上のタウトロジカル束です。</p>

            <ContentBox type="definition" title="Definition 7.1-4 (タウトロジカル束)">
                <p>複素射影空間 <InlineMath math="\mathbb{C}P^n" /> の、各点 <InlineMath math="\ell = [z]" />（<InlineMath math="\mathbb{C}^{n+1}" /> の複素直線）に、その直線 <InlineMath math="\ell" /> 自身を対応させた直線束を、<b>タウトロジカル束（tautological bundle）</b>という。</p>
                <BlockMath math="\gamma = \{(\ell,w) \in \mathbb{C}P^n\times\mathbb{C}^{n+1} : w \in \ell\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-5 (タウトロジカル束の変換関数)">
                <p><InlineMath math="U_i = \{z_i \ne 0\}" /> 上で、<InlineMath math="s_i([z]) = z/z_i \in \ell" /> は、至るところ <InlineMath math="0" /> でない切断である。局所自明化を <InlineMath math="\lambda s_i \mapsto \lambda" /> で定める。<InlineMath math="s_j = (z_i/z_j)s_i" /> なので、重なりで <InlineMath math="\lambda_i = (z_i/z_j)\lambda_j" /> となり、変換関数は次のとおりである。</p>
                <BlockMath math="g_{ij}([z]) = \frac{z_i}{z_j}" />
                <p><InlineMath math="n = 1" /> のとき、<InlineMath math="U_1 = \{z_1 \ne 0\}" />（座標 <InlineMath math="w = z_2/z_1" />）と、<InlineMath math="U_2 = \{z_2 \ne 0\}" />（座標 <InlineMath math="w' = z_1/z_2 = 1/w" />）で、<InlineMath math="g_{12} = z_1/z_2 = 1/w" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">球面 <InlineMath math="S^2 = \mathbb{C}P^1" /> の上の直線束は、赤道上の貼り合わせの関数 <InlineMath math="e^{ik\theta}" /> で分類されます。</p>

            <ContentBox type="definition" title={<span>Definition 7.1-5 (球面上の直線束 <InlineMath math="L_k" />)</span>}>
                <p><InlineMath math="S^2 = \mathbb{C}P^1 = U_N\cup U_S" /> を、<InlineMath math="U_N = \{z_1 \ne 0\}" />（座標 <InlineMath math="w = z_2/z_1" />）と <InlineMath math="U_S = \{z_2 \ne 0\}" />（座標 <InlineMath math="1/w" />）で覆う。重なり <InlineMath math="U_N\cap U_S \simeq \mathbb{C}^\times" /> の上で、変換関数 <InlineMath math="g_{NS}(w) = w^k" /> で貼り合わせた複素直線束を <InlineMath math="L_k" /> と書く（<InlineMath math="k \in \mathbb{Z}" />）。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.1-6 (<InlineMath math="L_k" /> の例)</span>}>
                <p><InlineMath math="L_0" /> は自明束である。タウトロジカル束 <InlineMath math="\gamma" /> は、Example 7.1-5 より <InlineMath math="g_{NS} = z_1/z_2 = w^{-1}" /> なので、<InlineMath math="\gamma = L_{-1}" /> である。接束 <InlineMath math="TS^2" /> を複素直線束と見ると、<InlineMath math="\partial_w = -w^{-2}\partial_{w'}" />（<InlineMath math="w' = 1/w" />）より、成分の変換は <InlineMath math="g_{NS} = -w^2" /> である。定数 <InlineMath math="-1" /> は、Proposition 7.1-2 で <InlineMath math="h_N = 1" />、<InlineMath math="h_S = -1" /> として吸収できるので、<InlineMath math="TS^2 \cong L_2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">直線束のテンソル積と双対は、変換関数の積と逆数で与えられます。</p>

            <ContentBox type="proposition" title={<span>Proposition 7.1-3 (<InlineMath math="L_k" /> の代数)</span>}>
                <p>(1) <InlineMath math="L_k\otimes L_l \cong L_{k+l}" /> である。</p>
                <p>(2) <InlineMath math="L_k^* \cong L_{-k}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) テンソル積の変換関数は、積 <InlineMath math="w^kw^l = w^{k+l}" /> である（Proposition 7.1-1）。(2) 双対の変換関数は、逆数 <InlineMath math="(w^k)^{-1} = w^{-k}" /> である（<InlineMath math="1\times1" /> 行列の逆転置）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これらの束が、互いに異なること（<InlineMath math="k \ne l" /> ならば <InlineMath math="L_k \not\cong L_l" />）は、位相的な不変量（第1チャーン類）を使わないと示せません。この点と、構成の意味について補足します。</p>

            <ContentBox type="remark" title="直線束の分類と特性類への動機">
                <p><InlineMath math="L_k" /> が、<InlineMath math="k" /> ごとに互いに非同型であることは、第8章で、曲率の積分 <InlineMath math="\frac{i}{2\pi}\int F = \mp k" /> として計算する第1チャーン数で示します。実は、<InlineMath math="S^2" /> 上の複素直線束は、同型を除いて、<InlineMath math="L_k" />（<InlineMath math="k \in \mathbb{Z}" />）のちょうど1つずつです。接束 <InlineMath math="TS^2" /> は、複素直線束と見なすと <InlineMath math="L_2" /> で（Example 7.1-6）、第1チャーン数が <InlineMath math="\chi(S^2) = 2" /> に等しいことが、第8章の出発点になります。一般のベクトル束の同型類を、数（整数や実数）で分類する不変量が、特性類です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベクトル束は、コサイクルで与えられ、直和・テンソル積・双対・外積冪は、変換関数の対応する構成である（Definition 7.1-1、Proposition 7.1-1）。</li>
                    <li>引き戻し束は、変換関数の引き戻しで、同型は <InlineMath math="g' = hgh^{-1}" /> で判定される（Definition 7.1-2、Proposition 7.1-2）。</li>
                    <li>タウトロジカル束は、<InlineMath math="\mathbb{C}P^1" /> 上で <InlineMath math="L_{-1}" /> で、<InlineMath math="L_k\otimes L_l = L_{k+l}" /> である（Example 7.1-5、Proposition 7.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
