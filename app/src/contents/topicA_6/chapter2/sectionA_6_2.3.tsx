import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParityCheckMatrixAndSyndrome() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">生成行列は、符号語を「作る」ための道具でした。受信した語が、符号語かどうかを調べたいときには、符号を連立 1 次方程式の解空間として表す方が便利です。線形空間は、基底で表すことも、方程式で表すこともできる、という線形代数の 2 つの見方に対応します。方程式の係数を並べた行列を、検査行列とよびます。</p>

            <p className="leading-relaxed">この節では、まず検査行列を定め、系統的な生成行列から検査行列を、すぐに書き下せることを示します。次に、符号の最小距離が、検査行列の列の一次従属性で決まることを示します。これは、検査行列の列を、どう選べば、よい符号ができるかを考える手がかりになり、§2.5 のハミング符号、第 4〜6 章の巡回符号、BCH 符号、リード＝ソロモン符号の設計の出発点です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">検査行列</h2>

            <p className="leading-relaxed">線形符号 <InlineMath math="C" /> は <InlineMath math="n" /> 次元空間の <InlineMath math="k" /> 次元部分空間なので、<InlineMath math="n - k" /> 個の一次独立な方程式で定義されます。方程式の係数を並べて、検査行列をつくります。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (検査行列)">
                <p><InlineMath math="[n, k]_q" /> 線形符号 <InlineMath math="C" /> に対して、階数が <InlineMath math="n - k" /> の <InlineMath math="(n - k) \times n" /> 行列 <InlineMath math="H" /> が、次を満たすとき、<InlineMath math="H" /> を <InlineMath math="C" /> の<b>検査行列（parity-check matrix）</b>という。</p>
                <BlockMath math="C = \{ x \in \mathbb{F}_q^n : H x^T = 0 \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (検査行列の例)">
                <p>(1) 3 回繰り返し符号 <InlineMath math="\{000, 111\}" /> は、<InlineMath math="x_1 + x_2 = 0" />、<InlineMath math="x_2 + x_3 = 0" /> を満たす語の全体なので、検査行列は次のものがとれる。</p>
                <BlockMath math="H = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}" />
                <p className="mt-2">(2) 長さ 3 の偶数重み符号は、<InlineMath math="x_1 + x_2 + x_3 = 0" /> で定義されるので、検査行列は <InlineMath math="H = (1\ 1\ 1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">系統的な生成行列がわかっていれば、検査行列は、<InlineMath math="P" /> を転置して、符号を反転し、単位行列を並べるだけで得られます。2 元では、符号の反転は不要です。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (系統的符号の検査行列)">
                <p>生成行列が <InlineMath math="G = [I_k \mid P]" /> の線形符号 <InlineMath math="C" /> の検査行列は、次の <InlineMath math="H" /> である。</p>
                <BlockMath math="H = [\, -P^T \mid I_{n-k} \,]" />
                <p>特に <InlineMath math="G H^T = 0" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積を、ブロックごとに計算する。</p>
                <BlockMath math="G H^T = [\, I_k \mid P \,] \begin{pmatrix} -P \\ I_{n-k} \end{pmatrix} = -P + P = 0" />
                <p>したがって、<InlineMath math="G" /> の各行 <InlineMath math="g" /> は <InlineMath math="H g^T = 0" /> を満たす。<InlineMath math="C" /> は <InlineMath math="G" /> の行で張られるので、<InlineMath math="C \subseteq \{x : H x^T = 0\}" /> である。</p>
                <p className="mt-2"><InlineMath math="H" /> は <InlineMath math="I_{n-k}" /> を含むので階数が <InlineMath math="n - k" /> であり、解空間の次元は <InlineMath math="n - (n - k) = k" /> である。<InlineMath math="C" /> の次元も <InlineMath math="k" /> なので、両者は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 2.2-3 の <InlineMath math="[7, 4]" /> 符号で、検査行列を実際に求めて、符号語が方程式を満たすことを確かめましょう。</p>

            <ContentBox type="example" title="Example 2.3-2 (Example 2.2-3 の符号の検査行列)">
                <p>2 元なので <InlineMath math="-P^T = P^T" /> であり、検査行列は次のとおりである。</p>
                <BlockMath math="H = \begin{pmatrix} 1 & 1 & 0 & 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 1 & 0 & 0 & 1 \end{pmatrix}" />
                <p>符号語 <InlineMath math="x = 1011010" /> について、<InlineMath math="H x^T" /> の各成分を計算する。第 1 行は 1、2、4、5 番目の成分が 1 で、<InlineMath math="x" /> のその位置の成分は <InlineMath math="1, 0, 1, 0" /> なので、和は <InlineMath math="0" /> である。第 2 行は 1、3、4、6 番目が 1 で、<InlineMath math="x" /> の成分は <InlineMath math="1, 1, 1, 1" /> なので、和は <InlineMath math="0" /> である。第 3 行は 2、3、4、7 番目が 1 で、<InlineMath math="x" /> の成分は <InlineMath math="0, 1, 1, 0" /> なので、和は <InlineMath math="0" /> である。したがって <InlineMath math="H x^T = 0" /> を満たす。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">検査行列と最小距離</h2>

            <p className="leading-relaxed">検査行列 <InlineMath math="H" /> の列を <InlineMath math="h_1, \ldots, h_n" /> とすると、<InlineMath math="Hx^T = x_1 h_1 + \cdots + x_n h_n" /> です。したがって、<InlineMath math="x" /> が符号語であるとは、列 <InlineMath math="h_j" /> を、係数 <InlineMath math="x_j" /> で足した一次結合が <InlineMath math="0" /> になることです。符号語の重みは、一次結合に現れる列の個数です。これで、最小距離が、検査行列の列の一次従属性で決まることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (検査行列と最小距離)">
                <p>検査行列 <InlineMath math="H" /> をもつ線形符号 <InlineMath math="C" /> の最小距離 <InlineMath math="d" /> は、<InlineMath math="H" /> の一次従属な列の組の、最小個数に等しい。同じことだが、任意の正の整数 <InlineMath math="s" /> について、次が成り立つ。</p>
                <BlockMath math="d \ge s + 1 \iff H \text{ のどの } s \text{ 個の列も一次独立}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零でない <InlineMath math="x \in \mathbb{F}_q^n" /> の、零でない成分の位置の集合を <InlineMath math="S" /> とする。<InlineMath math="x" /> が符号語であることは、<InlineMath math="\displaystyle \sum_{j \in S} x_j h_j = 0" /> と同値である。<InlineMath math="x_j \ne 0" />（<InlineMath math="j \in S" />）なので、これは、列の組 <InlineMath math="\{h_j : j \in S\}" /> が、一次従属であることを意味する。逆に、一次従属な列の組 <InlineMath math="\{h_j : j \in S\}" /> があれば、自明でない一次関係の係数から、重み <InlineMath math="\le |S|" /> の零でない符号語が得られる。したがって、零でない符号語の最小重みは、一次従属な列の組の最小個数に等しく、Theorem 2.1-1 により、これが <InlineMath math="d" /> である。</p>
                <p className="mt-2">後半は、「<InlineMath math="d \ge s + 1" /> であることは、一次従属な列の組の最小個数が <InlineMath math="s + 1" /> 以上であること、すなわち、<InlineMath math="s" /> 個以下の列の組が、すべて一次独立であること」という言い換えである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 元の場合に、「どの 2 個の列も一次独立」は、「列が互いに異なる非零ベクトル」と言い換えられます。そのとき、最小距離は 3 以上になります。</p>

            <ContentBox type="example" title="Example 2.3-3 (列から最小距離を読む)">
                <p>2 元の検査行列で、すべての列が零でなく、互いに異なるとする。1 個の列が零でないので、一次従属な 1 個の組はなく、2 個の列は、異なるので一次従属にならない（2 元では、一次従属な 2 個の列は等しい）。したがって <InlineMath math="d \ge 3" /> である。さらに、3 個の列の和が零になる組があれば、一次従属な 3 個の組があるので <InlineMath math="d = 3" /> である。</p>
                <p className="mt-2">Example 2.3-2 の <InlineMath math="H" /> の列は <InlineMath math="110, 101, 011, 111, 100, 010, 001" /> の 7 本で、互いに異なる非零ベクトルである。第 1、2、3 列の和は <InlineMath math="110 + 101 + 011 = 000" /> なので、<InlineMath math="d = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.3-2 を、符号のパラメータの言葉で言い換えておきます。検査行列の列を、どれだけ選べるかが、最小距離を保ったまま符号をどれだけ長くできるかを決めます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (検査行列の列と最小距離)">
                <p>最小距離が <InlineMath math="d" /> の <InlineMath math="[n, k, d]_q" /> 符号の検査行列の列は、<InlineMath math="\mathbb{F}_q^{n-k}" /> の <InlineMath math="n" /> 個のベクトルで、どの <InlineMath math="d - 1" /> 個も一次独立であり、ある <InlineMath math="d" /> 個は一次従属である。逆に、そのような <InlineMath math="n" /> 個のベクトルを列とする階数 <InlineMath math="n - k" /> の行列は、最小距離 <InlineMath math="d" /> の <InlineMath math="[n, k]_q" /> 符号の検査行列である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.3-2 で <InlineMath math="s = d - 1" /> とすると、<InlineMath math="d \ge s + 1" /> から、どの <InlineMath math="d - 1" /> 個も一次独立であることが従う。<InlineMath math="d" /> は一次従属な列の組の最小個数なので、一次従属な <InlineMath math="d" /> 個の組がある。逆の主張も、同じ定理から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">余次元 3 の 2 元符号で、列をいくつまで選べるかを数えてみましょう。</p>

            <ContentBox type="example" title="Example 2.3-4 (余次元 3 の 2 元符号の最大の長さ)">
                <p><InlineMath math="n - k = 3" /> の 2 元符号の検査行列の列は、<InlineMath math="\mathbb{F}_2^3" /> のベクトルである。<InlineMath math="d \ge 3" /> を保つには、列が互いに異なる非零ベクトルでなければならない。非零ベクトルは <InlineMath math="2^3 - 1 = 7" /> 個しかないので、<InlineMath math="n \le 7" /> である。<InlineMath math="n = 7" /> のとき、<InlineMath math="d \ge 3" /> を満たす検査行列は、7 本の非零ベクトルをすべて並べたものである。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="検査行列の列を選ぶという設計の見方">
                <p>Theorem 2.3-2 は、符号の設計問題を、「<InlineMath math="\mathbb{F}_q^{r}" /> のベクトルを、どの <InlineMath math="d - 1" /> 個も一次独立になるように、できるだけたくさん選ぶ」という問題に言い換えます。ここで <InlineMath math="r = n - k" /> です。このように選べるベクトルの個数の下界が、第 3 章のギルバート＝ヴァルシャモフ限界で、上界が、ハミング限界などです。また、第 5、6 章の BCH 符号とリード＝ソロモン符号は、有限体の冪を並べた、うまい検査行列で、一次独立性を保証した符号です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、検査行列を定め、系統的符号の検査行列を求めました。最小距離は、検査行列の列の一次従属性から読み取れます。次の節では、検査行列を使って、受信語から誤りを推定する、シンドローム復号を調べます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>検査行列 <InlineMath math="H" /> は、<InlineMath math="C = \{x : Hx^T = 0\}" /> となる階数 <InlineMath math="n - k" /> の行列である（Definition 2.3-1）。</li>
                    <li><InlineMath math="G = [I_k \mid P]" /> のとき、<InlineMath math="H = [-P^T \mid I_{n-k}]" /> である（Theorem 2.3-1）。</li>
                    <li>最小距離は、<InlineMath math="H" /> の一次従属な列の組の最小個数に等しい（Theorem 2.3-2）。</li>
                    <li>列が互いに異なる非零ベクトルなら、<InlineMath math="d \ge 3" /> である（Example 2.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
