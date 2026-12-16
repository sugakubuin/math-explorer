import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BrouwerFixedPointTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                円板 <InlineMath math="D^2" /> から自分自身への連続写像は、必ず不動点をもつ。これがブラウワーの不動点定理（2 次元）です。1 次元の場合は、中間値の定理から従う、素朴な事実です。この節では、基本群が非自明であることを利用して、2 次元の場合を証明します。証明の鍵は、「円板から境界の円周へのレトラクションは存在しない」という、Proposition 2.2-4 の応用です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円板から円周へのレトラクションの非存在</h2>

            <p className="leading-relaxed">
                円板 <InlineMath math="D^2 = \{x \in \mathbb{R}^2 : |x| \leqq 1\}" /> の境界の円周 <InlineMath math="S^1" /> は、中心を 1 点つぶさない限り、円板の連続な縮約では得られません。この事実を、基本群で厳密に述べます。
            </p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (円板から円周へのレトラクションは存在しない)">
                <p>連続写像 <InlineMath math="r : D^2 \to S^1" /> で、すべての <InlineMath math="x \in S^1" /> について <InlineMath math="r(x) = x" /> を満たすものは存在しない。すなわち、<InlineMath math="S^1" /> は <InlineMath math="D^2" /> のレトラクトではない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>レトラクション <InlineMath math="r" /> が存在すると仮定し、<InlineMath math="i : S^1 \to D^2" /> を包含写像とする。<InlineMath math="r \circ i = \mathrm{id}_{S^1}" /> であるから、Proposition 2.2-4 により <InlineMath math="i_* : \pi_1(S^1, 1) \to \pi_1(D^2, 1)" /> は単射である。ところが、<InlineMath math="D^2" /> は凸であるから、Example 2.2-3 により <InlineMath math="\pi_1(D^2, 1)" /> は自明群である。一方、Theorem 3.1-1 により <InlineMath math="\pi_1(S^1, 1) \cong \mathbb{Z}" /> は自明群でない。自明群への単射は、定義域が自明群であることを意味するから、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.3-1 (中心を除くとレトラクションが存在する)">
                <p>穴あき円板 <InlineMath math="D^2 \setminus \{0\}" /> に対しては、<InlineMath math="r(x) = x/|x|" /> が <InlineMath math="S^1" /> へのレトラクションである（Example 1.3-1）。Lemma 3.3-1 は、中心 <InlineMath math="0" /> を含めた円板全体では、このような連続写像が存在しないことを述べている。実際、<InlineMath math="x \to 0" /> のとき <InlineMath math="x/|x|" /> は方向に応じてばらばらの値をとり、<InlineMath math="0" /> に連続に拡張できない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブラウワーの不動点定理</h2>

            <p className="leading-relaxed">
                不動点をもたない写像 <InlineMath math="f : D^2 \to D^2" /> があれば、各点 <InlineMath math="x" /> から <InlineMath math="f(x)" /> へ向かう半直線を逆向きにのばして、境界の円周とぶつけることで、円板から円周へのレトラクションが構成できます。これは Lemma 3.3-1 に矛盾します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (ブラウワーの不動点定理（2 次元）)">
                <p>連続写像 <InlineMath math="f : D^2 \to D^2" /> は、少なくとも 1 つの不動点 <InlineMath math="x" />（<InlineMath math="f(x) = x" />）をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不動点をもたないと仮定する。<InlineMath math="u(x) = x - f(x)" /> は、すべての <InlineMath math="x \in D^2" /> で <InlineMath math="u(x) \neq 0" /> を満たす連続写像である。<InlineMath math="x" /> から出発して、方向 <InlineMath math="u(x)" /> に進む半直線 <InlineMath math="x + \lambda u(x)" />（<InlineMath math="\lambda \geqq 0" />）が円周と交わる点を <InlineMath math="r(x)" /> とする。</p>
                <p className="mt-4"><InlineMath math="|x + \lambda u|^2 = 1" /> は、<InlineMath math="\lambda" /> の 2 次方程式 <InlineMath math="|u|^2\lambda^2 + 2(x \cdot u)\lambda + |x|^2 - 1 = 0" /> であり、<InlineMath math="|x| \leqq 1" /> より判別式は <InlineMath math="(x \cdot u)^2 + |u|^2(1 - |x|^2) \geqq (x \cdot u)^2" /> である。したがって、非負の解</p>
                <BlockMath math="\lambda(x) = \frac{-x \cdot u + \sqrt{(x \cdot u)^2 + |u|^2(1 - |x|^2)}}{|u|^2}" />
                <p>が存在する。<InlineMath math="u \neq 0" /> であるから、<InlineMath math="\lambda(x)" /> は <InlineMath math="x" /> の連続関数であり、<InlineMath math="r(x) = x + \lambda(x)u(x)" /> は <InlineMath math="D^2" /> から <InlineMath math="S^1" /> への連続写像である。</p>
                <p className="mt-4"><InlineMath math="|x| = 1" /> のとき、<InlineMath math="x \cdot u = 1 - x \cdot f(x) \geqq 1 - |f(x)| \geqq 0" /> であるから、<InlineMath math="\sqrt{(x \cdot u)^2} = x \cdot u" /> で <InlineMath math="\lambda(x) = 0" />、すなわち <InlineMath math="r(x) = x" /> である。したがって <InlineMath math="r" /> は <InlineMath math="D^2" /> から <InlineMath math="S^1" /> へのレトラクションとなり、Lemma 3.3-1 に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.3-2 (不動点の具体例)">
                <p><InlineMath math="f(x, y) = \dfrac{1}{2}(1 - y^2,\ x)" /> は <InlineMath math="D^2" /> から <InlineMath math="D^2" /> への連続写像である。実際、<InlineMath math="x^2 \leqq 1 - y^2" /> により <InlineMath math="|f|^2 \leqq \dfrac{1}{4}(1 - y^2)(2 - y^2) \leqq \dfrac{1}{2}" /> である。Theorem 3.3-1 により不動点が存在し、<InlineMath math="x = (1 - y^2)/2" />、<InlineMath math="y = x/2" /> から <InlineMath math="y^2 + 4y - 1 = 0" />、すなわち <InlineMath math="y = \sqrt{5} - 2" />、<InlineMath math="x = 2\sqrt{5} - 4" /> が不動点である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (仮定が必要な理由)">
                <p>円周 <InlineMath math="S^1" /> 上の <InlineMath math="f(z) = -z" /> は不動点をもたない。これは <InlineMath math="S^1" /> が円板でないからである。また、開円板 <InlineMath math="\{|z| < 1\}" /> 上の連続写像 <InlineMath math="f(z) = (z + 1)/2" /> は、<InlineMath math="|f(z)| \leqq (|z| + 1)/2 < 1" /> により開円板から開円板への写像であるが、方程式 <InlineMath math="f(z) = z" /> の解は <InlineMath math="z = 1" /> のみで、開円板には含まれないから不動点をもたない。したがって、閉円板であることも不可欠である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                不動点をもつという性質は、同相写像で保たれます。したがって、円板と同相な空間すべてに、定理が適用できます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (円板と同相な空間の不動点)">
                <p><InlineMath math="X" /> が <InlineMath math="D^2" /> と同相ならば、任意の連続写像 <InlineMath math="g : X \to X" /> は不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h : X \to D^2" /> を同相写像とすると、<InlineMath math="f = h \circ g \circ h^{-1} : D^2 \to D^2" /> は連続で、Theorem 3.3-1 により <InlineMath math="f(y) = y" /> となる <InlineMath math="y" /> が存在する。<InlineMath math="x = h^{-1}(y)" /> とすると <InlineMath math="g(x) = h^{-1}(f(y)) = h^{-1}(y) = x" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.3-4 (正の行列の固有ベクトル)">
                <p>成分がすべて正の <InlineMath math="3 \times 3" /> 行列 <InlineMath math="M" /> に対し、<InlineMath math="\Delta = \{x \in \mathbb{R}^3 : x_i \geqq 0,\ x_1 + x_2 + x_3 = 1\}" /> は、凸な平面三角形であるから <InlineMath math="D^2" /> と同相である。写像 <InlineMath math="f(x) = Mx/(\mathbf{1} \cdot Mx)" />（<InlineMath math="\mathbf{1} = (1, 1, 1)" />）は、<InlineMath math="x \in \Delta" /> に対し <InlineMath math="Mx" /> の成分が正で、規格化により <InlineMath math="\Delta" /> に値をとる連続写像である。Corollary 3.3-1 により不動点 <InlineMath math="x \in \Delta" /> が存在し、<InlineMath math="Mx = (\mathbf{1} \cdot Mx)\,x" /> は、<InlineMath math="M" /> が正の固有値と、非負成分の固有ベクトルをもつことを意味する。たとえば、<InlineMath math="M" /> の成分がすべて <InlineMath math="1" /> のとき、不動点は <InlineMath math="(1/3, 1/3, 1/3)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="高次元への拡張と非構成性">
                <p><InlineMath math="n" /> 次元の閉円板 <InlineMath math="D^n" /> についても、同じ定理が成り立ちます。証明には、基本群のかわりに高次のホモロジー群が必要になります（代数的トポロジー）。1 次元の場合は、中間値の定理から直接従います。2 次元は、基本群だけで証明できる特別な場合です。また、この定理は不動点の存在だけを主張し、その位置を求める方法は与えません。たとえば、コーヒーカップをかき混ぜたとき、液面のどこかの 1 点は元の位置に戻っている、という状況に対応します（かき混ぜる前後の位置の対応を、円板から円板への連続写像とみなします）。ブラウワーの定理は、ゲーム理論のナッシュ均衡の存在証明や、経済学の一般均衡の存在証明にも使われます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ブラウワーの不動点定理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「ボルスク＝ウラムの定理」を扱います。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円板から境界の円周へのレトラクションは存在しない。これは <InlineMath math="\pi_1(S^1) \cong \mathbb{Z}" /> と <InlineMath math="\pi_1(D^2) = 0" /> から従う（Lemma 3.3-1）。</li>
                    <li>不動点をもたない写像があれば、円板から円周へのレトラクションが構成できる。したがって、<InlineMath math="D^2" /> の連続な自己写像は不動点をもつ（Theorem 3.3-1）。</li>
                    <li>この性質は、同相写像で保たれる（Corollary 3.3-1）。</li>
                    <li>閉円板であることは、定理の成立に不可欠である（Example 3.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
