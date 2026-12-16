import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function RetractionsAndDeformationRetracts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ホモトピー同値であることを示すには、2 つの写像とそのホモトピーを見つける必要があります。しかし、複雑な空間を、その一部分に「連続的につぶす」ことができれば、1 つのホモトピーでホモトピー同値が示せます。この節では、そのような変形のうち、空間 <InlineMath math="X" /> を部分空間 <InlineMath math="A" /> へつぶす写像（レトラクション）と、それを連続変形で実現する変形レトラクトを調べます。これは、§4.3 以降で基本群を計算するときの主要な道具になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レトラクションと変形レトラクト</h2>

            <p className="leading-relaxed">
                まず、ホモトピーを伴わない、写像だけの概念から導入します。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (レトラクション)">
                <p>位相空間 <InlineMath math="X" /> の部分空間 <InlineMath math="A" /> への連続写像 <InlineMath math="r : X \to A" /> が、</p>
                <BlockMath math="r(a) = a \quad (a \in A)" />
                <p>を満たすとき、<InlineMath math="r" /> を<b>レトラクション（retraction）</b>という。レトラクションが存在するとき、<InlineMath math="A" /> は <InlineMath math="X" /> の<b>レトラクト（retract）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.3-1 (<InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> の中の円周)</span>}>
                <p>単位円周 <InlineMath math="S^1" /> は <InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> のレトラクトである。実際、</p>
                <BlockMath math="r(x) = \frac{x}{|x|}" />
                <p>は <InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> から <InlineMath math="S^1" /> への連続写像で、<InlineMath math="|x| = 1" /> のとき <InlineMath math="r(x) = x" /> を満たす。また、空でない任意の空間 <InlineMath math="X" /> の 1 点 <InlineMath math="\{x_0\}" /> は、定値写像 <InlineMath math="c_{x_0}" /> をレトラクションとして、<InlineMath math="X" /> のレトラクトである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                レトラクトであることからは、写像の拡張可能性が従います。これは、「あるものがレトラクトでない」ことを示すときに、重要な役割を果たします（§3.3 で、<InlineMath math="S^1" /> が <InlineMath math="D^2" /> のレトラクトでないことを示します）。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (レトラクトの性質)">
                <p><InlineMath math="A" /> が <InlineMath math="X" /> のレトラクトであるとき、次が成り立つ。</p>
                <p>(1) 任意の連続写像 <InlineMath math="g : A \to Y" /> は、連続写像 <InlineMath math="\hat{g} : X \to Y" /> に拡張できる（<InlineMath math="\hat{g}|_A = g" />）。</p>
                <p>(2) <InlineMath math="X" /> がハウスドルフ空間ならば、<InlineMath math="A" /> は <InlineMath math="X" /> の閉集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="r : X \to A" /> をレトラクションとし、<InlineMath math="\hat{g} = g \circ r" /> とおく。<InlineMath math="\hat{g}" /> は連続で、<InlineMath math="a \in A" /> に対し <InlineMath math="\hat{g}(a) = g(r(a)) = g(a)" /> である。</p>
                <p className="mt-4">(2) <InlineMath math="r" /> を <InlineMath math="X" /> への写像とみなし、<InlineMath math="r" /> と <InlineMath math="\mathrm{id}_X" /> を 2 つの連続写像 <InlineMath math="X \to X" /> と考える。<InlineMath math="A = \{x \in X : r(x) = x\}" /> である（<InlineMath math="\subset" />：<InlineMath math="r(x) \in A" /> なので、<InlineMath math="r(x) = x" /> ならば <InlineMath math="x \in A" />。<InlineMath math="\supset" />：<InlineMath math="r|_A = \mathrm{id}_A" /> による）。<InlineMath math="X" /> がハウスドルフ空間ならば、2 つの連続写像が一致する点の集合は閉集合であるから、<InlineMath math="A" /> は閉集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.3-1 の写像 <InlineMath math="r(x) = x/|x|" /> は、<InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> を連続的に <InlineMath math="S^1" /> へ縮めることで得られます。この「連続的に縮める」過程を定義に取り込んだものが、変形レトラクトです。
            </p>

            <ContentBox type="definition" title="Definition 1.3-2 (変形レトラクト)">
                <p>位相空間 <InlineMath math="X" /> の部分空間 <InlineMath math="A" /> に対し、連続写像 <InlineMath math="H : X \times I \to X" /> で次を満たすものが存在するとき、<InlineMath math="A" /> を <InlineMath math="X" /> の<b>変形レトラクト（deformation retract）</b>といい、<InlineMath math="H" /> を<b>変形レトラクション</b>という。</p>
                <BlockMath math="\begin{aligned} H(x, 0) &= x \quad (x \in X), \\ H(x, 1) &\in A \quad (x \in X), \\ H(a, t) &= a \quad (a \in A,\ t \in I) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.3-2 (<InlineMath math="S^{n-1}" /> は <InlineMath math="\mathbb{R}^n \setminus \{0\}" /> の変形レトラクト)</span>}>
                <p><InlineMath math="n \geqq 1" /> とし、<InlineMath math="X = \mathbb{R}^n \setminus \{0\}" />、<InlineMath math="A = S^{n-1}" /> とする。</p>
                <BlockMath math="H(x, t) = (1 - t)x + t\,\frac{x}{|x|} = \Bigl(1 - t + \frac{t}{|x|}\Bigr)x" />
                <p>は、係数 <InlineMath math="1 - t + t/|x|" /> が常に正であるから <InlineMath math="H(x, t) \neq 0" /> で、<InlineMath math="X" /> の中にある。さらに <InlineMath math="H(x, 0) = x" />、<InlineMath math="H(x, 1) = x/|x| \in S^{n-1}" /> で、<InlineMath math="|a| = 1" /> のとき <InlineMath math="H(a, t) = a" /> である。したがって <InlineMath math="H" /> は変形レトラクションである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                変形レトラクションが存在すれば、<InlineMath math="X" /> と <InlineMath math="A" /> は同じホモトピー型をもちます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (変形レトラクトはホモトピー同値)">
                <p><InlineMath math="A" /> が <InlineMath math="X" /> の変形レトラクトならば、包含写像 <InlineMath math="i : A \to X" /> はホモトピー同値写像であり、<InlineMath math="A \simeq X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" /> を変形レトラクションとし、<InlineMath math="r(x) = H(x, 1)" /> とおく。<InlineMath math="r" /> は <InlineMath math="X" /> から <InlineMath math="A" /> への連続写像で、<InlineMath math="H(a, 1) = a" /> より <InlineMath math="r|_A = \mathrm{id}_A" />、すなわち <InlineMath math="r \circ i = \mathrm{id}_A" /> である。また、<InlineMath math="H" /> は <InlineMath math="\mathrm{id}_X" /> から <InlineMath math="i \circ r" /> へのホモトピーであるから、<InlineMath math="i \circ r \simeq \mathrm{id}_X" /> である。したがって <InlineMath math="r" /> は <InlineMath math="i" /> のホモトピー逆写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変形レトラクトの応用</h2>

            <p className="leading-relaxed">
                Proposition 1.3-2 を使うと、見かけの複雑な空間を単純な空間に置き換えて考えることができます。Example 1.3-2 と合わせて、次のホモトピー同値が得られます。
            </p>

            <ContentBox type="example" title="Example 1.3-3 (穴あき平面と円周)">
                <p>Example 1.3-2 の <InlineMath math="n = 2" /> の場合、<InlineMath math="S^1" /> は <InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> の変形レトラクトで、Proposition 1.3-2 により</p>
                <BlockMath math="\mathbb{R}^2 \setminus \{0\} \simeq S^1" />
                <p>である。同様に、穴あき円板 <InlineMath math="D^2 \setminus \{0\}" /> も、同じ式の <InlineMath math="H" /> で <InlineMath math="S^1" /> へ変形レトラクトされる（<InlineMath math="|H(x, t)| = (1 - t)|x| + t \leqq 1" />）。また、中実トーラス <InlineMath math="D^2 \times S^1" /> は、<InlineMath math="H((x, z), t) = ((1 - t)x, z)" /> によって、中心線 <InlineMath math="\{0\} \times S^1" /> に変形レトラクトされるから、<InlineMath math="D^2 \times S^1 \simeq S^1" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (レトラクトだが変形レトラクトでない例)">
                <p><InlineMath math="X = [0, 1] \cup [2, 3]" />、<InlineMath math="A = \{0\}" /> とする。定値写像 <InlineMath math="X \to A" /> はレトラクションであるから、<InlineMath math="A" /> は <InlineMath math="X" /> のレトラクトである。しかし、<InlineMath math="A" /> が変形レトラクトであるとすると、Proposition 1.3-2 により <InlineMath math="X" /> は 1 点とホモトピー同値、すなわち可縮になり、Proposition 1.2-2 により弧状連結になる。<InlineMath math="X" /> は 2 つの成分をもち弧状連結でないから矛盾で、<InlineMath math="A" /> は変形レトラクトではない。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<><InlineMath math="X=[0,1]\cup[2,3]" /> と <InlineMath math="A=\{0\}" />。</>}>
                <Fig1_3_1 />
            </Figure>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="変形レトラクトの有用性">
                <p>変形レトラクトに帰着すると、空間を小さく単純にでき、基本群の計算は大幅に楽になります。たとえば Example 1.3-3 の <InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> の基本群は、§3.1 で求める <InlineMath math="S^1" /> の基本群と同じになります（Corollary 2.3-1）。また、§4.3 以降の胞体複体の理論でも、辺や面を「つぶす」操作として系統的に使われます。ただし、Example 1.3-4 のように、レトラクトであるだけではホモトピー同値は従わない点に注意が必要です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「レトラクション」について見てきました。最後に、要点をまとめておきます。次の第2章では「基本群」を学びます。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>レトラクションは <InlineMath math="A \subset X" /> への連続写像で <InlineMath math="A" /> 上では恒等的なものである（Definition 1.3-1）。レトラクトからは写像の拡張が従う（Proposition 1.3-1）。</li>
                    <li>変形レトラクションは、<InlineMath math="\mathrm{id}_X" /> から <InlineMath math="A" /> への、<InlineMath math="A" /> を固定する連続変形である（Definition 1.3-2）。</li>
                    <li>変形レトラクトは、元の空間とホモトピー同値である（Proposition 1.3-2）。</li>
                    <li><InlineMath math="\mathbb{R}^n \setminus \{0\} \simeq S^{n-1}" />、<InlineMath math="D^2 \times S^1 \simeq S^1" /> などが得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
