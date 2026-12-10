import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ComputationsOfCohomologyRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コホモロジー環の計算で、最も重要な例は、トーラスです。トーラスと、2次元球面に2つの円周をつけた空間は、ホモロジー群が同型ですが、トーラスでは、1次のコホモロジー類どうしのカップ積が、2次のコホモロジー群の生成元になり、楔和では、カップ積が0になります。これによって、2つの空間は、ホモトピー同値でないことがわかります。本節では、単体的複体のコチェインで、カップ積を直接計算し、トーラスのコホモロジー環を決定します。続いて、楔和のカップ積を調べ、カップ積による空間の区別を行います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トーラスのコホモロジー環</h2>

            <p className="leading-relaxed">単体的複体 <InlineMath math="K" /> の頂点に、全順序を与えて、Proposition 3.1-5 の鎖写像 <InlineMath math="\varphi_K : C_*(K) \to C_*(|K|)" /> をとります。単体コチェイン <InlineMath math="C^n(K; \mathbb{Z}) = \mathrm{Hom}(C_n(K), \mathbb{Z})" /> には、増加する順序の単体 <InlineMath math="[v_0, \ldots, v_{p+q}]" /> に対して、次のカップ積を定めます。</p>

            <BlockMath math="\begin{aligned} (\varphi \cup \psi)([v_0, \ldots, v_{p+q}]) &= \varphi([v_0, \ldots, v_p]) \\ &\quad \cdot \psi([v_p, \ldots, v_{p+q}]) \end{aligned}" />

            <p className="leading-relaxed">これは、特異コチェインのカップ積（Definition 6.3-1）と整合します。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (単体コホモロジーとカップ積)">
                <p><InlineMath math="K" /> を、頂点に全順序をもつ、有限な単体的複体とする。引き戻し <InlineMath math="\varphi_K^\# : C^*(|K|) \to C^*(K)" /> は、カップ積を保つコチェイン写像で、コホモロジー群の同型を導く。したがって、<InlineMath math="H^*(|K|)" /> のカップ積は、単体コチェインのカップ積で計算できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi_K" /> は、増加する順序の単体を、アフィン単体にうつす。アフィン単体の前の面と後ろの面は、それぞれ、前の面と後ろの面に対応するアフィン単体なので、<InlineMath math="\varphi_K^\#(a \cup b) = \varphi_K^\# a \cup \varphi_K^\# b" /> である。Theorem 4.2-1 より、<InlineMath math="\varphi_K" /> はホモロジー群の同型を導くので、Lemma 6.2-1 より、<InlineMath math="\varphi_K^\#" /> は、コホモロジー群の同型を導く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">簡単な複体で、カップ積を確かめます。</p>

            <ContentBox type="example" title="Example 6.4-1 (単体コチェインのカップ積)">
                <p>三角形の周（頂点 0, 1, 2）では、2次元単体がないので、<InlineMath math="H^1 \times H^1 \to H^2 = 0" /> で、カップ積は、すべて0である。<InlineMath math="H^*(S^1) = \mathbb{Z}[a]/(a^2)" /> と整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">トーラスを計算します。9頂点のトーラス <InlineMath math="K_T" />（Definition 2.4-2）の頂点 <InlineMath math="(i, j)" />（<InlineMath math="i, j \in \mathbb{Z}/3" />）に、番号 <InlineMath math="3i + j" />（<InlineMath math="0 \le i, j \le 2" />）をつけて、順序を与えます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (トーラスのコホモロジー環)">
                <p>トーラス <InlineMath math="T^2" /> のコホモロジー環は、<InlineMath math="H^1(T^2) = \mathbb{Z}\alpha \oplus \mathbb{Z}\beta" />、<InlineMath math="H^2(T^2) = \mathbb{Z}\, \alpha \cup \beta" /> で、次の関係式をもつ。</p>
                <BlockMath math="\alpha \cup \alpha = 0,\qquad \beta \cup \beta = 0,\qquad \beta \cup \alpha = -\alpha \cup \beta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>群の構造は、Proposition 6.1-3 と、Example 6.1-4 による。<InlineMath math="K_T" /> の1次コチェイン <InlineMath math="\alpha, \beta" /> を、辺 <InlineMath math="[x, y]" />（<InlineMath math="x < y" />）に対し、次で定める。</p>
                <BlockMath math="\alpha([x, y]) = \begin{cases} 1 & (x \in \{0, 1, 2\},\ y \in \{6, 7, 8\}) \\ 0 & (\text{otherwise}) \end{cases}" />
                <BlockMath math="\beta([x, y]) = \begin{cases} 1 & (x \equiv 2,\ y \equiv 0 \bmod 3) \\ -1 & (x \equiv 0,\ y \equiv 2 \bmod 3) \\ 0 & (\text{otherwise}) \end{cases}" />
                <p>すなわち、<InlineMath math="\alpha" /> は、<InlineMath math="i" /> 座標が、2から0へ周期的に戻る境界を横切る辺で、<InlineMath math="\beta" /> は、<InlineMath math="j" /> 座標について同様の辺で、値をもつ。18個の三角形のすべてで、<InlineMath math="\delta \alpha = \delta \beta = 0" /> を、直接確かめられるので、<InlineMath math="\alpha, \beta" /> はコサイクルである。</p>
                <p>基本サイクルは、Proposition 2.4-4 より、<InlineMath math="\displaystyle z = \sum_{i,j} (T_{ij} - U_{ij})" /> である。増加する頂点の順序で書くと、<InlineMath math="\alpha \cup \beta" /> が、0でない値をとりうる三角形は、<InlineMath math="\alpha([x,y]) \beta([y,w]) \ne 0" /> となる <InlineMath math="[x, y, w]" /> で、18個の三角形の中で、<InlineMath math="[0, 6, 8]" /> だけである。<InlineMath math="[0, 6, 8] = -U_{2,2}" />（<InlineMath math="U_{2,2} = [(2,2), (2,0), (0,0)] = [8, 6, 0]" />）なので、<InlineMath math="z" /> での係数は <InlineMath math="+1" /> で、<InlineMath math="\alpha([0,6]) \beta([6,8]) = 1 \cdot (-1) = -1" /> から、次を得る。</p>
                <BlockMath math="\langle \alpha \cup \beta, [z] \rangle = -1" />
                <p><InlineMath math="H^2 \cong \mathrm{Hom}(H_2, \mathbb{Z})" /> で、<InlineMath math="H_2 = \mathbb{Z}[z]" /> なので、<InlineMath math="\alpha \cup \beta" /> は、<InlineMath math="H^2" /> の生成元である。</p>
                <p><InlineMath math="H^1" /> の基底 <InlineMath math="\alpha', \beta'" /> をとり、<InlineMath math="\alpha = a \alpha' + b \beta'" />、<InlineMath math="\beta = c \alpha' + d \beta'" /> とする。<InlineMath math="\alpha' \cup \alpha' = 0 = \beta' \cup \beta'" />（奇数次で、<InlineMath math="H^2" /> が自由なので、Example 6.3-3 (1) による）と、可換性から、<InlineMath math="\alpha \cup \beta = (ad - bc)\, \alpha' \cup \beta'" /> である。左辺が生成元なので、<InlineMath math="ad - bc = \pm 1" /> で、<InlineMath math="\alpha, \beta" /> は、<InlineMath math="H^1" /> の基底である。関係式は、Example 6.3-3 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">得られた結果の意味を見ます。</p>

            <ContentBox type="example" title="Example 6.4-2 (トーラスのカップ積の意味)">
                <p><InlineMath math="T^2 = S^1 \times S^1" /> の、2つの射影が、<InlineMath math="H^1(S^1) = \mathbb{Z}" /> の生成元から引き戻す類が、<InlineMath math="\alpha, \beta" /> に相当する。それらのカップ積が、2次の生成元になることは、2つの円周方向の穴が、2次元の穴（トーラス全体）をなすことを表す。種数 <InlineMath math="g" /> の閉曲面でも、<InlineMath math="H^1 \times H^1 \to H^2" /> は、非退化な（符号つきの）双線型形式になる（第7.2節）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楔和とカップ積による空間の区別</h2>

            <p className="leading-relaxed">楔和のコホモロジー環では、異なる成分の正次数の類の積が、0になります。</p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (楔和のカップ積)">
                <p><InlineMath math="X, Y" /> が弧状連結で、基点が、可縮な開近傍をもつとする。<InlineMath math="p, q \ge 1" /> のとき、<InlineMath math="a \in H^p(X \vee Y)" /> が <InlineMath math="X" /> に、<InlineMath math="b \in H^q(X \vee Y)" /> が <InlineMath math="Y" /> に由来する（<InlineMath math="a = \pi_X^* a'" />、<InlineMath math="b = \pi_Y^* b'" />、<InlineMath math="\pi_X : X \vee Y \to X" /> は <InlineMath math="Y" /> を基点につぶす写像）とき、<InlineMath math="a \cup b = 0" /> である。したがって、<InlineMath math="H^*(X \vee Y)" /> の正次数の部分は、<InlineMath math="H^*(X)" /> と <InlineMath math="H^*(Y)" /> の正次数の部分の直和で、異なる成分の積は 0 である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 6.2-3 (2) の同型 <InlineMath math="(i_X^*, i_Y^*) : H^n(X \vee Y) \to H^n(X) \oplus H^n(Y)" />（<InlineMath math="n \ge 1" />）を使う。<InlineMath math="i_X : X \to X \vee Y" /> は包含で、<InlineMath math="\pi_Y \circ i_X" /> は定値写像なので、<InlineMath math="i_X^* b = i_X^* \pi_Y^* b' = (\pi_Y i_X)^* b' = 0" />（<InlineMath math="q \ge 1" />）である。したがって、<InlineMath math="i_X^*(a \cup b) = i_X^* a \cup i_X^* b = 0" /> で、同様に、<InlineMath math="i_Y^*(a \cup b) = 0" /> である。同型より、<InlineMath math="a \cup b = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な楔和に適用します。</p>

            <ContentBox type="example" title="Example 6.4-3 (楔和のコホモロジー環)">
                <p><InlineMath math="S^1 \vee S^1" /> では、<InlineMath math="H^1 = \mathbb{Z}^2" />（基底 <InlineMath math="a, b" />）で、<InlineMath math="a \cup b = 0" />、<InlineMath math="a \cup a = 0" />、<InlineMath math="b \cup b = 0" /> である。また、<InlineMath math="S^2 \vee S^1 \vee S^1" /> では、<InlineMath math="H^1 = \mathbb{Z}^2" />、<InlineMath math="H^2 = \mathbb{Z}" /> で、<InlineMath math="H^1 \times H^1 \to H^2" /> は、すべて 0 である。</p>
            </ContentBox>

            <p className="leading-relaxed">この性質から、ホモロジー群やコホモロジー群が同型でも、空間が異なることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (カップ積による空間の区別)">
                <p>トーラス <InlineMath math="T^2" /> と、<InlineMath math="S^2 \vee S^1 \vee S^1" /> は、すべての次数のコホモロジー群が同型だが、ホモトピー同値でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どちらも、<InlineMath math="H^0 = \mathbb{Z}" />、<InlineMath math="H^1 = \mathbb{Z}^2" />、<InlineMath math="H^2 = \mathbb{Z}" /> で、他は0である（Example 6.1-4、Example 6.4-3）。ホモトピー同値 <InlineMath math="f : S^2 \vee S^1 \vee S^1 \to T^2" /> があれば、<InlineMath math="f^*" /> は、Theorem 6.2-1 により環の同型である（Proposition 6.3-2 (3)）。<InlineMath math="T^2" /> では、<InlineMath math="H^1" /> の元 <InlineMath math="\alpha, \beta" /> の積が、<InlineMath math="H^2" /> の生成元（Theorem 6.4-1）であるのに対し、楔和では、<InlineMath math="H^1 \times H^1 \to H^2" /> は 0 で、環として同型でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">別の例でも、カップ積が空間を区別します。</p>

            <ContentBox type="example" title="Example 6.4-4 (ほかの区別の例)">
                <p>複素射影平面 <InlineMath math="\mathbb{C}P^2" /> と <InlineMath math="S^2 \vee S^4" /> は、ホモロジー群が同型だが、<InlineMath math="\mathbb{C}P^2" /> では、<InlineMath math="H^2" /> の生成元 <InlineMath math="x" /> の自乗 <InlineMath math="x^2" /> が <InlineMath math="H^4" /> の生成元になる（Theorem 7.2-2）。<InlineMath math="S^2 \vee S^4" /> では 0 なので、ホモトピー同値でない。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、カップ積の限界と広がりを述べておきます。</p>

            <ContentBox type="remark" title="環構造と他の不変量との関係">
                <p>カップ積は、ホモトピー不変な、ホモロジーより細かい不変量ですが、完全ではありません。たとえば、レンズ空間 <InlineMath math="L(5; 1)" /> と <InlineMath math="L(5; 2)" /> は、整係数コホモロジー環が同型（正次数の部分は、積がすべて 0）ですが、ホモトピー同値でないことが知られています。それでも、カップ積は、実際の計算で、ホモトピー型を区別する、最初の有効な道具です。また、積構造をもつコホモロジーは、微分形式のド・ラームコホモロジー（外積）や、ベクトル束の特性類の理論の土台にもなります。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単体コチェインのカップ積で、<InlineMath math="H^*(|K|)" /> の積が計算できる（Proposition 6.4-1）。</li>
                    <li>トーラスのコホモロジー環は、<InlineMath math="\alpha, \beta" /> を生成元とする外積環である（Theorem 6.4-1）。</li>
                    <li>楔和では、異なる成分の正次数の類の積が 0 になる（Proposition 6.4-2）。</li>
                    <li>カップ積によって、<InlineMath math="T^2" /> と <InlineMath math="S^2 \vee S^1 \vee S^1" /> のように、コホモロジー群が同型な空間を区別できる（Theorem 6.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
