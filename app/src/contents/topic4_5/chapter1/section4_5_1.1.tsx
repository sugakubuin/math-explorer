import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1, Fig1_1_2 } from '../figures/Figures';

export default function ConvexSetsDefinitionAndExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">凸解析は、「くぼみのない集合」と「下に膨らんだ関数」を調べる分野です。最適化では、この性質があると局所的な情報から全体の結論が得られます。以下では、<InlineMath math="\mathbb{R}^n" /> に標準内積 <InlineMath math="\langle x, y\rangle" /> とノルム <InlineMath math="\|x\| = \sqrt{\langle x, x\rangle}" /> を与えて考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">図で考えると、凸集合はへこみや穴のない図形です。ただし、次元が高くなると図は描けません。そこで、線分を使った条件を定義にします。この条件なら、どんな次元でも式で確かめることができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">線分条件による定義</h2>
            <p className="leading-relaxed">2点を結ぶ線分がはみ出さない、という条件が出発点です。2点 <InlineMath math="x, y" /> を結ぶ線分は、<InlineMath math="(1-t)x + ty" />（<InlineMath math="0 \le t \le 1" />）の全体です。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (凸集合)">
                <p>集合 <InlineMath math="C \subset \mathbb{R}^n" /> が、任意の <InlineMath math="x, y \in C" /> と <InlineMath math="t \in [0,1]" /> に対して</p>
                <BlockMath math="(1-t)x + ty \in C" />
                <p>を満たすとき、<InlineMath math="C" /> を<b>凸集合（convex set）</b>という。空集合も凸集合である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (球は凸、円周は凸でない)">
                <p>閉球 <InlineMath math="B = \{x \mid \|x\| \le r\}" /> は凸である。実際、<InlineMath math="x, y \in B" /> ならば三角不等式より <InlineMath math="\|(1-t)x + ty\| \le (1-t)r + tr = r" /> となる。一方、<InlineMath math="\mathbb{R}^2" /> の単位円周は凸でない。<InlineMath math="(1,0)" /> と <InlineMath math="(-1,0)" /> の中点は原点で、円周上にない。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>閉球は凸で、単位円周は凸でない。</>}>
                <Fig1_1_1 />
            </Figure>
            <p className="leading-relaxed">定義から、凸性は共通部分と線形な操作で保たれます。複雑な凸集合は、この2つで組み立てられます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (凸性を保つ操作)">
                <p>(1) 凸集合の任意の族の共通部分は凸である。</p>
                <p>(2) アフィン写像 <InlineMath math="\Phi(x) = Ax + b" /> による凸集合の像と逆像は凸である。</p>
                <p>(3) <InlineMath math="C, D" /> が凸ならば、直積 <InlineMath math="C \times D" /> と、和 <InlineMath math="C + D = \{x + y \mid x \in C, y \in D\}" /> は凸である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 2点が共通部分に属すれば、線分は各集合に含まれる。</p>
                <p>(2) <InlineMath math="\Phi((1-t)x + ty) = (1-t)\Phi(x) + t\Phi(y)" /> である。この等式から、像の2点を結ぶ線分は像に、逆像の2点を結ぶ線分は逆像に含まれる。</p>
                <p>(3) 直積は成分ごとに定義を確かめればよい。和は、線形写像 <InlineMath math="(x,y) \mapsto x + y" /> による直積の像なので (2) より凸である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3点以上の「重みつき平均」も、凸集合から出ません。係数が非負で和が <InlineMath math="1" /> の線形結合 <InlineMath math="\displaystyle \sum \lambda_i x_i" /> を、<InlineMath math="x_1, \ldots, x_m" /> の<b>凸結合（convex combination）</b>といいます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (凸結合に関する閉性)">
                <p><InlineMath math="C" /> が凸ならば、<InlineMath math="C" /> の有限個の点の凸結合はすべて <InlineMath math="C" /> に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点の個数 <InlineMath math="m" /> に関する帰納法で示す。<InlineMath math="m \le 2" /> は定義である。<InlineMath math="m" /> 個の凸結合で <InlineMath math="\lambda_m < 1" /> のとき、</p>
                <BlockMath math="\sum_{i=1}^m \lambda_i x_i = (1-\lambda_m)\,y + \lambda_m x_m" />
                <p>と書ける。ただし <InlineMath math="y" /> は、<InlineMath math="x_1, \ldots, x_{m-1}" /> を係数 <InlineMath math="\lambda_i/(1-\lambda_m)" /> で結合した点である。帰納法の仮定より <InlineMath math="y \in C" /> なので、右辺は <InlineMath math="C" /> に属する。<InlineMath math="\lambda_m = 1" /> の場合は <InlineMath math="x_m" /> そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これらの操作は、与えられた集合が凸であることを示すときの実用的な手段です。定義に戻って確かめるより、凸とわかっている単純な集合の組み合わせとして表すほうが、たいてい簡単です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">半空間と多面体</h2>
            <p className="leading-relaxed">もっとも基本的な凸集合は、1次不等式で定まる集合です。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (超平面・半空間・多面体)">
                <p><InlineMath math="a \ne 0" /> と <InlineMath math="\beta \in \mathbb{R}" /> に対し、<InlineMath math="\{x \mid \langle a, x\rangle = \beta\}" /> を<b>超平面（hyperplane）</b>、<InlineMath math="\{x \mid \langle a, x\rangle \le \beta\}" /> を閉<b>半空間（half-space）</b>という。有限個の閉半空間の共通部分を<b>多面体（polyhedron）</b>、または凸多面体という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (三角形と単体)">
                <p><InlineMath math="x_1 \ge 0" />、<InlineMath math="x_2 \ge 0" />、<InlineMath math="x_1 + x_2 \le 1" /> は、<InlineMath math="\mathbb{R}^2" /> の三角形を定める多面体である。一般に</p>
                <BlockMath math="\Delta_n = \Bigl\{x \in \mathbb{R}^n \Bigm| x_i \ge 0,\ \sum x_i = 1\Bigr\}" />
                <p>を<b>確率単体（probability simplex）</b>という。等式は2つの不等式で表せるので、これも多面体である。</p>
            </ContentBox>

            <Figure label="Figure 1.1-2" caption={<>三角形と確率単体 <InlineMath math="\Delta_3" />。</>}>
                <Fig1_1_2 />
            </Figure>
            <p className="leading-relaxed">多面体は、行列 <InlineMath math="A" /> とベクトル <InlineMath math="b" /> を使って <InlineMath math="\{x \mid Ax \le b\}" /> と書けます。ここでベクトルの不等号は成分ごとの不等号です。半空間は凸なので、Proposition 1.1-1 (1) より多面体は凸です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最適化問題の制約は、多くの場合、有限個の1次不等式で書かれます。そのため多面体は、応用で最もよく現れる凸集合の型です。後の章では、その頂点の構造も調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">錐と凸錐</h2>
            <p className="leading-relaxed">原点から出る半直線でできた集合も、重要な役割を果たします。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (錐・凸錐)">
                <p>空でない集合 <InlineMath math="K \subset \mathbb{R}^n" /> が、任意の <InlineMath math="x \in K" /> と <InlineMath math="\lambda \ge 0" /> に対して <InlineMath math="\lambda x \in K" /> を満たすとき、<InlineMath math="K" /> を<b>錐（cone）</b>という。凸な錐を<b>凸錐（convex cone）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (代表的な凸錐)">
                <p>非負象限 <InlineMath math="\mathbb{R}^n_+ = \{x \mid x_i \ge 0\}" /> は凸錐である。<b>2次錐（second-order cone）</b> <InlineMath math="\{(x, t) \in \mathbb{R}^{n} \times \mathbb{R} \mid \|x\| \le t\}" /> も凸錐である。また、実対称行列の空間で半正定値行列の全体は、<InlineMath math="\langle Xv, v\rangle \ge 0" /> が非負係数の和で保たれるので凸錐である。一方、<InlineMath math="\mathbb{R}^2" /> の2本の座標軸の和集合は、錐だが凸でない。</p>
            </ContentBox>
            <p className="leading-relaxed">凸な錐は、和で閉じる錐として特徴づけられます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (凸錐の特徴づけ)">
                <p>錐 <InlineMath math="K" /> が凸であることと、<InlineMath math="K + K \subset K" /> であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> が凸ならば、<InlineMath math="x, y \in K" /> に対し <InlineMath math="x + y = 2\cdot\frac{x+y}{2}" /> は <InlineMath math="K" /> に属する。逆に <InlineMath math="K + K \subset K" /> ならば、<InlineMath math="(1-t)x" /> と <InlineMath math="ty" /> は錐の性質より <InlineMath math="K" /> に属するので、その和も <InlineMath math="K" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="凸性が効く理由">
                <p>凸集合では、2点を結ぶ線分に沿って移動しても集合から出ません。そのため、ある点がそれ以上改善できるかどうかを、近くの点を調べるだけで判定できます。最適化で「凸問題は解きやすい」と言われるのは、この性質があるからです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>凸集合は、任意の2点を結ぶ線分を含む集合である（Definition 1.1-1）。</li>
                    <li>凸性は共通部分、アフィン写像の像と逆像、直積、和で保たれる（Proposition 1.1-1）。</li>
                    <li>多面体は有限個の閉半空間の共通部分である（Definition 1.1-2）。</li>
                    <li>凸錐は、和と非負定数倍で閉じた集合である（Proposition 1.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
