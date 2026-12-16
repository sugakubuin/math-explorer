import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1 } from '../figures/Figures';

export default function RamseyNumbersUpperBounds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ラムゼーの定理は、十分大きな <InlineMath math="N" /> で赤い <InlineMath math="K_s" /> か青い <InlineMath math="K_t" /> が必ず現れることを保証します。では、その <InlineMath math="N" /> はどれくらい大きければよいのでしょうか。パーティーの問題では、6人で十分で、5人では足りませんでした。</p>

            <p className="leading-relaxed">この最小の <InlineMath math="N" /> をラムゼー数と呼びます。ラムゼー数は定義は簡単ですが、正確な値はごく一部しか知られていない、難しい量です。この節では、前の節の帰納法の証明を精密にして、ラムゼー数の上界を求めます。さらに、上界と具体的な塗り分けを組み合わせて、<InlineMath math="R(3,4) = 9" /> を決定します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラムゼー数の定義</h2>

            <p className="leading-relaxed"><InlineMath math="K_N" /> で性質が成り立てば、<InlineMath math="K_{N+1}" /> でも成り立ちます。<InlineMath math="K_{N+1}" /> の塗り分けを、<InlineMath math="N" /> 個の頂点の間の辺に制限すればよいからです。したがって、性質が成り立つ <InlineMath math="N" /> の全体は、ある値以上の整数すべてです。</p>

            <ContentBox type="definition" title={<span>Definition 5.2-1 (ラムゼー数 <InlineMath math="R(s, t)" />)</span>}>
                <p>正の整数 <InlineMath math="s, t" /> に対して、<InlineMath math="K_N" /> の辺をどのように2色で塗り分けても赤い <InlineMath math="K_s" /> か青い <InlineMath math="K_t" /> が存在するような、最小の正の整数 <InlineMath math="N" /> を <b>ラムゼー数（Ramsey number）</b>といい、<InlineMath math="R(s, t)" /> と書く。</p>
                <p className="mt-2">定義から、<InlineMath math="R(s, t) > n" /> を示すには、赤い <InlineMath math="K_s" /> も青い <InlineMath math="K_t" /> もない <InlineMath math="K_n" /> の塗り分けを1つ作ればよい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (小さなラムゼー数)">
                <p>(1) 1頂点は赤い <InlineMath math="K_1" /> なので、<InlineMath math="R(1, t) = 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="R(2, t) = t" /> である。<InlineMath math="K_t" /> では、赤い辺があればそれが赤い <InlineMath math="K_2" /> で、なければ全体が青い <InlineMath math="K_t" /> である。一方、<InlineMath math="K_{t-1}" /> の辺をすべて青にすると、赤い <InlineMath math="K_2" /> も青い <InlineMath math="K_t" /> もない。</p>
                <p className="mt-2">(3) Theorem 5.1-1 と Example 5.1-1 より、<InlineMath math="R(3, 3) = 6" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">赤と青の役割は対等なので、<InlineMath math="s" /> と <InlineMath math="t" /> を入れ替えてもラムゼー数は変わりません。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (ラムゼー数の対称性)">
                <p>すべての正の整数 <InlineMath math="s, t" /> に対して、次が成り立つ。</p>
                <BlockMath math="R(s, t) = R(t, s)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K_N" /> の塗り分けの赤と青を入れ替えると、赤い <InlineMath math="K_s" /> は青い <InlineMath math="K_s" /> に、青い <InlineMath math="K_t" /> は赤い <InlineMath math="K_t" /> になる。色の入れ替えは塗り分け全体の上の全単射なので、「どの塗り分けにも赤い <InlineMath math="K_s" /> か青い <InlineMath math="K_t" /> がある」ことと「どの塗り分けにも赤い <InlineMath math="K_t" /> か青い <InlineMath math="K_s" /> がある」ことは同値である。よって両者の最小値は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸化的上界と二項係数による上界</h2>

            <p className="leading-relaxed">上界を改良するために、グラフの次数についての基本的な事実を1つ用意します。</p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (握手補題)">
                <p>グラフ <InlineMath math="G = (V, E)" /> の頂点 <InlineMath math="v" /> の次数を <InlineMath math="\deg v" /> と書くと、次が成り立つ。</p>
                <BlockMath math="\sum_{v \in V}\deg v = 2|E|" />
                <p>特に、次数が奇数の頂点の個数は偶数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>頂点 <InlineMath math="v" /> と、<InlineMath math="v" /> を含む辺 <InlineMath math="e" /> の組 <InlineMath math="(v, e)" /> を数える。<InlineMath math="v" /> ごとに数えると左辺になり、各辺はちょうど2つの頂点を含むので、<InlineMath math="e" /> ごとに数えると <InlineMath math="2|E|" /> になる。左辺が偶数なので、奇数の項の個数は偶数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ラムゼーの定理の証明を、ラムゼー数の言葉で書き直すと、次の定理の前半になります。後半は、握手補題を使った改良です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (ラムゼー数の漸化的上界)">
                <p><InlineMath math="s, t \ge 2" /> に対して、次が成り立つ。</p>
                <BlockMath math="R(s, t) \le R(s-1, t) + R(s, t-1)" />
                <p>さらに、<InlineMath math="R(s-1, t)" /> と <InlineMath math="R(s, t-1)" /> がともに偶数なら、等号は成り立たない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = R(s-1, t)" />、<InlineMath math="b = R(s, t-1)" /> とする。<InlineMath math="K_N" /> の塗り分けで、ある頂点 <InlineMath math="v" /> の赤い辺が <InlineMath math="a" /> 本以上なら、Theorem 5.1-2 の証明と同じく、赤い隣の中の赤い <InlineMath math="K_{s-1}" /> に <InlineMath math="v" /> を加えるか、青い <InlineMath math="K_t" /> を見つけられる。<InlineMath math="v" /> の青い辺が <InlineMath math="b" /> 本以上でも同様である。</p>
                <p className="mt-2"><InlineMath math="N = a + b" /> なら、各頂点の次数 <InlineMath math="a + b - 1" /> より、赤い辺が <InlineMath math="a" /> 本以上か青い辺が <InlineMath math="b" /> 本以上なので、前半を得る。</p>
                <p className="mt-2"><InlineMath math="a, b" /> がともに偶数で <InlineMath math="N = a + b - 1" /> とする。どの頂点でも赤い辺が <InlineMath math="a - 1" /> 本以下、青い辺が <InlineMath math="b - 1" /> 本以下だと仮定する。次数は <InlineMath math="a + b - 2" /> なので、どの頂点もちょうど <InlineMath math="a - 1" /> 本の赤い辺をもつ。赤い辺だけからなるグラフでは、<InlineMath math="a + b - 1" /> 個（奇数個）の頂点の次数がすべて奇数 <InlineMath math="a - 1" /> になり、握手補題に反する。よってある頂点で赤い辺が <InlineMath math="a" /> 本以上か青い辺が <InlineMath math="b" /> 本以上で、赤い <InlineMath math="K_s" /> か青い <InlineMath math="K_t" /> がある。したがって <InlineMath math="R(s, t) \le a + b - 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">漸化式の形がパスカルの三角形と同じなので、二項係数で上から押さえられます。</p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (二項係数による上界)">
                <p>すべての正の整数 <InlineMath math="s, t" /> に対して、次が成り立つ。</p>
                <BlockMath math="R(s, t) \le \binom{s + t - 2}{s - 1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s + t" /> についての帰納法で示す。<InlineMath math="s = 1" /> のとき右辺は <InlineMath math="\binom{t-1}{0} = 1" />、<InlineMath math="t = 1" /> のとき右辺は <InlineMath math="\binom{s-1}{s-1} = 1" /> で、どちらも <InlineMath math="R = 1" /> と一致する。<InlineMath math="s, t \ge 2" /> のときは、Theorem 5.2-1、帰納法の仮定、パスカルの漸化式より次を得る。</p>
                <BlockMath math="\begin{aligned} R(s, t) &\le \binom{s + t - 3}{s - 2} + \binom{s + t - 3}{s - 1} \\ &= \binom{s + t - 2}{s - 1} \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">漸化的な上界と二項係数による上界を、小さなラムゼー数で比べてみます。</p>

            <ContentBox type="example" title="Example 5.2-2 (上界の計算)">
                <p>Theorem 5.2-1 と Example 5.2-1 より、次の上界を得る。</p>
                <BlockMath math="\begin{aligned} R(3, 3) &\le R(2, 3) + R(3, 2) = 3 + 3 = 6, \\ R(3, 4) &\le R(2, 4) + R(3, 3) = 4 + 6 = 10 \end{aligned}" />
                <p><InlineMath math="R(2,4) = 4" /> と <InlineMath math="R(3,3) = 6" /> はともに偶数なので、等号は成り立たず、<InlineMath math="R(3, 4) \le 9" /> である。さらに <InlineMath math="R(4, 4) \le R(3, 4) + R(4, 3) \le 18" /> である。二項係数の上界はそれぞれ <InlineMath math="6, 10, 20" /> で、漸化式を直接使うほうがよい評価になる。</p>
            </ContentBox>

            <p className="leading-relaxed">上界 <InlineMath math="R(3,4) \le 9" /> が最良であることを示すには、赤い三角形も青い <InlineMath math="K_4" /> もない <InlineMath math="K_8" /> の塗り分けを作ればよいのです。頂点を円周上に並べ、2頂点の距離で色を決める塗り分けを使います。</p>

            <ContentBox type="example" title={<span>Example 5.2-3 (<InlineMath math="R(3, 4) = 9" />)</span>}>
                <p><InlineMath math="K_8" /> の頂点を <InlineMath math="0, 1, \ldots, 7" /> とし、辺 <InlineMath math="ij" /> を、<InlineMath math="j - i" /> を <InlineMath math="8" /> で割った余りが <InlineMath math="1, 4, 7" /> なら赤、<InlineMath math="2, 3, 5, 6" /> なら青で塗る。円周上で隣り合う頂点と、真向かいの頂点が赤で結ばれる。</p>
                <p className="mt-2">赤い三角形 <InlineMath math="\{x, y, z\}" />（<InlineMath math="x < y < z" />）があるとすると、<InlineMath math="d_1 = y - x" /> と <InlineMath math="d_2 = z - y" /> と <InlineMath math="d_1 + d_2" /> の余りがすべて <InlineMath math="\{1, 4, 7\}" /> に入る。ところが <InlineMath math="d_1, d_2" /> の余りを <InlineMath math="\{1, 4, 7\}" /> から選ぶと、和の余りは <InlineMath math="2, 5, 0, 0, 3, 6" /> のどれかで、<InlineMath math="\{1, 4, 7\}" /> に入らない。</p>
                <p className="mt-2">青い <InlineMath math="K_4" /> があるとする。塗り分けは頂点を1つずつずらしても変わらないので、頂点 <InlineMath math="0" /> を含むとしてよい。残りの3頂点は <InlineMath math="0" /> と青で結ばれるので <InlineMath math="\{2, 3, 5, 6\}" /> から選ばれ、互いに青で結ばれる。しかし、この4頂点の間の青い辺は <InlineMath math="25, 35, 36" /> の3本だけで、互いに青で結ばれた3頂点はない。よって <InlineMath math="R(3, 4) > 8" /> で、<InlineMath math="R(3, 4) = 9" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>Example 5.2-3 の <InlineMath math="K_8" /> の塗り分けの赤い辺（隣どうしと真向かい）。描いていない辺はすべて青で、赤い三角形も青い <InlineMath math="K_4" /> もない</>}>
                <Fig5_2_1 />
            </Figure>

            <p className="leading-relaxed">図では赤い辺だけを描きました。赤い辺は12本で、各頂点の赤い次数は3です。青い辺は残りの16本で、各頂点の青い次数は4です。ここで使ったような、頂点の差だけで色が決まる塗り分けは、ラムゼー数の下界を作るときによく使われます。</p>

            <ContentBox type="remark" title="知られているラムゼー数">
                <p>正確な値が知られているラムゼー数はわずかです。<InlineMath math="s, t \ge 3" /> では、<InlineMath math="R(3,3) = 6" />、<InlineMath math="R(3,4) = 9" />、<InlineMath math="R(3,5) = 14" />、<InlineMath math="R(4,4) = 18" />、<InlineMath math="R(4,5) = 25" /> などが知られています。<InlineMath math="R(5,5)" /> は、2024年の時点で <InlineMath math="43" /> 以上 <InlineMath math="46" /> 以下とわかっているだけです。エルデシュは、「宇宙人が <InlineMath math="R(5,5)" /> を教えないと地球を滅ぼすと言ったら、全人類の力とコンピュータで計算すべきだ。<InlineMath math="R(6,6)" /> なら、宇宙人を攻撃すべきだ」と述べたといわれます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ラムゼー数を定義し、漸化的な上界と二項係数による上界を示しました。握手補題による改良と具体的な塗り分けを組み合わせて、<InlineMath math="R(3,4) = 9" /> を決定しました。次の節では、逆向きの評価、すなわちラムゼー数の下界を、塗り分けの個数を数えることで求めます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ラムゼー数 <InlineMath math="R(s,t)" /> は、どの塗り分けにも赤い <InlineMath math="K_s" /> か青い <InlineMath math="K_t" /> がある最小の <InlineMath math="N" /> である</li>
                    <li><InlineMath math="R(s,t) \le R(s-1,t) + R(s,t-1)" /> で、右辺の2項がともに偶数なら等号は成り立たない</li>
                    <li>二項係数による上界 <InlineMath math="R(s,t) \le \binom{s+t-2}{s-1}" /> が成り立つ</li>
                    <li>8頂点の巡回的な塗り分けと上界から、<InlineMath math="R(3,4) = 9" /> である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
