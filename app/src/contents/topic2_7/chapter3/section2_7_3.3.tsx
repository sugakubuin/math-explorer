import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LegendreFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="100!" /> の末尾には <InlineMath math="0" /> が何個並ぶでしょうか。実際に掛け算をしなくても、素因数の個数を数えれば答えられます。本節では、素数の指数を表す関数と、階乗の素因数分解の公式を学びます。以下、<InlineMath math="p" /> は素数とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">p進付値</h2>
            <p className="leading-relaxed">算術の基本定理により、整数に含まれる素数 <InlineMath math="p" /> の個数は一通りに定まります。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (p進付値)">
                <p><InlineMath math="0" /> でない整数 <InlineMath math="n" /> に対し、<InlineMath math="p^k" /> が <InlineMath math="n" /> を割り切る最大の <InlineMath math="k" /> を <InlineMath math="v_p(n)" /> と書き、<InlineMath math="n" /> の<b><InlineMath math="p" /> 進付値（<InlineMath math="p" />-adic valuation、<InlineMath math="p" /> 指数）</b>という。<InlineMath math="\mathrm{ord}_p(n)" /> とも書く。<InlineMath math="v_p(0) = \infty" /> と約束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (指数の読み取り)">
                <p><InlineMath math="360 = 2^3 \cdot 3^2 \cdot 5" /> なので、<InlineMath math="v_2(360) = 3" />、<InlineMath math="v_3(360) = 2" />、<InlineMath math="v_5(360) = 1" />、<InlineMath math="v_7(360) = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">付値は、積を和に変えます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (付値の性質)">
                <p><InlineMath math="0" /> でない整数 <InlineMath math="a, b" /> について次が成り立つ。</p>
                <BlockMath math="\begin{aligned} v_p(ab) &= v_p(a) + v_p(b), \\ v_p(a + b) &\geq \min \bigl( v_p(a), v_p(b) \bigr) \end{aligned}" />
                <p><InlineMath math="v_p(a) \neq v_p(b)" /> ならば、第2式は等号になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = p^s a'" />、<InlineMath math="b = p^t b'" />（<InlineMath math="a', b'" /> は <InlineMath math="p" /> で割れない）と書く。<InlineMath math="ab = p^{s+t} a' b'" /> で、素数の性質より <InlineMath math="a' b'" /> は <InlineMath math="p" /> で割れないので第1式を得る。<InlineMath math="s \leq t" /> とすると <InlineMath math="a + b = p^s (a' + p^{t-s} b')" /> なので第2式が従う。<InlineMath math="s < t" /> ならば括弧の中は <InlineMath math="p" /> で割れないので、等号になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">整除関係も付値で判定できます。<InlineMath math="a" /> が <InlineMath math="b" /> を割り切ることは、すべての素数 <InlineMath math="p" /> で <InlineMath math="v_p(a) \leq v_p(b)" /> となることと同じです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルジャンドルの公式</h2>
            <p className="leading-relaxed"><InlineMath math="n!" /> の指数は、<InlineMath math="p" /> の倍数、<InlineMath math="p^2" /> の倍数、と順に数えると求まります。実数 <InlineMath math="x" /> 以下の最大の整数を <InlineMath math="\lfloor x \rfloor" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (ルジャンドルの公式)">
                <p>正の整数 <InlineMath math="n" /> について次が成り立つ。右辺は有限和である。</p>
                <BlockMath math="v_p(n!) = \sum_{k=1}^{\infty} \left\lfloor \frac{n}{p^k} \right\rfloor" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.3-1 より <InlineMath math="\displaystyle v_p(n!) = \sum_{m=1}^{n} v_p(m)" /> である。<InlineMath math="v_p(m)" /> は、<InlineMath math="p^k" /> が <InlineMath math="m" /> を割り切る <InlineMath math="k \geq 1" /> の個数に等しい。和の順序を交換すると、<InlineMath math="v_p(n!)" /> は「<InlineMath math="k \geq 1" /> ごとの、<InlineMath math="p^k" /> の倍数 <InlineMath math="m \leq n" /> の個数」の和になる。その個数は <InlineMath math="\lfloor n/p^k \rfloor" /> であり、<InlineMath math="p^k > n" /> では <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">冒頭の問いに答えられるようになりました。</p>

            <ContentBox type="example" title="Example 3.3-2 (100の階乗の末尾の0)">
                <p><InlineMath math="v_5(100!) = 20 + 4 = 24" />、<InlineMath math="v_2(100!) = 50 + 25 + 12 + 6 + 3 + 1 = 97" /> である。末尾の <InlineMath math="0" /> の個数は <InlineMath math="v_{10} = \min(97, 24) = 24" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">公式は、<InlineMath math="p" /> 進法の各桁の和でも表せます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (桁の和による表示)">
                <p><InlineMath math="n" /> を <InlineMath math="p" /> 進法で表したときの各桁の和を <InlineMath math="s_p(n)" /> とすると、次が成り立つ。</p>
                <BlockMath math="v_p(n!) = \frac{n - s_p(n)}{p - 1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle n = \sum_{i=0}^{r} d_i p^i" /> とする。<InlineMath math="\displaystyle \lfloor n/p^k \rfloor = \sum_{i \geq k} d_i p^{i-k}" /> である。<InlineMath math="k" /> について足し、順序を交換する。</p>
                <BlockMath math="\sum_{i=1}^{r} d_i \bigl( 1 + p + \cdots + p^{i-1} \bigr) = \sum_{i=0}^{r} d_i \frac{p^i - 1}{p - 1}" />
                <p>右辺は <InlineMath math="(n - s_p(n))/(p - 1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この表示から、二項係数の指数がわかります。</p>

            <ContentBox type="example" title="Example 3.3-3 (二項係数の指数)">
                <p><InlineMath math="p = 2" /> で <InlineMath math="\binom{10}{3} = 120" /> を調べる。<InlineMath math="10, 3, 7" /> の2進表示の桁の和は <InlineMath math="2, 2, 3" /> である。指数は <InlineMath math="(10 - 2) - (3 - 2) - (7 - 3) = 3" /> で、<InlineMath math="120 = 2^3 \cdot 15" /> と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="クンマーの定理とp進数">
                <p>上の計算を一般化すると、<InlineMath math="\binom{a+b}{a}" /> の <InlineMath math="p" /> の指数は、<InlineMath math="a" /> と <InlineMath math="b" /> を <InlineMath math="p" /> 進法で足すときの繰り上がりの回数に等しくなります（クンマーの定理）。また、<InlineMath math="v_p" /> が小さいほど「大きい」とみなす距離を入れて有理数を完備化すると、<InlineMath math="p" /> 進数が得られます（4-16 整数論II）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="v_p(n)" /> は、<InlineMath math="n" /> に含まれる素数 <InlineMath math="p" /> の個数である。</li>
                    <li>付値は積を和に変え、和の付値は最小値以上になる。</li>
                    <li><InlineMath math="v_p(n!)" /> は、<InlineMath math="\lfloor n/p^k \rfloor" /> の和である。</li>
                    <li>桁の和を使うと <InlineMath math="(n - s_p(n))/(p-1)" /> と表せる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
