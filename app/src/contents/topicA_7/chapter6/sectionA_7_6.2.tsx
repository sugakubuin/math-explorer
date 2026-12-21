import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function ZeroKnowledgeProofConcept() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">パスワードの認証では、パスワードを相手に送って、確認してもらいます。このとき、相手がパスワードを知ってしまい、悪用されるかもしれません。もしも、パスワードを知っていることだけを、パスワード自体は明かさずに、相手に納得させられるなら、はるかに安全です。これを実現するのが、ゼロ知識証明（zero-knowledge proof）です。</p>

            <p className="leading-relaxed">この節では、証明者と検証者がやりとりする対話型証明系を定義し、「ゼロ知識」の意味を、厳密に与えます。そして、具体例として、グラフ同型問題のゼロ知識証明を構成し、定義が実際に満たされることを確かめます。前の章のシュノア識別プロトコルも、この枠組みの一例でした。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対話型証明とゼロ知識性</h2>

            <ContentBox type="definition" title="Definition 6.2-1 (対話型証明系)">
                <p>集合 <InlineMath math="L" /> に対する<b>対話型証明系（interactive proof system）</b>は、証明者 <InlineMath math="P" />（計算能力に制限がない）と、検証者 <InlineMath math="V" />（PPT）が、メッセージをやりとりするプロトコルで、<InlineMath math="V" /> が最後に、受理か棄却を出力する。次の 2 つの性質を満たす。</p>
                <p>(1) <b>完全性</b>：<InlineMath math="x \in L" /> のとき、正直な <InlineMath math="P" /> と <InlineMath math="V" /> のやりとりで、<InlineMath math="V" /> が受理する確率は <InlineMath math="1" /> である。</p>
                <p>(2) <b>健全性</b>：<InlineMath math="x \notin L" /> のとき、どんな証明者 <InlineMath math="P^*" /> に対しても、<InlineMath math="V" /> が受理する確率は、高々 <InlineMath math="\varepsilon" />（<b>健全性の誤り</b>）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (グラフ同型の証明者の知識)">
                <p>4 点のグラフ <InlineMath math="G_0" />（辺 <InlineMath math="\{1,2\}, \{2,3\}, \{3,4\}, \{2,4\}" />）と、頂点を <InlineMath math="1 \mapsto 3,\ 2 \mapsto 1,\ 3 \mapsto 4,\ 4 \mapsto 2" /> と並べ替えて得た <InlineMath math="G_1" />（辺 <InlineMath math="\{1,3\}, \{1,4\}, \{2,4\}, \{1,2\}" />）を考える。辺は、<InlineMath math="\{1,2\} \mapsto \{3,1\}" />、<InlineMath math="\{2,3\} \mapsto \{1,4\}" />、<InlineMath math="\{3,4\} \mapsto \{4,2\}" />、<InlineMath math="\{2,4\} \mapsto \{1,2\}" /> と移る。</p>
                <p className="mt-2">この並べ替え <InlineMath math="\pi" /> が、<InlineMath math="G_0" /> と <InlineMath math="G_1" /> が同型であることの、証拠（<b>証人</b>）である。証明者だけが <InlineMath math="\pi" /> を知り、検証者は、グラフ <InlineMath math="G_0, G_1" /> だけを知っている。点が多いグラフでは、同型かどうかを調べることが、一般には難しい。</p>
            </ContentBox>

            <p className="leading-relaxed">では、「証明者は、並べ替え <InlineMath math="\pi" /> を明かさずに、同型であることだけを、検証者に納得させられる」という状況を、どう定式化すればよいでしょうか。「検証者が、やりとりから学ぶものは、証明者がいなくても、自分で作れるものだけである」と言えれば、検証者は、何も新しく学んでいないことになります。これが、ゼロ知識性の定義です。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (ゼロ知識性)">
                <p>対話型証明系が、検証者 <InlineMath math="V" /> に対して<b>ゼロ知識（zero-knowledge）</b>であるとは、<InlineMath math="x \in L" /> のとき、<InlineMath math="V" /> がやりとりで見るもの（<b>ビュー</b>）の分布を、証明者なしで再現する PPT のアルゴリズム <InlineMath math="S" />（<b>シミュレータ</b>）が存在することである。シミュレータの出力の分布が、本物のビューの分布と一致するとき、<b>完全</b>ゼロ知識という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (ビューの再現)">
                <p>後で定義するグラフ同型のプロトコルで、検証者が見る組は <InlineMath math="(H, b, \tau)" /> である。ここで、<InlineMath math="H" /> は、証明者が送るグラフ、<InlineMath math="b" /> は検証者のチャレンジ、<InlineMath math="\tau" /> は、証明者の返す並べ替えである。</p>
                <p className="mt-2">シミュレータは、<InlineMath math="\pi" /> を知らなくても、この組を作れる。まず、ビット <InlineMath math="b" /> と、一様な並べ替え <InlineMath math="\tau" /> を、先に選ぶ。そして、<InlineMath math="H = \tau(G_b)" /> と定める。<InlineMath math="\pi" /> は使っていない。本物のやりとりでも、<InlineMath math="b" /> と <InlineMath math="\tau" /> は、一様に分布し、<InlineMath math="H" /> は <InlineMath math="\tau(G_b)" /> である（Theorem 6.2-1 の証明で確かめる）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラフ同型のゼロ知識証明</h2>

            <ContentBox type="definition" title="Definition 6.2-3 (グラフ同型のプロトコル)">
                <p>証明者は、2 つのグラフ <InlineMath math="G_0, G_1" /> に対して、同型 <InlineMath math="\pi : G_0 \to G_1" /> を知っているとする。1 ラウンドは、次のとおり。</p>
                <p>(1) 証明者は、一様な頂点の並べ替え <InlineMath math="\sigma" /> を選び、<InlineMath math="H = \sigma(G_0)" /> を検証者に送る。</p>
                <p>(2) 検証者は、一様なビット <InlineMath math="b \in \{0, 1\}" /> を送る。</p>
                <p>(3) 証明者は、<InlineMath math="b = 0" /> なら <InlineMath math="\tau = \sigma" />、<InlineMath math="b = 1" /> なら <InlineMath math="\tau = \sigma \circ \pi^{-1}" /> を返す。</p>
                <p>検証者は、</p>
                <BlockMath math="\tau(G_b) = H" />
                <p>が成り立つなら、受理する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (1 ラウンドの計算)">
                <p>Example 6.2-1 のグラフで、証明者が <InlineMath math="\sigma : 1 \mapsto 2,\ 2 \mapsto 4,\ 3 \mapsto 1,\ 4 \mapsto 3" /> を選ぶと、<InlineMath math="H = \sigma(G_0)" /> の辺は、<InlineMath math="\{2,4\}, \{4,1\}, \{1,3\}, \{4,3\}" /> である。</p>
                <p className="mt-2"><InlineMath math="b = 0" /> のとき、<InlineMath math="\tau = \sigma" /> を返す。検証者は、<InlineMath math="\sigma(G_0) = H" /> を確かめる。</p>
                <p className="mt-2"><InlineMath math="b = 1" /> のとき、<InlineMath math="\tau = \sigma \circ \pi^{-1}" /> を返す。<InlineMath math="\pi^{-1}" /> は <InlineMath math="3 \mapsto 1,\ 1 \mapsto 2,\ 4 \mapsto 3,\ 2 \mapsto 4" /> なので、<InlineMath math="\tau : 1 \mapsto 4,\ 2 \mapsto 3,\ 3 \mapsto 2,\ 4 \mapsto 1" /> である。<InlineMath math="G_1" /> の辺 <InlineMath math="\{1,3\}, \{1,4\}, \{2,4\}, \{1,2\}" /> を <InlineMath math="\tau" /> で移すと、<InlineMath math="\{4,2\}, \{4,1\}, \{3,1\}, \{4,3\}" /> で、<InlineMath math="H" /> の辺と一致する。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>Example 6.2-3 の 1 ラウンド。<InlineMath math="G_0" /> を <InlineMath math="\sigma" /> で並べ替えたものが <InlineMath math="H" />、<InlineMath math="G_1" /> を <InlineMath math="\tau = \sigma \circ \pi^{-1}" /> で並べ替えたものも <InlineMath math="H" /> になる。</>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">この例で、<InlineMath math="b = 0" /> の応答 <InlineMath math="\sigma" /> と、<InlineMath math="b = 1" /> の応答 <InlineMath math="\sigma \circ \pi^{-1}" /> は、どちらも、一様な並べ替えです。<InlineMath math="b" /> を知らない限り、どちらの応答からも、<InlineMath math="\pi" /> の情報は得られません。この観察を、定理として整理します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (グラフ同型のプロトコルの性質)">
                <p>グラフ同型のプロトコルは、次の性質をもつ。</p>
                <p>(1) 完全性：<InlineMath math="G_0 \cong G_1" /> で、証明者が <InlineMath math="\pi" /> を知っていれば、検証者は必ず受理する。</p>
                <p>(2) 健全性：<InlineMath math="G_0 \not\cong G_1" /> なら、どんな証明者も、確率 <InlineMath math="1/2" /> を超えては受理されない。</p>
                <p>(3) 正直な検証者に対して、完全ゼロ知識である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="b = 0" /> のとき <InlineMath math="\sigma(G_0) = H" /> は定義から成り立つ。<InlineMath math="b = 1" /> のとき、<InlineMath math="(\sigma \circ \pi^{-1})(G_1) = \sigma(\pi^{-1}(\pi(G_0))) = \sigma(G_0) = H" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="G_0 \not\cong G_1" /> のとき、<InlineMath math="H" /> は、<InlineMath math="G_0" /> と同型か、<InlineMath math="G_1" /> と同型か、どちらかである（両方とは同型でありえない）。証明者は、<InlineMath math="H" /> と同型な方の <InlineMath math="b" /> にしか、<InlineMath math="\tau(G_b) = H" /> となる応答を返せない。検証者の <InlineMath math="b" /> は一様なので、受理される確率は高々 <InlineMath math="1/2" /> である。</p>
                <p className="mt-2">(3) 本物のやりとりのビュー <InlineMath math="(H, b, \tau)" /> を調べる。<InlineMath math="b" /> は一様である。<InlineMath math="b = 0" /> のとき、<InlineMath math="\tau = \sigma" /> は一様な並べ替えである。<InlineMath math="b = 1" /> のとき、<InlineMath math="\tau = \sigma \circ \pi^{-1}" /> も、<InlineMath math="\sigma" /> が一様なので、一様な並べ替えである。そして、どちらの場合も、<InlineMath math="H = \tau(G_b)" /> である。したがって、ビューの分布は、「一様な <InlineMath math="b, \tau" /> を選び、<InlineMath math="H = \tau(G_b)" /> とする」分布と一致する。これは、<InlineMath math="\pi" /> を使わずに作れる、Example 6.2-2 のシミュレータの出力そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">健全性の誤りが 1/2 では、実用になりません。ラウンドを繰り返して、誤りを小さくします。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (逐次反復による誤りの縮小)">
                <p>グラフ同型のプロトコルを、<InlineMath math="t" /> ラウンド、独立に繰り返して、全ラウンドが受理されたときだけ受理する。このとき、<InlineMath math="G_0 \not\cong G_1" /> なら、受理される確率は、高々 <InlineMath math="2^{-t}" /> である。完全性とゼロ知識性は保たれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各ラウンドでは、検証者が新しい一様な <InlineMath math="b" /> を選び、証明者の返す <InlineMath math="H" /> も、新しい <InlineMath math="\sigma" /> で作られるので、ラウンドは独立である。各ラウンドで受理される確率が、高々 <InlineMath math="1/2" /> なので、<InlineMath math="t" /> ラウンドすべてで受理される確率は、高々 <InlineMath math="2^{-t}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="ゼロ知識証明の広がり">
                <p>グラフ同型のほかに、NP に属するすべての問題に、ゼロ知識証明があることが、知られています（ゴールドライク、ミカリ、ウィグダーソンの結果）。代表例は、グラフの 3 彩色問題のゼロ知識証明です。証明者は、彩色を色の入れ替えでランダム化して、辺ごとの 2 頂点の色が異なることだけを、見せます。</p>
                <p className="mt-2">ゼロ知識証明を説明する、有名なたとえが、アリババの洞窟です。洞窟の奥の扉の合言葉を知っていることを、合言葉を明かさずに、示す物語です。また、「知識の証明（proof of knowledge）」という概念は、特別健全性のように、証明を受理させられる証明者からは、証人を取り出せることとして、定式化されます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、対話型証明系とゼロ知識性を定義し、グラフ同型のプロトコルで、その性質を確かめました。次の節では、対話型の証明を、一般的な枠組み（Σプロトコル）に整理して、非対話の証明に変換します。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対話型証明系は、完全性（真なら受理）と健全性（偽なら受理されにくい）をもつ（Definition 6.2-1）。</li>
                    <li>ゼロ知識性は、検証者のビューを、証明者なしで再現するシミュレータの存在で定義される（Definition 6.2-2）。</li>
                    <li>グラフ同型のプロトコルは、完全性をもち、健全性の誤りは <InlineMath math="1/2" />、完全ゼロ知識である（Theorem 6.2-1）。</li>
                    <li><InlineMath math="t" /> ラウンドの反復で、健全性の誤りは <InlineMath math="2^{-t}" /> になる（Proposition 6.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
