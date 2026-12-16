import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1, Fig1_2_2 } from '../figures/Figures';

export default function BinomialCoefficientIdentities() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">二項係数 <InlineMath math="\binom{n}{k}" /> は、組合せ論でいちばんよく現れる数です。二項係数の間には多くの等式が成り立ちますが、その多くは式変形よりも「同じものを2通りに数える」ことで、短く、意味のわかる形で証明できます。</p>

            <p className="leading-relaxed">この節では、まずパスカルの三角形を作る漸化式と二項定理を示します。次に、2つの集団から人を選ぶ数え方でヴァンデルモンドの恒等式を、最大の元に注目する数え方でホッケースティック恒等式を証明します。後者からは、平方和の公式が計算なしで出てきます。</p>

            <p className="leading-relaxed">ここで示す等式は、第2章で母関数の係数を計算するとき、第3章で包除原理を証明するとき、第5章でラムゼー数を評価するときに、繰り返し使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パスカルの三角形と二項定理</h2>

            <p className="leading-relaxed">最初の2つの性質は、部分集合の補集合と、特定の元を含むかどうかに注目するだけで得られます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (対称性)">
                <p><InlineMath math="0 \le k \le n" /> のとき、次が成り立つ。</p>
                <BlockMath math="\binom{n}{k} = \binom{n}{n-k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[n]" /> の部分集合 <InlineMath math="S" /> に補集合 <InlineMath math="[n] \setminus S" /> を対応させる。補集合の補集合はもとの集合なので、これは全単射であり、<InlineMath math="k" /> 元部分集合を <InlineMath math="n-k" /> 元部分集合に写す。よって両者の個数は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここで <InlineMath math="A \setminus B" /> は、<InlineMath math="A" /> の元のうち <InlineMath math="B" /> に属さないものの集合（差集合）を表します。次の漸化式は、二項係数を小さい <InlineMath math="n" /> から順に計算する方法を与えます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (パスカルの漸化式)">
                <p><InlineMath math="n \ge 1" /> とすべての整数 <InlineMath math="k" /> に対して、次が成り立つ。</p>
                <BlockMath math="\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[n]" /> の <InlineMath math="k" /> 元部分集合を、元 <InlineMath math="n" /> を含むかどうかで分ける。含むものは、残りの <InlineMath math="k-1" /> 個を <InlineMath math="[n-1]" /> から選ぶので <InlineMath math="\binom{n-1}{k-1}" /> 個ある。含まないものは、<InlineMath math="[n-1]" /> の <InlineMath math="k" /> 元部分集合なので <InlineMath math="\binom{n-1}{k}" /> 個ある。和の法則より等式が成り立つ。<InlineMath math="k < 0" /> や <InlineMath math="k > n" /> では両辺とも <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">漸化式をくり返し使うと、二項係数を上の行から順に計算できます。並べて書いたものが、パスカルの三角形です。</p>

            <ContentBox type="example" title="Example 1.2-1 (パスカルの三角形)">
                <p><InlineMath math="\binom{0}{0} = 1" /> から始めて、漸化式で <InlineMath math="n = 6" /> の行まで作ると、各行は次のようになる。各数は、すぐ上の左右2つの数の和である。</p>
                <BlockMath math="\begin{aligned} &1 \\ &1\ \ 1 \\ &1\ \ 2\ \ 1 \\ &1\ \ 3\ \ 3\ \ 1 \\ &1\ \ 4\ \ 6\ \ 4\ \ 1 \\ &1\ \ 5\ \ 10\ \ 10\ \ 5\ \ 1 \\ &1\ \ 6\ \ 15\ \ 20\ \ 15\ \ 6\ \ 1 \end{aligned}" />
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>Example 1.2-1 のパスカルの三角形（<InlineMath math="n = 0" /> から <InlineMath math="6" />）。<InlineMath math="\binom{6}{3} = 20" /> は上の <InlineMath math="10" /> と <InlineMath math="10" /> の和である</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">図の三角形は左右対称で、これは Proposition 1.2-1 の対称性そのものです。二項係数という名前は、次の二項定理で <InlineMath math="(x + y)^n" /> の展開の係数になることに由来します。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (二項定理)">
                <p><InlineMath math="n \ge 0" /> とする。互いに掛け算の順序を交換できる <InlineMath math="x, y" />（数や多項式の変数）に対して、次が成り立つ。</p>
                <BlockMath math="(x + y)^n = \sum_{k=0}^{n}\binom{n}{k}x^k y^{n-k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x+y)^n = (x+y)(x+y)\cdots(x+y)" /> を分配法則で展開すると、<InlineMath math="n" /> 個の各因子から <InlineMath math="x" /> か <InlineMath math="y" /> を1つずつ選んで掛けた <InlineMath math="2^n" /> 個の項の和になる。<InlineMath math="x" /> を選んだ因子の番号の集合が <InlineMath math="S \subset [n]" /> のとき、その項は <InlineMath math="x^{|S|}y^{n-|S|}" /> である。<InlineMath math="|S| = k" /> となる <InlineMath math="S" /> は <InlineMath math="\binom{n}{k}" /> 個あるので、<InlineMath math="x^k y^{n-k}" /> の係数は <InlineMath math="\binom{n}{k}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">二項定理に具体的な値を入れると、二項係数の和についての等式が得られます。</p>

            <ContentBox type="example" title="Example 1.2-2 (二項係数の和と交代和)">
                <p><InlineMath math="x = y = 1" /> とおくと、<InlineMath math="[n]" /> の部分集合が全部で <InlineMath math="2^n" /> 個あることが分かる。</p>
                <BlockMath math="\sum_{k=0}^{n}\binom{n}{k} = 2^n" />
                <p><InlineMath math="n \ge 1" /> で <InlineMath math="x = -1" />、<InlineMath math="y = 1" /> とおくと、Lemma 1.1-1 の等式が再び得られる。<InlineMath math="n = 4" /> では <InlineMath math="1 - 4 + 6 - 4 + 1 = 0" /> である。</p>
                <BlockMath math="\sum_{k=0}^{n}(-1)^k\binom{n}{k} = 0" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヴァンデルモンドの恒等式</h2>

            <p className="leading-relaxed">男性 <InlineMath math="m" /> 人と女性 <InlineMath math="n" /> 人から <InlineMath math="k" /> 人の委員を選ぶ方法を考えます。全体から直接選べば <InlineMath math="\binom{m+n}{k}" /> 通りです。一方、男性が何人入るかで場合を分けて数えることもできます。2つの数え方の結果を等しいとおくと、次の恒等式が得られます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (ヴァンデルモンドの恒等式)">
                <p><InlineMath math="m, n, k \ge 0" /> に対して、次が成り立つ。</p>
                <BlockMath math="\sum_{j=0}^{k}\binom{m}{j}\binom{n}{k-j} = \binom{m+n}{k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>交わらない集合 <InlineMath math="A" />（<InlineMath math="m" /> 元）と <InlineMath math="B" />（<InlineMath math="n" /> 元）の和集合から <InlineMath math="k" /> 元部分集合 <InlineMath math="S" /> を選ぶ方法は、右辺の <InlineMath math="\binom{m+n}{k}" /> 通りである。</p>
                <p className="mt-2">一方、<InlineMath math="S" /> を <InlineMath math="j = |S \cap A|" /> で分類する。<InlineMath math="S" /> は、<InlineMath math="A" /> の <InlineMath math="j" /> 元部分集合 <InlineMath math="S \cap A" /> と、<InlineMath math="B" /> の <InlineMath math="k-j" /> 元部分集合 <InlineMath math="S \cap B" /> の組で決まる。積の法則より、<InlineMath math="j" /> を決めたときの個数は <InlineMath math="\binom{m}{j}\binom{n}{k-j}" /> であり、和の法則より左辺を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この恒等式の名前はフランスの数学者ヴァンデルモンドにちなみますが、同じ等式は14世紀の中国の朱世傑（しゅせいけつ）の著作にも現れます。特別な場合として、二項係数の2乗の和が求まります。</p>

            <ContentBox type="example" title="Example 1.2-3 (二項係数の2乗の和)">
                <p><InlineMath math="m = n" />、<InlineMath math="k = n" /> とし、<InlineMath math="\binom{n}{n-j} = \binom{n}{j}" /> を使うと、次を得る。</p>
                <BlockMath math="\sum_{j=0}^{n}\binom{n}{j}^2 = \binom{2n}{n}" />
                <p><InlineMath math="n = 3" /> では、左辺は <InlineMath math="1 + 9 + 9 + 1 = 20" />、右辺は <InlineMath math="\binom{6}{3} = 20" /> で一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホッケースティック恒等式</h2>

            <p className="leading-relaxed">パスカルの三角形の斜めの列を足すと、その先の1つ下の数になります。三角形の上で、斜めの列と最後の1つがホッケーのスティックの形に並ぶので、この等式はホッケースティック恒等式と呼ばれます。証明では、部分集合を最大の元で分類します。</p>

            <ContentBox type="theorem" title="Theorem 1.2-3 (ホッケースティック恒等式)">
                <p><InlineMath math="0 \le k \le n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\sum_{m=k}^{n}\binom{m}{k} = \binom{n+1}{k+1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺は <InlineMath math="[n+1]" /> の <InlineMath math="(k+1)" /> 元部分集合の個数である。そのような部分集合を、最大の元 <InlineMath math="m + 1" /> で分類する。<InlineMath math="m + 1" /> は <InlineMath math="k + 1" /> 以上 <InlineMath math="n+1" /> 以下なので、<InlineMath math="k \le m \le n" /> である。最大の元が <InlineMath math="m+1" /> の部分集合は、残りの <InlineMath math="k" /> 個を <InlineMath math="[m]" /> から選んで決まるので、<InlineMath math="\binom{m}{k}" /> 個ある。和の法則より左辺を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明では、最大の元で場合分けしただけでした。小さな場合に、両辺を実際に計算して比べてみます。</p>

            <ContentBox type="example" title={<span>Example 1.2-4 (<InlineMath math="k = 2" />, <InlineMath math="n = 5" /> の確認)</span>}>
                <p><InlineMath math="k = 2" />、<InlineMath math="n = 5" /> のとき、左辺と右辺は次のとおりで一致する。</p>
                <BlockMath math="\binom{2}{2} + \binom{3}{2} + \binom{4}{2} + \binom{5}{2} = 1 + 3 + 6 + 10" />
                <BlockMath math="1 + 3 + 6 + 10 = 20 = \binom{6}{3}" />
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<>Example 1.2-4 のホッケースティック。斜めに並ぶ <InlineMath math="1, 3, 6, 10" /> の和が、その右下の <InlineMath math="\binom{6}{3} = 20" /> になる</>}>
                <Fig1_2_2 />
            </Figure>

            <p className="leading-relaxed">図で、和をとる数は斜めの1列に並び、結果はその列の終わりの右下にあります。この等式を使うと、べき乗の和の公式を、多項式を二項係数で書き直すだけで導けます。</p>

            <ContentBox type="example" title="Example 1.2-5 (平方和の公式)">
                <p><InlineMath math="m^2 = m(m-1) + m = 2\binom{m}{2} + \binom{m}{1}" /> なので、Theorem 1.2-3 を <InlineMath math="k = 2" /> と <InlineMath math="k = 1" /> で使うと、次を得る。</p>
                <BlockMath math="\begin{aligned} \sum_{m=1}^{n} m^2 &= 2\binom{n+1}{3} + \binom{n+1}{2} \\ &= \frac{(n+1)n(n-1)}{3} + \frac{(n+1)n}{2} \\ &= \frac{n(n+1)(2n+1)}{6} \end{aligned}" />
                <p><InlineMath math="n = 3" /> では <InlineMath math="1 + 4 + 9 = 14 = \dfrac{3 \cdot 4 \cdot 7}{6}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の等式は、計算ではなく数え方の工夫で証明してきました。その考え方を、最後に振り返っておきます。</p>

            <ContentBox type="remark" title="二重計数という考え方">
                <p>この節の証明は、どれも「1つの集合を2通りに数え、結果を等しいとおく」という形をしていました。この方法を二重計数（double counting）といいます。式変形による証明と比べて、等式がなぜ成り立つのかが見えるのが利点です。二重計数は、第4章のバーンサイドの補題や第5章のラムゼー数の評価でも中心的な役割を果たします。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、パスカルの漸化式と二項定理を示し、ヴァンデルモンドの恒等式とホッケースティック恒等式を二重計数で証明しました。次の節では、2つではなく何種類にも分ける場合を考え、二項係数を多項係数に広げます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二項係数は対称性 <InlineMath math="\binom{n}{k} = \binom{n}{n-k}" /> とパスカルの漸化式をみたす</li>
                    <li>二項定理の係数は、<InlineMath math="x" /> を選ぶ因子の集合の個数である</li>
                    <li>ヴァンデルモンドの恒等式は、2つの集団から選ぶ方法を2通りに数えて得られる</li>
                    <li>ホッケースティック恒等式は、部分集合を最大の元で分類して得られ、べき乗の和の公式を導く</li>
                </ul>
            </ContentBox>
        </section>
    );
}
