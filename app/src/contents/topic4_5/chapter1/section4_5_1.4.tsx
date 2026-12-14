import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TopologyOfConvexSets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面内の線分は、内部が空です。しかし線分の中ほどの点は、直線の上で見れば内側の点です。このずれを解消するのが相対的内部の考え方で、後の双対定理の仮定はすべてこの言葉で述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最適化の定理の多くは、制約を内側で満たす点があるという仮定を必要とします。ところが等式制約があると、通常の意味の内部は空になります。そこで、内部の概念を次元に合わせて修正します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">閉包と内部</h2>
            <p className="leading-relaxed"><InlineMath math="C" /> の閉包を <InlineMath math="\overline{C}" />、内部を <InlineMath math="\mathrm{int}\,C" /> と書きます。</p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (線分の原理)">
                <p><InlineMath math="C" /> を凸集合、<InlineMath math="x \in \mathrm{int}\,C" />、<InlineMath math="y \in \overline{C}" /> とする。このとき <InlineMath math="0 \le t < 1" /> に対して <InlineMath math="(1-t)x + ty \in \mathrm{int}\,C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>中心 <InlineMath math="x" />、半径 <InlineMath math="r" /> の開球が <InlineMath math="C" /> に含まれるとする。<InlineMath math="z = (1-t)x + ty" /> とおく。<InlineMath math="y \in \overline{C}" /> より、<InlineMath math="\|y' - y\|" /> がいくらでも小さい <InlineMath math="y' \in C" /> がある。<InlineMath math="\|w - z\| < (1-t)r/2" /> となる <InlineMath math="w" /> に対し</p>
                <BlockMath math="x' = \frac{w - ty'}{1-t}" />
                <p>とおくと、<InlineMath math="\|x' - x\| \le (\|w - z\| + t\|y - y'\|)/(1-t)" /> である。<InlineMath math="y'" /> を <InlineMath math="y" /> の十分近くにとれば右辺は <InlineMath math="r" /> 未満なので <InlineMath math="x' \in C" /> となる。よって <InlineMath math="w = (1-t)x' + ty' \in C" /> であり、<InlineMath math="z" /> は内点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この原理を使うと、閉包や内部をとっても凸性が失われないことがわかります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (閉包と内部の凸性)">
                <p>凸集合 <InlineMath math="C" /> の閉包と内部は凸である。また凸集合は弧状連結である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x, y \in \overline{C}" /> に対し <InlineMath math="x_k \to x" />、<InlineMath math="y_k \to y" /> となる点列を <InlineMath math="C" /> にとると、<InlineMath math="(1-t)x_k + ty_k" /> は <InlineMath math="C" /> の点で <InlineMath math="(1-t)x + ty" /> に収束する。内部の凸性は Lemma 1.4-1 から従う。弧状連結性は、線分が2点を結ぶ道であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">線分の原理は、内部の点と閉包の点を結ぶと、端を除いてすべて内部に入るという主張です。境界に少し触れるだけの点も、内側の点の近くから近似できることがわかります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">アフィン包と相対的内部</h2>
            <p className="leading-relaxed">集合が実際に広がっている「平らな入れもの」を定めます。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (アフィン集合・アフィン包・次元)">
                <p>任意の <InlineMath math="x, y \in M" /> と任意の <InlineMath math="t \in \mathbb{R}" /> で <InlineMath math="(1-t)x + ty \in M" /> となる集合 <InlineMath math="M" /> を<b>アフィン集合（affine set）</b>という。空でないアフィン集合は、部分空間 <InlineMath math="V" /> により <InlineMath math="M = a + V" /> と書ける。<InlineMath math="S" /> を含む最小のアフィン集合を<b>アフィン包（affine hull）</b>といい <InlineMath math="\mathrm{aff}\,S" /> と書く。凸集合 <InlineMath math="C \ne \emptyset" /> の次元 <InlineMath math="\dim C" /> は、<InlineMath math="\mathrm{aff}\,C = a + V" /> の <InlineMath math="\dim V" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (空間内の三角形)">
                <p><InlineMath math="\Delta_3 \subset \mathbb{R}^3" /> のアフィン包は平面 <InlineMath math="x_1 + x_2 + x_3 = 1" /> で、<InlineMath math="\dim\Delta_3 = 2" /> である。1点の次元は <InlineMath math="0" />、線分の次元は <InlineMath math="1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\mathrm{aff}\,S" /> は、係数の和が <InlineMath math="1" /> の線形結合の全体です。次に、このアフィン包の中で内部を考えます。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (相対的内部)">
                <p>凸集合 <InlineMath math="C" /> に対し、点 <InlineMath math="x \in C" /> のある近傍 <InlineMath math="U" /> で <InlineMath math="U \cap \mathrm{aff}\,C \subset C" /> となるものがあるとき、<InlineMath math="x" /> を相対的内点という。その全体を<b>相対的内部（relative interior）</b>といい <InlineMath math="\mathrm{ri}\,C" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (線分の相対的内部)">
                <p><InlineMath math="\mathbb{R}^2" /> の線分 <InlineMath math="[0,1] \times \{0\}" /> の内部は空だが、<InlineMath math="\mathrm{ri}" /> は <InlineMath math="(0,1) \times \{0\}" /> である。1点集合では <InlineMath math="\mathrm{ri}\,\{a\} = \{a\}" /> となる。アフィン集合 <InlineMath math="M" /> では <InlineMath math="\mathrm{ri}\,M = M" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">内部は空になりえますが、相対的内部は決して空になりません。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (相対的内部の非空性)">
                <p>空でない凸集合 <InlineMath math="C" /> の相対的内部は空でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \dim C" /> とする。<InlineMath math="C" /> の中に、アフィン独立（差 <InlineMath math="x_i - x_0" /> が1次独立）な点 <InlineMath math="x_0, \ldots, x_d" /> がとれる。これより多くとれなければ、<InlineMath math="C" /> の全点がそれらのアフィン包に入るからである。したがって <InlineMath math="\mathrm{aff}\,C" /> の点は、和が <InlineMath math="1" /> の係数で <InlineMath math="\displaystyle \sum\lambda_i x_i" /> と一意に書け、係数は点の連続関数である。重心 <InlineMath math="\displaystyle \sum x_i/(d+1)" /> の近くの <InlineMath math="\mathrm{aff}\,C" /> の点では、係数はすべて正なので、その点は <InlineMath math="C" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">アフィン包に座標を入れると <InlineMath math="\mathbb{R}^d" /> と同一視でき、<InlineMath math="\mathrm{ri}" /> は内部になります。したがって Lemma 1.4-1 は、<InlineMath math="x \in \mathrm{ri}\,C" />、<InlineMath math="y \in \overline{C}" /> に対して次の形で成り立ちます。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (相対的内部の性質)">
                <p>空でない凸集合 <InlineMath math="C" /> に対し次が成り立つ。</p>
                <p>(1) <InlineMath math="x \in \mathrm{ri}\,C" />、<InlineMath math="y \in \overline{C}" />、<InlineMath math="0 \le t < 1" /> ならば <InlineMath math="(1-t)x + ty \in \mathrm{ri}\,C" /> である。</p>
                <p>(2) <InlineMath math="\overline{\mathrm{ri}\,C} = \overline{C}" /> である。</p>
                <p>(3) <InlineMath math="\mathrm{ri}\,\overline{C} = \mathrm{ri}\,C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\mathrm{aff}\,C" /> は閉なので <InlineMath math="\overline{C} \subset \mathrm{aff}\,C" /> であり、<InlineMath math="\mathrm{aff}\,C" /> の中で Lemma 1.4-1 を使う。</p>
                <p>(2) <InlineMath math="x \in \mathrm{ri}\,C" /> をとると、(1) より <InlineMath math="y \in \overline{C}" /> は <InlineMath math="\mathrm{ri}\,C" /> の点の極限である。</p>
                <p>(3) <InlineMath math="\mathrm{aff}\,\overline{C} = \mathrm{aff}\,C" /> なので <InlineMath math="\mathrm{ri}\,C \subset \mathrm{ri}\,\overline{C}" /> である。逆に <InlineMath math="z \in \mathrm{ri}\,\overline{C}" /> とし、<InlineMath math="x \in \mathrm{ri}\,C" /> をとる。<InlineMath math="\mu > 1" /> を <InlineMath math="1" /> に近くとると <InlineMath math="w = (1-\mu)x + \mu z \in \overline{C}" /> である。<InlineMath math="z" /> は <InlineMath math="x" /> と <InlineMath math="w" /> の間の点なので、(1) より <InlineMath math="z \in \mathrm{ri}\,C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">相対的内部は、集合がどの空間に置かれているかによらない性質です。平面の中の円板を3次元空間に置いても、相対的内点は変わりません。この点が、通常の内部との大きな違いです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">相対的内部の計算規則</h2>
            <p className="leading-relaxed">相対的内点は、「どの方向からでも少し先まで延長できる点」として判定できます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (延長による判定)">
                <p><InlineMath math="C" /> を空でない凸集合とする。<InlineMath math="x \in C" /> が <InlineMath math="\mathrm{ri}\,C" /> に属することと、任意の <InlineMath math="y \in C" /> に対し、ある <InlineMath math="\mu > 1" /> で <InlineMath math="(1-\mu)y + \mu x \in C" /> となることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in \mathrm{ri}\,C" /> ならば、<InlineMath math="\mu" /> が <InlineMath math="1" /> に近いとき <InlineMath math="(1-\mu)y + \mu x" /> は <InlineMath math="\mathrm{aff}\,C" /> 内で <InlineMath math="x" /> に近いので <InlineMath math="C" /> に属する。逆に条件を仮定し、<InlineMath math="y \in \mathrm{ri}\,C" /> をとる（Theorem 1.4-1）。<InlineMath math="w = (1-\mu)y + \mu x \in C" /> とすると、<InlineMath math="x" /> は <InlineMath math="y" /> と <InlineMath math="w" /> を結ぶ線分上の <InlineMath math="w" /> でない点である。Corollary 1.4-1 (1) より <InlineMath math="x \in \mathrm{ri}\,C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この判定法から、線形写像との相性がわかります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-3 (線形な操作と相対的内部)">
                <p><InlineMath math="C, D" /> を空でない凸集合、<InlineMath math="A" /> を行列とする。</p>
                <p>(1) <InlineMath math="\mathrm{ri}(AC) = A(\mathrm{ri}\,C)" /> である。</p>
                <p>(2) <InlineMath math="\mathrm{ri}(C \times D) = \mathrm{ri}\,C \times \mathrm{ri}\,D" /> である。</p>
                <p>(3) <InlineMath math="\mathrm{ri}(C - D) = \mathrm{ri}\,C - \mathrm{ri}\,D" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 連続性と Corollary 1.4-1 (2) より <InlineMath math="AC \subset A\overline{C} \subset \overline{A(\mathrm{ri}\,C)}" /> なので、<InlineMath math="AC" /> と <InlineMath math="A(\mathrm{ri}\,C)" /> の閉包は一致する。Corollary 1.4-1 (3) より <InlineMath math="\mathrm{ri}(AC) = \mathrm{ri}(A\,\mathrm{ri}\,C) \subset A(\mathrm{ri}\,C)" /> である。逆に <InlineMath math="x \in \mathrm{ri}\,C" />、<InlineMath math="Ay \in AC" /> とすると、Theorem 1.4-2 の延長した点を <InlineMath math="A" /> で写せば、<InlineMath math="Ax" /> も同じ条件を満たす。</p>
                <p>(2) <InlineMath math="\mathrm{aff}(C \times D) = \mathrm{aff}\,C \times \mathrm{aff}\,D" /> なので、定義から従う。</p>
                <p>(3) 線形写像 <InlineMath math="(x,y) \mapsto x - y" /> に (1) と (2) を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">共通部分と逆像には、交わりの条件が必要です。</p>

            <ContentBox type="theorem" title="Theorem 1.4-4 (共通部分と逆像)">
                <p>(1) 凸集合 <InlineMath math="C, D" /> が <InlineMath math="\mathrm{ri}\,C \cap \mathrm{ri}\,D \ne \emptyset" /> を満たすならば、次が成り立つ。</p>
                <BlockMath math="\mathrm{ri}(C \cap D) = \mathrm{ri}\,C \cap \mathrm{ri}\,D" />
                <p>(2) アフィン写像 <InlineMath math="\Phi" /> が <InlineMath math="\Phi^{-1}(\mathrm{ri}\,C) \ne \emptyset" /> を満たすならば、次が成り立つ。</p>
                <BlockMath math="\mathrm{ri}\,\Phi^{-1}(C) = \Phi^{-1}(\mathrm{ri}\,C)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x \in \mathrm{ri}\,C \cap \mathrm{ri}\,D" /> をとる。<InlineMath math="y \in \overline{C} \cap \overline{D}" /> は、Corollary 1.4-1 (1) より <InlineMath math="\mathrm{ri}\,C \cap \mathrm{ri}\,D" /> の点の極限である。よって <InlineMath math="C \cap D" /> と <InlineMath math="\mathrm{ri}\,C \cap \mathrm{ri}\,D" /> の閉包は一致し、<InlineMath math="\mathrm{ri}(C \cap D) \subset \mathrm{ri}\,C \cap \mathrm{ri}\,D" /> となる。逆の包含は、Theorem 1.4-2 の <InlineMath math="\mu" /> を <InlineMath math="C" /> と <InlineMath math="D" /> の小さいほうにとればよい。</p>
                <p>(2) <InlineMath math="\Phi x \in \mathrm{ri}\,C" /> ならば、<InlineMath math="w \in \Phi^{-1}(C)" /> からの延長を <InlineMath math="\Phi" /> で写して確かめると <InlineMath math="x" /> は条件を満たす。逆に <InlineMath math="x \in \mathrm{ri}\,\Phi^{-1}(C)" /> とし、<InlineMath math="\Phi x_0 \in \mathrm{ri}\,C" /> となる <InlineMath math="x_0" /> をとる。<InlineMath math="x_0" /> から <InlineMath math="x" /> を越えて延長した点 <InlineMath math="w \in \Phi^{-1}(C)" /> があるので、<InlineMath math="\Phi x" /> は <InlineMath math="\Phi x_0" /> と <InlineMath math="\Phi w" /> の間にあり、<InlineMath math="\mathrm{ri}\,C" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="交わりの条件を外すと">
                <p>区間 <InlineMath math="[0,1]" /> と <InlineMath math="[1,2]" /> の共通部分は1点 <InlineMath math="\{1\}" /> で、その相対的内部は <InlineMath math="\{1\}" /> です。一方、2つの相対的内部は交わりません。後で現れる「制約想定」は、このような接し方を排除するための条件です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>凸集合の閉包と内部は凸である（Proposition 1.4-1）。</li>
                    <li>空でない凸集合は、空でない相対的内部をもつ（Theorem 1.4-1）。</li>
                    <li>相対的内点は、どの方向からも少し先へ延長できる点である（Theorem 1.4-2）。</li>
                    <li>相対的内部は線形写像と可換で、共通部分とは交わりの条件のもとで可換である（Theorem 1.4-3、Theorem 1.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
