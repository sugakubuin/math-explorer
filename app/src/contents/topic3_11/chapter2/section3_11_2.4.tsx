import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function PairingAndContractionIntro() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                テンソル積を手に入れたので、双対空間と組み合わせてみます。線形形式にベクトルを代入するという最も基本的な操作は、<InlineMath math="V^* \times V" /> 上の双線形形式（自然なペアリング）であり、テンソル積を通すと <InlineMath math="V^* \otimes V" /> 上の線形形式、すなわち縮約になります。この節では、双線形形式がテンソル積 <InlineMath math="V^* \otimes W^*" /> の元であること、縮約が行列のトレースを一般化することを見たうえで、内積のような非退化双線形形式が <InlineMath math="V" /> と <InlineMath math="V^*" /> を同一視することを示します。縮約の一般論は Chapter 6 で扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自然なペアリングと双線形形式</h2>

            <p className="leading-relaxed">
                <InlineMath math="\varphi(v)" /> という値は、<InlineMath math="\varphi" /> を固定すれば <InlineMath math="v" /> について線形、<InlineMath math="v" /> を固定すれば <InlineMath math="\varphi" /> について線形です。この対称な見方を記号に反映させます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (自然なペアリング)">
                <p>双線形形式</p>
                <BlockMath math="\begin{aligned} &\langle \cdot, \cdot \rangle : V^* \times V \to K, \\ &\langle \varphi, v \rangle = \varphi(v) \end{aligned}" />
                <p>を <InlineMath math="V^*" /> と <InlineMath math="V" /> の<b>自然なペアリング（natural pairing）</b>という。基底や内積を用いずに定まることから「自然な」という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (成分によるペアリング)">
                <p>基底 <InlineMath math="e_i" /> と双対基底 <InlineMath math="e^i" /> で <InlineMath math="\displaystyle \varphi = \sum_i \varphi_i e^i" />、<InlineMath math="\displaystyle v = \sum_i v^i e_i" /> と書くと</p>
                <BlockMath math="\langle \varphi, v \rangle = \sum_{i, j} \varphi_i v^j e^i(e_j) = \sum_i \varphi_i v^i" />
                <p>である。行ベクトル <InlineMath math="(\varphi_1, \ldots, \varphi_n)" /> と列ベクトル <InlineMath math="(v^1, \ldots, v^n)^{\mathsf{T}}" /> の積と見ることができる。たとえば <InlineMath math="\varphi = (3, 1)" />、<InlineMath math="v = (2, -1)^{\mathsf{T}}" /> なら <InlineMath math="\langle \varphi, v \rangle = 6 - 1 = 5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                線形形式どうしのテンソル積 <InlineMath math="\varphi \otimes \psi" /> は、「<InlineMath math="v" /> を <InlineMath math="\varphi" /> で、<InlineMath math="w" /> を <InlineMath math="\psi" /> で測って掛ける」双線形形式と考えられます。これを正確に述べたのが次の命題です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (双線形形式とテンソル積)">
                <p>有限次元ベクトル空間 <InlineMath math="V, W" /> について、</p>
                <BlockMath math="(\varphi \otimes \psi)(v \otimes w) = \varphi(v)\,\psi(w)" />
                <p>を満たす線形同型 <InlineMath math="V^* \otimes W^* \cong (V \otimes W)^*" /> がある。これと <InlineMath math="(V \otimes W)^* = \mathrm{Hom}(V \otimes W, K) \cong L(V, W; K)" />（Proposition 2.2-2）を合わせると、<InlineMath math="V \times W" /> 上の双線形形式 <InlineMath math="B" /> は</p>
                <BlockMath math="B = \sum_{i, j} B(e_i, f_j)\, e^i \otimes f^j" />
                <p>と一意に表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(\varphi, \psi)" /> に対し、<InlineMath math="(v, w) \mapsto \varphi(v)\psi(w)" /> は双線形形式なので、普遍性から <InlineMath math="V \otimes W" /> 上の線形形式 <InlineMath math="\Theta_{\varphi, \psi}" /> で <InlineMath math="\Theta_{\varphi, \psi}(v \otimes w) = \varphi(v)\psi(w)" /> となるものがある。<InlineMath math="\Theta_{\varphi, \psi}" /> は <InlineMath math="\varphi" /> と <InlineMath math="\psi" /> について双線形（純粋テンソル上で比べればよい）なので、再び普遍性から線形写像 <InlineMath math="\Theta : V^* \otimes W^* \to (V \otimes W)^*" />、<InlineMath math="\Theta(\varphi \otimes \psi) = \Theta_{\varphi, \psi}" /> が得られる。</p>
                <p className="mt-2">基底 <InlineMath math="e^i \otimes f^j" /> の像は <InlineMath math="\Theta(e^i \otimes f^j)(e_k \otimes f_l) = \delta^i_k \delta^j_l" /> を満たすので、<InlineMath math="(V \otimes W)^*" /> において基底 <InlineMath math="e_k \otimes f_l" />（Theorem 2.3-2）の双対基底である。基底が基底に移るので <InlineMath math="\Theta" /> は同型である。最後の式は、双対基底による展開（Theorem 1.1-1）を <InlineMath math="(V \otimes W)^*" /> で行い、<InlineMath math="B" /> の値 <InlineMath math="B(e_i, f_j)" /> を係数として読んだものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 2.4-1 により、双線形形式は「線形形式のテンソル積の和」として書けます。§2.1 の例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.4-2 (双線形形式のテンソル表示)">
                <p>Example 2.1-3 の <InlineMath math="B(x, y) = x_1 y_1 + 2x_1 y_2 - x_2 y_2" /> は、<InlineMath math="B(e_i, e_j)" /> を係数として</p>
                <BlockMath math="B = e^1 \otimes e^1 + 2\, e^1 \otimes e^2 - e^2 \otimes e^2" />
                <p>と表される。各項は <InlineMath math="(e^i \otimes e^j)(x, y) = x_i y_j" /> なので、右辺を <InlineMath math="x = (1, 1)" />、<InlineMath math="y = (2, 1)" /> で評価すると <InlineMath math="1 \cdot 2 + 2 \cdot 1 \cdot 1 - 1 \cdot 1 = 3" /> となり、Example 2.1-3 の値と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮約の導入</h2>

            <p className="leading-relaxed">
                自然なペアリングは双線形形式なので、普遍性によって <InlineMath math="V^* \otimes V" /> 上の線形形式になります。これが縮約の最も基本的な形です。
            </p>

            <ContentBox type="definition" title="Definition 2.4-2 (縮約)">
                <p>自然なペアリングから普遍性によって得られる線形形式</p>
                <BlockMath math="C : V^* \otimes V \to K, \qquad C(\varphi \otimes v) = \varphi(v)" />
                <p>を<b>縮約（contraction）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (縮約の計算)">
                <p><InlineMath math="V = K^2" /> で</p>
                <BlockMath math="T = e^1 \otimes (2e_1 + 3e_2) + e^2 \otimes (e_1 + 4e_2)" />
                <p>とすると、<InlineMath math="C" /> の線形性より</p>
                <BlockMath math="\begin{aligned} C(T) &= e^1(2e_1 + 3e_2) + e^2(e_1 + 4e_2) \\ &= 2 + 4 = 6 \end{aligned}" />
                <p>である。<InlineMath math="T" /> を <InlineMath math="\displaystyle \sum_{i, j} T_j{}^i\, e^j \otimes e_i" /> と展開したときの係数は <InlineMath math="T_1{}^1 = 2" />、<InlineMath math="T_1{}^2 = 3" />、<InlineMath math="T_2{}^1 = 1" />、<InlineMath math="T_2{}^2 = 4" /> で、<InlineMath math="C(T)" /> は「添字がそろった」係数の和 <InlineMath math="T_1{}^1 + T_2{}^2" /> になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.4-3 で見た形は一般に成り立ちます。行列 <InlineMath math="(T_j{}^i)" /> の対角和、つまりトレースです。§6.2 では、この縮約を線形写像のトレースの基底によらない定義として用います。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (縮約の成分表示)">
                <p><InlineMath math="\displaystyle T = \sum_{i, j} T_j{}^i\, e^j \otimes e_i \in V^* \otimes V" /> ならば</p>
                <BlockMath math="C(T) = \sum_{i=1}^n T_i{}^i" />
                <p>が成り立つ。左辺は基底を使わずに定義されているので、右辺の値は基底 <InlineMath math="e_i" /> の取り方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C(e^j \otimes e_i) = e^j(e_i) = \delta^j_i" /> なので、<InlineMath math="C" /> の線形性より</p>
                <BlockMath math="C(T) = \sum_{i, j} T_j{}^i\, \delta^j_i = \sum_i T_i{}^i" />
                <p>である。<InlineMath math="C" /> の定義（Definition 2.4-2）は普遍性だけで与えられ、基底を用いていないので、別の基底で展開して同じ計算をしても同じ値が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                成分の計算では、上下に同じ添字が現れたら和をとる、という形が繰り返し現れます。物理学ではこれを記法として定着させています。
            </p>

            <ContentBox type="remark" title="アインシュタインの縮約記法">
                <p>アインシュタインは一般相対性理論の計算で、「同じ添字が上と下に <InlineMath math="1" /> 回ずつ現れたら、その添字について和をとる」という約束を導入しました。これを<b>アインシュタインの縮約記法（Einstein summation convention）</b>といいます。この記法では <InlineMath math="\langle \varphi, v \rangle = \varphi_i v^i" />、<InlineMath math="C(T) = T_i{}^i" />、<InlineMath math="v = v^i e_i" /> と書けます。和をとる添字はつねに上下の対になるので、反変・共変の区別（§1.1 備考）が式の形から自動的に守られます。本トピックでは誤解を避けるため、和の記号 <InlineMath math="\sum" /> を省略せずに書きます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非退化双線形形式による同一視</h2>

            <p className="leading-relaxed">
                Example 1.2-3 で見たように、<InlineMath math="V" /> と <InlineMath math="V^*" /> の間には基底によらない同型がありません。しかし内積のような双線形形式が与えられていれば、それを使って <InlineMath math="V" /> から <InlineMath math="V^*" /> への写像が基底なしに作れます。そのための条件が非退化性です。
            </p>

            <ContentBox type="definition" title="Definition 2.4-3 (非退化双線形形式と添字の下げ)">
                <p><InlineMath math="V" /> 上の双線形形式 <InlineMath math="g : V \times V \to K" /> が、</p>
                <BlockMath math="g(v, w) = 0 \ (w \in V) \implies v = 0" />
                <p>を満たすとき、<InlineMath math="g" /> は<b>非退化（nondegenerate）</b>であるという。<InlineMath math="v \in V" /> に対し <InlineMath math="v^\flat = g(v, \cdot) \in V^*" /> と定め、線形写像 <InlineMath math="\flat : V \to V^*" /> を<b>添字の下げ（index lowering）</b>または<b>フラット写像（flat map）</b>という。成分 <InlineMath math="g_{ij} = g(e_i, e_j)" /> を並べた行列も <InlineMath math="g" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-4 (添字の下げの計算)">
                <p><InlineMath math="\mathbb{R}^2" /> 上の対称双線形形式 <InlineMath math="g" /> の行列を</p>
                <BlockMath math="(g_{ij}) = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}" />
                <p>とする（<InlineMath math="\det = 5 > 0" /> かつ <InlineMath math="g_{11} > 0" /> なので正定値、すなわち内積である）。<InlineMath math="v = (1, 0)" /> について <InlineMath math="v^\flat(e_1) = g(v, e_1) = 2" />、<InlineMath math="v^\flat(e_2) = g(v, e_2) = 1" /> なので</p>
                <BlockMath math="v^\flat = 2e^1 + e^2" />
                <p>である。一般に <InlineMath math="v^\flat" /> の成分は <InlineMath math="\displaystyle v_i = v^\flat(e_i) = \sum_j g_{ij} v^j" /> で与えられる（<InlineMath math="g" /> の対称性を使った）。上付き添字 <InlineMath math="v^j" /> が下付き添字 <InlineMath math="v_i" /> になることが「添字の下げ」という名前の由来である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                非退化性は、ちょうど <InlineMath math="\flat" /> が同型になるための条件です。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-3 (非退化形式による同型)">
                <p><InlineMath math="g" /> を <InlineMath math="V" /> 上の対称な非退化双線形形式とする。このとき <InlineMath math="\flat : V \to V^*" /> は線形同型であり、行列 <InlineMath math="(g_{ij})" /> は正則である。その逆行列を <InlineMath math="(g^{ij})" /> とすると、逆写像 <InlineMath math="\sharp = \flat^{-1}" />（<b>添字の上げ（index raising）</b>、シャープ写像）は成分で</p>
                <BlockMath math="v^i = \sum_j g^{ij} v_j" />
                <p>と表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v \in \ker \flat" /> は「すべての <InlineMath math="w" /> で <InlineMath math="g(v, w) = 0" />」と同値なので、非退化性は <InlineMath math="\ker \flat = \{0\}" /> と同値である。<InlineMath math="\dim V = \dim V^*" />（Theorem 1.1-1）なので、単射な <InlineMath math="\flat" /> は同型である。Example 2.4-4 と同様に <InlineMath math="\displaystyle v_i = \sum_j g_{ij} v^j" /> なので、成分で見た <InlineMath math="\flat" /> は行列 <InlineMath math="(g_{ij})" /> を掛ける写像であり、<InlineMath math="\flat" /> が同型だから <InlineMath math="(g_{ij})" /> は正則である。この式に逆行列 <InlineMath math="(g^{ij})" /> を掛けると <InlineMath math="\displaystyle \sum_j g^{ij} v_j = v^i" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                非退化性は正定値性（内積であること）より弱い条件です。内積ではないが非退化な形式の例を見ておきます。
            </p>

            <ContentBox type="example" title="Example 2.4-5 (内積でない非退化形式)">
                <p><InlineMath math="\mathbb{R}^2" /> 上の <InlineMath math="\eta(v, w) = v_1 w_1 - v_2 w_2" />（行列 <InlineMath math="\mathrm{diag}(1, -1)" />）は、行列が正則なので非退化である。しかし <InlineMath math="v = (1, 1) \neq 0" /> について <InlineMath math="\eta(v, v) = 1 - 1 = 0" /> なので、内積ではない。それでも <InlineMath math="\flat" /> は同型で、</p>
                <BlockMath math="v^\flat = \eta(v, \cdot) = e^1 - e^2" />
                <p>である。実際 <InlineMath math="v^\flat(w) = w_1 - w_2 = \eta(v, w)" /> となる。<InlineMath math="v^\flat" /> 自身は <InlineMath math="0" /> でない線形形式だが、<InlineMath math="v^\flat(v) = 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<><InlineMath math="\eta(v,w)=v_1w_1-v_2w_2" /> の零ベクトルの直線 <InlineMath math="v_1=\pm v_2" />。<InlineMath math="v=(1,1)" /> は零ベクトルでないが <InlineMath math="\eta(v,v)=0" /> である。</>}>
                <Fig2_4_1 />
            </Figure>

            <p className="leading-relaxed">
                最もなじみ深い場合と、物理学での使われ方を補足しておきます。
            </p>

            <ContentBox type="remark" title="標準内積と転置、ミンコフスキー計量">
                <p><InlineMath math="\mathbb{R}^n" /> の標準内積では <InlineMath math="g_{ij} = \delta_{ij}" /> なので、<InlineMath math="v^\flat" /> の成分は <InlineMath math="v" /> の成分と同じです。つまり <InlineMath math="\flat" /> は列ベクトル <InlineMath math="v" /> を行ベクトル <InlineMath math="v^{\mathsf{T}}" /> に移す転置にほかならず、「ベクトルと線形形式を区別しなくてよい」と感じられるのは、標準内積と正規直交基底を暗黙に使っているからです。特殊相対性理論のミンコフスキー計量 <InlineMath math="\eta = \mathrm{diag}(-1, 1, 1, 1)" /> は Example 2.4-5 と同じく非退化だが内積ではない形式で、物理学では <InlineMath math="g_{\mu\nu}" /> と <InlineMath math="g^{\mu\nu}" /> を使った添字の上げ下げが日常的に行われます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「内積と縮約（導入）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第3章では「テンソル代数」を学びます。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自然なペアリング <InlineMath math="\langle \varphi, v \rangle = \varphi(v)" /> は基底によらない双線形形式で、成分では <InlineMath math="\displaystyle \sum_i \varphi_i v^i" />。</li>
                    <li><InlineMath math="V^* \otimes W^* \cong (V \otimes W)^*" /> であり、双線形形式は <InlineMath math="\displaystyle \sum_{i, j} B(e_i, f_j)\, e^i \otimes f^j" /> と表される。</li>
                    <li>縮約 <InlineMath math="C(\varphi \otimes v) = \varphi(v)" /> は成分の対角和 <InlineMath math="\displaystyle \sum_i T_i{}^i" /> を与え、その値は基底によらない。</li>
                    <li>非退化双線形形式 <InlineMath math="g" /> は同型 <InlineMath math="\flat : V \to V^*" />（添字の下げ <InlineMath math="\displaystyle v_i = \sum_j g_{ij} v^j" />）を定め、逆は <InlineMath math="(g^{ij})" /> による添字の上げである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
