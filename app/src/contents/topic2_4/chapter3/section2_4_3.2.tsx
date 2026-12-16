import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EquivalenceRelations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節では関係の一般的な性質を学びました。その中でも、数学において最も強力で頻繁に登場するのが<strong>同値関係（Equivalence Relation）</strong>です。
                同値関係とは、一言で言えば「ある特定の観点から見て、対象が同じであるとみなせる」ような関係のことです。
                この概念をマスターすることで、私たちは「数の抽象化」や「空間の貼り合わせ」といった、数学の核心的な操作を自由に行えるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同値関係の定義</h2>

            <p>
                同値関係は、反射律・対称律・推移律という3つの公理を満たす関係として厳密に定義されます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (同値関係)">
                <p>
                    集合 <InlineMath math="A" /> 上の関係 <InlineMath math="\sim" /> が以下の3条件を満たすとき、これを <InlineMath math="A" /> 上の<strong>同値関係</strong>という。
                </p>
                <ol className="list-decimal list-inside space-y-4 mt-4 ml-4">
                    <li><strong>反射律：</strong> すべての <InlineMath math="a \in A" /> に対して、<InlineMath math="a \sim a" />。</li>
                    <li><strong>対称律：</strong> <InlineMath math="a \sim b \implies b \sim a" />。</li>
                    <li><strong>推移律：</strong> <InlineMath math="a \sim b" /> かつ <InlineMath math="b \sim c \implies a \sim c" />。</li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (等号と整数差による同値関係)">
                <p>任意の集合 <InlineMath math="A" /> 上で、等号 <InlineMath math="a \sim b \iff a = b" /> は同値関係である。</p>
                <p className="mt-2">また <InlineMath math="\mathbb{R}" /> 上の関係を <InlineMath math="x \sim y \iff x - y \in \mathbb{Z}" /> で定めると、<InlineMath math="x - x = 0 \in \mathbb{Z}" />（反射）、<InlineMath math="x - y \in \mathbb{Z}" /> ならば <InlineMath math="y - x = -(x - y) \in \mathbb{Z}" />（対称）、<InlineMath math="x - y, y - z \in \mathbb{Z}" /> ならば <InlineMath math="x - z = (x - y) + (y - z) \in \mathbb{Z}" />（推移）であるから、同値関係である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (同値関係でない例)">
                <p><InlineMath math="\mathbb{Z}" /> 上の関係 <InlineMath math="a R b \iff |a - b| \le 1" /> は、Example 3.1-2 で見たように推移律をみたさないので、同値関係ではない。また <InlineMath math="\le" /> は対称律をみたさないので、同値関係ではない。</p>
            </ContentBox>

            <p className="mt-4">
                これらは、「=（等号）」が持っている基本的な性質を抽出したものです。
                実際、通常の等号は「最も細かい」同値関係と言えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同値関係の具体例</h2>

            <p>
                概念を具体化するために、非常に重要な実例を2つ紹介します。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (整数の合同関係)">
                <p>
                    固定された自然数 <InlineMath math="n \in \mathbb{N}" /> に対して、2つの整数 <InlineMath math="a, b \in \mathbb{Z}" /> が「<InlineMath math="a - b" /> が <InlineMath math="n" /> で割り切れる」とき（すなわち <InlineMath math="n \mid (a-b)" /> ）、これを<strong>法 <InlineMath math="n" /> について合同</strong>といい
                    <BlockMath math="a \equiv b \pmod{n}" />
                    と表す。
                </p>
                <p className="mt-4">これが同値関係であることを確認しましょう：</p>
                <ul className="list-disc list-inside space-y-2 mt-2 ml-2">
                    <li><strong>反射：</strong> <InlineMath math="a - a = 0" /> は <InlineMath math="n" /> で割り切れるので <InlineMath math="a \equiv a" />。</li>
                    <li><strong>対称：</strong> <InlineMath math="a - b" /> が <InlineMath math="n" /> の倍数なら、<InlineMath math="b - a = -(a - b)" /> も当然 <InlineMath math="n" /> の倍数。</li>
                    <li><strong>推移：</strong> <InlineMath math="a - b = kn" /> かつ <InlineMath math="b - c = ln" /> ならば、<InlineMath math="a - c = (a - b) + (b - c) = (k+l)n" /> となり <InlineMath math="n" /> の倍数。</li>
                </ul>
                <p className="mt-4">
                    この関係は、「時計の計算（13時は1時と同じ）」のように、特定の周期で同じとみなす考え方を正当化する。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-4 (有理数の定義としての同値関係)">
                <p>
                    「分数」を集合論的に定義する際にも同値関係が役立つ。
                    集合 <InlineMath math="X = \mathbb{Z} \times (\mathbb{Z} \setminus \{0\})" /> の元（整数のペア）<InlineMath math="(a, b)" /> と <InlineMath math="(c, d)" /> の間の関係を
                    <BlockMath math="(a, b) \sim (c, d) \iff ad = bc" />
                    と定義すると、これは同値関係になる。
                </p>
                <p className="mt-4">
                    これは「<InlineMath math="\frac{a}{b} = \frac{c}{d}" />」という直感を、直積集合上の関係として厳密に表現したものである。
                    これにより、<InlineMath math="\frac{1}{2}" /> と <InlineMath math="\frac{2}{4}" /> が「異なるペアでありながら、同じ数（有理数）を指している」ことを論理的に説明できる。
                </p>
            </ContentBox>

            <p>
                整数の組を使った分数の同一視が、本当に同値関係の3条件を満たすのかを確かめておきましょう。分数という数の構成の土台となる、大切な確認です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (分数の関係は同値関係)">
                <BlockMath math="X = \mathbb{Z} \times (\mathbb{Z} \setminus \{0\})" />
                <p>上の関係 <InlineMath math="(a, b) \sim (c, d) \iff ad = bc" /> は同値関係である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射律：<InlineMath math="ab = ba" /> より <InlineMath math="(a, b) \sim (a, b)" /> である。</p>
                <p className="mt-2">対称律：<InlineMath math="(a, b) \sim (c, d)" /> とすると <InlineMath math="ad = bc" /> であり、<InlineMath math="cb = da" /> と書き直せるので <InlineMath math="(c, d) \sim (a, b)" /> である。</p>
                <p className="mt-2">推移律：<InlineMath math="(a, b) \sim (c, d)" />、<InlineMath math="(c, d) \sim (e, f)" /> とすると <InlineMath math="ad = bc" />、<InlineMath math="cf = de" /> である。このとき <InlineMath math="adf = bcf = bde" /> であるから <InlineMath math="d(af - be) = 0" /> である。<InlineMath math="d \ne 0" /> であるから <InlineMath math="af = be" /> であり、<InlineMath math="(a, b) \sim (e, f)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この同値関係で、どの組が同じ分数を表すのかを具体的に見てみます。
            </p>

            <ContentBox type="example" title="Example 3.2-5 (分数の同一視)">
                <p><InlineMath math="(1, 2) \sim (2, 4)" /> である。実際 <InlineMath math="1 \cdot 4 = 4 = 2 \cdot 2" /> が成り立つ。したがって、異なるペア <InlineMath math="(1, 2)" /> と <InlineMath math="(2, 4)" /> は、同じ分数 <InlineMath math="1/2" /> を表す。</p>
                <p className="mt-2">一方、<InlineMath math="(1, 2) \sim (2, 3)" /> は成り立たない。<InlineMath math="1 \cdot 3 = 3" /> と <InlineMath math="2 \cdot 2 = 4" /> が等しくないからである。</p>
            </ContentBox>

            <p>
                同値関係は、同一視によって新しい対象を作るための道具でもあります。幾何学での例を、次の備考で見てみましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <ContentBox type="remark" title="同値関係の幾何学：空間を「貼る」">
                <p>
                    同値関係は幾何学においても非常に強力です。
                    例えば、正方形の紙の「左の辺の点」と「右の辺の対応する点」を同値関係で結ぶことは、数学的には紙を丸めて「筒（円柱）」を作ることに相当します。
                    このように、同値関係は<strong>「別々の場所にいたものを、あるルール（関係）によって同一視して繋ぎ合わせる」</strong>ための接着剤の役割を果たします。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「同値関係の定義と例」の内容を、次にまとめます。続く §3.3 では「同値類と商集合」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>同値関係</strong>は、反射律・対称律・推移律という3つの公理を満たす。</li>
                    <li>同値関係は「等号（=）」の概念を拡張したもので、ある観点に基づく「同一視」を可能にする。</li>
                    <li>整数の合同や有理数の定義、さらには空間の貼り合わせなど、数学の全域にわたって基礎となる概念である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
