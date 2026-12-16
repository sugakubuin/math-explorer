import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionDeterminantAndExteriorAlgebra() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                線形代数学の初歩では、行列式を成分の式や余因子展開で扱います。外積代数を使うと、行列式を基底によらずに「<InlineMath math="n" /> 次元の向き付き体積が何倍になるか」として定義できます。この節では、線形写像が外積空間に誘導する写像を定め、その最高次の部分として行列式を定義し、乗法性やライプニッツの公式を導きます。さらに、低い次数の外積空間に誘導される写像が小行列式を与えることを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外積空間に誘導される写像と行列式</h2>

            <p className="leading-relaxed">
                線形写像 <InlineMath math="f" /> は、ウェッジ積の各因子に <InlineMath math="f" /> を施すことで、外積空間の間の線形写像を引き起こします。存在は普遍性から保証されます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (外積空間に誘導される写像)">
                <p>線形写像 <InlineMath math="f : V \to W" /> に対し、</p>
                <BlockMath math="\Lambda^k f(v_1 \wedge \cdots \wedge v_k) = f(v_1) \wedge \cdots \wedge f(v_k)" />
                <p>を満たす線形写像 <InlineMath math="\Lambda^k f : \Lambda^k V \to \Lambda^k W" /> を、<InlineMath math="f" /> が <InlineMath math="k" /> 次外積空間に<b>誘導する写像（induced map）</b>という。写像 <InlineMath math="(v_1, \ldots, v_k) \mapsto f(v_1) \wedge \cdots \wedge f(v_k)" /> は交代 <InlineMath math="k" /> 重線形なので（Proposition 4.1-2）、Theorem 4.1-1 によりこのような <InlineMath math="\Lambda^k f" /> がただ一つ存在する。<InlineMath math="\Lambda^0 f = \mathrm{id}_K" />、<InlineMath math="\Lambda^1 f = f" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (2 次元での誘導写像)">
                <p><InlineMath math="V = K^2" /> で <InlineMath math="f(e_1) = ae_1 + ce_2" />、<InlineMath math="f(e_2) = be_1 + de_2" /> とする。<InlineMath math="e_1 \wedge e_1 = e_2 \wedge e_2 = 0" />、<InlineMath math="e_2 \wedge e_1 = -e_1 \wedge e_2" /> より</p>
                <BlockMath math="\begin{aligned} \Lambda^2 f(e_1 \wedge e_2) &= (ae_1 + ce_2) \wedge (be_1 + de_2) \\ &= ad\, e_1 \wedge e_2 + cb\, e_2 \wedge e_1 \\ &= (ad - bc)\, e_1 \wedge e_2 \end{aligned}" />
                <p>となる。表現行列 <InlineMath math="\begin{pmatrix} a & b \\ c & d \end{pmatrix}" /> の行列式が現れている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                誘導写像は合成と両立します。この性質（関手性）が、行列式の乗法性の源になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (関手性)">
                <p>線形写像 <InlineMath math="f : U \to V" />、<InlineMath math="g : V \to W" /> について</p>
                <BlockMath math="\begin{aligned} \Lambda^k(g \circ f) &= \Lambda^k g \circ \Lambda^k f, \\ \Lambda^k(\mathrm{id}_V) &= \mathrm{id}_{\Lambda^k V} \end{aligned}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺はともに線形で、<InlineMath math="u_1 \wedge \cdots \wedge u_k" /> を <InlineMath math="g(f(u_1)) \wedge \cdots \wedge g(f(u_k))" /> に移す。このようなウェッジ積は <InlineMath math="\Lambda^k U" /> を張るので、両辺は一致する。恒等写像についても同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\dim V = n" /> のとき、Theorem 4.2-1 より <InlineMath math="\Lambda^n V" /> は <InlineMath math="1" /> 次元です。<InlineMath math="1" /> 次元空間の線形変換はスカラー倍なので、その倍率として行列式が定義できます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (行列式)">
                <p><InlineMath math="\dim V = n \geq 1" /> とし、<InlineMath math="f \in \mathrm{End}(V)" /> とする。<InlineMath math="\Lambda^n V" /> は <InlineMath math="1" /> 次元なので、<InlineMath math="\Lambda^n f" /> はあるスカラー <InlineMath math="c" /> 倍写像である。この <InlineMath math="c" /> を <InlineMath math="f" /> の<b>行列式（determinant）</b>といい、<InlineMath math="\det f" /> と書く。すなわち、任意の基底 <InlineMath math="e_1, \ldots, e_n" /> について</p>
                <BlockMath math="f(e_1) \wedge \cdots \wedge f(e_n) = \det f \cdot e_1 \wedge \cdots \wedge e_n" />
                <p>が成り立つ。<InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> に対しては、<InlineMath math="x \mapsto Ax" /> の行列式を <InlineMath math="\det A" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (3 次の行列式の計算)">
                <p><InlineMath math="V = K^3" /> で <InlineMath math="f(e_1) = e_1" />、<InlineMath math="f(e_2) = e_1 + e_2" />、<InlineMath math="f(e_3) = e_1 + e_2 + e_3" /> とする。<InlineMath math="e_1 \wedge e_1 = 0" /> などを使って展開すると</p>
                <BlockMath math="\begin{aligned} &e_1 \wedge (e_1 + e_2) \wedge (e_1 + e_2 + e_3) \\ &\quad = e_1 \wedge e_2 \wedge (e_1 + e_2 + e_3) \\ &\quad = e_1 \wedge e_2 \wedge e_3 \end{aligned}" />
                <p>なので <InlineMath math="\det f = 1" /> である。<InlineMath math="f(e_3)" /> を <InlineMath math="e_1 + 2e_2 + 3e_3" /> に変えると、同様にして</p>
                <BlockMath math="e_1 \wedge e_2 \wedge (e_1 + 2e_2 + 3e_3) = 3\, e_1 \wedge e_2 \wedge e_3" />
                <p>となり、<InlineMath math="\det f = 3" /> である。上三角行列の行列式が対角成分の積になることが、この計算からわかる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列式の基本性質</h2>

            <p className="leading-relaxed">
                Definition 4.3-2 は基底を使わない定義なので、行列式の基本性質の多くがほとんど計算なしで得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (行列式の乗法性と可逆性)">
                <p><InlineMath math="f, g \in \mathrm{End}(V)" /> について</p>
                <BlockMath math="\det(g \circ f) = \det g \cdot \det f, \qquad \det \mathrm{id}_V = 1" />
                <p>が成り立つ。また、<InlineMath math="f" /> が可逆であることと <InlineMath math="\det f \neq 0" /> は同値であり、そのとき <InlineMath math="\det f^{-1} = (\det f)^{-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.3-1 より <InlineMath math="\Lambda^n(g \circ f) = \Lambda^n g \circ \Lambda^n f" /> で、右辺は <InlineMath math="\det f" /> 倍してから <InlineMath math="\det g" /> 倍する写像なので、乗法性が従う。<InlineMath math="\Lambda^n(\mathrm{id}) = \mathrm{id}" /> から <InlineMath math="\det \mathrm{id} = 1" /> である。</p>
                <p className="mt-2"><InlineMath math="f" /> が可逆なら <InlineMath math="\det f \cdot \det f^{-1} = \det \mathrm{id} = 1" /> なので <InlineMath math="\det f \neq 0" /> で、<InlineMath math="\det f^{-1} = (\det f)^{-1}" /> である。<InlineMath math="f" /> が可逆でなければ、有限次元なので単射でもなく（次元定理、2-1 線形代数学II §3.3）、<InlineMath math="f(e_1), \ldots, f(e_n)" /> は一次従属である。Proposition 4.1-2 より <InlineMath math="f(e_1) \wedge \cdots \wedge f(e_n) = 0" /> となり、<InlineMath math="\det f = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                基底を選んで <InlineMath math="f(e_1) \wedge \cdots \wedge f(e_n)" /> を展開すると、よく知られた行列式の公式が再現されます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ライプニッツの公式)">
                <p><InlineMath math="f \in \mathrm{End}(V)" /> の基底 <InlineMath math="e_1, \ldots, e_n" /> に関する表現行列を <InlineMath math="A = (a_{ij})" />（<InlineMath math="\displaystyle f(e_j) = \sum_i a_{ij} e_i" />）とすると</p>
                <BlockMath math="\det f = \sum_{\sigma \in S_n} \mathrm{sgn}(\sigma)\, a_{\sigma(1)1} a_{\sigma(2)2} \cdots a_{\sigma(n)n}" />
                <p>が成り立つ。右辺は基底の選び方によらず、<InlineMath math="\det A = \det f" /> である。さらに</p>
                <BlockMath math="\det A^{\mathsf{T}} = \det A" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多重線形性で展開すると</p>
                <BlockMath math="\begin{aligned} &f(e_1) \wedge \cdots \wedge f(e_n) \\ &\quad = \sum_{i_1, \ldots, i_n} a_{i_1 1} \cdots a_{i_n n}\, e_{i_1} \wedge \cdots \wedge e_{i_n} \end{aligned}" />
                <p>である。添字に重複がある項は <InlineMath math="0" /> なので、残るのは <InlineMath math="(i_1, \ldots, i_n) = (\sigma(1), \ldots, \sigma(n))" />（<InlineMath math="\sigma \in S_n" />）の項だけであり、Proposition 4.1-2 より <InlineMath math="e_{\sigma(1)} \wedge \cdots \wedge e_{\sigma(n)} = \mathrm{sgn}(\sigma)\, e_1 \wedge \cdots \wedge e_n" /> である。Definition 4.3-2 と比べて公式を得る。<InlineMath math="\det f" /> は基底を使わずに定義されているので、どの基底の表現行列から計算しても同じ値になる。<InlineMath math="\det A" /> は標準基底での計算なので <InlineMath math="\det A = \det f" /> である。</p>
                <p className="mt-2">転置については、<InlineMath math="A^{\mathsf{T}}" /> に公式を適用して積の順序を並べ替える（<InlineMath math="j = \sigma^{-1}(m)" />）と</p>
                <BlockMath math="\begin{aligned} \det A^{\mathsf{T}} &= \sum_{\sigma} \mathrm{sgn}(\sigma) \prod_{j} a_{j\sigma(j)} \\ &= \sum_{\sigma} \mathrm{sgn}(\sigma^{-1}) \prod_{m} a_{\sigma^{-1}(m) m} \end{aligned}" />
                <p>となる（<InlineMath math="\mathrm{sgn}(\sigma^{-1}) = \mathrm{sgn}(\sigma)" />）。<InlineMath math="\sigma \mapsto \sigma^{-1}" /> は <InlineMath math="S_n" /> の全単射なので、右辺は <InlineMath math="\det A" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="n = 3" /> の場合に、ライプニッツの公式がよく知られたサラスの方法と一致することを確かめます。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (サラスの方法との一致)">
                <p><InlineMath math="n = 3" /> のとき、<InlineMath math="S_3" /> の <InlineMath math="6" /> 個の置換に対応する項は次のとおりである。</p>
                <BlockMath math="\begin{aligned} \mathrm{id} &: a_{11}a_{22}a_{33}, & (1\,2\,3) &: a_{21}a_{32}a_{13}, \\ (1\,3\,2) &: a_{31}a_{12}a_{23}, & (1\,2) &: -a_{21}a_{12}a_{33}, \\ (1\,3) &: -a_{31}a_{22}a_{13}, & (2\,3) &: -a_{11}a_{32}a_{23} \end{aligned}" />
                <p>前の <InlineMath math="3" /> 項はサラスの方法の右下がりの積、後の <InlineMath math="3" /> 項は右上がりの積である。</p>
                <BlockMath math="A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & 1 \end{pmatrix}" />
                <p>では、正の項が <InlineMath math="2 \cdot 1 \cdot 1 + 0 \cdot 0 \cdot 0 + 1 \cdot 1 \cdot 3 = 5" />、負の項が <InlineMath math="0 \cdot 1 \cdot 1 + 1 \cdot 1 \cdot 0 + 2 \cdot 0 \cdot 3 = 0" /> なので、<InlineMath math="\det A = 5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                外積による定義の利点を、従来の扱いと比べて整理しておきます。
            </p>

            <ContentBox type="remark" title="外積による定義の利点">
                <p>線形代数学の初歩では、行列式の積公式 <InlineMath math="\det(AB) = \det A \det B" /> を多重線形性と交代性、あるいは余因子展開を用いた計算で示しました（1-1 線形代数学I の Theorem 4.5-4）。外積による定義では、同じ事実が <InlineMath math="\Lambda^n" /> の関手性（Proposition 4.3-1）から一行で従います。また、行列式が基底によらないこと、つまり <InlineMath math="\det(P^{-1}AP) = \det A" /> も、定義に基底を使っていないことから自動的に成り立ちます。行列式とは「<InlineMath math="1" /> 次元空間 <InlineMath math="\Lambda^n V" /> に誘導された写像の倍率」であり、この見方は Chapter 5 の体積の変換則につながります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">小行列式と階数</h2>

            <p className="leading-relaxed">
                最高次でない <InlineMath math="\Lambda^k f" /> は、表現行列の <InlineMath math="k" /> 次小行列式を成分とする行列で表されます。以下、<InlineMath math="f : V \to W" /> の基底 <InlineMath math="e_1, \ldots, e_n" />、<InlineMath math="f_1, \ldots, f_m" /> に関する表現行列を <InlineMath math="A = (a_{ij})" /> とし、増加列 <InlineMath math="I" />、<InlineMath math="J" /> に対して <InlineMath math="A" /> の行 <InlineMath math="I" />・列 <InlineMath math="J" /> を取り出した <InlineMath math="k" /> 次正方行列を <InlineMath math="A_{I, J}" /> と書きます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 4.3-2 (<InlineMath math="\Lambda^k f" /> の表現行列)</span>}>
                <p>増加列 <InlineMath math="J" /> について</p>
                <BlockMath math="\Lambda^k f(e_J) = \sum_{I} \det A_{I, J}\; f_I" />
                <p>が成り立つ。ここで <InlineMath math="I" /> は長さ <InlineMath math="k" /> の増加列全体を動く。すなわち、基底 <InlineMath math="e_J" />、<InlineMath math="f_I" /> に関する <InlineMath math="\Lambda^k f" /> の表現行列の <InlineMath math="(I, J)" /> 成分は、<InlineMath math="k" /> 次小行列式 <InlineMath math="\det A_{I, J}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J = (j_1 < \cdots < j_k)" /> とすると</p>
                <BlockMath math="\begin{aligned} &f(e_{j_1}) \wedge \cdots \wedge f(e_{j_k}) \\ &\quad = \sum_{i_1, \ldots, i_k} a_{i_1 j_1} \cdots a_{i_k j_k}\, f_{i_1} \wedge \cdots \wedge f_{i_k} \end{aligned}" />
                <p>である。添字が重複する項は <InlineMath math="0" /> である。重複しない項を、集合 <InlineMath math="\{i_1, \ldots, i_k\}" /> を増加順に並べた列 <InlineMath math="I = (p_1 < \cdots < p_k)" /> ごとにまとめると、<InlineMath math="(i_1, \ldots, i_k) = (p_{\sigma(1)}, \ldots, p_{\sigma(k)})" />（<InlineMath math="\sigma \in S_k" />）と書けて、<InlineMath math="f_{i_1} \wedge \cdots \wedge f_{i_k} = \mathrm{sgn}(\sigma) f_I" /> である。よって <InlineMath math="f_I" /> の係数は</p>
                <BlockMath math="\sum_{\sigma \in S_k} \mathrm{sgn}(\sigma) \prod_{l = 1}^{k} a_{p_{\sigma(l)} j_l}" />
                <p>であり、これは <InlineMath math="(l', l)" /> 成分が <InlineMath math="a_{p_{l'} j_l}" /> の行列 <InlineMath math="A_{I, J}" /> に対するライプニッツの公式（Theorem 4.3-2）そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §1.3 で扱った写像で、<InlineMath math="\Lambda^2 f" /> を計算してみます。
            </p>

            <ContentBox type="example" title="Example 4.3-4 (小行列式の計算)">
                <p>Example 1.3-1 の <InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}^3" />、<InlineMath math="f(x, y) = (x + 2y, 3x + 4y, 5x + 6y)" /> の表現行列は</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \\ 5 & 6 \end{pmatrix}" />
                <p>である。<InlineMath math="f(e_1) = (1, 3, 5)" />、<InlineMath math="f(e_2) = (2, 4, 6)" /> のウェッジ積を Example 4.2-3 の式で計算すると</p>
                <BlockMath math="\begin{aligned} \Lambda^2 f(e_1 \wedge e_2) &= -2\, e_1 \wedge e_2 - 4\, e_1 \wedge e_3 \\ &\quad - 2\, e_2 \wedge e_3 \end{aligned}" />
                <p>となる。係数は <InlineMath math="A" /> の第 <InlineMath math="1, 2" /> 行、第 <InlineMath math="1, 3" /> 行、第 <InlineMath math="2, 3" /> 行からなる <InlineMath math="2" /> 次小行列式 <InlineMath math="1 \cdot 4 - 2 \cdot 3 = -2" />、<InlineMath math="1 \cdot 6 - 2 \cdot 5 = -4" />、<InlineMath math="3 \cdot 6 - 4 \cdot 5 = -2" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 4.3-2 から、階数を小行列式で判定する古典的な結果が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (階数の特徴づけ)">
                <p>線形写像 <InlineMath math="f : V \to W" /> と <InlineMath math="k \geq 1" /> について、</p>
                <BlockMath math="\mathrm{rank}\, f \geq k \iff \Lambda^k f \neq 0" />
                <p>が成り立つ。特に、行列の階数は、<InlineMath math="0" /> でない小行列式の最大次数に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{rank}\, f \geq k" /> とする。像 <InlineMath math="\mathrm{Im}\, f" /> は <InlineMath math="f(e_1), \ldots, f(e_n)" /> で張られるので、その中から一次独立な <InlineMath math="f(e_{j_1}), \ldots, f(e_{j_k})" /> を選べる。これを <InlineMath math="W" /> の基底に延長すると、Theorem 4.2-1 より <InlineMath math="f(e_{j_1}) \wedge \cdots \wedge f(e_{j_k})" /> は <InlineMath math="\Lambda^k W" /> の基底の一つで <InlineMath math="0" /> でない。よって <InlineMath math="\Lambda^k f \neq 0" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="\mathrm{rank}\, f < k" /> なら、<InlineMath math="\mathrm{Im}\, f" /> の <InlineMath math="k" /> 個の元は一次従属なので、すべての <InlineMath math="f(v_1) \wedge \cdots \wedge f(v_k)" /> は <InlineMath math="0" /> である（Proposition 4.1-2）。これらの元の原像 <InlineMath math="v_1 \wedge \cdots \wedge v_k" /> は <InlineMath math="\Lambda^k V" /> を張るので <InlineMath math="\Lambda^k f = 0" /> である。</p>
                <p className="mt-2">行列については、Proposition 4.3-2 より <InlineMath math="\Lambda^k f \neq 0" /> と「<InlineMath math="0" /> でない <InlineMath math="k" /> 次小行列式が存在する」は同値なので、階数はそのような <InlineMath math="k" /> の最大値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 4.3-4 の写像では <InlineMath math="\Lambda^2 f \neq 0" /> なので、Corollary 4.3-1 より <InlineMath math="\mathrm{rank}\, f = 2" /> です。次の §4.4 では、双対空間の側で同じ構成を行います。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>線形写像 <InlineMath math="f" /> は <InlineMath math="\Lambda^k f(v_1 \wedge \cdots \wedge v_k) = f(v_1) \wedge \cdots \wedge f(v_k)" /> を誘導し、<InlineMath math="\Lambda^k(g \circ f) = \Lambda^k g \circ \Lambda^k f" /> が成り立つ。</li>
                    <li>行列式は、<InlineMath math="1" /> 次元空間 <InlineMath math="\Lambda^n V" /> 上の <InlineMath math="\Lambda^n f" /> の倍率として基底によらずに定義される。</li>
                    <li>乗法性 <InlineMath math="\det(gf) = \det g \det f" />、可逆性の判定、ライプニッツの公式、<InlineMath math="\det A^{\mathsf{T}} = \det A" /> が導かれる。</li>
                    <li><InlineMath math="\Lambda^k f" /> の表現行列の成分は <InlineMath math="k" /> 次小行列式で、階数は <InlineMath math="\Lambda^k f \neq 0" /> となる最大の <InlineMath math="k" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
