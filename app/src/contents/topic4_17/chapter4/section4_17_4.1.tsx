import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41712 } from '../figures/Figures';

export default function HittingProbabilities() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の章では、何度も戻ってくる連鎖の長時間の平均を調べました。この章の主役は、いつかある場所に到達して、そこで物語が終わる連鎖です。賭けで破産する、家系が途絶える、ゲームがゴールに着く、といった現象がこれにあたります。</p>

            <p className="leading-relaxed">知りたい量は2つです。目的の場所に到達する確率と、到達するまでにかかる平均の時間です。どちらも、最初の1回の移動で場合分けすると、状態の間の連立1次方程式になります。ただし、状態が無限にあると方程式の解は1つとは限りません。正しい解を選ぶ条件を、この節で定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">吸収確率</h2>

            <p className="leading-relaxed">対象となる量を定義します。<InlineMath math="H_A = \inf \lbrace n \geq 0 \mid X_n \in A \rbrace" /> は、§1.4 の到達時刻です。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (吸収確率と平均到達時間)">
                <p><InlineMath math="A \subset S" /> に対して</p>
                <BlockMath math="h_A(x) = \mathbb{P}_x(H_A < \infty)" />
                <p className="mt-2">を <InlineMath math="x" /> からの<b>到達確率</b>という。<InlineMath math="A" /> が閉じた類のときは<b>吸収確率</b>（absorption probability）という。また <InlineMath math="k_A(x) = \mathbb{E}_x[H_A]" /> を<b>平均到達時間</b>（mean hitting time）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (4状態の連鎖)">
                <p>状態 <InlineMath math="0, 1, 2, 3" /> で、<InlineMath math="0" /> と <InlineMath math="3" /> は吸収状態とし、<InlineMath math="1, 2" /> からは左右に確率 <InlineMath math="1/2" /> ずつ移る。<InlineMath math="A = \lbrace 3 \rbrace" /> とすると <InlineMath math="h_A(0) = 0" />、<InlineMath math="h_A(3) = 1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>両端が吸収状態の4状態の連鎖。添えた数は、状態3に吸収される確率である。</>}>
                <Fig41712 />
            </Figure>

            <p className="leading-relaxed">内側の状態の値は、1歩先の値の平均になります。これを一般に述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (到達確率の方程式)">
                <p><InlineMath math="h_A" /> は次を満たす非負の関数の中で最小である。<InlineMath math="x \in A" /> で <InlineMath math="h(x) = 1" /> であり、<InlineMath math="x \notin A" /> で</p>
                <BlockMath math="h(x) = \sum_{y \in S} p(x,y) h(y)" />
                <p className="mt-2">となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \notin A" /> なら、到達には少なくとも1歩かかる。マルコフ性より、1歩目の行き先 <InlineMath math="y" /> からの到達確率を平均すれば <InlineMath math="h_A(x)" /> になるので、<InlineMath math="h_A" /> は方程式を満たす。</p>
                <p className="mt-2"><InlineMath math="g" /> を非負の解とする。<InlineMath math="x \notin A" /> で右辺の <InlineMath math="A" /> の項を分け、残りの <InlineMath math="g(y)" /> に同じ式を繰り返し代入すると</p>
                <BlockMath math="g(x) \geq \mathbb{P}_x(H_A \leq n)" />
                <p className="mt-2">を得る。<InlineMath math="n \to \infty" /> で <InlineMath math="g(x) \geq h_A(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最小という条件が必要な理由は、次の例で分かります。まず有限の場合を解きます。</p>

            <ContentBox type="example" title="Example 4.1-2 (4状態の吸収確率)">
                <p>上の連鎖では <InlineMath math="h(1) = h(2)/2" />、<InlineMath math="h(2) = (h(1) + 1)/2" /> である。解いて <InlineMath math="h(1) = 1/3" />、<InlineMath math="h(2) = 2/3" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">次は、解が無数にある無限状態の例です。</p>

            <ContentBox type="example" title="Example 4.1-3 (最小性が必要な例)">
                <p>整数上で右へ確率 <InlineMath math="p > 1/2" /> で動く歩みで、<InlineMath math="A = \lbrace 0 \rbrace" /> とする。<InlineMath math="x > 0" /> の解は <InlineMath math="h(x) = c + (1-c) r^x" />（<InlineMath math="r = (1-p)/p < 1" />）である。非負で最小のものは <InlineMath math="c = 0" /> だから <InlineMath math="h(x) = r^x" /> である。<InlineMath math="h = 1" /> も解だが、正しくない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平均到達時間</h2>

            <p className="leading-relaxed">到達時間の期待値も、同じ方法で特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (平均到達時間の方程式)">
                <p><InlineMath math="k_A" /> は次を満たす非負（<InlineMath math="\infty" /> を許す）の関数の中で最小である。<InlineMath math="x \in A" /> で <InlineMath math="k(x) = 0" /> であり、<InlineMath math="x \notin A" /> で</p>
                <BlockMath math="k(x) = 1 + \sum_{y \in S} p(x,y) k(y)" />
                <p className="mt-2">となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \notin A" /> では、1歩進んでから残りの時間がかかるので、マルコフ性より <InlineMath math="k_A" /> は方程式を満たす。<InlineMath math="g" /> を非負の解とする。繰り返し代入すると</p>
                <BlockMath math="g(x) \geq \sum_{m=0}^{n-1} \mathbb{P}_x(H_A > m)" />
                <p className="mt-2">を得る。右辺は <InlineMath math="n \to \infty" /> で <InlineMath math="\mathbb{E}_x[H_A]" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">4状態の連鎖で、吸収されるまでの時間を求めます。</p>

            <ContentBox type="example" title="Example 4.1-4 (吸収までの時間)">
                <p><InlineMath math="A = \lbrace 0, 3 \rbrace" /> とすると <InlineMath math="k(1) = 1 + k(2)/2" />、<InlineMath math="k(2) = 1 + k(1)/2" /> である。対称性より <InlineMath math="k(1) = k(2) = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">有限状態では、行列を使って一度に解けます。<InlineMath math="A" /> の外の状態どうしの遷移確率を並べた行列を <InlineMath math="Q" /> とします。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (有限状態の解の一意性)">
                <p><InlineMath math="S" /> が有限で、どの <InlineMath math="x \notin A" /> からも <InlineMath math="A" /> に到達できるとする。このとき <InlineMath math="I - Q" /> は可逆で、上の2つの方程式の解はそれぞれただ一つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ある <InlineMath math="N" /> と <InlineMath math="\varepsilon > 0" /> があって、すべての <InlineMath math="x \notin A" /> で <InlineMath math="\mathbb{P}_x(H_A \leq N) \geq \varepsilon" /> である。よって <InlineMath math="Q^{kN}" /> の各行の和は <InlineMath math="(1 - \varepsilon)^k" /> 以下で、<InlineMath math="Q^n \to 0" /> となる。<InlineMath math="(I - Q) v = 0" /> なら <InlineMath math="v = Q^n v \to 0" /> だから、<InlineMath math="I - Q" /> は可逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">可逆性が分かると、解は逆行列で表せます。<InlineMath math="I - Q" /> の逆行列は、基本行列と呼ばれます。</p>

            <ContentBox type="example" title="Example 4.1-5 (基本行列の成分)">
                <p>4状態の連鎖では、<InlineMath math="(I-Q)^{-1}" /> は対角成分が <InlineMath math="4/3" />、他が <InlineMath math="2/3" /> である。<InlineMath math="(x,y)" /> 成分は、<InlineMath math="x" /> から出発して吸収までに <InlineMath math="y" /> を訪れる平均回数で、行の和 <InlineMath math="2" /> が平均到達時間になる。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの量は、同じ行列から計算できます。次の節では、この方法で賭けの問題を完全に解きます。</p>

            <ContentBox type="remark" title="すごろくの解析">
                <p>はしごと蛇のあるすごろくは、マスを状態、ゴールを吸収状態とするマルコフ連鎖です。ゴールまでの平均の手数は、この節の連立方程式を解けば求まります。はしごの配置を変えると、手数がどう変わるかも計算できます。</p>
            </ContentBox>

            <p className="leading-relaxed">第4章の残りの節は、すべてこの2つの方程式の応用です。方程式を立てるときは、どの状態で値が定まるか（境界条件）と、1歩先をどう平均するかを確認します。状態が無限の場合には、解のうち非負で最小のものを選ぶことを忘れないでください。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>到達確率は、方程式の最小非負解である（Theorem 4.1-1）。</li>
                    <li>平均到達時間は、定数項1をもつ方程式の最小非負解である。</li>
                    <li>有限状態で吸収先に到達可能なら、解は一意で、<InlineMath math="(I-Q)^{-1}" /> で表せる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
