import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function RemainderEstimation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節でテイラーの定理の2つの形を証明しました。
                しかし、実用上最も重要なのは「テイラー多項式による近似がどの程度正確か」を<strong>定量的に</strong>評価することです。
                本節では、ラグランジュ剰余項を用いた誤差の上界の求め方を学び、
                代表的な関数に対する具体的な誤差評価を行います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余項の上からの評価</h2>

            <ContentBox type="proposition" title="Proposition 3.2-1 (ラグランジュ剰余項による近似誤差の上界)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="f" /> が <InlineMath math="a" /> を含む区間 <InlineMath math="I" /> 上で <InlineMath math="n+1" /> 回微分可能であり、
                    ある定数 <InlineMath math="M_{n+1}" /> が存在して、
                </p>
                <BlockMath math="|f^{(n+1)}(t)| \leq M_{n+1} \quad (\forall t \in I)" />
                <p className="leading-relaxed">
                    が成り立つとする。このとき、<InlineMath math="x \in I" /> に対して、
                </p>
                <BlockMath math="|R_n(x)| = |f(x) - P_n(x)| \leq \frac{M_{n+1}}{(n+1)!}|x - a|^{n+1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    ラグランジュ剰余項（Theorem 3.1-1）より、
                </p>
                <BlockMath math="R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}" />
                <p className="leading-relaxed">
                    なる <InlineMath math="c" /> が <InlineMath math="a" /> と <InlineMath math="x" /> の間に存在する。
                    <InlineMath math="c \in I" /> であるから、仮定より <InlineMath math="|f^{(n+1)}(c)| \leq M_{n+1}" /> である。したがって、
                </p>
                <BlockMath math="\begin{aligned} |R_n(x)| &= \frac{|f^{(n+1)}(c)|}{(n+1)!}|x - a|^{n+1} \\ &\leq \frac{M_{n+1}}{(n+1)!}|x - a|^{n+1} \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この評価のポイントは、中間点 <InlineMath math="c" /> の正確な位置が分からなくても、
                <InlineMath math="f^{(n+1)}" /> の<strong>最大値</strong>さえ見積もれば誤差の上界が得られるという点です。
                次数 <InlineMath math="n" /> を上げれば <InlineMath math="(n+1)!" /> の急激な増大により誤差は急速に小さくなるのが一般的です。
                具体的に見てみましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">具体的な誤差評価</h2>

            <ContentBox type="example" title={<span>Example 3.2-1 (<InlineMath math="e" />, <InlineMath math="\sin x" />, <InlineMath math="\cos x" /> のテイラー近似の誤差評価)</span>}>
                <h3 className="text-lg font-semibold mt-2 mb-2">1. <InlineMath math="e" /> の値の近似</h3>
                <p className="leading-relaxed">
                    <InlineMath math="f(x) = e^x" /> の <InlineMath math="a = 0" /> を中心とする <InlineMath math="n" /> 次マクローリン多項式で <InlineMath math="e = f(1)" /> を近似する。
                    <InlineMath math="f^{(n+1)}(x) = e^x" /> であるから、<InlineMath math="0 \leq t \leq 1" /> の範囲で <InlineMath math="|f^{(n+1)}(t)| \leq e^1 < 3" /> と評価できる。
                </p>
                <BlockMath math="|R_n(1)| \leq \frac{3}{(n+1)!}" />
                <p className="leading-relaxed">
                    例えば <InlineMath math="n = 9" /> とすると、<InlineMath math="|R_9(1)| \leq \frac{3}{10!} = \frac{3}{3628800} \approx 8.3 \times 10^{-7}" /> であり、
                    小数第6位まで正確な近似が得られる。
                </p>

                <h3 className="text-lg font-semibold mt-4 mb-2">2. <InlineMath math="\sin x" /> の近似</h3>
                <p className="leading-relaxed">
                    <InlineMath math="f(x) = \sin x" /> では、すべての階数の導関数が <InlineMath math="\pm\sin x" /> または <InlineMath math="\pm\cos x" /> であるから、
                    <InlineMath math="|f^{(n+1)}(t)| \leq 1" /> が常に成り立つ。したがって、
                </p>
                <BlockMath math="|R_n(x)| \leq \frac{|x|^{n+1}}{(n+1)!}" />
                <p className="leading-relaxed">
                    この評価は <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束するため、
                    <InlineMath math="\sin x" /> のマクローリン級数は<strong>すべての実数 <InlineMath math="x" /> で収束</strong>する。
                </p>

                <h3 className="text-lg font-semibold mt-4 mb-2">3. <InlineMath math="\cos x" /> の近似</h3>
                <p className="leading-relaxed">
                    <InlineMath math="\sin x" /> と同様に <InlineMath math="|f^{(n+1)}(t)| \leq 1" /> であるから、
                    同じ誤差評価 <InlineMath math="|R_n(x)| \leq \frac{|x|^{n+1}}{(n+1)!}" /> が成り立ち、
                    <InlineMath math="\cos x" /> のマクローリン級数もすべての実数で収束する。
                </p>
            </ContentBox>

            <p>
                さらに2つの例で、誤差評価を実際の近似計算に用います。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (正弦関数の近似誤差)">
                <p><InlineMath math="\sin 0.5" /> を <InlineMath math="P_5(0.5) = 0.5 - \dfrac{0.5^3}{6} + \dfrac{0.5^5}{120}" /> で近似する。<InlineMath math="|\sin^{(6)}| \leq 1" /> であるから、Proposition 3.2-1 より誤差は <InlineMath math="\dfrac{0.5^6}{6!} = \dfrac{0.015625}{720} < 2.2 \times 10^{-5}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<><InlineMath math="\sin x" /> のテイラー多項式。次数を上げるほど、原点の近くで <InlineMath math="\sin x" /> によく一致する範囲が広がる。</>}>
                <Fig3_2_1 />
            </Figure>

            <p className="leading-relaxed">必要な次数を見積もります。</p>

            <ContentBox type="example" title="Example 3.2-3 (必要な次数の見積もり)">
                <p><InlineMath math="\cos 1" /> を誤差 <InlineMath math="10^{-6}" /> 以内で近似するのに必要な次数を求める。<InlineMath math="|R_n(1)| \leq \dfrac{1}{(n + 1)!}" /> であり、<InlineMath math="9! = 362880 < 10^6 < 10! = 3628800" /> であるから、<InlineMath math="n = 9" /> とすれば十分である（<InlineMath math="\cos" /> のマクローリン多項式では <InlineMath math="P_8 = P_9" /> なので、実際には8次の項まで計算すればよい）。</p>
            </ContentBox>

            <p>
                近似の精度の根拠である「階乗の増大の速さ」を、命題として厳密に述べておきます。これは次節でマクローリン展開が実際に関数に収束することを示すときの鍵になります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (階乗の優越)">
                <p>任意の実数 <InlineMath math="r" /> に対して <InlineMath math="\displaystyle\lim_{n \to \infty} \dfrac{r^n}{n!} = 0" /> である。したがって、<InlineMath math="e^x" />、<InlineMath math="\sin x" />、<InlineMath math="\cos x" /> のマクローリン多項式の剰余項 <InlineMath math="R_n(x)" /> は、任意の <InlineMath math="x" /> に対し <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自然数 <InlineMath math="N" /> を <InlineMath math="N > 2|r|" /> となるようにとる。<InlineMath math="n > N" /> のとき</p>
                <BlockMath math="\dfrac{|r|^n}{n!} = \dfrac{|r|^N}{N!} \cdot \dfrac{|r|}{N + 1} \cdot \dfrac{|r|}{N + 2} \cdots \dfrac{|r|}{n}" />
                <p className="mt-2">であり、右辺の各因子 <InlineMath math="\dfrac{|r|}{k}" />（<InlineMath math="k > N" />）は <InlineMath math="\dfrac{1}{2}" /> 未満であるから、<InlineMath math="\dfrac{|r|^n}{n!} \leq \dfrac{|r|^N}{N!}\left(\dfrac{1}{2}\right)^{n - N}" /> となり、これは <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束する。</p>
                <p className="mt-2">剰余項については、Proposition 3.2-1 を <InlineMath math="f = e^x" /> に対し <InlineMath math="M_{n+1} = e^{|x|}" />、<InlineMath math="f = \sin, \cos" /> に対し <InlineMath math="M_{n+1} = 1" /> として適用すると、<InlineMath math="|R_n(x)| \leq M_{n+1}\dfrac{|x|^{n+1}}{(n + 1)!} \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な数値で、この収束の様子を見てみます。
            </p>

            <ContentBox type="example" title="Example 3.2-4 (階乗の優越の数値的な様子)">
                <p><InlineMath math="r = 10" /> のとき、<InlineMath math="\dfrac{10^n}{n!}" /> は <InlineMath math="n = 9, 10" /> で最大値 <InlineMath math="\dfrac{10^{10}}{10!} \approx 2755.7" /> をとり、その後は急速に減少して、<InlineMath math="n = 30" /> では約 <InlineMath math="3.8 \times 10^{-3}" /> となる。<InlineMath math="|r|" /> が大きいと、項が減り始めるまでにある程度の次数が必要であるが、その後は階乗が圧倒的に速く増大するため、必ず <InlineMath math="0" /> に収束する。</p>
            </ContentBox>

            <p>
                この事実がテイラー近似の精度を支えている理由を、補足しておきます。
            </p>

            <ContentBox type="remark" title={<span><InlineMath math="(n+1)!" /> の威力 —— 多項式近似はなぜ「良い」のか</span>}>
                <p className="leading-relaxed">
                    誤差評価 <InlineMath math="\frac{M|x-a|^{n+1}}{(n+1)!}" /> において、
                    階乗 <InlineMath math="(n+1)!" /> の成長速度は <InlineMath math="|x-a|^{n+1}" /> の成長速度をはるかに上回ります。
                    具体的には、任意の実数 <InlineMath math="r" /> に対して、
                </p>
                <BlockMath math="\lim_{n \to \infty} \frac{r^n}{n!} = 0" />
                <p className="leading-relaxed">
                    が成り立ちます。これは<InlineMath math="e^x" /> や <InlineMath math="\sin x" />, <InlineMath math="\cos x" /> のマクローリン級数がすべての実数で収束する根本的な理由です。
                    一方、<InlineMath math="\frac{1}{1+x}" /> のように <InlineMath math="M_{n+1}" /> 自体が急成長する関数では、
                    収束する <InlineMath math="x" /> の範囲（収束半径）が制限されます。
                </p>
            </ContentBox>



            <p className="leading-relaxed">
                この節で扱った「剰余項の評価と精度」の内容を、次にまとめます。続く §3.3 では「マクローリン展開と収束半径」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ラグランジュ剰余項から、<InlineMath math="|R_n(x)| \leq \frac{M_{n+1}}{(n+1)!}|x-a|^{n+1}" /> という誤差の上界が得られる（Proposition 3.2-1）。</li>
                    <li><InlineMath math="e^x, \sin x, \cos x" /> は <InlineMath math="|f^{(n+1)}| \leq M" /> （一様有界）であるため、マクローリン級数がすべての実数で収束する。</li>
                    <li>階乗 <InlineMath math="(n+1)!" /> のべき乗に対する圧倒的な成長速度が、テイラー近似の精度の根拠である。</li>
                    <li>任意の <InlineMath math="r" /> に対して <InlineMath math="\dfrac{r^n}{n!} \to 0" /> であり、これによって <InlineMath math="e^x" />、<InlineMath math="\sin x" />、<InlineMath math="\cos x" /> の剰余項はすべての <InlineMath math="x" /> で <InlineMath math="0" /> に収束する（Proposition 3.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
