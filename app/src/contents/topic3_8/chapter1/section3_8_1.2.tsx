import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function GroupActionOrbit() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                群が集合に作用すると、各点は群の元によってさまざまな位置に移されます。1 つの点から到達できる点を全部集めたものが軌道です。軌道は集合を互いに交わらない部分に分割するので、作用を調べるときの最初の手がかりになります。この節では軌道の定義と軌道分解を学び、巡回置換分解や剰余類が、どちらも軌道として理解できることを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">軌道と軌道分解</h2>

            <p className="leading-relaxed">
                点 <InlineMath math="x" /> を群のあらゆる元で動かしたとき、行き着く先の全体を考えます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (軌道)">
                <p>群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとする。<InlineMath math="x \in X" /> について</p>
                <BlockMath math="G \cdot x = \{g \cdot x \mid g \in G\}" />
                <p>を <InlineMath math="x" /> の<b>軌道（orbit）</b>という。<InlineMath math="Gx" />、<InlineMath math="\mathcal{O}_x" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (共役類と正方形の頂点)">
                <p>(1) <InlineMath math="S_3" /> の自分自身への共役作用（Example 1.1-3 (2)）の軌道を<b>共役類（conjugacy class）</b>という。2-8 群論I の Theorem 7.1-3 より、<InlineMath math="S_n" /> では共役であることと巡回型が等しいことが同値なので、<InlineMath math="S_3" /> の共役類は</p>
                <BlockMath math="\{e\}, \quad \{(1\,2), (1\,3), (2\,3)\}, \quad \{(1\,2\,3), (1\,3\,2)\}" />
                <p>の 3 つである。</p>
                <p>(2) <InlineMath math="D_4" /> の正方形の頂点 <InlineMath math="\{0, 1, 2, 3\}" /> への作用では、<InlineMath math="r^k(0) = k" /> なので頂点 <InlineMath math="0" /> の軌道は 4 頂点全体であり、軌道は 1 つだけである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.2-1 (1) で 6 個の元がちょうど 3 つの軌道に分かれたのは偶然ではありません。軌道は常に集合を分割します。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (軌道分解)">
                <p><InlineMath math="x, y \in X" /> について、<InlineMath math="g \cdot x = y" /> となる <InlineMath math="g \in G" /> が存在するとき <InlineMath math="x \sim y" /> と定める。<InlineMath math="\sim" /> は <InlineMath math="X" /> 上の同値関係であり、<InlineMath math="x" /> の同値類は軌道 <InlineMath math="G \cdot x" /> である。したがって、<InlineMath math="X" /> は互いに交わらない軌道の和集合に分解される（<b>軌道分解</b>）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射律：<InlineMath math="e \cdot x = x" /> より <InlineMath math="x \sim x" /> である。</p>
                <p>対称律：<InlineMath math="g \cdot x = y" /> なら、作用の条件より <InlineMath math="g^{-1} \cdot y = g^{-1} \cdot (g \cdot x) = (g^{-1}g) \cdot x = x" /> なので <InlineMath math="y \sim x" /> である。</p>
                <p>推移律：<InlineMath math="g \cdot x = y" />、<InlineMath math="h \cdot y = z" /> なら <InlineMath math="(hg) \cdot x = h \cdot (g \cdot x) = z" /> なので <InlineMath math="x \sim z" /> である。</p>
                <p>同値類の定義より、<InlineMath math="x" /> の同値類は <InlineMath math="\{g \cdot x \mid g \in G\} = G \cdot x" /> である。同値類は集合を互いに交わらない部分に分けるので、後半の主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                巡回群の作用の軌道分解は、とくにわかりやすい形をしています。
            </p>

            <ContentBox type="example" title="Example 1.2-2 (巡回置換分解と軌道)">
                <p><InlineMath math="\sigma = (1\,2\,3)(4\,5) \in S_6" /> が生成する巡回群 <InlineMath math="\langle \sigma \rangle" /> を、<InlineMath math="\{1, \ldots, 6\}" /> に自然に作用させる。<InlineMath math="\sigma" /> を繰り返し施すと <InlineMath math="1 \mapsto 2 \mapsto 3 \mapsto 1" />、<InlineMath math="4 \mapsto 5 \mapsto 4" />、<InlineMath math="6 \mapsto 6" /> なので、軌道は</p>
                <BlockMath math="\{1, 2, 3\}, \quad \{4, 5\}, \quad \{6\}" />
                <p>の 3 つである。これは <InlineMath math="\sigma" /> の巡回置換分解に現れる各巡回置換（長さ 1 の <InlineMath math="(6)" /> を含む）の台に一致する。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<><InlineMath math="\sigma=(1\,2\,3)(4\,5)" /> が生成する巡回群の軌道。<InlineMath math="\{1,2,3\}" />、<InlineMath math="\{4,5\}" />、<InlineMath math="\{6\}" /> の 3 つである。</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">
                この例は、巡回置換分解の見方を与えてくれます。
            </p>

            <ContentBox type="remark" title="巡回置換分解は軌道分解である">
                <p>2-8 群論I の Theorem 7.1-1 では、置換が互いに素な巡回置換の積に分解されることを、点を追いかける手続きで示しました。作用の言葉で言えば、これは巡回群 <InlineMath math="\langle \sigma \rangle" /> の作用の軌道分解にほかなりません。各軌道の上で <InlineMath math="\sigma" /> は 1 つの巡回置換として働くからです。このように、作用という視点を持つと、これまで個別に学んだ事実が統一的に理解できるようになります。第 2 章で使う「巡回置換の個数」も、この軌道の個数のことです。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">軌道空間と剰余類</h2>

            <p className="leading-relaxed">
                群の作用で移り合う点を同一視すると、新しい集合が得られます。幾何学では、対称性で同一視した図形を考えることがよくあり、その基礎になる概念です。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (軌道空間)">
                <p><InlineMath math="G" /> の <InlineMath math="X" /> への作用の軌道全体の集合、すなわち Proposition 1.2-1 の同値関係による商集合を<b>軌道空間（orbit space）</b>といい、<InlineMath math="X/G" /> と書く。各軌道から 1 点ずつ選んだ集合を軌道の<b>代表系</b>という。作用が推移的であることは、軌道がただ 1 つであることと同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (回転と平行移動の軌道空間)">
                <p>(1) 回転群 <InlineMath math="SO(2)" /> を <InlineMath math="\mathbb{R}^2" /> に行列の積で作用させる。回転は原点からの距離を保ち、同じ距離の点どうしは回転で移り合うので、軌道は原点を中心とする円と、原点 1 点である。軌道は原点からの距離 <InlineMath math="r \geq 0" /> で決まり、軌道空間は半直線 <InlineMath math="[0, \infty)" /> と一対一に対応する。代表系として、たとえば <InlineMath math="x" /> 軸の非負の部分がとれる。</p>
                <p>(2) 加法群 <InlineMath math="\mathbb{Z}" /> を <InlineMath math="\mathbb{R}" /> に平行移動 <InlineMath math="k \cdot x = x + k" /> で作用させる。<InlineMath math="x" /> の軌道は <InlineMath math="x + \mathbb{Z}" /> であり、各軌道は区間 <InlineMath math="[0, 1)" /> とちょうど 1 点 <InlineMath math="x - \lfloor x \rfloor" /> で交わる。よって <InlineMath math="[0, 1)" /> は軌道の代表系である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                部分群が群自身に作用するとき、軌道は 剰余類になります。ラグランジュの定理の背後にあった剰余類による分割も、軌道分解の特別な場合だったのです。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (部分群の作用の軌道は剰余類)">
                <p><InlineMath math="H" /> を <InlineMath math="G" /> の部分群とし、<InlineMath math="H" /> を <InlineMath math="G" /> に左からの積 <InlineMath math="h \cdot g = hg" /> で作用させる。このとき <InlineMath math="g" /> の軌道は右剰余類 <InlineMath math="Hg" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h \cdot g = hg" /> は Example 1.1-3 (1) の左乗法作用を <InlineMath math="H" /> に制限したものなので、作用である。軌道の定義より</p>
                <BlockMath math="H \cdot g = \{hg \mid h \in H\} = Hg" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="S_3" /> で具体的に確かめます。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (互換が生成する部分群の作用)">
                <p><InlineMath math="G = S_3" />、<InlineMath math="H = \{e, (1\,2)\}" /> とする。<InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" />、<InlineMath math="(1\,2)(2\,3) = (1\,2\,3)" /> などを計算すると、<InlineMath math="H" /> の左乗法作用の軌道は</p>
                <BlockMath math="\begin{aligned} &\{e, (1\,2)\}, \\ &\{(1\,3), (1\,3\,2)\}, \\ &\{(2\,3), (1\,2\,3)\} \end{aligned}" />
                <p>の 3 つであり、それぞれ右剰余類 <InlineMath math="H" />、<InlineMath math="H(1\,3)" />、<InlineMath math="H(2\,3)" /> に一致する。軌道の大きさはすべて <InlineMath math="|H| = 2" /> で、<InlineMath math="6 = 3 \times 2" /> となっている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例で軌道の大きさがすべて等しかったのは、<InlineMath math="h \mapsto hg" /> が <InlineMath math="H" /> から <InlineMath math="Hg" /> への全単射だからです。一般の作用では軌道の大きさはまちまちですが、その大きさを決めるのが次の §1.3 で学ぶ固定部分群です。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>点 <InlineMath math="x" /> の軌道 <InlineMath math="G \cdot x" /> は、<InlineMath math="x" /> を群の元で動かした先の全体である。</li>
                    <li>軌道は同値類であり、集合は互いに交わらない軌道に分解される（軌道分解）。</li>
                    <li>巡回群 <InlineMath math="\langle \sigma \rangle" /> の軌道分解は <InlineMath math="\sigma" /> の巡回置換分解であり、部分群の左乗法作用の軌道は右剰余類である。</li>
                    <li>軌道全体の集合を軌道空間 <InlineMath math="X/G" /> といい、推移的であることは軌道が 1 つであることと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
