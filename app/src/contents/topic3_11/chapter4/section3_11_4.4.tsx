import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionPullback() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.3 では、線形写像 <InlineMath math="f : V \to W" /> が線形形式を逆向きに移す双対写像 <InlineMath math="f^* : W^* \to V^*" /> を学びました。この節では、まず双対空間の外積空間 <InlineMath math="\Lambda^k V^*" /> を、<InlineMath math="V" /> 上の交代 <InlineMath math="k" /> 重線形形式の空間と同一視します。そのうえで、双対写像を外積空間に広げた「引き戻し」を定義します。引き戻しは、微分形式の理論で中心的な役割を果たす操作の線形代数版です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交代形式と <InlineMath math="\Lambda^k V^*" /></h2>

            <p className="leading-relaxed">
                値が <InlineMath math="K" /> である交代多重線形写像に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (交代形式)">
                <p><InlineMath math="V" /> 上の交代 <InlineMath math="k" /> 重線形形式 <InlineMath math="\omega : V^k \to K" /> を<b>交代 <InlineMath math="k" /> 形式（alternating <InlineMath math="k" />-form）</b>といい、その全体のなすベクトル空間を</p>
                <BlockMath math="\mathcal{A}^k(V)" />
                <p>と書く。<InlineMath math="\mathcal{A}^0(V) = K" />、<InlineMath math="\mathcal{A}^1(V) = V^*" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (交代形式の例)">
                <p>(1) <InlineMath math="\mathbb{R}^2" /> 上の <InlineMath math="\omega(v, w) = v_1 w_2 - v_2 w_1" /> は交代 <InlineMath math="2" /> 形式で、例えば</p>
                <BlockMath math="\omega((1, 2), (3, 4)) = 1 \cdot 4 - 2 \cdot 3 = -2" />
                <p>である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{R}^3" /> 上の <InlineMath math="\omega(u, v, w) = \det(u, v, w)" />（<InlineMath math="u, v, w" /> を列に並べた行列の行列式）は交代 <InlineMath math="3" /> 形式である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{R}^3" /> 上の <InlineMath math="\omega(v, w) = \langle a, v \times w \rangle" />（<InlineMath math="a" /> は定ベクトル）は交代 <InlineMath math="2" /> 形式である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                線形形式 <InlineMath math="\varphi^1, \ldots, \varphi^k" /> のウェッジ積は、行列式を通して交代形式とみなせます。これが <InlineMath math="\Lambda^k V^*" /> と <InlineMath math="\mathcal{A}^k(V)" /> の同一視です。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 4.4-1 (<InlineMath math="\Lambda^k V^*" /> と交代形式)</span>}>
                <p><InlineMath math="\dim V = n" /> とする。</p>
                <BlockMath math="(\varphi^1 \wedge \cdots \wedge \varphi^k)(v_1, \ldots, v_k) = \det\bigl(\varphi^i(v_j)\bigr)" />
                <p>を満たす線形写像 <InlineMath math="\Lambda^k V^* \to \mathcal{A}^k(V)" /> がただ一つ存在し、線形同型である。<InlineMath math="V" /> の基底 <InlineMath math="e_i" /> とその双対基底 <InlineMath math="e^i" /> について、増加列 <InlineMath math="I, J" /> に対し</p>
                <BlockMath math="e^I(e_J) = \delta_{IJ}" />
                <p>が成り立つ。ここで <InlineMath math="e^I = e^{i_1} \wedge \cdots \wedge e^{i_k}" />、<InlineMath math="e^I(e_J) = e^I(e_{j_1}, \ldots, e_{j_k})" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像の構成：<InlineMath math="\varphi^1, \ldots, \varphi^k" /> に対し、<InlineMath math="(v_1, \ldots, v_k) \mapsto \det(\varphi^i(v_j))" /> はライプニッツの公式（Theorem 4.3-2）から Lemma 4.2-1 の <InlineMath math="D" /> と一致し、交代 <InlineMath math="k" /> 形式である。この交代形式を <InlineMath math="\Psi(\varphi^1, \ldots, \varphi^k)" /> とおく。<InlineMath math="\Psi" /> は各 <InlineMath math="\varphi^i" /> について線形で（行列の第 <InlineMath math="i" /> 行について線形）、<InlineMath math="\varphi^a = \varphi^b" />（<InlineMath math="a \neq b" />）なら行列の <InlineMath math="2" /> つの行が等しいので、転置して <InlineMath math="2" /> つの列が等しい行列の行列式となり <InlineMath math="0" /> である（Theorem 4.3-2、Proposition 4.1-2）。よって <InlineMath math="\Psi : (V^*)^k \to \mathcal{A}^k(V)" /> は交代 <InlineMath math="k" /> 重線形写像で、Theorem 4.1-1 により求める線形写像 <InlineMath math="\Theta : \Lambda^k V^* \to \mathcal{A}^k(V)" /> がただ一つ定まる。</p>
                <p className="mt-2">基底での値：<InlineMath math="\Theta(e^I)(e_J) = \det(e^{i_a}(e_{j_b}))_{a, b} = \det(\delta^{i_a}_{j_b})" /> である。Theorem 4.2-1 の証明と同じ議論で、これは <InlineMath math="I = J" /> なら <InlineMath math="1" />、そうでなければ <InlineMath math="0" /> である。</p>
                <p className="mt-2">単射：Theorem 4.2-1 を <InlineMath math="V^*" /> とその基底 <InlineMath math="e^i" /> に適用すると、<InlineMath math="e^I" /> は <InlineMath math="\Lambda^k V^*" /> の基底である。<InlineMath math="\displaystyle \Theta\Bigl(\sum_I c_I e^I\Bigr) = 0" /> なら、<InlineMath math="e_J" /> で評価して <InlineMath math="c_J = 0" /> を得る。</p>
                <p className="mt-2">全射：<InlineMath math="\omega \in \mathcal{A}^k(V)" /> に対し <InlineMath math="\displaystyle \eta = \sum_I \omega(e_I)\, e^I" /> とおく（<InlineMath math="\omega(e_I) = \omega(e_{i_1}, \ldots, e_{i_k})" />）。<InlineMath math="\Theta(\eta)" /> と <InlineMath math="\omega" /> は、増加列 <InlineMath math="J" /> に対する <InlineMath math="(e_{j_1}, \ldots, e_{j_k})" /> で値が一致する。どちらも交代的なので、添字が重複する組では <InlineMath math="0" />、重複しない組では並べ替えて <InlineMath math="\mathrm{sgn}" /> 倍になり（Proposition 4.1-1）、基底ベクトルの任意の組で値が一致する。多重線形性から <InlineMath math="\Theta(\eta) = \omega" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                以下、この同型によって <InlineMath math="\Lambda^k V^*" /> の元を交代 <InlineMath math="k" /> 形式とみなします。特に <InlineMath math="\dim \mathcal{A}^k(V) = \binom{n}{k}" /> です。具体的な値を計算してみます。
            </p>

            <ContentBox type="example" title="Example 4.4-2 (交代形式としての値)">
                <p><InlineMath math="\mathbb{R}^3" /> で <InlineMath math="v = (1, 2, 0)" />、<InlineMath math="w = (0, 1, 3)" /> とすると</p>
                <BlockMath math="\begin{aligned} (e^1 \wedge e^3)(v, w) &= \det \begin{pmatrix} e^1(v) & e^1(w) \\ e^3(v) & e^3(w) \end{pmatrix} \\ &= \det \begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix} = 3 \end{aligned}" />
                <p>である。これは Example 4.2-3 の <InlineMath math="v \wedge w" /> の <InlineMath math="e_1 \wedge e_3" /> の係数 <InlineMath math="3" /> に一致する。一般に <InlineMath math="(e^1 \wedge e^2)(v, w) = v_1 w_2 - v_2 w_1" /> であり、Example 4.4-1 (1) の交代形式は <InlineMath math="e^1 \wedge e^2" /> にほかならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">プルバックの定義と性質</h2>

            <p className="leading-relaxed">
                双対写像 <InlineMath math="f^* : W^* \to V^*" /> に §4.3 の誘導写像の構成を適用します。向きが <InlineMath math="W" /> から <InlineMath math="V" /> へ逆になることに注意してください。
            </p>

            <ContentBox type="definition" title="Definition 4.4-2 (プルバック)">
                <p>線形写像 <InlineMath math="f : V \to W" /> に対し、双対写像 <InlineMath math="f^* : W^* \to V^*" />（Definition 1.3-1）から誘導される線形写像 <InlineMath math="\Lambda^k(f^*) : \Lambda^k W^* \to \Lambda^k V^*" /> を、同じ記号 <InlineMath math="f^*" /> で表し、<InlineMath math="f" /> による<b>プルバック（pullback）</b>または<b>引き戻し</b>という。すなわち</p>
                <BlockMath math="f^*(\psi^1 \wedge \cdots \wedge \psi^k) = f^*\psi^1 \wedge \cdots \wedge f^*\psi^k" />
                <p>である。<InlineMath math="k = 0" /> では <InlineMath math="f^* = \mathrm{id}_K" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (プルバックの計算)">
                <p><InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}^3" />、<InlineMath math="f(x, y) = (x, y, x + y)" /> とする。<InlineMath math="f^*e^i = e^i \circ f" /> より</p>
                <BlockMath math="f^*e^1 = e^1, \quad f^*e^2 = e^2, \quad f^*e^3 = e^1 + e^2" />
                <p>である（右辺は <InlineMath math="\mathbb{R}^2" /> の双対基底）。したがって</p>
                <BlockMath math="\begin{aligned} f^*(e^1 \wedge e^3) &= e^1 \wedge (e^1 + e^2) = e^1 \wedge e^2, \\ f^*(e^2 \wedge e^3) &= e^2 \wedge (e^1 + e^2) = -e^1 \wedge e^2 \end{aligned}" />
                <p>となる。また <InlineMath math="\Lambda^3 (\mathbb{R}^2)^* = 0" />（Theorem 4.2-1）なので <InlineMath math="f^*(e^1 \wedge e^2 \wedge e^3) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 4.4-1 の同一視のもとで、プルバックは「先に <InlineMath math="f" /> でベクトルを送ってから形式を施す」操作になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (交代形式としてのプルバック)">
                <p><InlineMath math="\omega \in \Lambda^k W^*" /> と <InlineMath math="v_1, \ldots, v_k \in V" /> について</p>
                <BlockMath math="(f^*\omega)(v_1, \ldots, v_k) = \omega(f(v_1), \ldots, f(v_k))" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺は <InlineMath math="\omega" /> について線形なので、<InlineMath math="\omega = \psi^1 \wedge \cdots \wedge \psi^k" /> の場合に示せばよい。<InlineMath math="(f^*\psi^i)(v_j) = \psi^i(f(v_j))" /> なので、Theorem 4.4-1 より</p>
                <BlockMath math="\begin{aligned} (f^*\omega)(v_1, \ldots, v_k) &= \det\bigl((f^*\psi^i)(v_j)\bigr) \\ &= \det\bigl(\psi^i(f(v_j))\bigr) \\ &= \omega(f(v_1), \ldots, f(v_k)) \end{aligned}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                プルバックはウェッジ積と合成のどちらとも両立します。これらの性質により、プルバックは外積代数の間の代数準同型になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (プルバックの性質)">
                <p>線形写像 <InlineMath math="f : U \to V" />、<InlineMath math="g : V \to W" /> と <InlineMath math="\omega \in \Lambda^k W^*" />、<InlineMath math="\eta \in \Lambda^l W^*" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) ウェッジ積との両立：</p>
                <BlockMath math="g^*(\omega \wedge \eta) = g^*\omega \wedge g^*\eta" />
                <p className="mt-2">(2) 合成との両立：</p>
                <BlockMath math="(g \circ f)^* = f^* \circ g^*, \qquad \mathrm{id}^* = \mathrm{id}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 両辺は <InlineMath math="(\omega, \eta)" /> について双線形なので、<InlineMath math="\omega = \psi^1 \wedge \cdots \wedge \psi^k" />、<InlineMath math="\eta = \chi^1 \wedge \cdots \wedge \chi^l" /> の場合に示せばよい。Definition 4.4-2 より、両辺はともに <InlineMath math="g^*\psi^1 \wedge \cdots \wedge g^*\psi^k \wedge g^*\chi^1 \wedge \cdots \wedge g^*\chi^l" /> に等しい。</p>
                <p className="mt-2">(2) Proposition 1.3-1 より <InlineMath math="(g \circ f)^* = f^* \circ g^*" />（双対写像として）である。これに Proposition 4.3-1 を適用すると</p>
                <BlockMath math="\Lambda^k((g \circ f)^*) = \Lambda^k(f^*) \circ \Lambda^k(g^*)" />
                <p>となる。恒等写像については <InlineMath math="(\mathrm{id})^* = \mathrm{id}" /> と Proposition 4.3-1 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">プルバックと行列式</h2>

            <p className="leading-relaxed">
                自己準同型 <InlineMath math="f \in \mathrm{End}(V)" /> のとき、最高次 <InlineMath math="n = \dim V" /> の形式の空間 <InlineMath math="\Lambda^n V^*" /> は <InlineMath math="1" /> 次元なので、プルバックはスカラー倍です。その倍率は行列式そのものです。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (最高次形式のプルバック)">
                <p><InlineMath math="f \in \mathrm{End}(V)" />、<InlineMath math="n = \dim V" /> とする。すべての <InlineMath math="\omega \in \Lambda^n V^*" /> に対し</p>
                <BlockMath math="f^*\omega = \det f \cdot \omega" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> の基底 <InlineMath math="e_i" /> に関する表現行列を <InlineMath math="A" /> とすると、双対写像 <InlineMath math="f^* \in \mathrm{End}(V^*)" /> の双対基底 <InlineMath math="e^i" /> に関する表現行列は <InlineMath math="A^{\mathsf{T}}" /> である（Theorem 1.3-1）。Definition 4.3-2 を <InlineMath math="V^*" /> と <InlineMath math="f^*" /> に適用すると、<InlineMath math="\Lambda^n(f^*)" /> は <InlineMath math="\det(f^*)" /> 倍写像であり、Theorem 4.3-2 より</p>
                <BlockMath math="\det(f^*) = \det A^{\mathsf{T}} = \det A = \det f" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="2" /> 次元の例で、プルバックを直接計算して行列式と比べます。
            </p>

            <ContentBox type="example" title="Example 4.4-4 (行列式との一致)">
                <p><InlineMath math="V = \mathbb{R}^2" /> で <InlineMath math="f(e_1) = 2e_1 + e_2" />、<InlineMath math="f(e_2) = e_1 + 3e_2" /> とする。<InlineMath math="(f^*e^i)(e_j) = e^i(f(e_j))" /> より</p>
                <BlockMath math="f^*e^1 = 2e^1 + e^2, \qquad f^*e^2 = e^1 + 3e^2" />
                <p>である。したがって</p>
                <BlockMath math="\begin{aligned} f^*(e^1 \wedge e^2) &= (2e^1 + e^2) \wedge (e^1 + 3e^2) \\ &= 6\, e^1 \wedge e^2 + e^2 \wedge e^1 \\ &= 5\, e^1 \wedge e^2 \end{aligned}" />
                <p>となる。一方、表現行列 <InlineMath math="\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}" /> の行列式は <InlineMath math="6 - 1 = 5" /> であり、Theorem 4.4-2 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容は、多様体上の微分形式の理論の各点での姿です。
            </p>

            <ContentBox type="remark" title="微分形式との接続">
                <p>多様体上の微分 <InlineMath math="k" /> 形式は、各点の接空間 <InlineMath math="T_pM" /> 上の交代 <InlineMath math="k" /> 形式、すなわち <InlineMath math="\Lambda^k T_p^*M" /> の元を、点ごとに滑らかに対応させたものです。滑らかな写像 <InlineMath math="F" /> による微分形式の引き戻しは、各点で微分 <InlineMath math="dF_p" /> によるこの節のプルバックを施す操作です。特に、Theorem 4.4-2 は <InlineMath math="n" /> 形式 <InlineMath math="dx^1 \wedge \cdots \wedge dx^n" /> の引き戻しにヤコビ行列式が現れること</p>
                <BlockMath math="F^*(dy^1 \wedge \cdots \wedge dy^n) = \det J_F \, dx^1 \wedge \cdots \wedge dx^n" />
                <p>を意味し、積分の変数変換公式の背後にある事実です。詳しくは微分幾何、多様体論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「プルバック（引き戻し）」について見てきました。最後に、要点をまとめておきます。次の §4.5 では「パフィアン」を扱います。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>交代 <InlineMath math="k" /> 形式の空間 <InlineMath math="\mathcal{A}^k(V)" /> は、<InlineMath math="(\varphi^1 \wedge \cdots \wedge \varphi^k)(v_1, \ldots, v_k) = \det(\varphi^i(v_j))" /> により <InlineMath math="\Lambda^k V^*" /> と同型であり、<InlineMath math="e^I(e_J) = \delta_{IJ}" />。</li>
                    <li>プルバック <InlineMath math="f^* = \Lambda^k(f^*) : \Lambda^k W^* \to \Lambda^k V^*" /> は、交代形式として <InlineMath math="(f^*\omega)(v_1, \ldots, v_k) = \omega(f(v_1), \ldots, f(v_k))" /> と表される。</li>
                    <li>プルバックはウェッジ積と両立し、<InlineMath math="(g \circ f)^* = f^* \circ g^*" /> を満たす。</li>
                    <li>最高次の形式については <InlineMath math="f^*\omega = \det f \cdot \omega" /> であり、微分形式の変換則に現れるヤコビ行列式の起源である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
