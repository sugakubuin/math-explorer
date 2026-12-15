import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WaringProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">すべての自然数は、4個の平方数の和になりました。立方数ではどうでしょうか。ウェアリングは1770年に、すべての自然数は9個の立方数、19個の4乗数の和になり、一般の <InlineMath math="k" /> 乗でも一定の個数で足りると述べました。この節では、この問題の意味と、解析的な解き方の入り口を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ウェアリングの問題とg(k)</h2>

            <p className="leading-relaxed">必要な個数の最小値に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (g(k))">
                <p><InlineMath math="k \geq 2" /> に対し、すべての正の整数が <InlineMath math="s" /> 個の非負整数の <InlineMath math="k" /> 乗の和で表せるような <InlineMath math="s" /> の最小値を <InlineMath math="g(k)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (平方の場合)">
                <p>Theorem 6.3-3 より <InlineMath math="g(2) \leq 4" /> で、<InlineMath math="7" /> は3個の平方の和にならないので <InlineMath math="g(2) = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">下からの評価は、小さい数を1つ調べるだけで得られます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (下界)">
                <p>次の不等式が成り立つ。</p>
                <BlockMath math="g(k) \geq 2^k + \lfloor (3/2)^k \rfloor - 2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q = \lfloor (3/2)^k \rfloor" />、<InlineMath math="n = 2^k q - 1" /> とする。<InlineMath math="n < 3^k" /> だから、使えるのは <InlineMath math="1^k" /> と <InlineMath math="2^k" /> だけである。個数を最小にするには <InlineMath math="2^k" /> を <InlineMath math="q - 1" /> 回使い、残りの <InlineMath math="2^k - 1" /> を <InlineMath math="1" /> で表す。合計は <InlineMath math="2^k + q - 2" /> 個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">下界の証明の考え方は単純です。大きい冪が使えないほど小さい数では、1の冪をたくさん使わざるを得ません。そのような数を、次の冪の手前でうまく選んでいます。立方の場合に、選んだ数を計算します。</p>

            <ContentBox type="example" title="Example 6.4-2 (立方の場合)">
                <p><InlineMath math="k = 3" /> では <InlineMath math="q = 3" />、<InlineMath math="n = 23 = 2 \cdot 8 + 7 \cdot 1" /> で、9個の立方数が必要である。</p>
            </ContentBox>

            <p className="leading-relaxed">下界と同じ個数で足りるかどうかが問題ですが、まず有限であること自体が大きな定理です。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ヒルベルト・ウェアリングの定理)">
                <p>すべての <InlineMath math="k \geq 2" /> に対して、<InlineMath math="g(k)" /> は有限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ヒルベルトの方法の概略を述べる。<InlineMath math="k" /> が偶数の場合、<InlineMath math="(x_1^2 + \cdots + x_5^2)^{k/2}" /> を、有理数の正の係数をもつ1次式の <InlineMath math="k" /> 乗の和で表す恒等式を作る。存在は、多次元の球面上の平均を使う凸性の議論で示す。四平方定理と合わせると、低い次数の場合の有限性から高い次数の有限性が帰納的に導かれる。完全な証明は長いので省く。解析的な別証明が、次の円周法である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ヒルベルトの定理は存在定理であり、得られる個数の上界は非常に大きなものです。最小の値を決定する研究は、その後も続けられました。小さい指数については、次の値が確定しています。</p>

            <ContentBox type="example" title="Example 6.4-3 (知られている値)">
                <p><InlineMath math="g(3) = 9" />、<InlineMath math="g(4) = 19" />、<InlineMath math="g(5) = 37" /> であることが知られていて、いずれも Proposition 6.4-1 の下界に一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円周法への接続</h2>

            <p className="leading-relaxed">表し方の個数を、積分で表すことができます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (表示の個数の積分公式)">
                <p><InlineMath math="P = \lfloor N^{1/k} \rfloor" />、<InlineMath math="\displaystyle S(\alpha) = \sum_{x=0}^{P} e^{2 \pi i \alpha x^k}" /> とする。<InlineMath math="N = x_1^k + \cdots + x_s^k" />（<InlineMath math="x_i \geq 0" />）の解の個数 <InlineMath math="r(N)" /> は、次で与えられる。</p>
                <BlockMath math="r(N) = \int_0^1 S(\alpha)^s e^{-2 \pi i \alpha N} d\alpha" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S(\alpha)^s" /> を展開すると、<InlineMath math="e^{2\pi i \alpha (x_1^k + \cdots + x_s^k)}" /> の和になる。整数 <InlineMath math="M" /> に対して <InlineMath math="\displaystyle \int_0^1 e^{2\pi i \alpha M} d\alpha" /> は <InlineMath math="M = 0" /> のとき <InlineMath math="1" />、他は <InlineMath math="0" /> だから、解の個数だけが残る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この公式は、整数の表し方を数えるという離散的な問題を、周期関数の積分という解析の問題に変えます。指数関数の直交性は、フーリエ級数の係数を取り出す操作と同じものです。小さい場合に、個数を直接数えて意味を確認します。</p>

            <ContentBox type="example" title="Example 6.4-4 (平方2個の場合)">
                <p><InlineMath math="k = 2" />、<InlineMath math="s = 2" />、<InlineMath math="N = 25" /> では、非負整数の解は <InlineMath math="(0,5), (3,4), (4,3), (5,0)" /> だから <InlineMath math="r(25) = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">問題は、この積分がいつも正になることを示すことに帰着しました。分母の小さい有理数の近くでは指数和が大きく、主な寄与を与えます。残りの部分が小さいことを示せば、大きな <InlineMath math="N" /> で <InlineMath math="r(N) > 0" /> が分かります。</p>

            <ContentBox type="remark" title="円周法">
                <p>積分区間を、分母の小さい有理数の近くの主要弧と、残りの劣弧に分ける方法を円周法といいます。ハーディとリトルウッドが発展させ、ヴィノグラードフが改良しました。ゴールドバッハの問題の研究にも使われ、ヘルフゴットは、7以上の奇数は3つの素数の和であることを証明しました。</p>
            </ContentBox>

            <p className="leading-relaxed">大きな整数に限れば、必要な個数は <InlineMath math="g(k)" /> よりずっと少なくなります。すべての十分大きい整数を表せる最小の個数は <InlineMath math="G(k)" /> と書かれ、立方では7以下であることが知られていますが、正確な値は未解決です。小さい例外を除いた振る舞いを調べるには、円周法のような解析的な方法が適しています。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="g(k)" /> は、すべての正の整数を表すのに足りる <InlineMath math="k" /> 乗数の最小個数である。</li>
                    <li><InlineMath math="g(k) \geq 2^k + \lfloor (3/2)^k \rfloor - 2" /> で、すべての <InlineMath math="k" /> で有限である。</li>
                    <li>表し方の個数は、指数和の積分で表される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
