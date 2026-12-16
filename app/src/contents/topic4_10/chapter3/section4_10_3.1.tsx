import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function MorseFunctionsAndNondegenerateCriticalPoints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">モース理論は、多様体上の滑らかな関数の臨界点を調べることで、多様体の位相を読み取る理論です。山の頂上、谷底、峠の形を調べると、地形全体の形がわかるのと同じ発想です。本節では、その基本となる非退化臨界点とモース関数を定義し、モース関数が豊富に存在することを、サードの定理から示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非退化臨界点とモース指数</h2>

            <p className="leading-relaxed">関数 <InlineMath math="f : M \to \mathbb{R}" /> の臨界点では、<InlineMath math="df" /> が消えるので、2階微分（ヘッシアン）が座標によらずに定まります。まず、これを確かめます。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (ヘッシアンの座標変換)">
                <p><InlineMath math="p" /> を、滑らかな関数 <InlineMath math="f : M \to \mathbb{R}" /> の臨界点とし、<InlineMath math="p" /> のまわりの2つの局所座標を <InlineMath math="u = (u_1, \dots, u_n)" />、<InlineMath math="v = (v_1, \dots, v_n)" /> とする。座標表示 <InlineMath math="F(u) = f(u)" />、<InlineMath math="G(v) = f(v)" /> のヘッシアン行列を、それぞれ <InlineMath math="H_F, H_G" /> とし、座標変換 <InlineMath math="v = \tau(u)" /> のヤコビ行列を <InlineMath math="J" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="H_F(p) = J^{\top} H_G(p)\, J" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F = G \circ \tau" /> を、連鎖律で2回微分すると、次を得る。</p>
                <BlockMath math="\frac{\partial^2 F}{\partial u_i \partial u_j} = \sum_{k, l} \frac{\partial^2 G}{\partial v_k \partial v_l} \frac{\partial \tau_k}{\partial u_i} \frac{\partial \tau_l}{\partial u_j} + \sum_k \frac{\partial G}{\partial v_k} \frac{\partial^2 \tau_k}{\partial u_i \partial u_j}" />
                <p><InlineMath math="p" /> は臨界点なので、<InlineMath math="\partial G / \partial v_k = 0" /> であり、第2項は消える。残った第1項が、<InlineMath math="J^{\top} H_G J" /> の成分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 3.1-1 により、ヘッシアン行列の退化・非退化と、負の固有値の個数（シルベスターの慣性法則、2-1 線形代数学II の Theorem 12.4-1）は、座標のとり方によりません。これを使って、次の定義をおきます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (非退化臨界点とモース指数)">
                <p>滑らかな関数 <InlineMath math="f : M \to \mathbb{R}" /> の臨界点 <InlineMath math="p" /> が<b>非退化</b>であるとは、局所座標でのヘッシアン行列が正則であることをいう。</p>
                <BlockMath math="\det\left(\frac{\partial^2 f}{\partial u_i \partial u_j}(p)\right) \ne 0" />
                <p>このとき、ヘッシアン行列の負の固有値の個数を、<InlineMath math="p" /> の<b>モース指数</b>（Morse index）といい、<InlineMath math="\mathrm{ind}_p(f)" /> と書く。非退化でない臨界点を<b>退化</b>しているという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (球面の高さ関数)">
                <p><InlineMath math="f : S^n \to \mathbb{R}" />、<InlineMath math="f(x) = x_{n+1}" /> の臨界点は、北極 <InlineMath math="N = (0, \dots, 0, 1)" /> と南極 <InlineMath math="S = (0, \dots, 0, -1)" /> である。北極の近くでは、<InlineMath math="(x_1, \dots, x_n)" /> を局所座標として、<InlineMath math="f = \sqrt{1 - |x|^2} = 1 - \tfrac12 |x|^2 + \cdots" /> となる。ヘッシアン行列は <InlineMath math="-I_n" /> で、非退化、<InlineMath math="\mathrm{ind}_N(f) = n" /> である。同様に、南極では <InlineMath math="f = -\sqrt{1 - |x|^2} = -1 + \tfrac12 |x|^2 + \cdots" /> で、ヘッシアン行列は <InlineMath math="I_n" />、<InlineMath math="\mathrm{ind}_S(f) = 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>球面の高さ関数の臨界点。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">非退化臨界点は、孤立しています。これは、第1章の臨界点の概念を、2階微分で精密にしたものです。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (非退化臨界点の孤立性)">
                <p>非退化臨界点 <InlineMath math="p" /> は、<InlineMath math="f" /> の臨界点全体の中で孤立している。すなわち、<InlineMath math="p" /> の近傍で、<InlineMath math="p" /> 以外の臨界点は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所座標で、写像 <InlineMath math="\nabla f : u \mapsto \left(\dfrac{\partial f}{\partial u_1}, \dots, \dfrac{\partial f}{\partial u_n}\right)" /> を考える。<InlineMath math="p" /> での微分は、ヘッシアン行列であり、非退化の仮定により正則である。逆関数定理より、<InlineMath math="\nabla f" /> は <InlineMath math="p" /> の近傍で単射となる。したがって、<InlineMath math="p" /> の近傍で <InlineMath math="\nabla f = 0" /> となる点は、<InlineMath math="p" /> だけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">退化した臨界点の例を見ておきます。</p>

            <ContentBox type="example" title="Example 3.1-2 (退化した臨界点)">
                <p><InlineMath math="f : \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = x^3" /> の臨界点 <InlineMath math="x = 0" /> では、<InlineMath math="f''(0) = 0" /> なので退化している。また、<InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}" />、<InlineMath math="f(x, y) = x^2" /> では、臨界点の集合は直線 <InlineMath math="\{x = 0\}" /> で、孤立していない。この場合、ヘッシアン行列 <InlineMath math="\mathrm{diag}(2, 0)" /> は正則でなく、すべての臨界点が退化している。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モース関数</h2>

            <p className="leading-relaxed">すべての臨界点が非退化な関数を、モース関数といいます。コンパクトな多様体では、モース関数の臨界点は有限個です。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (モース関数)">
                <p>滑らかな関数 <InlineMath math="f : M \to \mathbb{R}" /> が<b>モース関数</b>（Morse function）であるとは、<InlineMath math="f" /> のすべての臨界点が非退化であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (射影平面のモース関数)">
                <p><InlineMath math="\mathbb{R}P^2" /> 上の関数を、斉次座標 <InlineMath math="[x : y : z]" /> に対して、次で定める。</p>
                <BlockMath math="f([x : y : z]) = \frac{x^2 + 2y^2 + 3z^2}{x^2 + y^2 + z^2}" />
                <p>臨界点は <InlineMath math="[1:0:0]" />、<InlineMath math="[0:1:0]" />、<InlineMath math="[0:0:1]" /> の3点である。<InlineMath math="x = 1" /> の座標 <InlineMath math="(y, z)" /> では <InlineMath math="f = 1 + y^2 + 2z^2 + \cdots" /> で指数 <InlineMath math="0" />、<InlineMath math="y = 1" /> の座標 <InlineMath math="(x, z)" /> では <InlineMath math="f = 2 - x^2 + z^2 + \cdots" /> で指数 <InlineMath math="1" />、<InlineMath math="z = 1" /> の座標 <InlineMath math="(x, y)" /> では <InlineMath math="f = 3 - 2x^2 - y^2 + \cdots" /> で指数 <InlineMath math="2" /> である。したがって、<InlineMath math="f" /> はモース関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">モース関数は、一般の位置にある関数として、豊富に存在します。次の定理は、ユークリッド空間の座標関数による摂動で、任意の関数をモース関数にできることを述べています。証明では、第1章のパラメータ付き横断性定理（Theorem 1.4-1）を使います。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (モース関数の存在)">
                <p><InlineMath math="M \subset \mathbb{R}^N" /> を、<InlineMath math="n" /> 次元の部分多様体とし、<InlineMath math="f : M \to \mathbb{R}" /> を滑らかな関数とする。測度ゼロの集合を除く任意の <InlineMath math="a = (a_1, \dots, a_N) \in \mathbb{R}^N" /> について、次の関数はモース関数である。</p>
                <BlockMath math="f_a(x) = f(x) + a_1 x_1 + \cdots + a_N x_N" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> を、可算個の局所座標近傍 <InlineMath math="\varphi_i : U_i \to \mathbb{R}^n" />（<InlineMath math="U_i" /> は <InlineMath math="M" /> の開集合）で覆う。各 <InlineMath math="i" /> について、測度ゼロの集合を除く <InlineMath math="a" /> で、<InlineMath math="f_a" /> が <InlineMath math="U_i" /> 上でモース関数になることを示せば、可算個の測度ゼロの集合の和は測度ゼロなので、証明が終わる（Lemma 1.2-1）。</p>
                <p>1つの座標近傍を固定し、開集合 <InlineMath math="V = \varphi(U) \subset \mathbb{R}^n" /> 上の座標を <InlineMath math="u" /> とする。<InlineMath math="g = f \circ \varphi^{-1}" />、<InlineMath math="\xi_j = x_j \circ \varphi^{-1}" /> とおく。滑らかな写像 <InlineMath math="G : V \times \mathbb{R}^N \to \mathbb{R}^n" /> を、次で定める。</p>
                <BlockMath math="G(u, a) = \nabla g(u) + \sum_{j=1}^N a_j\, \nabla \xi_j(u)" />
                <p>これは、<InlineMath math="f_a" /> の座標表示の勾配である。<InlineMath math="u \mapsto (\xi_1(u), \dots, \xi_N(u))" /> は <InlineMath math="\varphi^{-1}" /> と包含写像の合成で、はめ込みなので、そのヤコビ行列 <InlineMath math="(\partial \xi_j / \partial u_i)" /> のランクは <InlineMath math="n" /> である。したがって、<InlineMath math="\displaystyle a \mapsto \sum_j a_j \nabla \xi_j(u)" /> は、<InlineMath math="\mathbb{R}^N \to \mathbb{R}^n" /> の全射な線形写像である。よって、<InlineMath math="G" /> は <InlineMath math="(u, a)" /> のどこでも沈めであり、特に <InlineMath math="G \pitchfork \{0\}" /> である。</p>
                <p>Theorem 1.4-1 により、測度ゼロの集合を除く <InlineMath math="a" /> について、<InlineMath math="G(\cdot, a) \pitchfork \{0\}" /> である。これは、<InlineMath math="G(u, a) = 0" />（<InlineMath math="u" /> が <InlineMath math="f_a" /> の臨界点）となるすべての <InlineMath math="u" /> で、<InlineMath math="u" /> に関する微分、すなわち <InlineMath math="f_a" /> のヘッシアン行列が全射（正則）であることを意味する。したがって、<InlineMath math="f_a" /> は <InlineMath math="U" /> 上でモース関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">コンパクトな多様体は、<InlineMath math="\mathbb{R}^{2n+1}" /> に埋め込めるので（Theorem 2.1-1）、Theorem 3.1-1 から、次を得ます。</p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (コンパクト多様体上のモース関数)">
                <p>コンパクトな多様体 <InlineMath math="M" /> は、モース関数をもつ。コンパクトな多様体上のモース関数の臨界点は、有限個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.1-1 により <InlineMath math="M \subset \mathbb{R}^{2n+1}" /> と埋め込み、Theorem 3.1-1 を <InlineMath math="f = 0" /> に適用する。測度ゼロでない集合は空でないので、モース関数 <InlineMath math="f_a" /> がとれる。次に、臨界点の集合は、<InlineMath math="M" /> の閉集合なのでコンパクトである。Proposition 3.1-1 より、各臨界点は孤立しているので、コンパクトな離散集合として有限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円周で、座標関数の摂動を具体的に見ます。</p>

            <ContentBox type="example" title="Example 3.1-4 (座標関数によるモース関数)">
                <p><InlineMath math="S^1 \subset \mathbb{R}^2" /> 上で、<InlineMath math="f = 0" /> に <InlineMath math="a = (a_1, a_2) \ne 0" /> を適用すると、<InlineMath math="f_a = a_1 x + a_2 y" /> は、<InlineMath math="a" /> の方向に最大、逆方向に最小をとる。臨界点は <InlineMath math="\pm a / |a|" /> の2点で、非退化（指数 <InlineMath math="1" /> と <InlineMath math="0" />）である。一方、<InlineMath math="a = 0" /> のときは、<InlineMath math="f_a \equiv 0" /> でモース関数でない。この例外の <InlineMath math="a" /> は測度ゼロである。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、モース関数の一般性について補足します。</p>

            <ContentBox type="remark" title="モース関数の安定性と一般性">
                <p>本節では、モース関数が、座標関数の摂動で存在することを示しました。実は、コンパクトな多様体上のモース関数の全体は、<InlineMath math="C^2" /> 位相で、滑らかな関数の空間の中で、開かつ稠密であることが知られています。すなわち、モース関数は、小さな摂動で壊れない（安定）で、どんな関数も、モース関数で近似できます（一般の位置の関数）。また、モース指数は、モース関数の小さな摂動に対して、連続的に変わらず、臨界点が生まれたり消えたりするのは、退化臨界点を経由するときだけです。この事実が、次節以降の、モース関数からの位相的情報の抽出の基礎になります。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>臨界点のヘッシアン行列は、座標変換で <InlineMath math="J^{\top} H J" /> と変わる。したがって、非退化性とモース指数は、座標によらない。</li>
                    <li>非退化臨界点は孤立している。コンパクトな多様体上のモース関数の臨界点は、有限個である。</li>
                    <li>任意の関数は、座標関数の摂動で、モース関数にできる（サードの定理の応用）。コンパクトな多様体は、モース関数をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
