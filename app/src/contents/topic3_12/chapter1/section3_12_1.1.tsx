import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1, Fig1_1_2 } from '../figures/Figures';

export default function EuclidElementsAndAxiomaticMethod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                古典幾何学は、紀元前 3 世紀のユークリッド『原論』に始まります。『原論』の最大の特徴は、少数の出発点（公準・公理）から、すべての定理を論理だけで導く「公理的方法」にあります。この章では、まず『原論』の公準を確認し、次に現代の数学が用いる公理系・モデル・無矛盾性・独立性という枠組みを整えます。この枠組みは、Chapter 6 の双曲幾何で「平行線公準を否定した幾何も無矛盾に成り立つ」ことを理解するための土台になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">『原論』と公理系の概念</h2>

            <p className="leading-relaxed">
                『原論』は、定義・公準（postulate）・公理（common notion）を最初に置き、そこから 465 個の命題を順に証明していきます。幾何学に固有の仮定である 5 つの公準は次のとおりです。
            </p>

            <ContentBox type="axiom" title="Axiom 1.1-1 (ユークリッドの公準)">
                <p>(1) 任意の 2 点を結ぶ線分を引くことができる。</p>
                <p>(2) 線分を両方向にまっすぐ延長できる。</p>
                <p>(3) 任意の点を中心として、任意の半径の円を描ける。</p>
                <p>(4) 直角はすべて互いに等しい。</p>
                <p>(5) 1 つの直線が 2 つの直線と交わり、同じ側の内角の和が 2 直角より小さいならば、その 2 直線を十分延長すると、その側で交わる（平行線公準）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                第 5 公準だけが他の公準に比べて複雑で、『原論』の読者は古代からこれを他の公準から導けないかと考えてきました。この問いの帰結が §1.3 と Chapter 6 の主題です。また『原論』の証明には、公準だけからは保証されない仮定が暗黙のうちに使われています。次の例でそれを見ます。
            </p>

            <ContentBox type="example" title="Example 1.1-1 (命題 I.1 の作図とその欠陥)">
                <p>『原論』命題 I.1 は、線分 <InlineMath math="AB" /> を一辺とする正三角形の作図である。<InlineMath math="A" /> を中心とし <InlineMath math="B" /> を通る円と、<InlineMath math="B" /> を中心とし <InlineMath math="A" /> を通る円の交点を <InlineMath math="C" /> とすればよい。しかし、2 つの円が交わることは公準 (1)〜(5) からは導かれない。</p>
                <p><InlineMath math="A = (0, 0)" />、<InlineMath math="B = (1, 0)" /> とし、有理数の座標をもつ点だけからなる平面 <InlineMath math="\mathbb{Q}^2" /> を考える。2 つの円は</p>
                <BlockMath math="x^2 + y^2 = 1, \qquad (x - 1)^2 + y^2 = 1" />
                <p>で、辺ごとの差から <InlineMath math="2x - 1 = 0" />、すなわち <InlineMath math="x = 1/2" />、<InlineMath math="y^2 = 3/4" /> となる。交点 <InlineMath math="(1/2, \pm\sqrt{3}/2)" /> は <InlineMath math="\mathbb{Q}^2" /> の点ではない。したがって <InlineMath math="\mathbb{Q}^2" /> では公準 (1)〜(3) の意味での作図が行えても、命題 I.1 の三角形は存在しない。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<><InlineMath math="A=(0,0),\,B=(1,0)" /> を中心とする半径 <InlineMath math="1" /> の 2 円。交点 <InlineMath math="(1/2,\pm\sqrt{3}/2)" /> は <InlineMath math="\mathbb{Q}^2" /> の点ではない。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">
                このような暗黙の仮定（円の交わり、点の順序、図形の連続性など）を洗い出し、すべて明示的な公理として書き下したのが、§1.2 で扱うヒルベルトの公理系です。その準備として、「公理系」「モデル」といった言葉を定義します。幾何学の対象である「点」「直線」の意味を問わず、公理がそれらの間の関係だけを規定するという立場に立つと、同じ公理系が複数の異なる解釈をもつことが自然に理解できます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (公理系とモデル)">
                <p>無定義術語（undefined term）の組と、それらについての命題（<b>公理</b>, axiom）の組を<b>公理系（axiom system）</b>という。無定義術語に集合や関係を割り当て、すべての公理が成り立つようにしたものを、その公理系の<b>モデル（model）</b>または<b>実現（realization）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (有限幾何のモデル)">
                <p>無定義術語を「点」と「直線」（および「点が直線上にある」という関係）とし、次の 3 つの公理からなる公理系を考える。</p>
                <p>(i) 相異なる 2 点を通る直線がちょうど 1 本ある。</p>
                <p>(ii) 各直線上にはちょうど 2 点がある。</p>
                <p>(iii) 同一直線上にない 3 点が存在する。</p>
                <p>3 点 <InlineMath math="\{A, B, C\}" /> を点、<InlineMath math="\{A, B\}" />、<InlineMath math="\{B, C\}" />、<InlineMath math="\{C, A\}" /> を直線とすると、(i)〜(iii) がすべて成り立つ。また 4 点 <InlineMath math="\{A, B, C, D\}" /> を点、2 点からなる 6 個の部分集合を直線としても、(i)〜(iii) がすべて成り立つ。こうして同じ公理系が、点の数の異なる 2 つのモデルをもつことがわかる。</p>
            </ContentBox>

            <Figure label="Figure 1.1-2" caption={<>同じ公理系 (i)〜(iii) の 2 つのモデル。</>}>
                <Fig1_1_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無矛盾性・独立性・範疇性</h2>

            <p className="leading-relaxed">
                公理系が「よい」公理系であるためには、少なくとも矛盾を含まないことが必要です。また、不要な公理を含まないことや、モデルが（同型を除いて）ただ 1 つに決まることも、公理系の性質として重要です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (無矛盾性・独立性・範疇性)">
                <p>公理系から矛盾（ある命題とその否定の両方）が導かれないとき、その公理系は<b>無矛盾（consistent）</b>であるという。公理系の 1 つの公理が、残りの公理から導かれないとき、その公理は<b>独立（independent）</b>であるという。公理系の任意の 2 つのモデルが互いに同型であるとき、その公理系は<b>範疇的（はんちゅうてき、categorical）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (範疇性と独立性)">
                <p>Example 1.1-2 の公理系は、3 点モデルと 4 点モデルが同型でない（点の個数が異なる）ので範疇的ではない。</p>
                <p>公理 (iii) の独立性は、2 点 <InlineMath math="\{A, B\}" /> と 1 本の直線 <InlineMath math="\{A, B\}" /> からなるモデルで確かめられる。このモデルでは (i)、(ii) が成り立つが、同一直線上にない 3 点が存在しないので (iii) は成り立たない。したがって (iii) は (i)、(ii) から導けない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.1-3 で用いた方法は、一般に次のように定式化できます。モデルを 1 つ構成することが、無矛盾性と独立性を示す標準的な道具になります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (モデルと無矛盾性・独立性)">
                <p>(1) 公理系がモデルをもつならば、その公理系は無矛盾である。</p>
                <p>(2) 公理 <InlineMath math="P" /> を除いた残りの公理がすべて成り立ち、<InlineMath math="P" /> が成り立たないモデルが存在するならば、<InlineMath math="P" /> は独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 公理から矛盾が導かれたとすると、ある命題 <InlineMath math="Q" /> について <InlineMath math="Q" /> とその否定が公理から導かれる。論理的な導出は、公理が成り立つモデルの上でも有効であるから、モデルの上で <InlineMath math="Q" /> とその否定がともに成り立つことになり、不可能である。</p>
                <p>(2) <InlineMath math="P" /> が残りの公理から導かれるとすると、そのモデルでも残りの公理から <InlineMath math="P" /> が成り立たなければならない。これはモデルで <InlineMath math="P" /> が成り立たないことに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                なお (1) は、「モデルの存在」が使う数学（たとえば集合論や実数）の無矛盾性に依存する、という意味で相対的な無矛盾性しか与えません。この点は Chapter 6 で、双曲幾何の無矛盾性がユークリッド幾何の無矛盾性に帰着されることとして現れます。次に、公理系から実際に定理を導く最小の例を見ます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (公理からの演繹)">
                <p>Example 1.1-2 の公理 (i) のもとで、相異なる 2 直線は高々 1 点しか共有しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>相異なる 2 直線 <InlineMath math="\ell, m" /> が相異なる 2 点 <InlineMath math="P, Q" /> を共有したとする。公理 (i) より、<InlineMath math="P, Q" /> を通る直線はただ 1 本であるから <InlineMath math="\ell = m" /> となり、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.1-4 (共有点の確認)">
                <p>3 点モデルでは、直線 <InlineMath math="\{A, B\}" /> と <InlineMath math="\{B, C\}" /> の共有点は <InlineMath math="B" /> のみである。4 点モデルでは、直線 <InlineMath math="\{A, B\}" /> と <InlineMath math="\{C, D\}" /> は共有点をもたない。どちらも高々 1 点であり、Proposition 1.1-2 と整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                公理的方法の考え方について、歴史的な補足を加えておきます。
            </p>

            <ContentBox type="remark" title="形式主義とヒルベルトの立場">
                <p>ヒルベルトは、「点・直線・平面」を「机・椅子・ビールジョッキ」と言い換えても幾何学は成立しなければならない、と述べたと伝えられています。公理は無定義術語の振る舞いだけを規定し、術語に絵や直観的な意味を持ち込むことは、証明の根拠にはなりません。この立場に立つと、同じ公理系を満たす別の「モデル」を探すことが可能になり、非ユークリッド幾何の発見と整合的に理解できます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で、公理的方法の枠組みが整いました。次節では、この枠組みの上でユークリッド幾何を厳密に再構成します。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ユークリッドの 5 つの公準のうち、第 5 公準（平行線公準）は他と比べて複雑で、独立性が問題になった。</li>
                    <li>『原論』の証明には暗黙の仮定があり、円の交点の存在は公準から導かれない（Example 1.1-1）。</li>
                    <li>公理系は無定義術語と公理の組で、すべての公理を満たす解釈がモデルである。</li>
                    <li>モデルの存在から無矛盾性が、公理 <InlineMath math="P" /> を満たさないモデルから <InlineMath math="P" /> の独立性が従う（Proposition 1.1-1）。</li>
                    <li>範疇的でない公理系では、同型でない複数のモデルが存在する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
