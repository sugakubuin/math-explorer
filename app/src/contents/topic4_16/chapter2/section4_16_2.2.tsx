import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function JacobiSymbol() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ルジャンドル記号の計算では、途中で分子を素因数分解する必要がありました。大きな数の素因数分解は難しいので、これは大きな障害です。ヤコビ記号は、分母を一般の奇数に広げることで、この障害を取り除きます。同じ形の相互法則が成り立つため、ユークリッドの互除法と同じ速さで計算できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と基本性質</h2>

            <p className="leading-relaxed">分母の素因数分解を使って、記号を定義します。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (ヤコビ記号)">
                <p><InlineMath math="n" /> を正の奇数とし、<InlineMath math="n = p_1^{e_1} \cdots p_k^{e_k}" /> と素因数分解する。整数 <InlineMath math="a" /> に対して</p>
                <BlockMath math="\left( \frac{a}{n} \right) = \prod_{i=1}^{k} \left( \frac{a}{p_i} \right)^{e_i}" />
                <p className="mt-2">を<b>ヤコビ記号</b>（Jacobi symbol）という。<InlineMath math="n = 1" /> のときは <InlineMath math="1" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (法15の値)">
                <p><InlineMath math="\displaystyle \left( \frac{2}{15} \right) = \left( \frac{2}{3} \right) \left( \frac{2}{5} \right) = (-1)(-1) = 1" /> である。しかし <InlineMath math="2" /> は法 <InlineMath math="3" /> で平方でないので、法 <InlineMath math="15" /> でも平方でない。</p>
            </ContentBox>

            <p className="leading-relaxed">この例が示すように、ヤコビ記号の値が <InlineMath math="1" /> でも、平方剰余とは限りません。一方、値が <InlineMath math="-1" /> ならば平方剰余でないといえます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (基本性質)">
                <p><InlineMath math="m, n" /> を正の奇数とする。</p>
                <p className="mt-2">(1) 値は <InlineMath math="a" /> の法 <InlineMath math="n" /> の剰余類だけで決まり、<InlineMath math="a, m, n" /> について乗法的である。</p>
                <p className="mt-2">(2) <InlineMath math="\displaystyle \left( \frac{a}{n} \right) = 0" /> と <InlineMath math="\gcd(a, n) > 1" /> は同値である。</p>
                <p className="mt-2">(3) <InlineMath math="\gcd(a, n) = 1" /> で <InlineMath math="a" /> が法 <InlineMath math="n" /> の平方剰余ならば、値は <InlineMath math="1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 各因数のルジャンドル記号は法 <InlineMath math="p_i" /> の剰余類で決まり、<InlineMath math="a" /> について乗法的である。分母の積は、素因数の指数の和になる。</p>
                <p className="mt-2">(2) 積が <InlineMath math="0" /> になるのは、ある <InlineMath math="p_i" /> が <InlineMath math="a" /> を割るときに限る。</p>
                <p className="mt-2">(3) <InlineMath math="a \equiv x^2 \pmod n" /> ならば、各 <InlineMath math="p_i" /> を法としても平方だから、すべての因数が <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">値が <InlineMath math="-1" /> なら平方剰余でないという性質は、素数判定でも役に立ちます。小さい例で確かめます。</p>

            <ContentBox type="example" title="Example 2.2-2 (平方でないことの判定)">
                <p><InlineMath math="\displaystyle \left( \frac{2}{21} \right) = \left( \frac{2}{3} \right) \left( \frac{2}{7} \right) = -1" /> である。よって <InlineMath math="2" /> は法 <InlineMath math="21" /> の平方剰余でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相互法則と計算</h2>

            <p className="leading-relaxed">ヤコビ記号の大事な点は、ルジャンドル記号と同じ法則が、そのまま成り立つことです。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (ヤコビ記号の相互法則)">
                <p><InlineMath math="m, n" /> を互いに素な正の奇数とする。</p>
                <p className="mt-2">(1) 次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \left( \frac{-1}{n} \right) &= (-1)^{(n-1)/2}, \\ \left( \frac{2}{n} \right) &= (-1)^{(n^2-1)/8} \end{aligned}" />
                <p className="mt-2">(2) 次が成り立つ。</p>
                <BlockMath math="\left( \frac{m}{n} \right) \left( \frac{n}{m} \right) = (-1)^{\frac{m-1}{2} \cdot \frac{n-1}{2}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>奇数 <InlineMath math="a, b" /> に対して <InlineMath math="(a-1)(b-1) \equiv 0 \pmod 4" /> だから</p>
                <BlockMath math="\frac{ab - 1}{2} \equiv \frac{a-1}{2} + \frac{b-1}{2} \pmod 2" />
                <p className="mt-2">である。また <InlineMath math="(a^2 - 1)(b^2 - 1)" /> は <InlineMath math="64" /> で割り切れるので</p>
                <BlockMath math="\frac{a^2 b^2 - 1}{8} \equiv \frac{a^2-1}{8} + \frac{b^2-1}{8} \pmod 2" />
                <p className="mt-2">である。よって (1) の右辺は <InlineMath math="n" /> について乗法的で、左辺も乗法的だから、素数の場合の Proposition 2.1-1 に帰着する。(2) も、両辺が <InlineMath math="m" /> と <InlineMath math="n" /> のそれぞれについて乗法的なので、素数の場合に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、分子が奇数なら、素因数分解せずに分子と分母を入れ替えられます。分子から2の因子を取り出すことだけが必要で、これは簡単にできます。</p>

            <ContentBox type="example" title="Example 2.2-3 (素因数分解を使わない計算)">
                <p><InlineMath math="219" /> と <InlineMath math="383" /> はともに <InlineMath math="4" /> で割って <InlineMath math="3" /> 余るので、値は <InlineMath math="\displaystyle - \left( \frac{383}{219} \right) = - \left( \frac{164}{219} \right)" /> である。<InlineMath math="164 = 4 \cdot 41" /> で、<InlineMath math="41 \equiv 1 \pmod 4" /> だから <InlineMath math="\displaystyle - \left( \frac{219}{41} \right) = - \left( \frac{14}{41} \right)" /> となる。<InlineMath math="\displaystyle \left( \frac{2}{41} \right) = 1" /> なので <InlineMath math="\displaystyle - \left( \frac{7}{41} \right) = - \left( \frac{-1}{7} \right) = 1" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">途中の手順は、割り算の余りをとって入れ替えるという、ユークリッドの互除法とほとんど同じです。そのため、計算の回数は桁数に比例する程度で済みます。前の節の結果とも一致しました。</p>

            <p className="leading-relaxed">分母が素数であれば、この値はルジャンドル記号そのものです。つまり、ヤコビ記号は、平方剰余の判定を高速に行うための手段を与えています。ただし、分母が合成数の場合には、値が <InlineMath math="1" /> であっても平方剰余とは限らないことに注意が必要です。</p>

            <ContentBox type="remark" title="平方剰余問題">
                <p>素因数分解を知らない合成数 <InlineMath math="n" /> に対して、ヤコビ記号が <InlineMath math="1" /> の数が実際に平方剰余かどうかを判定することは、難しいと考えられています。この難しさを安全性の根拠にする暗号方式もあります。ゴールドワッサーとミカリの確率的暗号がその例です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、平方剰余の記号は実用的な計算手段になりました。ヤコビ記号は、第4章の素数判定法や暗号の場面でも現れます。次の節では、相互法則がなぜ成り立つのかを、解析の側から見直します。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヤコビ記号は、奇数の分母の素因数ごとのルジャンドル記号の積である。</li>
                    <li>値が <InlineMath math="1" /> でも平方剰余とは限らないが、<InlineMath math="-1" /> なら平方剰余でない。</li>
                    <li>相互法則が成り立つので、素因数分解なしで計算できる（Theorem 2.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
