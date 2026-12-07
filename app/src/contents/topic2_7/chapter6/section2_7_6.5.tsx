import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DivisorFunctionsPerfectNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">オイラー関数と同じように、約数の個数や和も、素因数分解から計算できます。本節では、約数関数を調べ、古代から研究されてきた完全数とメルセンヌ素数の関係を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">約数の個数と和</h2>
            <p className="leading-relaxed">整数の性質を数える関数のうち、最も基本的な2つです。</p>

            <ContentBox type="definition" title="Definition 6.5-1 (約数関数)">
                <p>正の整数 <InlineMath math="n" /> に対し、正の約数の個数を <InlineMath math="d(n)" />（<InlineMath math="\tau(n)" />、<InlineMath math="\sigma_0(n)" /> とも書く）、正の約数の和を <InlineMath math="\sigma(n)" />（<InlineMath math="\sigma_1(n)" />）と書き、まとめて<b>約数関数（divisor function）</b>という。</p>
                <BlockMath math="\begin{aligned} d(n) &= \sum_{m \mid n} 1, \\ \sigma(n) &= \sum_{m \mid n} m \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (12の約数)">
                <p><InlineMath math="12" /> の正の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> である。よって <InlineMath math="d(12) = 6" />、<InlineMath math="\sigma(12) = 28" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">素因数分解がわかれば、約数を列挙しなくても計算できます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (約数関数の公式)">
                <p><InlineMath math="n = p_1^{e_1} \cdots p_r^{e_r}" /> を素因数分解とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} d(n) &= \prod_{i=1}^{r} (e_i + 1), \\ \sigma(n) &= \prod_{i=1}^{r} \frac{p_i^{e_i + 1} - 1}{p_i - 1} \end{aligned}" />
                <p>特に <InlineMath math="d" /> と <InlineMath math="\sigma" /> は乗法的関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>算術の基本定理より、<InlineMath math="n" /> の正の約数は <InlineMath math="p_1^{f_1} \cdots p_r^{f_r}" />（<InlineMath math="0 \leq f_i \leq e_i" />）の形に一通りに表される。指数の選び方の個数が <InlineMath math="d(n)" /> の式を与える。</p>
                <p>和については、積 <InlineMath math="\displaystyle \prod_i (1 + p_i + \cdots + p_i^{e_i})" /> を展開すると、各約数がちょうど1回ずつ現れる。各因子は等比数列の和である。<InlineMath math="\gcd(a, b) = 1" /> ならば素因数が重ならないので、公式から <InlineMath math="d(ab) = d(a) d(b)" />、<InlineMath math="\sigma(ab) = \sigma(a) \sigma(b)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">乗法的であることは、<InlineMath math="\phi" /> と共通する性質です。</p>

            <ContentBox type="example" title="Example 6.5-2 (公式による計算)">
                <p><InlineMath math="360 = 2^3 \cdot 3^2 \cdot 5" /> なので、<InlineMath math="d(360) = 4 \cdot 3 \cdot 2 = 24" />、<InlineMath math="\sigma(360) = 15 \cdot 13 \cdot 6 = 1170" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全数とメルセンヌ素数</h2>
            <p className="leading-relaxed">自分自身を除いた約数の和が、自分に等しくなる数があります。</p>

            <ContentBox type="definition" title="Definition 6.5-2 (完全数とメルセンヌ素数)">
                <p><InlineMath math="\sigma(n) = 2n" /> を満たす正の整数 <InlineMath math="n" /> を<b>完全数（perfect number）</b>という。また <InlineMath math="2^k - 1" /> の形の素数を<b>メルセンヌ素数（Mersenne prime）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-3 (小さい完全数)">
                <p><InlineMath math="6 = 1 + 2 + 3" />、<InlineMath math="28 = 1 + 2 + 4 + 7 + 14" /> は完全数である。<InlineMath math="3 = 2^2 - 1" />、<InlineMath math="7 = 2^3 - 1" />、<InlineMath math="31 = 2^5 - 1" /> はメルセンヌ素数である。</p>
            </ContentBox>
            <p className="leading-relaxed">指数が合成数だと、素数にはなりません。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (指数は素数)">
                <p><InlineMath math="2^k - 1" /> が素数ならば、<InlineMath math="k" /> は素数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k = ab" />（<InlineMath math="a, b \geq 2" />）とすると <InlineMath math="2^{ab} - 1 = (2^a - 1)(2^{a(b-1)} + \cdots + 2^a + 1)" /> と分解する。<InlineMath math="1 < 2^a - 1 < 2^k - 1" /> なので合成数である。<InlineMath math="k = 1" /> では値は <InlineMath math="1" /> で素数でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆は成り立ちません。<InlineMath math="2^{11} - 1 = 2047 = 23 \cdot 89" /> は合成数です。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (ユークリッド・オイラーの定理)">
                <p>偶数 <InlineMath math="n" /> が完全数であるための必要十分条件は、<InlineMath math="2^k - 1" /> が素数となる <InlineMath math="k \geq 2" /> を使って、次の形に書けることである。</p>
                <BlockMath math="n = 2^{k-1} (2^k - 1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性（ユークリッド）。<InlineMath math="q = 2^k - 1" /> が素数ならば、<InlineMath math="\sigma(n) = \sigma(2^{k-1}) \sigma(q) = (2^k - 1)(q + 1) = q \cdot 2^k = 2n" /> である。</p>
                <p>必要性（オイラー）。<InlineMath math="n = 2^{k-1} m" />（<InlineMath math="k \geq 2" />、<InlineMath math="m" /> は奇数）とする。<InlineMath math="\sigma(n) = (2^k - 1) \sigma(m) = 2^k m" /> である。<InlineMath math="2^k - 1" /> は奇数で <InlineMath math="2^k" /> と互いに素なので、<InlineMath math="m" /> を割り切る。<InlineMath math="m = (2^k - 1) c" /> とすると <InlineMath math="\sigma(m) = 2^k c = m + c" /> である。<InlineMath math="c" /> は <InlineMath math="m" /> の約数で、<InlineMath math="c < m" /> である。<InlineMath math="\sigma(m) = m + c" /> は、<InlineMath math="m" /> の約数が <InlineMath math="m" /> と <InlineMath math="c" /> だけであることを意味する。よって <InlineMath math="c = 1" /> で、<InlineMath math="m = 2^k - 1" /> は素数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">偶数の完全数とメルセンヌ素数は、1対1に対応することがわかりました。</p>

            <ContentBox type="example" title="Example 6.5-4 (完全数の構成)">
                <p><InlineMath math="k = 2, 3, 5, 7" /> から、完全数 <InlineMath math="6, 28, 496, 8128" /> が得られる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="未解決の問題">
                <p>奇数の完全数が存在するかどうかは、わかっていません。メルセンヌ素数が無限にあるかどうかも未解決です。メルセンヌ数にはルーカス・レーマー判定法という高速な素数判定があり、知られている巨大な素数の多くはメルセンヌ素数です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="d(n)" /> と <InlineMath math="\sigma(n)" /> は、素因数分解の指数から計算できる乗法的関数である。</li>
                    <li><InlineMath math="2^k - 1" /> が素数ならば <InlineMath math="k" /> は素数だが、逆は成り立たない。</li>
                    <li>偶数の完全数は <InlineMath math="2^{k-1}(2^k - 1)" />（後ろの因子は素数）に限る。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
