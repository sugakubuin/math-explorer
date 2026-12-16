import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1z } from '../figures/Figures';

export default function EdgeBoundsForPlanarGraphs() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">平面グラフでは、辺を増やしていくと、やがて交差なしには描けなくなります。どこに限界があるのでしょうか。</p>

            <p className="leading-relaxed">オイラーの公式に、「各面は少なくとも何本の辺で囲まれるか」という情報を組み合わせると、辺の本数の上界が得られます。</p>

            <p className="leading-relaxed">この節では、その上界を使って <InlineMath math="K_5" /> と <InlineMath math="K_{3,3}" /> が平面的でないことを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">辺の本数の上界</h2>

            <p className="leading-relaxed">単純グラフでは、2本の辺で囲まれる面は作れません。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (平面グラフの辺数の上界)">
                <p>頂点が <InlineMath math="V \geq 3" /> 個の連結な単純平面グラフの辺の本数 <InlineMath math="E" /> は、次をみたす。</p>
                <BlockMath math="E \leq 3V - 6" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>面の境界を一周するときに通る辺の回数を、面の次数とする（橋は同じ面の両側にあるので2回数える）。各辺は両側で1回ずつ数えられるので、面の次数の和は <InlineMath math="2E" /> である。<InlineMath math="V \geq 3" /> の連結単純グラフでは、どの面の次数も <InlineMath math="3" /> 以上である。よって <InlineMath math="3F \leq 2E" /> となる。<InlineMath math="F = E - V + 2" /> を代入すると <InlineMath math="3(E - V + 2) \leq 2E" /> となり、整理して <InlineMath math="E \leq 3V - 6" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上界がぎりぎりになる例を見ます。</p>

            <ContentBox type="example" title="Example 6.3-1 (上界の確認)">
                <p>正八面体のグラフは <InlineMath math="V = 6" />、<InlineMath math="E = 12 = 3 \cdot 6 - 6" /> で、すべての面が三角形なので等号が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">この上界をみたさないグラフは、平面に描けません。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (5頂点の完全グラフ)">
                <p><InlineMath math="K_5" /> は平面的でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K_5" /> は <InlineMath math="V = 5" />、<InlineMath math="E = 10" /> である。<InlineMath math="3V - 6 = 9 \lt 10" /> なので、上界に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系として、次の事実も得られます。これは彩色の章で重要な役割を持ちます。</p>

            <ContentBox type="corollary" title="Corollary 6.3-2 (次数の小さい頂点の存在)">
                <p>単純平面グラフには、次数が <InlineMath math="5" /> 以下の頂点がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連結成分の1つを考えればよい。頂点が <InlineMath math="2" /> 個以下なら明らかである。<InlineMath math="V \geq 3" /> ですべての次数が <InlineMath math="6" /> 以上なら、握手補題より <InlineMath math="2E \geq 6V" />、すなわち <InlineMath math="E \geq 3V" /> となり、<InlineMath math="E \leq 3V - 6" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二部平面グラフの上界</h2>

            <p className="leading-relaxed"><InlineMath math="K_{3,3}" /> は <InlineMath math="V = 6" />、<InlineMath math="E = 9 \leq 12" /> なので、先の上界では判定できません。三角形がないことを使います。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (二部平面グラフの上界)">
                <p>頂点が <InlineMath math="V \geq 3" /> 個の連結な二部平面グラフでは、次が成り立つ。</p>
                <BlockMath math="E \leq 2V - 4" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>木ならば <InlineMath math="E = V - 1 \leq 2V - 4" /> である。木でない場合、二部グラフに奇閉路はなく、単純なので、どの面の次数も <InlineMath math="4" /> 以上である。よって <InlineMath math="4F \leq 2E" /> であり、<InlineMath math="F = E - V + 2" /> を代入して <InlineMath math="E \leq 2V - 4" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">二部平面グラフの側でも、上界に届く例があります。</p>

            <ContentBox type="example" title="Example 6.3-2 (立方体のグラフ)">
                <p>立方体のグラフは二部平面グラフで、<InlineMath math="V = 8" />、<InlineMath math="E = 12 = 2 \cdot 8 - 4" /> である。すべての面が四角形で、等号が成り立つ。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<><InlineMath math="K_5" />（左）と <InlineMath math="K_{3,3}" />（右）。どう描いても交差が残る</>}>
                <FigA1z />
            </Figure>

            <ContentBox type="corollary" title="Corollary 6.3-3 (完全二部グラフ)">
                <p><InlineMath math="K_{3,3}" /> は平面的でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K_{3,3}" /> は <InlineMath math="V = 6" />、<InlineMath math="E = 9" /> で、<InlineMath math="2V - 4 = 8 \lt 9" /> なので、二部平面グラフの上界に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上で、試行錯誤では分からなかった「描けない」ことが、数の比較だけで証明できました。</p>

            <ContentBox type="remark" title="交差数">
                <p>平面的でないグラフを描くとき、交差の最小の個数を交差数といいます。<InlineMath math="K_5" /> と <InlineMath math="K_{3,3}" /> の交差数はどちらも <InlineMath math="1" /> です。大きな完全グラフの交差数は、現在も正確には分かっていません。</p>
            </ContentBox>

            <p className="leading-relaxed">議論の型を確認しておきます。オイラーの公式は3つの量の間の等式です。そこに、面と辺の接し方から得られる不等式を1つ加えて、面の個数を消去しました。この型を使うと、面がすべて五角形以上の場合など、ほかの条件でも上界が作れます。</p>

            <p className="leading-relaxed">ここで示した上界は、平面的であるための必要条件です。上界をみたしていても、平面的とは限りません。たとえば <InlineMath math="K_{3,3}" /> に孤立した辺を加えたグラフは、辺が少なくても平面に描けません。十分な条件を与えるのが、次の節の定理です。</p>

            <p className="leading-relaxed">次の節では、この2つのグラフが、非平面性の本質的な原因のすべてであることを述べます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連結な単純平面グラフでは <InlineMath math="E \leq 3V - 6" /> である</li>
                    <li>二部平面グラフでは <InlineMath math="E \leq 2V - 4" /> である</li>
                    <li><InlineMath math="K_5" /> と <InlineMath math="K_{3,3}" /> は平面的でない</li>
                    <li>単純平面グラフには次数 <InlineMath math="5" /> 以下の頂点がある</li>
                </ul>
            </ContentBox>
        </section>
    );
}
