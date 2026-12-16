import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function HomeomorphismExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                同相という概念によって、見た目が全く異なる空間が「同じ」とみなされることもあれば、似ているようで「決定的に違う」と判定されることもあります。
                具体的な構成を通じて、トポロジーの自由さと厳格さを実感しましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">見かけによらない同相の例</h2>

            <p>
                距離や長さ、角度が変わってしまっても、引き伸ばして重ねられるなら同相です。
            </p>

            <ContentBox type="example" title="Example 4.2-1 (開区間と実数直線)">
                <p>
                    有限の長さを持つ開区間 <InlineMath math="(-1, 1)" /> と、無限に続く実数直線 <InlineMath math="\mathbb{R}" /> は同相である。
                </p>
                <div className="mt-4 font-semibold">具体的な同相写像：</div>
                <BlockMath math="f: (-1, 1) \to \mathbb{R}, \quad f(x) = \tan\left(\frac{\pi}{2}x\right)" />
                <p className="mt-2">
                    この写像は連続な全単射であり、その逆写像 <InlineMath math="f^{-1}(y) = \frac{2}{\pi}\arctan(y)" /> も連続である。
                    したがって、位相的な視点では「有限と無限」の区別は本質的ではない。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (円と楕円)">
                <p><InlineMath math="\mathbb{R}^2" /> 内の単位円 <InlineMath math="S^1 = \{ (x, y) \mid x^2 + y^2 = 1 \}" /> と、楕円 <InlineMath math="E = \{ (x, y) \mid x^2/a^2 + y^2/b^2 = 1 \}" />（<InlineMath math="a, b > 0" />）は同相である。<InlineMath math="h: \mathbb{R}^2 \to \mathbb{R}^2" />、<InlineMath math="h(x, y) = (ax, by)" /> は連続であり、<InlineMath math="(x, y) \in S^1" /> のとき <InlineMath math="(ax)^2/a^2 + (by)^2/b^2 = x^2 + y^2 = 1" /> であるから、<InlineMath math="h" /> の <InlineMath math="S^1" /> への制限は <InlineMath math="S^1" /> から <InlineMath math="E" /> への写像を与える。逆写像 <InlineMath math="(u, v) \mapsto (u/a, v/b)" /> も <InlineMath math="\mathbb{R}^2" /> 上連続であるから、その <InlineMath math="E" /> への制限も連続である（Proposition 3.3-2）。したがって <InlineMath math="S^1 \cong E" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>単位円 <InlineMath math="S^1" /> と楕円 <InlineMath math="E" /> は、<InlineMath math="h(x,y)=(ax,by)" /> で同相である。</>}>
                <Fig4_2_1 />
            </Figure>

            <p>
                開区間の例を一般化すると、すべての有界な開区間と実数直線が互いに同相であることがわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (開区間の同相類)">
                <p>(1) 実数 <InlineMath math="a < b" /> に対して、<InlineMath math="(a, b) \cong (0, 1)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(0, 1) \cong \mathbb{R}" /> である。したがって、任意の開区間 <InlineMath math="(a, b)" /> は <InlineMath math="\mathbb{R}" /> と同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f: (a, b) \to (0, 1)" />、<InlineMath math="f(x) = (x - a)/(b - a)" /> は全単射であり、逆写像 <InlineMath math="f^{-1}(y) = a + (b - a) y" /> とともに連続である。</p>
                <p className="mt-2">(2) <InlineMath math="g: (0, 1) \to \mathbb{R}" />、<InlineMath math="g(x) = \tan(\pi(x - 1/2))" /> は、狭義単調増加な連続関数であり、<InlineMath math="x \to 0+" /> のとき <InlineMath math="-\infty" /> に、<InlineMath math="x \to 1-" /> のとき <InlineMath math="+\infty" /> に発散するから、中間値の定理により <InlineMath math="(0, 1)" /> から <InlineMath math="\mathbb{R}" /> への全単射である。逆写像 <InlineMath math="g^{-1}(y) = 1/2 + \arctan(y)/\pi" /> は連続である。</p>
                <p className="mt-2">以上と Proposition 4.1-1 (3) より、<InlineMath math="(a, b) \cong (0, 1) \cong \mathbb{R}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                同相な空間の例を、さらに見てみましょう。
            </p>
            <ContentBox type="example" title="Example 4.2-3 (開半直線と実数直線)">
                <p>開半直線 <InlineMath math="(0, \infty)" /> も <InlineMath math="\mathbb{R}" /> と同相である。<InlineMath math="\exp: \mathbb{R} \to (0, \infty)" /> は連続な全単射であり、逆写像 <InlineMath math="\ln: (0, \infty) \to \mathbb{R}" /> も連続である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同相でない空間の例</h2>

            <p>
                逆に、どのように変形しても重ならない空間が存在します。これらを区別するには、後の節で学ぶ「位相的不変量」が必要になります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (開区間と閉区間は同相でない)">
                <p>開区間 <InlineMath math="(0, 1)" /> と閉区間 <InlineMath math="[0, 1]" /> は同相でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同相写像 <InlineMath math="h: [0, 1] \to (0, 1)" /> が存在したと仮定する。<InlineMath math="h" /> は <InlineMath math="[0, 1]" /> 上の実数値連続関数であるから、最大値の定理により、ある <InlineMath math="t_0 \in [0, 1]" /> で最大値 <InlineMath math="M = h(t_0)" /> をとる。<InlineMath math="M \in (0, 1)" /> であるから、<InlineMath math="M < c < 1" /> をみたす <InlineMath math="c" /> がある。<InlineMath math="h" /> は全射であるから <InlineMath math="h(t) = c" /> となる <InlineMath math="t \in [0, 1]" /> が存在するが、これは <InlineMath math="M" /> が最大値であることに反する。よって <InlineMath math="(0, 1)" /> と <InlineMath math="[0, 1]" /> は同相でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この証明は、<InlineMath math="[0, 1]" /> 上の連続関数が最大値をとるという性質（有界閉区間のコンパクト性）を使っています。コンパクト性は同相で保たれる性質であり、第7章で一般の位相空間について扱います。
            </p>

            <ContentBox type="example" title="Example 4.2-4 (円と直線)">
                <p>
                    円 <InlineMath math="S^1" /> と直線 <InlineMath math="\mathbb{R}" /> は同相ではない。
                </p>
                <p className="mt-2">
                    第8章で学ぶ<strong>連結性</strong>を用いた面白い判定法がある。
                    直線から1点を取り除くと、残りは2つのバラバラな部分（非連結）になるが、
                    円から1点を取り除いても、依然として1つのつながった紐（連結）のままである。
                    このような「一点を除去した際の性質の変化」は同相写像で保たれるべき性質（不変量）であるため、これらは別物である。
                </p>
            </ContentBox>


            <p>
                同相という考え方が、図形のどのような性質を捨てているかを整理します。
            </p>
            <ContentBox type="remark" title="トポロジーの柔軟な視点">
                <p>
                    よく「トポロジーではドーナツとコーヒーカップを区別しない」と言われます。
                    これは、一方が陶器で他方がパンであっても、穴が1つ開いているという構造さえ同じなら、
                    連続的な変形（粘土細工のようなイメージ）で互いに移り変われるため、同相な空間とみなせることを意味しています。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「同相の例」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「位相的不変量」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>開区間と実数直線のように、有界性が異なっても同相であり得る。</li>
                    <li>同相であることを示すには、具体的な同相写像（関数の式など）を1つ提示すればよい。</li>
                    <li>同相でないことを示すには、コンパクト性や連結性といった「トポロジーの性質」の違いを指摘する必要がある。</li>
                    <li>すべての開区間 <InlineMath math="(a, b)" /> は <InlineMath math="(0, 1)" /> や <InlineMath math="\mathbb{R}" /> と同相である。</li>
                    <li>開区間 <InlineMath math="(0, 1)" /> と閉区間 <InlineMath math="[0, 1]" /> は同相でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
