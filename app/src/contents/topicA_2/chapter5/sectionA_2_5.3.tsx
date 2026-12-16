import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RamseyLowerBoundsProbabilistic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の上界 <InlineMath math="R(k, k) \le \binom{2k-2}{k-1}" /> は、<InlineMath math="4^k" /> 程度の大きさです。下界を示すには、単色の <InlineMath math="K_k" /> のない塗り分けを実際に与える必要があります。<InlineMath math="R(3,4) > 8" /> のときのように具体的に作るのは、<InlineMath math="k" /> が大きくなると非常に難しくなります。</p>

            <p className="leading-relaxed">エルデシュは1947年に、塗り分けを1つも具体的に作らずに、存在だけを示す方法を見つけました。「悪い」塗り分けの個数が全体の個数より少なければ、悪くない塗り分けがどこかにあるはずだ、という論法です。この節では、この数え上げによる論法で指数関数的な下界を示し、それを確率と期待値の言葉で言い換えます。この言い換えが、組合せ論の強力な道具である確率論的手法の出発点です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数え上げによる下界</h2>

            <p className="leading-relaxed"><InlineMath math="K_n" /> の辺は <InlineMath math="\binom{n}{2}" /> 本あるので、辺の2色塗り分けは全部で <InlineMath math="2^{\binom{n}{2}}" /> 通りです。そのうち、単色の <InlineMath math="K_k" /> をもつものの個数を上から評価します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (ラムゼー数の下界)">
                <p>正の整数 <InlineMath math="n, k" />（<InlineMath math="k \ge 2" />）が次をみたすならば、<InlineMath math="R(k, k) > n" /> である。</p>
                <BlockMath math="\binom{n}{k}2^{1 - \binom{k}{2}} < 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K_n" /> の頂点の <InlineMath math="k" /> 元部分集合 <InlineMath math="S" /> を1つ固定する。<InlineMath math="S" /> が単色になる塗り分けは、<InlineMath math="S" /> 内の <InlineMath math="\binom{k}{2}" /> 本の辺の色（全部赤か全部青の2通り）と、残りの辺の色を選んで得られるので、次の個数だけある。</p>
                <BlockMath math="2 \cdot 2^{\binom{n}{2} - \binom{k}{2}} = 2^{1 - \binom{k}{2}} \cdot 2^{\binom{n}{2}}" />
                <p><InlineMath math="S" /> は <InlineMath math="\binom{n}{k}" /> 通りあるので、単色の <InlineMath math="K_k" /> をもつ塗り分けの個数は、多くとも <InlineMath math="\binom{n}{k}2^{1 - \binom{k}{2}} \cdot 2^{\binom{n}{2}}" /> である。仮定よりこれは全体の個数 <InlineMath math="2^{\binom{n}{2}}" /> より小さいので、単色の <InlineMath math="K_k" /> をもたない塗り分けが存在する。よって <InlineMath math="R(k, k) > n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">条件をみたす <InlineMath math="n" /> を具体的に選ぶと、ラムゼー数が <InlineMath math="k" /> について指数関数的に増えることがわかります。実数 <InlineMath math="x" /> 以下の最大の整数を <InlineMath math="\lfloor x \rfloor" /> と書き、<b>床関数（ゆかかんすう、floor function）</b>と呼びます。ガウス記号 <InlineMath math="[x]" /> と同じものです。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (指数関数的な下界)">
                <p><InlineMath math="k \ge 3" /> ならば、次が成り立つ。</p>
                <BlockMath math="R(k, k) > 2^{k/2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = \lfloor 2^{k/2} \rfloor" /> とする。<InlineMath math="\binom{n}{k} = n(n-1)\cdots(n-k+1)/k! \le n^k/k!" /> と <InlineMath math="n^k \le 2^{k^2/2}" /> より、次を得る。</p>
                <BlockMath math="\begin{aligned} \binom{n}{k}2^{1 - \binom{k}{2}} &\le \frac{2^{k^2/2}}{k!} \cdot 2^{1 - \frac{k^2}{2} + \frac{k}{2}} \\ &= \frac{2^{1 + k/2}}{k!} \end{aligned}" />
                <p><InlineMath math="k = 3" /> では <InlineMath math="2^{5/2} < 6 = 3!" /> である。<InlineMath math="k" /> を1増やすと、分子は <InlineMath math="\sqrt{2}" /> 倍、分母は <InlineMath math="k + 1 \ge 4" /> 倍になるので、<InlineMath math="k \ge 3" /> で右辺は <InlineMath math="1" /> より小さい。Theorem 5.3-1 より <InlineMath math="R(k, k) > n" /> で、<InlineMath math="R(k,k)" /> は整数なので <InlineMath math="R(k, k) \ge n + 1 > 2^{k/2}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系の評価は大まかなものですが、Theorem 5.3-1 の条件を具体的な数で調べると、もう少し良い値が得られます。</p>

            <ContentBox type="example" title={<span>Example 5.3-1 (<InlineMath math="k = 5" /> の場合)</span>}>
                <p><InlineMath math="k = 5" />、<InlineMath math="n = 11" /> とすると、<InlineMath math="\binom{11}{5} = 462" />、<InlineMath math="\binom{5}{2} = 10" /> より、次のようになる。</p>
                <BlockMath math="\binom{11}{5}2^{1 - 10} = \frac{462}{512} < 1" />
                <p>よって <InlineMath math="R(5, 5) > 11" /> である。<InlineMath math="n = 12" /> では <InlineMath math="\binom{12}{5} = 792 > 512" /> となり、この方法では <InlineMath math="11" /> より良い下界は出ない。</p>
            </ContentBox>

            <p className="leading-relaxed">例の下界 <InlineMath math="11" /> は、実際の値 <InlineMath math="43" /> 以上よりずっと弱いものです。この方法の価値は、小さな <InlineMath math="k" /> での精度ではなく、どんな <InlineMath math="k" /> にも一律に指数関数的な下界を与えることにあります。上界 <InlineMath math="4^k" /> 程度と合わせると、<InlineMath math="R(k,k)" /> はおよそ <InlineMath math="(\sqrt{2})^k" /> と <InlineMath math="4^k" /> の間にあります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率論的手法</h2>

            <p className="leading-relaxed">上の証明は、全塗り分けのうち悪いものの割合が <InlineMath math="1" /> 未満であることを示していました。割合を確率と呼べば、「でたらめに塗ったとき悪くなる確率が <InlineMath math="1" /> 未満」と言い換えられます。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (でたらめな塗り分けと確率・期待値)">
                <p><InlineMath math="K_n" /> の辺の2色塗り分け全体の集合を <InlineMath math="\Omega" /> とする（<InlineMath math="|\Omega| = 2^{\binom{n}{2}}" />）。<InlineMath math="\Omega" /> の部分集合 <InlineMath math="A" /> を <b>事象（event）</b>といい、その <b>確率（probability）</b>を次で定める。</p>
                <BlockMath math="P(A) = \frac{|A|}{|\Omega|}" />
                <p>これは、各辺を独立に確率 <InlineMath math="1/2" /> ずつで赤か青に塗る、<b>でたらめな塗り分け</b>を考えることにあたる。塗り分けごとに実数が決まる関数 <InlineMath math="X \colon \Omega \to \mathbb{R}" /> の <b>期待値（expected value）</b>を、全塗り分けにわたる平均で定める。</p>
                <BlockMath math="E[X] = \frac{1}{|\Omega|}\sum_{\chi \in \Omega}X(\chi)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (三角形が単色になる確率)">
                <p><InlineMath math="n \ge 3" /> とし、<InlineMath math="K_n" /> の決まった三角形 <InlineMath math="\{u, v, w\}" /> が単色になる事象を <InlineMath math="A" /> とする。3辺がすべて赤か、すべて青かの2通りで、残りの辺は自由なので、次のようになる。</p>
                <BlockMath math="P(A) = \frac{2 \cdot 2^{\binom{n}{2} - 3}}{2^{\binom{n}{2}}} = \frac{1}{4}" />
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.3-1 の証明で使った「個数の和で上から押さえる」という評価は、確率の言葉では次の不等式になります。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (和事象の確率)">
                <p>事象 <InlineMath math="A_1, \ldots, A_m" /> に対して、次が成り立つ。</p>
                <BlockMath math="P(A_1 \cup \cdots \cup A_m) \le \sum_{i=1}^{m}P(A_i)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和集合の各元は少なくとも1つの <InlineMath math="A_i" /> に属するので、<InlineMath math="|A_1 \cup \cdots \cup A_m| \le |A_1| + \cdots + |A_m|" /> である。両辺を <InlineMath math="|\Omega|" /> で割ればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この言葉で Theorem 5.3-1 を言い直すと、単色の <InlineMath math="K_k" /> ができる確率は <InlineMath math="\binom{n}{k}2^{1-\binom{k}{2}}" /> 以下で、それが <InlineMath math="1" /> 未満なら、単色の <InlineMath math="K_k" /> のない塗り分けが存在する、となります。さらに期待値を使うと、単色の <InlineMath math="K_k" /> が少ない塗り分けの存在もわかります。平均以下の値をとるものが必ずあるからです。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (期待値による存在証明)">
                <p><InlineMath math="K_n" /> の辺の2色塗り分けで、単色の <InlineMath math="K_k" /> の個数が次の値以下であるものが存在する。</p>
                <BlockMath math="\binom{n}{k}2^{1 - \binom{k}{2}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>塗り分け <InlineMath math="\chi" /> での単色の <InlineMath math="K_k" /> の個数を <InlineMath math="X(\chi)" /> とする。<InlineMath math="k" /> 元部分集合 <InlineMath math="S" /> が単色なら <InlineMath math="1" />、そうでなければ <InlineMath math="0" /> とする関数を <InlineMath math="X_S" /> とすると、<InlineMath math="\displaystyle X = \sum_S X_S" /> である。和の順序を入れ替えると、次を得る。</p>
                <BlockMath math="E[X] = \frac{1}{|\Omega|}\sum_{\chi}\sum_{S}X_S(\chi) = \sum_{S}E[X_S]" />
                <p><InlineMath math="E[X_S]" /> は <InlineMath math="S" /> が単色になる確率で、Theorem 5.3-1 の証明より <InlineMath math="2^{1 - \binom{k}{2}}" /> である。よって <InlineMath math="E[X] = \binom{n}{k}2^{1 - \binom{k}{2}}" /> である。すべての塗り分けで <InlineMath math="X" /> が平均より大きければ、平均も平均より大きくなって矛盾するので、<InlineMath math="X(\chi) \le E[X]" /> となる塗り分け <InlineMath math="\chi" /> が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を、三角形（<InlineMath math="k = 3" />）の場合に当てはめてみます。</p>

            <ContentBox type="example" title={<span>Example 5.3-3 (<InlineMath math="K_6" /> の単色の三角形)</span>}>
                <p><InlineMath math="n = 6" />、<InlineMath math="k = 3" /> とすると、<InlineMath math="\binom{6}{3}2^{1-3} = 20/4 = 5" /> である。よって、単色の三角形が5個以下の <InlineMath math="K_6" /> の塗り分けが存在する。Proposition 5.1-2 より、単色の三角形は2個以上なので、最小値は <InlineMath math="2" /> 以上 <InlineMath math="5" /> 以下である。実際には最小値は <InlineMath math="2" /> で、<InlineMath math="K_6" /> を2つの三角形に分け、三角形の中の辺を赤、間の辺を青にすると、単色の三角形はちょうど2個になる。</p>
            </ContentBox>

            <p className="leading-relaxed">期待値の評価を使うと、Theorem 5.3-1 の条件が成り立たない <InlineMath math="n" /> でも下界が得られます。単色の <InlineMath math="K_k" /> が少ない塗り分けをとり、それを「壊す」ように頂点を取り除くのです。</p>

            <ContentBox type="corollary" title="Corollary 5.3-2 (削除法による下界)">
                <p>正の整数 <InlineMath math="n" /> と <InlineMath math="k \ge 2" /> に対して、次が成り立つ。</p>
                <BlockMath math="R(k, k) > n - \binom{n}{k}2^{1 - \binom{k}{2}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.3-2 の塗り分けをとり、その単色の <InlineMath math="K_k" /> の個数を <InlineMath math="m" /> とする。各単色の <InlineMath math="K_k" /> から頂点を1つずつ選んで取り除くと、取り除く頂点は <InlineMath math="m" /> 個以下で、残った頂点の間に単色の <InlineMath math="K_k" /> はない。残った頂点は <InlineMath math="n - m" /> 個以上あるので、<InlineMath math="R(k, k) > n - m \ge n - \binom{n}{k}2^{1 - \binom{k}{2}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系で <InlineMath math="n" /> をうまく選ぶと、<InlineMath math="k" /> が大きいとき、Corollary 5.3-1 の下界をおよそ <InlineMath math="k" /> 倍に改良できることが知られています。ただし小さな <InlineMath math="k" /> では効果がなく、たとえば <InlineMath math="k = 5" />、<InlineMath math="n = 12" /> では右辺は <InlineMath math="12 - 792/512 \approx 10.45" /> で、Example 5.3-1 の <InlineMath math="R(5,5) > 11" /> より弱い <InlineMath math="R(5,5) \ge 11" /> しか出ません。</p>

            <ContentBox type="remark" title="確率論的手法と具体的な構成">
                <p>でたらめな対象を考え、望む性質をもつ確率が正であることを示して存在を証明する方法を、<b>確率論的手法（probabilistic method）</b>といいます。エルデシュがこの節の論法で始めたこの手法は、組合せ論、計算機科学、整数論などで広く使われています。不思議なことに、<InlineMath math="R(k,k)" /> の指数関数的な下界を与える塗り分けを具体的に構成する方法は、今も知られていません。でたらめに塗ればほとんどすべてが条件をみたすのに、1つを書き下すことができないのです。上界については、2023年にキャンポスらが <InlineMath math="4^k" /> を指数の底ごと改良する結果を発表しました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、塗り分けの総数と悪い塗り分けの個数を比べることで、<InlineMath math="R(k,k) > 2^{k/2}" /> を示しました。これを確率と期待値の言葉で言い換え、削除法による改良も見ました。次の節では、頂点が無限にある場合のラムゼーの定理を証明し、有限の場合との関係を調べます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\binom{n}{k}2^{1-\binom{k}{2}} < 1" /> なら、単色の <InlineMath math="K_k" /> のない塗り分けがあり <InlineMath math="R(k,k) > n" /> である</li>
                    <li>これから <InlineMath math="k \ge 3" /> で <InlineMath math="R(k,k) > 2^{k/2}" /> が従う</li>
                    <li>確率論的手法では、和事象の確率の評価と、平均以下の値をとるものが存在することを使う</li>
                    <li>削除法では、単色の <InlineMath math="K_k" /> から頂点を除いて下界を作る</li>
                </ul>
            </ContentBox>
        </section>
    );
}
