import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1, Fig5_1_2 } from '../figures/Figures';

export default function FiniteRamseyTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">6人が集まると、互いに知り合いである3人か、互いに知り合いでない3人が、必ずいます。どのような人間関係でもそうなります。5人では、そうならない場合があります。この事実は、パーティーの問題として知られています。</p>

            <p className="leading-relaxed">ラムゼー理論は、このように「対象が十分大きければ、どう塗り分けても、そろった部分が必ず現れる」ことを主張する定理の一群です。第4章までの数え上げとは違い、ここで問うのは「何通りあるか」ではなく、「必ず存在するか」です。この節では、グラフの辺の塗り分けと鳩の巣原理を準備し、パーティーの問題とラムゼーの定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">辺の2色塗り分けと鳩の巣原理</h2>

            <p className="leading-relaxed">人を点で表し、2人が知り合いなら赤い線、知り合いでなければ青い線で結ぶと、パーティーの問題は線の塗り分けの問題になります。点と線からなる図形を、グラフと呼びます。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (グラフと辺の塗り分け)">
                <p>有限集合 <InlineMath math="V" /> と、<InlineMath math="V" /> の2元部分集合からなる集合 <InlineMath math="E" /> の組 <InlineMath math="G = (V, E)" /> を <b>グラフ（graph）</b>という。<InlineMath math="V" /> の元を <b>頂点（vertex）</b>、<InlineMath math="E" /> の元を <b>辺（edge）</b>という。辺 <InlineMath math="\{u, v\}" /> を <InlineMath math="uv" /> とも書き、<InlineMath math="u" /> と <InlineMath math="v" /> は <b>隣接する</b>という。頂点 <InlineMath math="v" /> を含む辺の本数を <InlineMath math="v" /> の <b>次数（degree）</b>という。</p>
                <p className="mt-2"><InlineMath math="n" /> 個の頂点のすべての2元部分集合を辺とするグラフを、<b>完全グラフ（complete graph）</b>といい <InlineMath math="K_n" /> と書く。<InlineMath math="K_n" /> の各辺に赤か青を割り当てることを、辺の <b>2色塗り分け</b>という。頂点の部分集合 <InlineMath math="S" /> の2頂点を結ぶ辺がすべて赤のとき、<InlineMath math="S" /> を <b>赤い <InlineMath math="K_s" /></b>（<InlineMath math="s = |S|" />）という。青も同様である。頂点が1個の集合は、辺をもたないので、赤い <InlineMath math="K_1" /> でも青い <InlineMath math="K_1" /> でもあるとする。<InlineMath math="K_3" /> を <b>三角形</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.1-1 (単色の三角形のない <InlineMath math="K_5" /> の塗り分け)</span>}>
                <p><InlineMath math="K_5" /> の頂点を正五角形の頂点に置き、五角形の辺5本を赤、対角線5本を青で塗る。赤い辺は1周する五角形をなし、どの3頂点を選んでも、その間の3辺がすべて五角形の辺になることはない。青い辺は星形の五角形をなし、同じ理由で青い三角形もない。<InlineMath math="K_5" /> の各頂点の次数は <InlineMath math="4" /> で、赤い辺と青い辺が2本ずつ出ている。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>Example 5.1-1 の <InlineMath math="K_5" /> の塗り分け。赤（実線）は五角形、青（破線）は星形で、どちらの色にも三角形がない</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">図から、5人では、互いに知り合いの3人も互いに知り合いでない3人もいない場合があるとわかります。6人で必ず現れることの証明には、次の単純な原理を使います。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (鳩の巣原理)">
                <p><InlineMath math="n" /> 個のものを <InlineMath math="k" /> 個の箱に入れる。<InlineMath math="n > km" />（<InlineMath math="m \ge 0" /> は整数）ならば、<InlineMath math="m + 1" /> 個以上のものが入った箱がある。特に <InlineMath math="n > k" /> ならば、2個以上のものが入った箱がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どの箱にも <InlineMath math="m" /> 個以下のものしか入っていないと仮定すると、ものの個数の合計は <InlineMath math="km" /> 以下になり、<InlineMath math="n > km" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">鳩の巣原理は当たり前に見えますが、使い方によっては強力な道具になります。まず身近な例を見ます。</p>

            <ContentBox type="example" title="Example 5.1-2 (誕生月)">
                <p>13人いれば、誕生月が同じ2人がいる。人を、誕生月の12個の箱に入れればよい。また、25人いれば、<InlineMath math="25 > 12 \cdot 2" /> なので、誕生月が同じ3人がいる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">6頂点の定理とラムゼーの定理</h2>

            <p className="leading-relaxed">パーティーの問題をグラフの言葉で述べ、証明します。1つの頂点から出る5本の辺に、鳩の巣原理を使うのが鍵です。</p>

            <ContentBox type="theorem" title={<span>Theorem 5.1-1 (<InlineMath math="K_6" /> の単色の三角形)</span>}>
                <p><InlineMath math="K_6" /> の辺をどのように2色で塗り分けても、単色の三角形が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>頂点 <InlineMath math="v" /> を1つ選ぶ。<InlineMath math="v" /> から出る辺は5本で、<InlineMath math="5 > 2 \cdot 2" /> なので、鳩の巣原理より同じ色の辺が3本以上ある。それが赤で、<InlineMath math="v" /> と頂点 <InlineMath math="a, b, c" /> を結ぶとしてよい（青の場合は色を入れ替えて同じ議論をする）。</p>
                <p className="mt-2">辺 <InlineMath math="ab, bc, ca" /> のどれかが赤なら、たとえば <InlineMath math="ab" /> が赤なら、<InlineMath math="\{v, a, b\}" /> が赤い三角形である。3本とも青なら、<InlineMath math="\{a, b, c\}" /> が青い三角形である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.1-2" caption={<>Theorem 5.1-1 の証明。<InlineMath math="v" /> から赤い辺が3本以上出ている。<InlineMath math="a, b, c" /> の間の辺（灰色）のどれかが赤なら赤い三角形、すべて青なら青い三角形ができる</>}>
                <Fig5_1_2 />
            </Figure>

            <p className="leading-relaxed">実は、単色の三角形は1つだけでなく、必ず2つ以上あります。証明には、2本の辺が頂点で作る「角」を数えるという、別の数え方を使います。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (単色の三角形の個数)">
                <p><InlineMath math="K_6" /> の辺をどのように2色で塗り分けても、単色の三角形は2個以上ある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同じ頂点から出る2本の辺の組を <b>角</b>と呼び、2本の色が違う角を <b>2色の角</b>と呼ぶ。各角は、その2辺を含むただ1つの三角形に属する。単色の三角形は2色の角をもたない。単色でない三角形は、2本が同じ色で1本が違う色なので、ちょうど2個の2色の角をもつ。</p>
                <p className="mt-2">頂点 <InlineMath math="v" /> から赤い辺が <InlineMath math="r_v" /> 本、青い辺が <InlineMath math="5 - r_v" /> 本出ているとすると、<InlineMath math="v" /> での2色の角は <InlineMath math="r_v(5 - r_v)" /> 個で、<InlineMath math="r_v = 0, 1, \ldots, 5" /> を調べるとこれは <InlineMath math="6" /> 以下である。よって2色の角は全部で <InlineMath math="6 \cdot 6 = 36" /> 個以下で、単色でない三角形は <InlineMath math="36/2 = 18" /> 個以下である。三角形は全部で <InlineMath math="\binom{6}{3} = 20" /> 個あるので、単色の三角形は <InlineMath math="20 - 18 = 2" /> 個以上ある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">三角形を一般の <InlineMath math="K_s" /> に、赤と青で別の大きさにしても、十分大きな完全グラフでは必ず単色の完全部分グラフが現れます。これがラムゼーの定理です。証明は <InlineMath math="s + t" /> についての帰納法で、Theorem 5.1-1 の証明の考え方をそのまま一般化します。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (ラムゼーの定理（2色版）)">
                <p>正の整数 <InlineMath math="s, t" /> に対して、次の性質をもつ正の整数 <InlineMath math="N" /> が存在する：<InlineMath math="K_N" /> の辺をどのように2色で塗り分けても、赤い <InlineMath math="K_s" /> か青い <InlineMath math="K_t" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>性質をもつ <InlineMath math="N" /> として、次の <InlineMath math="N(s, t)" /> がとれることを <InlineMath math="s + t" /> についての帰納法で示す。</p>
                <BlockMath math="\begin{aligned} N(s, t) &= 1 \quad (s = 1 \text{ または } t = 1), \\ N(s, t) &= N(s-1, t) + N(s, t-1) \end{aligned}" />
                <p><InlineMath math="s = 1" /> または <InlineMath math="t = 1" /> のときは、1頂点が赤い <InlineMath math="K_1" /> かつ青い <InlineMath math="K_1" /> なので成り立つ。</p>
                <p className="mt-2"><InlineMath math="s, t \ge 2" /> とし、<InlineMath math="N = N(s-1, t) + N(s, t-1)" /> とする。<InlineMath math="K_N" /> の頂点 <InlineMath math="v" /> を1つ選び、<InlineMath math="v" /> と赤い辺で結ばれた頂点の集合を <InlineMath math="R" />、青い辺で結ばれた頂点の集合を <InlineMath math="B" /> とする。<InlineMath math="|R| + |B| = N - 1" /> なので、<InlineMath math="|R| \ge N(s-1, t)" /> か <InlineMath math="|B| \ge N(s, t-1)" /> の少なくとも一方が成り立つ。両方とも成り立たなければ <InlineMath math="|R| + |B| \le N - 2" /> となるからである。</p>
                <p className="mt-2"><InlineMath math="|R| \ge N(s-1, t)" /> のとき、帰納法の仮定より、<InlineMath math="R" /> の中に赤い <InlineMath math="K_{s-1}" /> か青い <InlineMath math="K_t" /> がある。青い <InlineMath math="K_t" /> なら終わりである。赤い <InlineMath math="K_{s-1}" /> なら、その頂点はすべて <InlineMath math="v" /> と赤い辺で結ばれているので、<InlineMath math="v" /> を加えると赤い <InlineMath math="K_s" /> になる。<InlineMath math="|B| \ge N(s, t-1)" /> のときも、色の役割を入れ替えて同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">帰納法の証明は、Theorem 5.1-1 の証明と同じく、1つの頂点から出る辺の色で場合分けするものでした。最初の問題に戻って、定理の意味を確かめます。</p>

            <ContentBox type="example" title="Example 5.1-3 (パーティーの問題)">
                <p>6人のうちの2人が知り合いなら赤、知り合いでなければ青で結ぶと、<InlineMath math="K_6" /> の辺の2色塗り分けになる。Theorem 5.1-1 より、互いに知り合いの3人か、互いに知り合いでない3人がいる。Proposition 5.1-2 より、そのような3人組は2組以上ある。5人では、Example 5.1-1 のような関係のとき、どちらの3人組もいない。</p>
            </ContentBox>

            <p className="leading-relaxed">パーティーの問題は、ラムゼーの定理で <InlineMath math="s = t = 3" /> とした場合です。証明の <InlineMath math="N(3,3)" /> を計算すると、<InlineMath math="N(2, 3) = N(1,3) + N(2,2) = 1 + 2 = 3" /> などから <InlineMath math="N(3,3) = 6" /> となり、Theorem 5.1-1 と一致します。</p>

            <ContentBox type="remark" title="「完全な無秩序は不可能」">
                <p>ラムゼーは1930年に、論理学の問題を研究する中でこの定理を証明しました。その後、エルデシュとセケレシュが幾何の問題に応用したことで、組合せ論の一分野として広がりました。ラムゼー理論の精神は、モツキンの言葉とされる「完全な無秩序は不可能である」という標語で表されます。どんなにでたらめに塗っても、十分大きな構造の中には、そろった部分が必ず潜んでいるのです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、鳩の巣原理を使って、6頂点の完全グラフの2色塗り分けに単色の三角形が必ずあることと、一般のラムゼーの定理を証明しました。次の節では、「十分大きな」の最小値であるラムゼー数を定義し、その上界を調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>鳩の巣原理：<InlineMath math="km" /> より多いものを <InlineMath math="k" /> 個の箱に入れると、<InlineMath math="m + 1" /> 個以上入った箱がある</li>
                    <li><InlineMath math="K_6" /> の辺の2色塗り分けには単色の三角形が2個以上あり、<InlineMath math="K_5" /> では無いことがある</li>
                    <li>ラムゼーの定理：十分大きな <InlineMath math="K_N" /> には、赤い <InlineMath math="K_s" /> か青い <InlineMath math="K_t" /> が必ずある</li>
                    <li>証明は、1頂点の赤い隣と青い隣に分ける帰納法である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
