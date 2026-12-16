import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function EpsilonDeltaLimitDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                高校数学や1変数の微分積分では、「<InlineMath math="x" /> が <InlineMath math="a" /> に近づくとき、<InlineMath math="f(x)" /> は <InlineMath math="L" /> に近づく」という極限の概念を直感的に扱ってきました。
                しかし、「近づく」とは一体どの程度のことを指すのでしょうか？ この曖昧さを排除し、極限を厳密に定義するのが
                <strong><InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法</strong>です。
                本節では、この論法の根幹にある極限の定義を学び、具体例を通じてその使い方を確認します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 定義</h2>

            <p>
                「近づく」という言葉は日常語としては便利ですが、「どこまで近づけば近づいたと言えるのか」「近づきながら値を取らない点はどう扱うのか」といった問いに答えられません。微分や積分、級数の収束といった解析学のあらゆる概念は極限の上に築かれているので、まず「近づく」を不等式だけで言い表す必要があります。次の定義がその答えです。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.1-1 (関数の極限：<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> による定義)</span>}>
                <p className="leading-relaxed">
                    関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> の近くで定義されているとする（ただし <InlineMath math="x = a" /> 自身では定義されていなくてもよい）。
                    このとき、
                </p>
                <BlockMath math="\lim_{x \to a} f(x) = L" />
                <p className="leading-relaxed">
                    であるとは、次の条件が成り立つことをいう：
                </p>
                <BlockMath math="\begin{aligned} \forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \; 0 < |x - a| < \delta & \\ \implies |f(x) - L| &< \varepsilon \end{aligned}" />
                <p className="leading-relaxed mt-2">
                    すなわち、「どんなに小さな正の数 <InlineMath math="\varepsilon" /> を与えられても、適切に正の数 <InlineMath math="\delta" /> を選べば、
                    <InlineMath math="x" /> と <InlineMath math="a" /> の距離が <InlineMath math="\delta" /> 未満であるような（ただし <InlineMath math="x \neq a" /> の）すべての <InlineMath math="x" /> に対して、
                    <InlineMath math="f(x)" /> と <InlineMath math="L" /> の距離を <InlineMath math="\varepsilon" /> 未満にできる」という意味である。
                </p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-1 (<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法による極限の証明例)</span>}>
                <p className="leading-relaxed">
                    <InlineMath math="\displaystyle \lim_{x \to 3} (2x + 1) = 7" /> を <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 定義に基づいて証明する。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>証明：</strong>任意の <InlineMath math="\varepsilon > 0" /> が与えられたとする。<InlineMath math="\delta = \frac{\varepsilon}{2}" /> とおく。
                </p>
                <p className="leading-relaxed mt-2">
                    このとき、<InlineMath math="0 < |x - 3| < \delta" /> なる任意の <InlineMath math="x" /> に対して、
                </p>
                <BlockMath math="\begin{aligned} |f(x) - L| &= |(2x + 1) - 7| = |2x - 6| \\ &= 2|x - 3| < 2\delta \\ &= 2 \cdot \frac{\varepsilon}{2} = \varepsilon \end{aligned}" />
                <p className="leading-relaxed">
                    となる。よって、任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta = \frac{\varepsilon}{2} > 0" /> とおくことで定義の条件が満たされ、
                    <InlineMath math="\displaystyle \lim_{x \to 3} (2x + 1) = 7" /> が示された。
                </p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<><InlineMath math="\displaystyle \lim_{x\to 3}(2x+1)=7" /> の <InlineMath math="\varepsilon" />-<InlineMath math="\delta" />。<InlineMath math="\varepsilon=1" /> のとき <InlineMath math="\delta=1/2" /> とすると、グラフは <InlineMath math="7" /> の <InlineMath math="\varepsilon" /> 近傍の帯に入る。</>}>
                <Fig1_1_1 />
            </Figure>

            <p>
                この定義の高度に形式的な見た目には圧倒されるかもしれませんが、その本質は意外にシンプルです。
                「どんなに近づけよと挑戦されても、必ず応えられる」——これを「ゲーム」の比喩で読み解くと、理解が深まります。
            </p>


            <ContentBox type="remark" title={<span>「<InlineMath math="x" /> が <InlineMath math="a" /> に近づくとき <InlineMath math="f(x)" /> が <InlineMath math="L" /> に近づく」を <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> で読む方法</span>}>
                <p className="leading-relaxed">
                    <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 定義を理解するための鍵は、「相手（<InlineMath math="\varepsilon" />）が先に動き、自分（<InlineMath math="\delta" />）が後から対応する」という<strong>ゲーム的な構造</strong>にあります。
                </p>
                <ol className="list-decimal pl-6 space-y-2 mt-2">
                    <li>
                        <strong>相手のターン：</strong>相手が「<InlineMath math="f(x)" /> を <InlineMath math="L" /> から <InlineMath math="\varepsilon" /> 以内に近づけよ」と要求します。<InlineMath math="\varepsilon" /> はどんなに小さくてもかまいません。
                    </li>
                    <li>
                        <strong>自分のターン：</strong>自分がそれに応じて「<InlineMath math="x" /> を <InlineMath math="a" /> から <InlineMath math="\delta" /> 以内に取れば大丈夫だ」と <InlineMath math="\delta" /> を提示します。
                    </li>
                    <li>
                        <strong>検証：</strong>実際に <InlineMath math="0 < |x - a| < \delta" /> なるすべての <InlineMath math="x" /> で <InlineMath math="|f(x) - L| < \varepsilon" /> が成り立てば、自分の勝ちです。
                    </li>
                </ol>
                <p className="leading-relaxed mt-2">
                    極限が <InlineMath math="L" /> であるとは、この「ゲーム」で<strong>どんな <InlineMath math="\varepsilon > 0" /> に対しても自分が必ず勝てる戦略（<InlineMath math="\delta" /> の選び方）が存在する</strong>ことを意味します。
                </p>
                <p className="leading-relaxed mt-2">
                    注意すべき点として、<InlineMath math="\delta" /> は一般に <InlineMath math="\varepsilon" /> に依存します。
                    つまり、<InlineMath math="\varepsilon" /> が小さくなれば <InlineMath math="\delta" /> も小さくしなければならないのが普通です。
                    定義の中の <InlineMath math="0 < |x - a|" /> という条件は、<InlineMath math="x = a" /> を除外しています。
                    これは極限の概念が「<InlineMath math="x" /> が <InlineMath math="a" /> に限りなく近づくときの挙動」に関心を持ち、<InlineMath math="x = a" /> での値には関知しないためです。
                </p>
            </ContentBox>

            <p>
                ゲームの比喩で定義の構造をつかんだところで、<InlineMath math="\delta" /> の選び方に工夫がいる二次関数の例に進みます。
            </p>



            <ContentBox type="example" title="Example 1.1-2 (二次関数の極限)">
                <p className="leading-relaxed">
                    <InlineMath math="\displaystyle \lim_{x \to 2} x^2 = 4" /> を <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 定義に基づいて証明する。
                </p>
                <p className="leading-relaxed mt-2">
                    <strong>証明：</strong>任意の <InlineMath math="\varepsilon > 0" /> が与えられたとする。
                    まず、<InlineMath math="|x - 2|" /> が十分に小さいとき <InlineMath math="|x^2 - 4|" /> を制御するために因数分解する。
                </p>
                <BlockMath math="|x^2 - 4| = |x - 2| \cdot |x + 2|" />
                <p className="leading-relaxed">
                    <InlineMath math="|x + 2|" /> を上から抑えたい。まず <InlineMath math="|x - 2| < 1" /> と仮定すれば <InlineMath math="1 < x < 3" /> であるから <InlineMath math="|x + 2| < 5" /> となる。
                </p>
                <p className="leading-relaxed mt-2">
                    そこで、<InlineMath math="\delta = \min\left(1, \frac{\varepsilon}{5}\right)" /> とおく。このとき、<InlineMath math="0 < |x - 2| < \delta" /> なる任意の <InlineMath math="x" /> に対して、
                </p>
                <BlockMath math="|x^2 - 4| = |x - 2| \cdot |x + 2| < \frac{\varepsilon}{5} \cdot 5 = \varepsilon" />
                <p className="leading-relaxed">
                    となる。よって <InlineMath math="\displaystyle \lim_{x \to 2} x^2 = 4" /> が示された。
                </p>
                <p className="leading-relaxed mt-2">
                    この例では、<InlineMath math="\delta" /> を選ぶ際に<strong>「事前に <InlineMath math="|x - a|" /> の範囲を制限して他の因子を抑える」</strong>というテクニックが使われている。
                    <InlineMath math="\delta = \min(1, \varepsilon/5)" /> のように2つの条件の最小値をとるのは、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法の典型的な手法である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (振動する関数の極限の非存在)">
                <p><InlineMath math="\displaystyle \lim_{x \to 0} \sin\dfrac{1}{x}" /> が存在しないことを示す。極限が存在して値が <InlineMath math="L" /> であるとする。<InlineMath math="\varepsilon = \tfrac{1}{2}" /> に対応する <InlineMath math="\delta > 0" /> が存在して、<InlineMath math="0 < |x| < \delta" /> ならば <InlineMath math="\left|\sin\dfrac{1}{x} - L\right| < \tfrac{1}{2}" /> となる。</p>
                <p className="mt-2">十分大きな自然数 <InlineMath math="n" /> をとり、<InlineMath math="x_n = \dfrac{1}{2n\pi + \pi/2}" />、<InlineMath math="x_n' = \dfrac{1}{2n\pi + 3\pi/2}" /> がともに <InlineMath math="\delta" /> 未満になるようにする。このとき <InlineMath math="\sin\dfrac{1}{x_n} = 1" />、<InlineMath math="\sin\dfrac{1}{x_n'} = -1" /> であるから、<InlineMath math="|1 - L| < \tfrac{1}{2}" /> かつ <InlineMath math="|-1 - L| < \tfrac{1}{2}" /> が成り立つ。三角不等式より</p>
                <BlockMath math="2 = |1 - (-1)| \leq |1 - L| + |L + 1| < 1" />
                <p className="mt-2">となり矛盾する。よって極限は存在しない。</p>
            </ContentBox>

            <p>
                ここまでは <InlineMath math="x" /> が <InlineMath math="a" /> の両側から近づく場合だけを考えてきました。しかし、たとえば符号関数や <InlineMath math="\sqrt{x}" /> のように、右から近づくときと左から近づくときで様子の違う関数もあります。そこで、近づく向きを片側に限った極限を定義しておきます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">片側極限と無限大での極限</h2>

            <p>
                極限の定義では、点 <InlineMath math="a" /> の両側から近づくことを区別せずに扱いました。しかし、関数が点の左右で異なる値に近づく場合や、区間の端点でのみ定義されている場合には、片側ずつ近づく様子を別々に調べる必要があります。また、変数が限りなく大きくなるときの挙動や、値が限りなく大きくなる現象も同じ枠組みで扱いたくなります。そこで、片側極限と無限大に関する極限を次のように定めます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (右側極限・左側極限)">
                <p>関数 <InlineMath math="f" /> が <InlineMath math="a" /> の右側（<InlineMath math="a < x < a + r" />）で定義されているとき、<InlineMath math="x" /> が <InlineMath math="a" /> に右から近づくときの <b>右側極限（right-hand limit）</b> <InlineMath math="\displaystyle \lim_{x \to a+} f(x) = L" /> を次で定める：</p>
                <BlockMath math="\begin{aligned} &\forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \\ &\quad a < x < a + \delta \implies |f(x) - L| < \varepsilon \end{aligned}" />
                <p className="mt-2">同様に、<InlineMath math="a - r < x < a" /> で定義されているとき、<b>左側極限（left-hand limit）</b> <InlineMath math="\displaystyle \lim_{x \to a-} f(x) = L" /> を、<InlineMath math="a - \delta < x < a" /> ならば <InlineMath math="|f(x) - L| < \varepsilon" /> となることとして定める。両者をあわせて<b>片側極限（one-sided limit）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (片側極限の計算)">
                <p><InlineMath math="\displaystyle \lim_{x \to 0+} \sqrt{x} = 0" /> を示す。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="\delta = \varepsilon^2" /> とおくと、<InlineMath math="0 < x < \delta" /> ならば <InlineMath math="|\sqrt{x} - 0| = \sqrt{x} < \sqrt{\delta} = \varepsilon" /> となる。</p>
                <p className="mt-2">また、<InlineMath math="f(x) = \dfrac{|x|}{x}" /> <InlineMath math="(x \neq 0)" /> では、<InlineMath math="x > 0" /> のとき <InlineMath math="f(x) = 1" />、<InlineMath math="x < 0" /> のとき <InlineMath math="f(x) = -1" /> であるから、<InlineMath math="\displaystyle \lim_{x \to 0+} f(x) = 1" />、<InlineMath math="\displaystyle \lim_{x \to 0-} f(x) = -1" /> となり、左右の片側極限が異なる。</p>
            </ContentBox>

            <p>
                次に、<InlineMath math="x" /> を限りなく大きくしたときの挙動や、値が限りなく大きくなる現象も同じ発想で定式化します。「十分大きい」「限りなく大きい」を、それぞれ数 <InlineMath math="M" /> を使った不等式で言い換えるのがポイントです。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (無限大での極限・無限大への発散)">
                <p>関数 <InlineMath math="f" /> が <InlineMath math="(R, \infty)" /> で定義されているとき、<b>無限大での極限（limit at infinity）</b> <InlineMath math="\displaystyle \lim_{x \to \infty} f(x) = L" /> を次で定める：</p>
                <BlockMath math="\forall \varepsilon > 0, \; \exists M > 0 \; \text{ s.t. } \; x > M \implies |f(x) - L| < \varepsilon" />
                <p className="mt-2">また、<InlineMath math="a" /> の近くで定義された <InlineMath math="f" /> について、<b>無限大への発散（divergence to infinity）</b> <InlineMath math="\displaystyle \lim_{x \to a} f(x) = \infty" /> を次で定める：</p>
                <BlockMath math="\forall M > 0, \; \exists \delta > 0 \; \text{ s.t. } \; 0 < |x - a| < \delta \implies f(x) > M" />
                <p className="mt-2"><InlineMath math="x \to -\infty" /> や <InlineMath math="-\infty" /> への発散も、不等式の向きを入れ替えて同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-5 (無限大に関する極限の証明)">
                <p><InlineMath math="\displaystyle \lim_{x \to \infty} \dfrac{1}{x} = 0" /> を示す。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="M = \dfrac{1}{\varepsilon}" /> とおくと、<InlineMath math="x > M" /> ならば <InlineMath math="\left|\dfrac{1}{x} - 0\right| = \dfrac{1}{x} < \dfrac{1}{M} = \varepsilon" /> となる。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \lim_{x \to 0} \dfrac{1}{x^2} = \infty" /> を示す。<InlineMath math="M > 0" /> に対し <InlineMath math="\delta = \dfrac{1}{\sqrt{M}}" /> とおくと、<InlineMath math="0 < |x| < \delta" /> ならば <InlineMath math="\dfrac{1}{x^2} > \dfrac{1}{\delta^2} = M" /> となる。一方、<InlineMath math="\dfrac{1}{x}" /> は <InlineMath math="x \to 0" /> で <InlineMath math="\infty" /> にも <InlineMath math="-\infty" /> にも発散しない（<InlineMath math="x > 0" /> では正、<InlineMath math="x < 0" /> では負の値をとる）。</p>
            </ContentBox>

            <p>
                片側極限と通常の極限の関係を整理しておきます。
            </p>

            <ContentBox type="remark" title="片側極限と極限の関係">
                <p><InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> であることは、右側極限と左側極限がともに存在して <InlineMath math="L" /> に等しいことと同値です。実際、通常の極限が <InlineMath math="L" /> なら条件の範囲を片側に狭めても成り立ちます。逆に両側の極限が <InlineMath math="L" /> なら、右側と左側の <InlineMath math="\delta" /> のうち小さい方をとれば <InlineMath math="0 < |x - a| < \delta" /> の範囲全体で <InlineMath math="|f(x) - L| < \varepsilon" /> となります。この同値は、高校や微分積分学の初歩で扱う「左右の極限が一致すること」を <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> で厳密に言い直したものです。</p>
            </ContentBox>

            <p>
                最後に、<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> の定義を、数列の収束という既知の概念に結びつけます。これによって、極限の存在や非存在の証明を数列の言葉に置き換えることができます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">数列による特徴づけ</h2>

            <ContentBox type="theorem" title="Theorem 1.1-1 (ハイネの定理)">
                <p><InlineMath math="f" /> を <InlineMath math="a" /> の近くで定義された関数とする。<InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> であることは、<InlineMath math="a" /> に収束するどんな数列 <InlineMath math="\{x_n\}" />（<InlineMath math="x_n \neq a" />）に対しても <InlineMath math="f(x_n) \to L" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（<InlineMath math="\Rightarrow" />）<InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> とし、<InlineMath math="x_n \to a" />、<InlineMath math="x_n \neq a" /> とする。<InlineMath math="\varepsilon > 0" /> に対して極限の定義の <InlineMath math="\delta > 0" /> をとる。<InlineMath math="x_n \to a" /> より、ある <InlineMath math="N" /> が存在して <InlineMath math="n \geq N" /> ならば <InlineMath math="|x_n - a| < \delta" /> となる。<InlineMath math="x_n \neq a" /> であるから <InlineMath math="0 < |x_n - a| < \delta" /> であり、<InlineMath math="|f(x_n) - L| < \varepsilon" /> を得る。よって <InlineMath math="f(x_n) \to L" /> である。</p>
                <p className="mt-2">（<InlineMath math="\Leftarrow" />）対偶を示す。<InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" /> が成り立たないとすると、ある <InlineMath math="\varepsilon_0 > 0" /> が存在して、どんな <InlineMath math="\delta > 0" /> に対しても <InlineMath math="0 < |x - a| < \delta" /> かつ <InlineMath math="|f(x) - L| \geq \varepsilon_0" /> をみたす <InlineMath math="x" /> がある。<InlineMath math="\delta = \dfrac{1}{n}" /> に対するそのような <InlineMath math="x" /> を <InlineMath math="x_n" /> とおくと、<InlineMath math="x_n \neq a" />、<InlineMath math="|x_n - a| < \dfrac{1}{n}" /> より <InlineMath math="x_n \to a" /> であるが、すべての <InlineMath math="n" /> で <InlineMath math="|f(x_n) - L| \geq \varepsilon_0" /> であるから <InlineMath math="f(x_n) \not\to L" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ハイネの定理は、特に極限が存在しないことを示す場面で威力を発揮します。2通りの近づき方で異なる極限値が得られれば、極限は存在しません。
            </p>

            <ContentBox type="example" title="Example 1.1-6 (数列による極限の非存在の証明)">
                <p><InlineMath math="x_n = \dfrac{1}{n\pi}" /> と <InlineMath math="x_n' = \dfrac{1}{2n\pi + \pi/2}" /> はどちらも <InlineMath math="0" /> に収束し、<InlineMath math="0" /> と異なる。このとき <InlineMath math="\sin\dfrac{1}{x_n} = \sin n\pi = 0" />、<InlineMath math="\sin\dfrac{1}{x_n'} = 1" /> であるから、<InlineMath math="f(x_n) \to 0" />、<InlineMath math="f(x_n') \to 1" /> であり、ハイネの定理より <InlineMath math="\displaystyle \lim_{x \to 0} \sin\dfrac{1}{x}" /> は存在しない。</p>
                <p className="mt-2">また、有理数で <InlineMath math="1" />、無理数で <InlineMath math="0" /> をとるディリクレ関数 <InlineMath math="D(x)" /> は、どの点 <InlineMath math="a" /> でも極限をもたない。実際、<InlineMath math="a" /> に収束する有理数列と無理数列をそれぞれとれば、<InlineMath math="D" /> の値の列は <InlineMath math="1" /> と <InlineMath math="0" /> にそれぞれ収束する。</p>
            </ContentBox>

            <p>
                こうして極限は、近づき方の全体に対する条件として定式化されました。なお、この厳密化の歴史的な背景を次に紹介しておきます。
            </p>


            <ContentBox type="remark" title={<span>歴史メモ：<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法の誕生</span>}>
                <p className="leading-relaxed">
                    <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法は、19世紀に<strong>カール・ワイエルシュトラス</strong>（Karl Weierstrass）によって確立されました。
                    それ以前にもオイラーやコーシーらが極限の概念を用いていましたが、その定義は直感的なものでした。
                    ワイエルシュトラスの定式化により、「無限小」という曖昧な概念が排除され、解析学の基礎が厳密に構築されました。
                    この厳密化は、19世紀の数学における最も重要な達成の一つとされています。
                </p>
            </ContentBox>



            <p className="leading-relaxed">
                以上で「<InlineMath math="\varepsilon" />-<InlineMath math="\delta" />による極限の定義」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「極限の一意性と極限の計算規則」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>「<InlineMath math="\displaystyle \lim_{x \to a} f(x) = L" />」の厳密な意味は、「任意の <InlineMath math="\varepsilon > 0" /> に対して、適切な <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="0 < |x - a| < \delta" /> ならば <InlineMath math="|f(x) - L| < \varepsilon" />」である。</li>
                    <li><InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 定義は「相手の要求（<InlineMath math="\varepsilon" />）に対して自分が応答（<InlineMath math="\delta" />）する」ゲーム的構造で理解できる。</li>
                    <li>具体的な証明では、<InlineMath math="|f(x) - L|" /> を <InlineMath math="|x - a|" /> で評価し、<InlineMath math="\delta" /> を <InlineMath math="\varepsilon" /> の関数として選ぶ。</li>
                    <li>片側極限・無限大での極限・無限大への発散も同じ <InlineMath math="\varepsilon" />-<InlineMath math="\delta" />（または <InlineMath math="\varepsilon" />-<InlineMath math="M" />）の形で定義され、極限が存在することは左右の片側極限が存在して一致することと同値である。</li>
                    <li>ハイネの定理により、極限は数列による収束の言葉で特徴づけられ、2通りの近づき方で異なる値が得られれば極限は存在しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
