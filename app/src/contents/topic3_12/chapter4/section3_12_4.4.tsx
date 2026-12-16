import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DualityPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                射影平面の公理 (P1)「2 点を通る直線がただ 1 つ」と (P2)「2 直線はただ 1 点で交わる」は、「点」と「直線」を入れ替えると互いに移り合います。この対称性は偶然ではなく、双対空間の理論（線形代数学）から自然に従います。この節では、射影空間の双対空間を定義し、その結果として、「点と直線を入れ替えた命題も成り立つ」という双対原理を証明します。次の章のデザルグ、パッポス、パスカルの定理には、双対な組が多く現れます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対射影空間</h2>

            <p className="leading-relaxed">
                射影平面の直線は、方程式 <InlineMath math="ax + by + cz = 0" /> で表されます。係数の組 <InlineMath math="(a, b, c)" /> は、定数倍の違いを除いて直線を決めるので、それ自体が射影平面の点のように振る舞います。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (双対射影空間)">
                <p>ベクトル空間 <InlineMath math="V" /> の双対空間 <InlineMath math="V^*" />（2-1 線形代数学II の Definition 4.1-2）に対し、<InlineMath math="\mathbb{P}(V^*)" /> を <InlineMath math="\mathbb{P}(V)" /> の<b>双対射影空間（dual projective space）</b>といい、<InlineMath math="\mathbb{P}(V)^*" /> と書く。<InlineMath math="V = K^3" /> のとき、直線 <InlineMath math="ax + by + cz = 0" /> に <InlineMath math="[a : b : c] \in (\mathbb{P}^2)^*" /> を対応させ、これを<b>線座標（line coordinates）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (点を通る直線の全体)">
                <p>点 <InlineMath math="p = [1 : 2 : 3]" /> を通る直線 <InlineMath math="ax + by + cz = 0" /> の線座標 <InlineMath math="[a : b : c]" /> は、<InlineMath math="a + 2b + 3c = 0" /> を満たす。これは、双対平面 <InlineMath math="(\mathbb{P}^2)^*" /> の直線である。たとえば直線 <InlineMath math="x + y - z = 0" />（線座標 <InlineMath math="[1 : 1 : -1]" />）は <InlineMath math="1 + 2 - 3 = 0" /> を満たし、確かに <InlineMath math="p" /> を通る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一般に、<InlineMath math="V" /> の部分空間 <InlineMath math="W" /> には、<InlineMath math="W" /> 上で零になる線形形式の全体（零化空間）<InlineMath math="W^0 = \{\varphi \in V^* : \varphi|_W = 0\}" /> が対応します。この対応により、次元が反転し、包含関係も反転します。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (部分空間の対応)">
                <p><InlineMath math="\dim V = n + 1" /> とする。</p>
                <p>(1) <InlineMath math="W \mapsto W^0" /> は、<InlineMath math="V" /> の部分空間と <InlineMath math="V^*" /> の部分空間の間の全単射で、<InlineMath math="\dim W^0 = \dim V - \dim W" /> である。</p>
                <p>(2) <InlineMath math="W_1 \subset W_2" /> と <InlineMath math="W_2^0 \subset W_1^0" /> は同値である。</p>
                <p>特に、<InlineMath math="\mathbb{P}(V)" /> の <InlineMath math="k" /> 次元射影部分空間には <InlineMath math="\mathbb{P}(V^*)" /> の <InlineMath math="n - 1 - k" /> 次元射影部分空間が対応し、包含関係は逆転する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="W" /> の基底 <InlineMath math="e_1, \ldots, e_m" /> を <InlineMath math="V" /> の基底 <InlineMath math="e_1, \ldots, e_{n + 1}" /> に延長し、その双対基底（2-1 線形代数学II の Theorem 4.2-1）を <InlineMath math="e^1, \ldots, e^{n + 1}" /> とする。<InlineMath math="\displaystyle \varphi = \sum_i\varphi_ie^i" /> が <InlineMath math="W" /> 上で零であるための必要十分条件は <InlineMath math="\varphi_1 = \cdots = \varphi_m = 0" /> であるから、<InlineMath math="W^0" /> は <InlineMath math="e^{m + 1}, \ldots, e^{n + 1}" /> で張られ、次元は <InlineMath math="n + 1 - m" />。全単射であることは、有限次元では <InlineMath math="W^{00} = W" />（二重双対空間 <InlineMath math="V^{**} = V" />、2-1 線形代数学II の Definition 4.4-1）による。</p>
                <p>(2) <InlineMath math="W_1 \subset W_2" /> ならば、<InlineMath math="W_2" /> 上で零の形式は <InlineMath math="W_1" /> 上でも零であるから <InlineMath math="W_2^0 \subset W_1^0" />。逆は (1) の全単射と、<InlineMath math="W^{00} = W" /> を使って同様に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="V = \mathbb{R}^3" /> の場合には、線座標と点の座標の関係が、外積で具体的に計算できます。これは、本章の計算を通じて、射影平面の幾何を代数計算に落とす基本的な道具です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (外積による計算)">
                <p><InlineMath math="\mathbb{P}^2(\mathbb{R})" /> で、次が成り立つ。</p>
                <p>(1) 相異なる 2 点 <InlineMath math="p, q" /> を通る直線の線座標は <InlineMath math="p \times q" /> である。</p>
                <p>(2) 相異なる 2 直線 <InlineMath math="\ell, m" /> の交点は <InlineMath math="\ell \times m" /> である。</p>
                <p>(3) 3 点 <InlineMath math="p, q, r" /> が同一直線上にあるための必要十分条件は <InlineMath math="\det(p, q, r) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="p, q" /> は一次独立なので <InlineMath math="p \times q \neq 0" /> で、<InlineMath math="(p \times q) \cdot p = (p \times q) \cdot q = 0" />。したがって <InlineMath math="p \times q" /> を係数とする平面 <InlineMath math="\{x : (p \times q) \cdot x = 0\}" /> は <InlineMath math="p, q" /> を含み、これが <InlineMath math="p, q" /> の張る 2 次元部分空間である。</p>
                <p>(2) <InlineMath math="\ell, m" /> は一次独立なので <InlineMath math="\ell \times m \neq 0" /> で、<InlineMath math="\ell \cdot (\ell \times m) = m \cdot (\ell \times m) = 0" />。よって <InlineMath math="\ell \times m" /> は 2 直線の共通の点である。</p>
                <p>(3) <InlineMath math="\det(p, q, r) = (p \times q) \cdot r" /> で、これは <InlineMath math="r" /> が <InlineMath math="p, q" /> の張る平面にあること、すなわち <InlineMath math="p, q, r" /> が一次従属であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対原理</h2>

            <p className="leading-relaxed">
                射影平面に関する命題 <InlineMath math="S" /> に対し、「点」と「直線」、「点が直線上にある」と「直線が点を通る」、「共線」と「共点」などを入れ替えて得られる命題を、<InlineMath math="S" /> の<b>双対命題</b>といい、<InlineMath math="S^*" /> と書きます。たとえば (P1) の双対命題は (P2) です。次の定理は、証明された命題の双対命題も自動的に証明されたことになる、という強力な原理です。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (双対原理)">
                <p>体 <InlineMath math="K" /> 上の射影平面 <InlineMath math="\mathbb{P}(V)" />（<InlineMath math="\dim V = 3" />）に関する命題 <InlineMath math="S" /> が、<InlineMath math="K" /> 上のすべての射影平面で成り立つならば、その双対命題 <InlineMath math="S^*" /> もすべての射影平面で成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>射影平面 <InlineMath math="\mathbb{P}(V)" /> に対し、点 <InlineMath math="p = \mathbb{P}(\langle v \rangle)" /> に <InlineMath math="\mathbb{P}(V^*)" /> の直線 <InlineMath math="p^* = \mathbb{P}(\langle v \rangle^0)" /> を、直線 <InlineMath math="L = \mathbb{P}(W)" /> に <InlineMath math="\mathbb{P}(V^*)" /> の点 <InlineMath math="L^* = \mathbb{P}(W^0)" /> を対応させる。Proposition 4.4-1 により（<InlineMath math="n = 2" />、<InlineMath math="k = 0, 1" /> に対して）、これは <InlineMath math="\mathbb{P}(V)" /> の点・直線と、<InlineMath math="\mathbb{P}(V^*)" /> の直線・点の間の全単射である。また</p>
                <BlockMath math="p \in L \iff \langle v \rangle \subset W \iff W^0 \subset \langle v \rangle^0 \iff L^* \in p^*" />
                <p>であるから、結合関係が保たれる（点が直線上にあることが、双対側では点が直線上にあること）。<InlineMath math="\dim V^* = 3" /> であるから <InlineMath math="\mathbb{P}(V^*)" /> も射影平面で、仮定により <InlineMath math="S" /> が <InlineMath math="\mathbb{P}(V^*)" /> で成り立つ。この対応で <InlineMath math="\mathbb{P}(V^*)" /> での <InlineMath math="S" /> を <InlineMath math="\mathbb{P}(V)" /> の言葉に翻訳すると、点と直線の役割が入れ替わったもの、すなわち <InlineMath math="S^*" /> が <InlineMath math="\mathbb{P}(V)" /> で成り立つという命題になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                双対命題の例をいくつか挙げます。これらの多くは、次章で、双対な定理の組として登場します。
            </p>

            <ContentBox type="example" title="Example 4.4-2 (双対な命題の例)">
                <p>「相異なる 2 点を通る直線がただ 1 つある」の双対命題は「相異なる 2 直線はただ 1 点で交わる」である（(P1) と (P2)）。「3 点が共線である」の双対は「3 直線が共点である」。完全四角形（4 点とそれらを結ぶ 6 直線）の双対は、完全四辺形（4 直線とそれらの 6 交点）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (外積の計算)">
                <p>点 <InlineMath math="[1 : 0 : 1]" />、<InlineMath math="[0 : 1 : 1]" /> を通る直線は、Proposition 4.4-2 (1) により</p>
                <BlockMath math="\begin{aligned} (1, 0, 1) \times (0, 1, 1) &= (0 \cdot 1 - 1 \cdot 1,\ 1 \cdot 0 - 1 \cdot 1, \\ &\qquad 1 \cdot 1 - 0 \cdot 0) \\ &= (-1, -1, 1) \end{aligned}" />
                <p>すなわち <InlineMath math="-x - y + z = 0" /> で、Example 4.2-3 と一致する。直線 <InlineMath math="x + y - z = 0" /> と <InlineMath math="x - y = 0" /> の交点は、(2) により <InlineMath math="(1, 1, -1) \times (1, -1, 0) = (-1, -1, -2)" />、すなわち <InlineMath math="[1 : 1 : 2]" /> で、Example 4.2-4 と一致する。この 2 つの計算は、(1) と (2) がまさに双対であることを表している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                双対原理の適用範囲と歴史を補足します。
            </p>

            <ContentBox type="remark" title="高次元の双対原理と歴史">
                <p><InlineMath math="\mathbb{P}^3" /> では、点と平面が入れ替わり、直線は直線に移ります。一般に <InlineMath math="k" /> 次元の射影部分空間と <InlineMath math="n - 1 - k" /> 次元の射影部分空間が入れ替わります（Proposition 4.4-1）。双対原理は 19 世紀前半にジェルゴンヌとポンスレが明示し、その優先権をめぐる論争がありました。この原理により、証明を半分で済ませられることが射影幾何の大きな強みです。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双対射影空間 <InlineMath math="\mathbb{P}(V^*)" /> の点は、<InlineMath math="\mathbb{P}(V)" /> の超平面（<InlineMath math="\mathbb{P}^2" /> では直線）に対応する。</li>
                    <li>零化空間により、次元が <InlineMath math="n - 1 - k" /> に反転し、包含関係も逆転する（Proposition 4.4-1）。</li>
                    <li><InlineMath math="\mathbb{P}^2(\mathbb{R})" /> では、外積が直線と交点の計算を与える（Proposition 4.4-2）。</li>
                    <li>点と直線を入れ替えた双対命題も成り立つ（Theorem 4.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
