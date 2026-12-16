import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function InfiniteSeries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「無限個の数を足し合わせる」ということは可能でしょうか？
                本章では、数列の項を無限に足し合わせる<strong>無限級数</strong>について学びます。
                直感的には無限に足せば無限大になりそうですが、「足す数が十分に速く <InlineMath math="0" /> に近づけば」、その和は有限の値に収束することがあります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 無限級数と部分和
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">無限級数と部分和</h2>

            <p>
                無限個の和を直接計算することはできないので、まずは「有限個までの和（部分和）」を考え、その極限をとることで無限級数を定義します。
            </p>

            <p className="leading-relaxed">たとえば、長さ <InlineMath math="1" /> の線分の半分を塗り、残りの半分を塗り、という操作を続けると、塗った長さの合計は <InlineMath math="\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \cdots" /> です。項は無限にありますが、合計が <InlineMath math="1" /> を超えることはなく、<InlineMath math="1" /> にいくらでも近づきます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 （無限級数と部分和）">
                <p>
                    数列 <InlineMath math="\{a_n\}" /> に対し、その項を順に無限に足し合わせた式
                </p>
                <BlockMath math="a_1 + a_2 + a_3 + \dots + a_n + \dots = \sum_{n=1}^\infty a_n" />
                <p>
                    を<strong>無限級数 (Infinite Series)</strong>、あるいは単に<strong>級数</strong>という。
                </p>
                <p className="mt-2">
                    また、初項から第 <InlineMath math="n" /> 項までの有限の和
                </p>
                <BlockMath math="S_n = a_1 + a_2 + \dots + a_n = \sum_{k=1}^n a_k" />
                <p>
                    を、この無限級数の<strong>第 <InlineMath math="n" /> 部分和 (Partial Sum)</strong> という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 （部分和の計算）">
                <p>
                    <InlineMath math="a_n = 1/2^n" /> とする。級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{2^n}" /> の第 <InlineMath math="n" /> 部分和は
                </p>
                <BlockMath math="S_n = \frac{1}{2} + \frac{1}{4} + \cdots + \frac{1}{2^n} = 1 - \frac{1}{2^n}" />
                <p>
                    である。実際、<InlineMath math="S_1 = 1/2" />、<InlineMath math="S_2 = 3/4" />、<InlineMath math="S_3 = 7/8" /> であり、<InlineMath math="S_{n} = S_{n-1} + 1/2^n" /> から帰納法で確かめられる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">部分和は、<InlineMath math="n" /> ごとに決まる普通の数列です。無限個の和の値は、この数列の極限として定めます。</p>

            <ContentBox type="definition" title="Definition 4.1-2 （無限級数の収束・発散）">
                <p>
                    無限級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty a_n" /> について、その部分和の数列 <InlineMath math="\{S_n\}" /> が極限値 <InlineMath math="S" /> に収束するとき（すなわち <InlineMath math="\displaystyle \lim_{n \to \infty} S_n = S" /> となるとき）、
                    この無限級数は実数 <InlineMath math="S" /> に<strong>収束する (Converge)</strong> といい、この <InlineMath math="S" /> を級数の<strong>和</strong>と呼ぶ。
                </p>
                <BlockMath math="\sum_{n=1}^\infty a_n = S" />
                <p className="mt-2">
                    数列 <InlineMath math="\{S_n\}" /> が収束しない（発散したり振動したりする）とき、この無限級数は<strong>発散する (Diverge)</strong> という。
                </p>
            </ContentBox>

            <p className="leading-relaxed">冒頭の例 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{2^n}" /> は、部分和 <InlineMath math="1 - 1/2^n" /> が <InlineMath math="1" /> に収束するので、和は <InlineMath math="1" /> です。部分和を工夫して求める例をもう1つ見ます。</p>

            <ContentBox type="example" title="Example 4.1-2 （部分分数分解を利用する級数）">
                <p>
                    無限級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n(n+1)}" /> の収束を調べ、収束する場合はその和を求めよ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <p>部分和 <InlineMath math="S_n" /> を計算する。各項を部分分数分解すると <InlineMath math="\displaystyle \frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}" /> なので、</p>
                <BlockMath math="\begin{aligned} S_n &= \sum_{k=1}^n \left( \frac{1}{k} - \frac{1}{k+1} \right) \\ &= \left( 1 - \frac{1}{2} \right) + \left( \frac{1}{2} - \frac{1}{3} \right) \\ &\quad + \dots + \left( \frac{1}{n} - \frac{1}{n+1} \right) \end{aligned}" />
                <p>隣り合う項が次々と打ち消し合い、最初と最後だけが残る（このような和を<strong>望遠鏡和</strong>という）。</p>
                <BlockMath math="S_n = 1 - \frac{1}{n+1}" />
                <p>ここで <InlineMath math="n \to \infty" /> とすると、<InlineMath math="\displaystyle \lim_{n \to \infty} \frac{1}{n+1} = 0" /> なので、<InlineMath math="S_n \to 1" />。</p>
                <p>よって、この級数は <InlineMath math="1" /> に収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">この例で和が求まったのは、各項が2つの分数の差に分かれ、隣り合う項が次々に打ち消し合ったからです。部分和が簡単な式で書ける級数は、多くありません。書ける場合には、定義どおりに極限をとるだけで和が求まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 基本的な収束条件
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">基本的な収束条件</h2>

            <p>
                無限に足し合わせても有限の値になるためには、足していく数 <InlineMath math="a_n" /> 自体がだんだん小さくなり、やがて <InlineMath math="0" /> にならなければなりません。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 （収束の必要条件）">
                <p>
                    無限級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty a_n" /> が収束するならば、
                </p>
                <BlockMath math="\lim_{n \to \infty} a_n = 0" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    級数の和を <InlineMath math="S" /> とすると、<InlineMath math="\displaystyle \lim_{n \to \infty} S_n = S" /> である。<InlineMath math="n \ge 2" /> のとき <InlineMath math="a_n = S_n - S_{n-1}" /> であり、<InlineMath math="n \to \infty" /> のとき <InlineMath math="S_{n-1} \to S" /> でもあるので、
                </p>
                <BlockMath math="\begin{aligned} \lim_{n \to \infty} a_n &= \lim_{n \to \infty} (S_n - S_{n-1}) \\ &= S - S = 0 \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">注意したいのは、定理の逆が成り立たないことです。項が <InlineMath math="0" /> に近づいても、級数が発散することはあります。代表例は、次の節で扱う調和級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{1}{n}" /> です。定理は、収束を保証する道具ではなく、発散を見抜く道具として使います。</p>

            <ContentBox type="remark" title="発散判定法への応用">
                <p>
                    定理の対偶をとると、「<InlineMath math="\displaystyle \lim_{n \to \infty} a_n \neq 0" /> ならば、級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty a_n" /> は発散する」という強力な<strong>発散判定法</strong>が得られます。<br />
                    例えば、<InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{n}{n+1}" /> は、<InlineMath math="\dfrac{n}{n+1} \to 1 \neq 0" /> のため、部分和を計算するまでもなく発散するとわかります。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 等比級数
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">等比級数</h2>

            <p>
                等比数列の無限級数（幾何級数）は、高校数学でもおなじみの非常に重要な級数です。
                収束条件と和の公式が完全に知られている数少ない級数の1つです。
            </p>

            <p className="leading-relaxed">等比級数の部分和は、公比を掛けてずらして引くと、途中の項がすべて消えて、簡単な式になります。そのため、収束するかどうかも、収束するときの和も、完全に分かります。この級数は、次の節の判定法で、比べる相手としても働きます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 （等比級数の収束・発散と和）">
                <p>
                    初項 <InlineMath math="a" /> （<InlineMath math="a \neq 0" />）、公比 <InlineMath math="r" /> の等比級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty a r^{n-1} = a + ar + ar^2 + \dots" /> について、次が成り立つ。
                </p>
                <p>
                    (1) <InlineMath math="|r| < 1" /> （すなわち <InlineMath math="-1 < r < 1" />）のとき、級数は収束し、その和は次の値になる。
                </p>
                <BlockMath math="\sum_{n=1}^\infty a r^{n-1} = \frac{a}{1 - r}" />
                <p>
                    (2) <InlineMath math="|r| \ge 1" /> のとき、級数は発散する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="r = 1" /> のとき、<InlineMath math="S_n = na" /> であり、<InlineMath math="a \neq 0" /> なので発散する。
                    <InlineMath math="r \neq 1" /> のとき、<InlineMath math="S_n - rS_n = a - ar^n" /> より
                </p>
                <BlockMath math="S_n = \frac{a(1 - r^n)}{1 - r}" />
                <p>である。<InlineMath math="n \to \infty" /> での <InlineMath math="r^n" /> の振る舞い（Theorem 1.1-2）により、次のようになる。</p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li><InlineMath math="|r| < 1" /> の場合、<InlineMath math="r^n \to 0" /> なので <InlineMath math="\displaystyle S_n \to \frac{a}{1 - r}" /> である。</li>
                    <li><InlineMath math="r > 1" /> の場合、<InlineMath math="r^n \to \infty" /> なので <InlineMath math="S_n" /> は発散する。</li>
                    <li><InlineMath math="r \le -1" /> の場合、<InlineMath math="r^n" /> は収束しないので、<InlineMath math="r^n = 1 - (1 - r)S_n/a" /> と書けることから <InlineMath math="S_n" /> も収束しない。</li>
                </ul>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>等比級数 <InlineMath math="\displaystyle \sum_{n=0}^\infty \left(\tfrac{1}{2}\right)^n" /> の部分和 <InlineMath math="S_n" /> は、和 <InlineMath math="2" /> に近づく。</>}>
                <Fig4_1_1 />
            </Figure>

            <p className="leading-relaxed">等比級数の考え方を、具体的な級数に応用します。</p>

            <ContentBox type="example" title="Example 4.1-3 （等比級数の利用）">
                <p>
                    循環小数 <InlineMath math="0.333\dots" /> を等比級数を用いて分数で表せ。
                </p>
                <p className="mt-3"><strong>解．</strong></p>
                <BlockMath math="0.333\dots = \frac{3}{10} + \frac{3}{100} + \frac{3}{1000} + \dots" />
                <p>
                    これは初項 <InlineMath math="a = \frac{3}{10}" />、公比 <InlineMath math="r = \frac{1}{10}" /> の等比級数である。
                    <InlineMath math="|r| < 1" /> なので収束し、和の公式より：
                </p>
                <BlockMath math="\frac{a}{1 - r} = \frac{\frac{3}{10}}{1 - \frac{1}{10}} = \frac{\frac{3}{10}}{\frac{9}{10}} = \frac{3}{9} = \frac{1}{3}" />
            </ContentBox>

            <p className="leading-relaxed">循環小数は、小数点以下に同じ並びが繰り返されるので、公比が <InlineMath math="10" /> のべきの逆数である等比級数になります。同じ方法で、どんな循環小数も分数に直せます。このように、無限に続く表示に、はっきりした値を与えられるのが、級数の考え方です。この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無限級数は、<strong>部分和の極限</strong>として定義される（Definition 4.1-2）。</li>
                    <li>級数が収束するなら必ず <InlineMath math="\displaystyle \lim_{n \to \infty} a_n = 0" /> となる（逆は偽）。<InlineMath math="\displaystyle \lim_{n \to \infty} a_n \neq 0" /> なら必ず発散する（Theorem 4.1-1）。</li>
                    <li><strong>等比級数</strong> <InlineMath math="\displaystyle \sum_{n=1}^\infty ar^{n-1}" /> は公比が <InlineMath math="|r| < 1" /> のときのみ収束し、和は <InlineMath math="\dfrac{a}{1-r}" /> となる（Theorem 4.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
