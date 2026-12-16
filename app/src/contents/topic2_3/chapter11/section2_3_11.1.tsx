import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InterchangeOfIntegralAndLimit() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 7「関数列と一様収束」および Chapter 10「広義積分（パラメータ微分）」において、解析学における最も慎重な取り扱いを要するテーマとして「極限操作の順序の入れ替え」を扱ってきました。
                本節では、積分論の理論的枠組みが完成した今、改めて<strong>「関数の極限（無限和）」と「積分」の順序交換</strong>についての統一的な見解をまとめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限区間における積分と極限の交換</h2>

            <p>
                積分区間が有限の有界閉区間 <InlineMath math="[a, b]" /> である場合、交換のための強力かつ十分な条件は<strong>一様収束性</strong>です。これは Chapter 7（Theorem 7.3-2）でも言及した内容の再来ですが、リーマン積分の定義に立ち返って再度厳密な形を確認します。
            </p>

            <ContentBox type="proposition" title="Proposition 11.1-1 (積分と極限の交換の誤差評価)">
                <p><InlineMath math="[a, b]" /> 上の関数 <InlineMath math="f_n" /> と <InlineMath math="f" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="f_n, f" /> がリーマン可積分ならば、</p>
                <BlockMath math="\left|\int_a^bf_n - \int_a^bf\right| \le (b - a)\sup_{x \in [a, b]}|f_n(x) - f(x)|" />
                <p className="mt-2">(2) <InlineMath math="f_n" /> がリーマン可積分で、<InlineMath math="f_n" /> が <InlineMath math="f" /> に <InlineMath math="[a, b]" /> 上で一様収束するならば、<InlineMath math="f" /> もリーマン可積分であり、</p>
                <BlockMath math="\lim_{n \to \infty}\int_a^bf_n(x)\,dx = \int_a^bf(x)\,dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 積分の線形性（Proposition 9.3-1）、絶対値不等式（Proposition 9.3-4）、単調性（Proposition 9.3-2）により、</p>
                <BlockMath math="\begin{aligned} \left|\int_a^bf_n - \int_a^bf\right| &= \left|\int_a^b(f_n - f)\right| \\ &\le \int_a^b|f_n - f| \le (b - a)\sup|f_n - f| \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) <InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="\sup|f_n - f| < \dfrac{\varepsilon}{3(b - a)}" /> となる <InlineMath math="n" /> をとり、さらに</p>
                <BlockMath math="U(f_n, \Delta) - L(f_n, \Delta) < \dfrac{\varepsilon}{3}" />
                <p className="mt-2">となる分割 <InlineMath math="\Delta" /> をとる。各小区間で <InlineMath math="\sup f \le \sup f_n + \sup|f - f_n|" />、<InlineMath math="\inf f \ge \inf f_n - \sup|f - f_n|" /> であるから、</p>
                <BlockMath math="\begin{aligned} U(f, \Delta) - L(f, \Delta) &\le U(f_n, \Delta) - L(f_n, \Delta) \\ &\quad + 2(b - a)\sup|f - f_n| < \varepsilon \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="f" /> は可積分である。したがって</p>
                <p className="mt-2">(1) により、<InlineMath math="n \to \infty" /> で <InlineMath math="\displaystyle \int_a^bf_n \to \int_a^bf" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">各点収束では交換できない反例</h2>

            <p>
                「一様収束」という強い条件がどうしても必要な理由を見るために、各点では極限関数に収束しているにもかかわらず、面積の極限が一致しない古典的な反例を再確認しましょう。
            </p>

            <ContentBox type="example" title="Example 11.1-1 (動く三角形の波)">
                <p>
                    閉区間 <InlineMath math="[0, 1]" /> 上で、関数列 <InlineMath math="f_n(x)" /> を次のような「高さ <InlineMath math="n" />、底辺の幅 <InlineMath math="2/n" /> の三角形」を描く関数として定義する。
                </p>
                <BlockMath math="f_n(x) = \begin{cases} n^2 x & \left(0 \leq x < \frac{1}{n}\right) \\ n - n^2\left(x - \frac{1}{n}\right) & \left(\frac{1}{n} \leq x < \frac{2}{n}\right) \\ 0 & \left(\frac{2}{n} \leq x \leq 1\right) \end{cases}" />
                <p className="mt-4">
                    <span className="font-bold">1. 各点収束について:</span><br />
                    任意の固定された点 <InlineMath math="x = x_0 > 0" /> について、<InlineMath math="n" /> を十分大きくすれば <InlineMath math="2/n < x_0" /> となるため、それ以降のすべての <InlineMath math="n" /> で <InlineMath math="f_n(x_0) = 0" /> となる。<InlineMath math="x=0" /> のときは常に <InlineMath math="f_n(0) = 0" /> である。<br />
                    したがって、この関数列は各点においてゼロ関数 <InlineMath math="f(x) \equiv 0" /> に<strong>各点収束</strong>する。
                </p>
                <p className="mt-4">
                    <span className="font-bold">2. 積分の極限について:</span><br />
                    各 <InlineMath math="f_n" /> のグラフは底辺 <InlineMath math="2/n" />、高さ <InlineMath math="n" /> の三角形なので、その面積（積分値）は常に一定である。
                </p>
                <BlockMath math="\int_0^1 f_n(x) dx = \frac{1}{2} \times \frac{2}{n} \times n = 1" />
                <p className="mt-4">
                    <span className="font-bold">結論:</span><br />
                    積分の極限と極限の積分を比較すると、
                </p>
                <BlockMath math="\lim_{n \to \infty} \int_0^1 f_n(x) dx = \lim_{n \to \infty} 1 = 1" />
                <BlockMath math="\int_0^1 \left(\lim_{n \to \infty} f_n(x) \right) dx = \int_0^1 0\,dx = 0" />
                <p>
                    となり、値が一致しない（極限と積分の交換が成立しない）。これは、波の高さが <InlineMath math="\infty" /> に逃げていくため、<InlineMath math="[0, 1]" /> 上で全体としては一様に抑え込めていない（一様収束していない）ことが原因である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-2 (一様収束による交換)">
                <p><InlineMath math="f_n(x) = \dfrac{x^n}{1 + x}" /> は、<InlineMath math="0 < a < 1" /> のとき <InlineMath math="[0, a]" /> 上で <InlineMath math="0 \le f_n(x) \le a^n" /> であるから、<InlineMath math="0" /> に一様収束する。したがって、</p>
                <BlockMath math="\lim_{n \to \infty}\int_0^af_n(x)\,dx = 0" />
                <p className="mt-2">である。実際、</p>
                <BlockMath math="\int_0^af_n \le \int_0^ax^n\,dx = \dfrac{a^{n+1}}{n + 1} \to 0" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">広義積分での積分と極限</h2>

            <p>
                では、積分区間が無限に続く「広義積分」の場合はどうでしょうか。<br />
                有限区間では十分であった「一様収束（全体が一様に平らになること）」だけでは、無限の彼方まで広がる関数の面積を有限に抑え込むことはできません。しっぽの先が少しでも浮いていれば、無限の区間長を掛けることで面積が無限大に化けてしまうからです。
            </p>

            <ContentBox type="theorem" title="Theorem 11.1-1 (広義積分での極限の交換定理)">
                <p><InlineMath math="f_n, f" /> が各 <InlineMath math="[a, R]" /> でリーマン可積分で、<InlineMath math="f_n" /> が各 <InlineMath math="[a, R]" /> 上で <InlineMath math="f" /> に一様収束し、さらに <InlineMath math="|f_n(x)| \le g(x)" />（<InlineMath math="n = 1, 2, \dots" />、<InlineMath math="x \ge a" />）をみたす可積分な優関数 <InlineMath math="g \ge 0" />（<InlineMath math="\displaystyle \int_a^{\infty}g < \infty" />）が存在するとする。このとき、広義積分 <InlineMath math="\displaystyle \int_a^{\infty}f_n" />、<InlineMath math="\displaystyle \int_a^{\infty}f" /> は収束し、</p>
                <BlockMath math="\lim_{n \to \infty}\int_a^{\infty}f_n(x)\,dx = \int_a^{\infty}f(x)\,dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|f_n| \le g" /> の極限により <InlineMath math="|f| \le g" /> であるから、比較判定法により <InlineMath math="\displaystyle \int_a^{\infty}f_n" />、<InlineMath math="\displaystyle \int_a^{\infty}f" /> は（絶対）収束する。<InlineMath math="\varepsilon > 0" /> に対して、</p>
                <BlockMath math="\int_R^{\infty}g < \dfrac{\varepsilon}{4}" />
                <p className="mt-2"><InlineMath math="R > a" /> をとる。このとき</p>
                <BlockMath math="\begin{aligned} \left|\int_a^{\infty}f_n - \int_a^{\infty}f\right| &\le \int_a^R|f_n - f| + \int_R^{\infty}(|f_n| + |f|) \\ &\le (R - a)\sup_{[a, R]}|f_n - f| + 2\int_R^{\infty}g \end{aligned}" />
                <p className="mt-2">である。右辺の第2項は <InlineMath math="\varepsilon/2" /> 未満であり、第1項は <InlineMath math="[a, R]" /> 上の一様収束により十分大きい <InlineMath math="n" /> で <InlineMath math="\varepsilon/2" /> 未満となる。よって <InlineMath math="\displaystyle \int_a^{\infty}f_n \to \int_a^{\infty}f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 11.1-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 11.1-3 (定理の適用)">
                <p><InlineMath math="f_n(x) = \left(1 + \dfrac{x}{n}\right)^{-n-2}" /> は、各 <InlineMath math="[0, R]" /> 上で <InlineMath math="e^{-x}" /> に一様収束する（<InlineMath math="(n + 2)\ln(1 + x/n) = x + O(1/n)" /> が <InlineMath math="[0, R]" /> で一様）。二項展開により</p>
                <BlockMath math="\left(1 + \dfrac{x}{n}\right)^{n+2} \ge \dbinom{n + 2}{3}\dfrac{x^3}{n^3} \ge \dfrac{x^3}{6}" />
                <p className="mt-2">であり、また <InlineMath math="\left(1 + \dfrac{x}{n}\right)^{n+2} \ge 1" /> であるから、<InlineMath math="f_n(x) \le g(x) = \min\{1, 6x^{-3}\}" /> であり、<InlineMath math="g" /> は <InlineMath math="[0, \infty)" /> で可積分である。したがって、定理により</p>
                <BlockMath math="\lim_{n \to \infty}\int_0^{\infty}f_n = \int_0^{\infty}e^{-x}\,dx = 1" />
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-4 (優関数が存在しない反例)">
                <p>区間 <InlineMath math="I" /> に対し、<InlineMath math="I" /> 上で <InlineMath math="1" />、その外で <InlineMath math="0" /> をとる関数を <InlineMath math="\mathbf{1}_I" /> と書き、<InlineMath math="I" /> の指示関数という。<InlineMath math="f_n = \dfrac{1}{n}\mathbf{1}_{[0, n]}" />（<InlineMath math="[0, n]" /> で <InlineMath math="1/n" />、その外で <InlineMath math="0" />）は、各点で <InlineMath math="0" /> に収束し、<InlineMath math="\sup|f_n| = 1/n \to 0" /> であるから <InlineMath math="\mathbb{R}" /> 上で <InlineMath math="0" /> に一様収束する。しかし <InlineMath math="\displaystyle \int_0^{\infty}f_n = 1" /> であり、極限の積分 <InlineMath math="0" /> と一致しない。実際、<InlineMath math="|f_n| \le g" /> となる <InlineMath math="g" /> は <InlineMath math="x > 0" /> で <InlineMath math="g(x) \ge 1/\lceil x \rceil" />（<InlineMath math="\lceil x \rceil" /> は <InlineMath math="x" /> 以上の最小の整数で、天井関数という。<InlineMath math="n \ge x" /> をみたす最小の <InlineMath math="n" /> が <InlineMath math="\lceil x \rceil" /> である）をみたす必要があり、これは <InlineMath math="[0, \infty)" /> で可積分でない。一様収束だけでは、広義積分の極限と積分の交換は保証されない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「広義積分での積分順序交換（実解析の限界）」について補足しておきます。
            </p>

            <ContentBox type="remark" title="広義積分での積分順序交換（実解析の限界）">
                <p>
                    広義積分 <InlineMath math="\displaystyle \int_a^\infty f_n(x) dx" /> において、極限と積分を交換するためには、「各点収束（または各閉区間上での一様収束）」に加えて、<strong>全体を上から抑え込む強力な「フタ（優関数）」が存在する</strong>ことが要求されます。
                </p>
                <BlockMath math="|f_n(x)| \leq g(x) \quad \left( ただし \int_a^\infty g(x) dx < \infty \right)" />
                <p className="mt-4">
                    この優関数 <InlineMath math="g(x)" /> による条件は、Chapter 10 で見た「一様絶対収束条件（ワイエルシュトラスのM判定法の一般化）」に相当するものです。
                </p>
                <p className="mt-4">
                    しかし、リーマン積分の枠組みでは、こうした複雑な極限操作に対する関数の可積分性を証明するプロセスが極めて煩雑になります。この「極限と積分の相性の悪さ」を完全に克服するために、20世紀になって関数の測り方を面積ファースト（<InlineMath math="y" />軸方向の分割）へと再構築したのが<strong>ルベーグ積分</strong>（Lebesgue Integral）です。
                    ルベーグ積分論における「ルベーグの優収束定理」は、微積分学における極限操作の最終兵器として、のちの現代解析学を支える強力な定理となります。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「積分と極限の交換条件」について見てきました。最後に、要点をまとめておきます。次の §11.2 では「置換積分と変数変換の厳密な証明」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限区間における極限とリーマン積分の交換は、関数列の<strong>一様収束</strong>が保証されれば直ちに可能である。</li>
                    <li>一様収束しない関数列では、「波が無限に逃げていく」現象により面積の極限が保存されないことがある（各点収束での反例）。</li>
                    <li>無限区間（広義積分）における交換は、全体を積分の有限なフタで抑え込む「優関数の存在（絶対収束性）」がカギとなり、これは後のルベーグ積分理論へと繋がる核心部分である。</li>
                    <li>有限区間では一様収束により積分と極限が交換でき (Proposition 11.1-1)、広義積分では可積分な優関数と各コンパクト区間での一様収束が交換を保証する (Theorem 11.1-1)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
