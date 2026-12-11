import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function TensorsOfTypePQ() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                Chapter 2 では、いくつかのベクトル空間のテンソル積を一般的に扱いました。幾何学や物理学で「テンソル」と呼ばれるのは、一つのベクトル空間 <InlineMath math="V" /> とその双対空間 <InlineMath math="V^*" /> だけから作ったテンソル積の元です。この節では、<InlineMath math="V" /> を <InlineMath math="p" /> 個、<InlineMath math="V^*" /> を <InlineMath math="q" /> 個掛け合わせた <InlineMath math="(p, q)" /> 型テンソルを導入し、それが多重線形形式と同じものであること、基底を変えたときの成分の変わり方（変換則）、テンソルどうしのテンソル積を調べます。以下 <InlineMath math="\dim V = n" /> とし、<InlineMath math="e_1, \ldots, e_n" /> を <InlineMath math="V" /> の基底、<InlineMath math="e^1, \ldots, e^n" /> をその双対基底とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="(p, q)" /> 型テンソルの定義</h2>

            <p className="leading-relaxed">
                §1.1 で見たように、<InlineMath math="V" /> の元の成分は反変的に、<InlineMath math="V^*" /> の元の成分は共変的に変わります。両者を混ぜたテンソル積の元は、その個数に応じた変換性をもちます。そこで、<InlineMath math="V" /> と <InlineMath math="V^*" /> を何個ずつ使うかでテンソルを分類します。
            </p>

            <ContentBox type="definition" title={<span>Definition 3.1-1 (<InlineMath math="(p, q)" /> 型テンソル)</span>}>
                <p>非負整数 <InlineMath math="p, q" /> に対し、</p>
                <BlockMath math="T^p_q(V) = \underbrace{V \otimes \cdots \otimes V}_{p} \otimes \underbrace{V^* \otimes \cdots \otimes V^*}_{q}" />
                <p>と定め、その元を<b><InlineMath math="p" /> 階反変・<InlineMath math="q" /> 階共変のテンソル</b>、または<b><InlineMath math="(p, q)" /> 型テンソル（tensor of type <InlineMath math="(p, q)" />）</b>という。<InlineMath math="V^{\otimes p} \otimes (V^*)^{\otimes q}" />、<InlineMath math="T^{(p, q)}(V)" /> とも書き、<InlineMath math="p + q" /> をテンソルの<b>階数（order）</b>という。<InlineMath math="T^0_0(V) = K" />、<InlineMath math="T^1_0(V) = V" />、<InlineMath math="T^0_1(V) = V^*" /> と約束する。Theorem 2.3-2 を繰り返し使うと、</p>
                <BlockMath math="e_{i_1} \otimes \cdots \otimes e_{i_p} \otimes e^{j_1} \otimes \cdots \otimes e^{j_q}" />
                <p>（各添字は <InlineMath math="1" /> から <InlineMath math="n" />）は <InlineMath math="T^p_q(V)" /> の基底で、<InlineMath math="\dim T^p_q(V) = n^{p + q}" /> である。この基底での係数を <InlineMath math="T^{i_1 \cdots i_p}{}_{j_1 \cdots j_q}" /> と書き、テンソル <InlineMath math="T" /> の<b>成分（component）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (型の例)">
                <p><InlineMath math="V = \mathbb{R}^2" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="A = e_1 \otimes e^2 - 3e_2 \otimes e^1 \in T^1_1(V)" /> の成分は <InlineMath math="A^1{}_2 = 1" />、<InlineMath math="A^2{}_1 = -3" />、<InlineMath math="A^1{}_1 = A^2{}_2 = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="g = e^1 \otimes e^1 + e^2 \otimes e^2 \in T^0_2(V)" /> の成分は <InlineMath math="g_{ij} = \delta_{ij}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="T^1_1(V)" /> と <InlineMath math="T^0_2(V)" /> の基底はどちらも <InlineMath math="2^2 = 4" /> 個で、<InlineMath math="T^2_1(V)" /> の基底は <InlineMath math="2^3 = 8" /> 個である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                §2.4 では、<InlineMath math="V^* \otimes W^*" /> の元が双線形形式と同じものであることを見ました。同じ考え方で、<InlineMath math="(p, q)" /> 型テンソルは「<InlineMath math="p" /> 個の線形形式と <InlineMath math="q" /> 個のベクトルを入れると数を返す多重線形写像」とみなせます。ここで <InlineMath math="V" /> の元は §1.2 の同一視 <InlineMath math="V \cong V^{**}" /> により <InlineMath math="V^*" /> 上の線形形式と考えます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (多重線形形式との同一視)">
                <p><InlineMath math="(V^*)^p \times V^q" /> 上の <InlineMath math="(p + q)" /> 重線形形式の空間を <InlineMath math="L^p_q(V)" /> とする。</p>
                <BlockMath math="\begin{aligned} &(v_1 \otimes \cdots \otimes v_p \otimes \varphi^1 \otimes \cdots \otimes \varphi^q) \\ &\qquad (\psi^1, \ldots, \psi^p, w_1, \ldots, w_q) \\ &\quad = \psi^1(v_1) \cdots \psi^p(v_p) \\ &\qquad \times \varphi^1(w_1) \cdots \varphi^q(w_q) \end{aligned}" />
                <p>により線形同型 <InlineMath math="T^p_q(V) \cong L^p_q(V)" /> が定まる。この同一視のもとで、テンソル <InlineMath math="T" /> の成分は</p>
                <BlockMath math="T^{i_1 \cdots i_p}{}_{j_1 \cdots j_q} = T(e^{i_1}, \ldots, e^{i_p}, e_{j_1}, \ldots, e_{j_q})" />
                <p>で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺は <InlineMath math="(\psi^1, \ldots, w_q)" /> について多重線形なので <InlineMath math="L^p_q(V)" /> の元であり、しかも <InlineMath math="(v_1, \ldots, v_p, \varphi^1, \ldots, \varphi^q)" /> について多重線形である。したがって多重テンソル積の普遍性（Definition 2.2-2）から、純粋テンソルを右辺に送る線形写像 <InlineMath math="\Theta : T^p_q(V) \to L^p_q(V)" /> が定まる。</p>
                <p className="mt-2">基底テンソル <InlineMath math="e_{i_1} \otimes \cdots \otimes e^{j_q}" /> の像を <InlineMath math="(e^{k_1}, \ldots, e^{k_p}, e_{l_1}, \ldots, e_{l_q})" /> で評価すると</p>
                <BlockMath math="e^{k_1}(e_{i_1}) \cdots e^{k_p}(e_{i_p})\, e^{j_1}(e_{l_1}) \cdots e^{j_q}(e_{l_q})" />
                <p>となり、これは添字が完全に一致する組でだけ <InlineMath math="1" />、他で <InlineMath math="0" /> である。Theorem 2.1-1 より、このような多重線形形式全体は <InlineMath math="L^p_q(V)" /> の基底をなす（<InlineMath math="V^*" /> の基底 <InlineMath math="e^k" /> と <InlineMath math="V" /> の基底 <InlineMath math="e_l" /> を用いる）。基底が基底に移るので <InlineMath math="\Theta" /> は同型である。成分の式は、<InlineMath math="T" /> を基底で展開して上の評価式を使えば得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                以後、テンソルとそれに対応する多重線形形式を同じ記号で表します。線形代数でおなじみの対象を、この見方で読み直してみます。
            </p>

            <ContentBox type="example" title="Example 3.1-2 (内積と線形写像のテンソル表示)">
                <p>(1) <InlineMath math="\mathbb{R}^n" /> の標準内積は <InlineMath math="V \times V" /> 上の双線形形式、すなわち <InlineMath math="(0, 2)" /> 型テンソルで、成分は <InlineMath math="g_{ij} = \langle e_i, e_j \rangle = \delta_{ij}" /> である。</p>
                <p className="mt-2">(2) 線形写像 <InlineMath math="f : V \to V" /> に対し、<InlineMath math="(\psi, w) \mapsto \psi(f(w))" /> は <InlineMath math="V^* \times V" /> 上の双線形形式なので、<InlineMath math="(1, 1)" /> 型テンソルである。成分は</p>
                <BlockMath math="f^i{}_j = e^i(f(e_j))" />
                <p>で、これは <InlineMath math="f(e_j)" /> の第 <InlineMath math="i" /> 成分、すなわち表現行列の <InlineMath math="(i, j)" /> 成分である。たとえば <InlineMath math="f(x, y) = (x + 2y, 3y)" /> なら <InlineMath math="f^1{}_1 = 1" />、<InlineMath math="f^1{}_2 = 2" />、<InlineMath math="f^2{}_1 = 0" />、<InlineMath math="f^2{}_2 = 3" /> である。線形写像と <InlineMath math="(1, 1)" /> 型テンソルの対応は §6.1 で詳しく調べる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                テンソルの型は、物理量を分類する言葉としても使われます。
            </p>

            <ContentBox type="remark" title="物理での使われ方">
                <p>物理学では、量がどの型のテンソルかによって、座標系を変えたときの変わり方が決まります。速度や変位は <InlineMath math="(1, 0)" /> 型、ポテンシャルの勾配（<InlineMath math="\partial \phi / \partial x^i" />）は <InlineMath math="(0, 1)" /> 型です。相対性理論の計量テンソル <InlineMath math="g_{\mu\nu}" /> と電磁場テンソル <InlineMath math="F_{\mu\nu}" /> はどちらも <InlineMath math="(0, 2)" /> 型で、前者は対称、後者は交代的（§3.3）です。応力テンソルのように、内積で添字を上げ下げして型を変えて扱う量もあります（§2.4）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">成分の変換則</h2>

            <p className="leading-relaxed">
                テンソルそのものは基底によりませんが、成分は基底によります。Proposition 1.1-1 の変換則を各因子に適用すれば、成分の変わり方がわかります。以下、新しい基底を <InlineMath math="\displaystyle e'_j = \sum_i P^i{}_j e_i" />、<InlineMath math="Q = P^{-1}" /> とします。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (成分変換則)">
                <p><InlineMath math="T \in T^p_q(V)" /> の新しい基底 <InlineMath math="e'_i" /> に関する成分は、次で与えられる。</p>
                <BlockMath math="\begin{aligned} &T'^{i_1 \cdots i_p}{}_{j_1 \cdots j_q} \\ &\quad = \sum_{k, l} Q^{i_1}{}_{k_1} \cdots Q^{i_p}{}_{k_p} \\ &\qquad \times P^{l_1}{}_{j_1} \cdots P^{l_q}{}_{j_q}\, T^{k_1 \cdots k_p}{}_{l_1 \cdots l_q} \end{aligned}" />
                <p>ここで和は <InlineMath math="k_1, \ldots, k_p, l_1, \ldots, l_q" /> のすべてにわたる。すなわち、反変添字 <InlineMath math="1" /> 個ごとに <InlineMath math="Q = P^{-1}" />、共変添字 <InlineMath math="1" /> 個ごとに <InlineMath math="P" /> が掛かる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.1-1 より <InlineMath math="\displaystyle e'^{i} = \sum_k Q^{i}{}_{k} e^{k}" /> である。Proposition 3.1-1 の成分の式を新しい基底で書き、多重線形性で展開すると</p>
                <BlockMath math="\begin{aligned} &T'^{i_1 \cdots}{}_{\cdots j_q} = T(e'^{i_1}, \ldots, e'^{i_p}, e'_{j_1}, \ldots, e'_{j_q}) \\ &\quad = \sum_{k, l} Q^{i_1}{}_{k_1} \cdots P^{l_q}{}_{j_q}\, T(e^{k_1}, \ldots, e_{l_q}) \end{aligned}" />
                <p>となり、最後の <InlineMath math="T(\ldots)" /> は古い基底での成分 <InlineMath math="T^{k_1 \cdots k_p}{}_{l_1 \cdots l_q}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                古典的な微分幾何や物理学の教科書では、この変換則そのものを「テンソルの定義」とすることがあります。本トピックの定義では変換則は定理であり、テンソルは基底によらない対象として先に存在します。まずは最も簡単な <InlineMath math="(1, 0)" /> 型と <InlineMath math="(0, 1)" /> 型で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (ベクトルと線形形式の成分変換)">
                <p><InlineMath math="\mathbb{R}^2" /> で <InlineMath math="e'_1 = e_1 + e_2" />、<InlineMath math="e'_2 = e_1 - e_2" /> とすると</p>
                <BlockMath math="P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad Q = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" />
                <p>である。ベクトル <InlineMath math="v" />（成分 <InlineMath math="(3, 1)" />）の新しい成分は <InlineMath math="Qv = \frac{1}{2}(4, 2) = (2, 1)" /> で、実際 <InlineMath math="2e'_1 + e'_2 = 3e_1 + e_2" /> である。線形形式 <InlineMath math="\varphi" />（成分 <InlineMath math="(1, 2)" />）の新しい成分は <InlineMath math="\varphi P = (3, -1)" /> である。値 <InlineMath math="\varphi(v)" /> は、古い基底で <InlineMath math="1 \cdot 3 + 2 \cdot 1 = 5" />、新しい基底で <InlineMath math="3 \cdot 2 + (-1) \cdot 1 = 5" /> となり一致する。<InlineMath math="Q" /> と <InlineMath math="P" /> の効果が打ち消し合うからである。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>基底の取り替え <InlineMath math="e'_1=e_1+e_2,\,e'_2=e_1-e_2" /> と、ベクトル <InlineMath math="v=(3,1)" /> の成分。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、2 階テンソルの成分が基底の取り替えでどう変わるかを見ます。</p>

            <ContentBox type="example" title="Example 3.1-4 (2 階テンソルの変換)">
                <p>(1) <InlineMath math="(1, 1)" /> 型テンソル <InlineMath math="A" /> では、Theorem 3.1-1 より <InlineMath math="\displaystyle A'^i{}_j = \sum_{k, l} Q^i{}_k A^k{}_l P^l{}_j" />、行列で <InlineMath math="A' = P^{-1} A P" /> である。これは2-1 線形代数学II §3.5 の表現行列の基底変換の公式にほかならない。</p>
                <p className="mt-2">(2) <InlineMath math="(0, 2)" /> 型テンソル <InlineMath math="g" /> では <InlineMath math="\displaystyle g'_{ij} = \sum_{k, l} P^k{}_i g_{kl} P^l{}_j" />、行列で <InlineMath math="g' = P^{\mathsf{T}} g P" /> である（Proposition 2.1-1 と同じ形）。Example 3.1-3 の <InlineMath math="P" /> と <InlineMath math="g = I" />（標準内積）では</p>
                <BlockMath math="g' = P^{\mathsf{T}} P = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}" />
                <p>となる。新しい基底 <InlineMath math="e'_1, e'_2" /> は直交するが長さが <InlineMath math="\sqrt{2}" /> なので、<InlineMath math="\langle e'_i, e'_i \rangle = 2" /> となっている。</p>
                <p className="mt-2">同じ <InlineMath math="2" /> 階のテンソルでも、<InlineMath math="(1, 1)" /> 型は相似変換 <InlineMath math="P^{-1}AP" />、<InlineMath math="(0, 2)" /> 型は合同変換 <InlineMath math="P^{\mathsf{T}} g P" /> で変わる。行列としては同じ形でも、型が違えば別の対象である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テンソルのテンソル積</h2>

            <p className="leading-relaxed">
                <InlineMath math="(p, q)" /> 型テンソルと <InlineMath math="(r, s)" /> 型テンソルを掛けて <InlineMath math="(p + r, q + s)" /> 型テンソルを作る演算を定めます。多重線形形式の見方（Proposition 3.1-1）を使うと、因子の並べ方を気にせずに定義できます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-2 (テンソルのテンソル積)">
                <p><InlineMath math="S \in T^p_q(V)" />、<InlineMath math="T \in T^r_s(V)" /> に対し、<InlineMath math="S \otimes T \in T^{p + r}_{q + s}(V)" /> を、多重線形形式として</p>
                <BlockMath math="\begin{aligned} &(S \otimes T)(\psi^1, \ldots, \psi^{p + r}, w_1, \ldots, w_{q + s}) \\ &\quad = S(\psi^1, \ldots, \psi^p, w_1, \ldots, w_q) \\ &\qquad \times T(\psi^{p + 1}, \ldots, \psi^{p + r}, w_{q + 1}, \ldots, w_{q + s}) \end{aligned}" />
                <p>で定め、<InlineMath math="S" /> と <InlineMath math="T" /> の<b>テンソル積</b>という。成分では</p>
                <BlockMath math="\begin{aligned} &(S \otimes T)^{i_1 \cdots i_p k_1 \cdots k_r}{}_{j_1 \cdots j_q l_1 \cdots l_s} \\ &\quad = S^{i_1 \cdots i_p}{}_{j_1 \cdots j_q}\, T^{k_1 \cdots k_r}{}_{l_1 \cdots l_s} \end{aligned}" />
                <p>である。反変因子どうし・共変因子どうしを並べ直す点を除けば、§2.2 のテンソル積と同じものである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-5 (ベクトルと線形形式のテンソル積)">
                <p><InlineMath math="V = \mathbb{R}^2" /> で <InlineMath math="v = e_1 + 2e_2" />（<InlineMath math="(1, 0)" /> 型）と <InlineMath math="\varphi = 3e^1 - e^2" />（<InlineMath math="(0, 1)" /> 型）のテンソル積 <InlineMath math="v \otimes \varphi" /> は <InlineMath math="(1, 1)" /> 型で、成分 <InlineMath math="(v \otimes \varphi)^i{}_j = v^i \varphi_j" /> を並べた行列は</p>
                <BlockMath math="\begin{pmatrix} 1 \\ 2 \end{pmatrix}(3, -1) = \begin{pmatrix} 3 & -1 \\ 6 & -2 \end{pmatrix}" />
                <p>である。<InlineMath math="2" /> 行目は <InlineMath math="1" /> 行目の <InlineMath math="2" /> 倍なので、この行列の階数は <InlineMath math="1" /> である。Example 3.1-2 (2) の見方では、<InlineMath math="v \otimes \varphi" /> は線形写像 <InlineMath math="w \mapsto \varphi(w)\, v" /> にあたり、その像は <InlineMath math="v" /> の張る直線である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例のように、ベクトルと線形形式のテンソル積は階数 <InlineMath math="1" /> の線形写像にあたります。この対応は Chapter 6 で一般の線形写像に拡張します。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="(p, q)" /> 型テンソルは <InlineMath math="T^p_q(V) = V^{\otimes p} \otimes (V^*)^{\otimes q}" /> の元で、<InlineMath math="\dim T^p_q(V) = n^{p + q}" />。</li>
                    <li><InlineMath math="T^p_q(V)" /> は <InlineMath math="(V^*)^p \times V^q" /> 上の多重線形形式の空間と同型で、成分は <InlineMath math="T(e^{i_1}, \ldots, e_{j_q})" />。</li>
                    <li>基底を <InlineMath math="P" /> で変えると、成分は反変添字ごとに <InlineMath math="P^{-1}" />、共変添字ごとに <InlineMath math="P" /> を掛けて変わる。<InlineMath math="(1, 1)" /> 型は <InlineMath math="P^{-1}AP" />、<InlineMath math="(0, 2)" /> 型は <InlineMath math="P^{\mathsf{T}} g P" />。</li>
                    <li>テンソル積 <InlineMath math="S \otimes T" /> は型を足し合わせ、成分は積 <InlineMath math="S^{\cdots}{}_{\cdots} T^{\cdots}{}_{\cdots}" /> になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
