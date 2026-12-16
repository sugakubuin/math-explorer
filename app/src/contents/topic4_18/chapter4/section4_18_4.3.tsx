import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41813 } from '../figures/Figures';

export default function MartingaleBasics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">公平な賭けを続けると、次の回の後の所持金の平均は、今の所持金に等しくなります。過去の結果がどうであっても、この性質は変わりません。このような列をマルチンゲールと呼びます。</p>

            <p className="leading-relaxed">独立な平均 <InlineMath math="0" /> の変数の和はその例ですが、マルチンゲールでは次の増分が過去に依存してもかまいません。それでも、多くの不等式が独立な和と同じ形で成り立ちます。この節では、離散時間の場合の定義と、2つの基本定理を準備します。条件付き期待値の性質が主な道具です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と例</h2>

            <p className="leading-relaxed">時刻とともに増えていく情報を、<InlineMath math="\sigma" />-加法族の増大列で表します。<InlineMath math="\mathcal{F}_0 \subset \mathcal{F}_1 \subset \cdots" /> を<b>フィルトレーション</b>（filtration）といい、各 <InlineMath math="M_n" /> が <InlineMath math="\mathcal{F}_n" />-可測な列を適合列といいます。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (マルチンゲール)">
                <p>可積分な適合列 <InlineMath math="(M_n)_{n \geq 0}" /> が、すべての <InlineMath math="n" /> で次を満たすとき、<b>マルチンゲール</b>（martingale）であるという。</p>
                <BlockMath math="E[M_{n+1} \mid \mathcal{F}_n] = M_n" />
                <p className="mt-2">等号を <InlineMath math="\geq" /> にしたものを<b>劣マルチンゲール</b>（submartingale）、<InlineMath math="\leq" /> にしたものを<b>優マルチンゲール</b>（supermartingale）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (ランダムウォークと情報の更新)">
                <p>独立で平均 <InlineMath math="0" /> の <InlineMath math="\xi_i" /> の和 <InlineMath math="M_n = \xi_1 + \cdots + \xi_n" /> は、<InlineMath math="\mathcal{F}_n = \sigma(\xi_1, \ldots, \xi_n)" /> についてマルチンゲールである。<InlineMath math="E[M_{n+1} \mid \mathcal{F}_n] = M_n + E\xi_{n+1}" /> だからである。また可積分な <InlineMath math="X" /> に対する <InlineMath math="M_n = E[X \mid \mathcal{F}_n]" /> は、タワー性よりマルチンゲールである。</p>
            </ContentBox>

            <p className="leading-relaxed">2つめの例は、情報が増えるたびに予測を更新する列で、ドゥーブのマルチンゲールと呼ばれます。次の節の不等式で主役になります。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (凸関数との合成)">
                <p><InlineMath math="(M_n)" /> がマルチンゲールで、<InlineMath math="h" /> が凸関数、<InlineMath math="h(M_n)" /> が可積分ならば、<InlineMath math="(h(M_n))" /> は劣マルチンゲールである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>凸関数は、可算個の1次関数 <InlineMath math="a_k x + b_k" /> の上限に等しい。条件付き期待値の線形性と単調性より、ほとんど確実に</p>
                <BlockMath math="E[h(M_{n+1}) \mid \mathcal{F}_n] \geq a_k M_n + b_k" />
                <p className="mt-2">である。<InlineMath math="k" /> は可算個なので上限をとれて、右辺は <InlineMath math="h(M_n)" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題を使うと、ランダムウォークから新しい劣マルチンゲールが作れます。</p>

            <ContentBox type="example" title="Example 4.3-2 (2乗の列)">
                <p><InlineMath math="\xi_i = \pm 1" /> を等確率でとる和 <InlineMath math="M_n" /> について、<InlineMath math="M_n^2" /> は劣マルチンゲールである。実際 <InlineMath math="E[M_{n+1}^2 \mid \mathcal{F}_n] = M_n^2 + 1" /> となる。これより <InlineMath math="M_n^2 - n" /> はマルチンゲールである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">任意抽出定理</h2>

            <p className="leading-relaxed">賭けをやめる時刻を、その時点までの情報だけで決めるとします。どんな決め方をしても、平均の所持金は増やせないというのが任意抽出定理です。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (停止時刻)">
                <p><InlineMath math="\{ 0, 1, 2, \ldots \} \cup \{ \infty \}" /> に値をとる <InlineMath math="\tau" /> が、すべての <InlineMath math="n" /> で <InlineMath math="\{ \tau = n \} \in \mathcal{F}_n" /> を満たすとき、<b>停止時刻</b>（stopping time）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (初めての到達)">
                <p><InlineMath math="\tau = \inf\{ n : M_n \geq a \}" /> は停止時刻である。<InlineMath math="\{ \tau = n \}" /> は <InlineMath math="M_0, \ldots, M_n" /> で決まるからである。一方、時刻 <InlineMath math="10" /> までで <InlineMath math="M_n" /> が最大になる時刻は、後の値を見ないと決まらないので停止時刻でない。</p>
            </ContentBox>

            <p className="leading-relaxed">ここからが本題です。停止時刻で止めても、公平さが失われないことを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (任意抽出定理)">
                <p><InlineMath math="(M_n)" /> をマルチンゲール、<InlineMath math="\tau \leq N" /> を有界な停止時刻とすると、次が成り立つ。</p>
                <BlockMath math="E[M_{\tau}] = E[M_0]" />
                <p className="mt-2">劣マルチンゲールの場合は <InlineMath math="E[M_0] \leq E[M_{\tau}] \leq E[M_N]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle M_{\tau} = M_0 + \sum_{k=1}^N 1_{\{\tau \geq k\}} (M_k - M_{k-1})" /> と書ける。<InlineMath math="\{ \tau \geq k \}" /> は <InlineMath math="\{ \tau \leq k-1 \}" /> の補集合だから <InlineMath math="\mathcal{F}_{k-1}" /> に属する。取り出し性より、各項の期待値は <InlineMath math="E[1_{\{\tau \geq k\}} E[M_k - M_{k-1} \mid \mathcal{F}_{k-1}]]" /> であり、マルチンゲールでは <InlineMath math="0" />、劣マルチンゲールでは <InlineMath math="0" /> 以上である。</p>
                <p className="mt-2">劣マルチンゲールの残りの不等式は、<InlineMath math="\displaystyle M_N - M_{\tau} = \sum_k 1_{\{\tau < k\}} (M_k - M_{k-1})" /> に同じ議論を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>ランダムウォークの道を、上下の境界に初めて達した時刻で止める。</>}>
                <Fig41813 />
            </Figure>

            <ContentBox type="example" title="Example 4.3-4 (破産の確率)">
                <p><InlineMath math="M_n" /> を原点から出る対称ランダムウォークとし、<InlineMath math="\tau" /> を <InlineMath math="a" /> か <InlineMath math="-b" /> に初めて達する時刻とする（<InlineMath math="a, b" /> は正の整数）。<InlineMath math="\tau < \infty" /> a.s. である。<InlineMath math="\tau \wedge n" /> に定理を使い、<InlineMath math="n \to \infty" /> で有界収束定理を使うと <InlineMath math="E[M_{\tau}] = 0" /> となる。よって <InlineMath math="a" /> に達する確率は <InlineMath math="b/(a+b)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ドゥーブの最大不等式</h2>

            <p className="leading-relaxed">マルコフの不等式は1つの時刻の値を抑えます。劣マルチンゲールでは、同じ右辺で、それまでの最大値を抑えられます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ドゥーブの最大不等式)">
                <p><InlineMath math="(M_n)" /> を非負の劣マルチンゲール、<InlineMath math="x > 0" /> とすると、次が成り立つ。</p>
                <BlockMath math="x \, P\Big( \max_{k \leq n} M_k \geq x \Big) \leq E[M_n]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau = \inf\{ k : M_k \geq x \} \wedge n" /> は有界な停止時刻である。<InlineMath math="\displaystyle A = \{ \max_{k \leq n} M_k \geq x \}" /> の上では <InlineMath math="M_{\tau} \geq x" />、<InlineMath math="A" /> の外では <InlineMath math="\tau = n" /> で <InlineMath math="M_{\tau} = M_n" /> である。Theorem 4.3-1 より</p>
                <BlockMath math="x P(A) + E[M_n ; A^c] \leq E[M_{\tau}] \leq E[M_n]" />
                <p className="mt-2">となる。<InlineMath math="E[M_n ; A^c] \geq 0" /> だから結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最大不等式を指数関数と組み合わせると、チェルノフの方法が途中の最大値にも使えます。</p>

            <ContentBox type="example" title="Example 4.3-5 (最大値の指数型の評価)">
                <p><InlineMath math="M_n" /> を <InlineMath math="\pm 1" /> の対称ランダムウォークとする。<InlineMath math="e^{\lambda M_n}" /> は非負の劣マルチンゲールだから、<InlineMath math="x>0" /> で <InlineMath math="\displaystyle P(\max_{k \leq n} M_k \geq x) \leq e^{-\lambda x} (\cosh \lambda)^n" /> である。<InlineMath math="\cosh \lambda \leq e^{\lambda^2/2}" /> と <InlineMath math="\lambda = x/n" /> より、右辺は <InlineMath math="e^{-x^2/(2n)}" /> 以下になる。最終時刻の値と同じ上界が、最大値でも成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の仮定の意味を、有名な例で確かめます。</p>

            <ContentBox type="remark" title="可積分性と有界性の仮定">
                <p>任意抽出定理では停止時刻の有界性が大切です。対称ランダムウォークを初めて <InlineMath math="1" /> に達する時刻で止めると、時刻は有限ですが <InlineMath math="M_{\tau} = 1" /> となり、期待値は <InlineMath math="0" /> になりません。負けるたびに賭け金を倍にする必勝法が成り立たないのは、無限の資金と時間が必要だからです。</p>
            </ContentBox>

            <p className="leading-relaxed">マルチンゲールの理論には、収束定理や連続時間の場合など、多くの続きがあります。ここでは、集中不等式に必要な部分だけを準備しました。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マルチンゲールは、次の値の条件付き期待値が現在の値に等しい列である。</li>
                    <li>有界な停止時刻で止めても、期待値は変わらない。</li>
                    <li>非負の劣マルチンゲールの最大値は、最後の期待値で抑えられる。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">マルチンゲールの増分が有界ならば、独立な和と同じ指数型の集中が成り立ちます。次の節でこれを証明し、多変数の関数に応用します。</p>
        </section>
    );
}
