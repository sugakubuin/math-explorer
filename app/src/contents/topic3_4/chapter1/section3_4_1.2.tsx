import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1, Fig1_2_2 } from '../figures/Figures';

export default function PointwiseConvergenceAndDirichletTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                フーリエ級数が各点で元の関数に収束するかどうかを調べます。部分和はディリクレ核と呼ばれる三角多項式との積分で表せるので、問題はこの核の性質に帰着します。主定理は、区分的 <InlineMath math="C^1" /> 級の関数では、部分和が各点で左右極限の平均に収束するというディリクレの定理です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分和とディリクレ核</h2>

            <p className="leading-relaxed">
                級数の収束は部分和の収束として定義されます。フーリエ級数では、正負の添字を対称に取った部分和を考えます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (部分和)">
                <p><InlineMath math="f \in L^1(\mathbb{T})" /> と <InlineMath math="N \ge 0" /> に対して</p>
                <BlockMath math="\begin{aligned} S_N f(x) &= \sum_{n=-N}^{N} c_n e^{inx} \\ &= \frac{a_0}{2} + \sum_{n=1}^{N}(a_n\cos nx + b_n\sin nx) \end{aligned}" />
                <p>を <InlineMath math="f" /> の <InlineMath math="N" /> 次の<b>フーリエ部分和（partial sum）</b>という。フーリエ級数が点 <InlineMath math="x" /> で収束するとは、<InlineMath math="N \to \infty" /> で <InlineMath math="S_N f(x)" /> が収束することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (一次関数の部分和)">
                <p>Example 1.1-6 より、<InlineMath math="f(x) = x" />（<InlineMath math="-\pi < x < \pi" />）では <InlineMath math="b_n = 2(-1)^{n+1}/n" /> なので</p>
                <BlockMath math="\begin{aligned} S_1 f(x) &= 2\sin x, \\ S_3 f(x) &= 2\sin x - \sin 2x + \frac{2}{3}\sin 3x \end{aligned}" />
                <p>である。<InlineMath math="x = \pi/2" /> では <InlineMath math="S_1 f = 2" />、<InlineMath math="S_3 f = 2 - 0 - 2/3 = 4/3" /> であり、真の値 <InlineMath math="\pi/2 \approx 1.571" /> の両側を振動しながら近づいている。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>一次関数の部分和。<InlineMath math="f(x)=x" /> に対し、<InlineMath math="x=\pi/2" /> で <InlineMath math="S_1f=2" />、<InlineMath math="S_3f=4/3" />、<InlineMath math="f=\pi/2\approx 1.571" /> である。</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">
                係数の定義を部分和に代入すると、和の部分は <InlineMath math="f" /> によらない関数にまとまります。それがディリクレ核です。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (ディリクレ核)">
                <p><InlineMath math="N \ge 0" /> に対して、三角多項式</p>
                <BlockMath math="D_N(t) = \sum_{k=-N}^{N} e^{ikt} = 1 + 2\sum_{k=1}^{N}\cos kt" />
                <p>を<b>ディリクレ核（Dirichlet kernel）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (ディリクレ核の値)">
                <p><InlineMath math="D_0(t) = 1" />、<InlineMath math="D_1(t) = 1 + 2\cos t" /> である。<InlineMath math="t = 0" /> では各項が 1 なので <InlineMath math="D_N(0) = 2N + 1" /> であり、これは <InlineMath math="|D_N|" /> の最大値である。一方 <InlineMath math="D_1(\pi) = -1" /> のように、ディリクレ核は負の値も取る。</p>
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<>ディリクレ核。<InlineMath math="D_0=1" />、<InlineMath math="D_1(t)=1+2\cos t" /> であり、<InlineMath math="D_N(0)=2N+1" /> が最大値で、<InlineMath math="D_1(\pi)=-1" /> のように負の値もとる。</>}>
                <Fig1_2_2 />
            </Figure>

            <p className="leading-relaxed">
                ディリクレ核には閉じた形の表示があり、部分和はこの核との積分になります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (ディリクレ核の性質)">
                <p>(1) <InlineMath math="t \notin 2\pi\mathbb{Z}" /> に対して</p>
                <BlockMath math="D_N(t) = \frac{\sin\left((N + \tfrac{1}{2})t\right)}{\sin(t/2)}" />
                <p>である。</p>
                <p>(2) <InlineMath math="D_N" /> は偶関数で、<InlineMath math="\displaystyle \frac{1}{2\pi}\int_{-\pi}^{\pi}D_N(t)\,dt = 1" /> である。</p>
                <p>(3) <InlineMath math="f \in L^1(\mathbb{T})" /> に対して次が成り立つ。</p>
                <BlockMath math="S_N f(x) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x - t)D_N(t)\,dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 公比 <InlineMath math="e^{it} \neq 1" /> の等比数列の和なので</p>
                <BlockMath math="\begin{aligned} D_N(t) &= e^{-iNt}\cdot\frac{e^{i(2N+1)t} - 1}{e^{it} - 1} \\ &= \frac{e^{i(N+1/2)t} - e^{-i(N+1/2)t}}{e^{it/2} - e^{-it/2}} \end{aligned}" />
                <p>である（2行目は分子と分母に <InlineMath math="e^{-it/2}" /> を掛けた）。分子は <InlineMath math="2i\sin((N+1/2)t)" />、分母は <InlineMath math="2i\sin(t/2)" /> である。</p>
                <p>(2) 偶関数であることは余弦の和の形から明らかである。Proposition 1.1-1 より <InlineMath math="k \neq 0" /> の項の積分は 0 なので、平均値は <InlineMath math="k = 0" /> の項の 1 である。</p>
                <p>(3) 有限和と積分は交換できるので</p>
                <BlockMath math="\begin{aligned} S_N f(x) &= \sum_{n=-N}^{N}\frac{1}{2\pi}\int_{-\pi}^{\pi}f(y)e^{in(x-y)}\,dy \\ &= \frac{1}{2\pi}\int_{-\pi}^{\pi}f(y)D_N(x - y)\,dy \end{aligned}" />
                <p>となる。<InlineMath math="t = x - y" /> と置換し、被積分関数の周期性で積分区間を <InlineMath math="[-\pi, \pi]" /> に戻せば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                閉じた形の表示が定義と一致することを、<InlineMath math="N = 1" /> で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.2-3 (閉じた形の検証)">
                <p>3倍角の公式 <InlineMath math="\sin 3\theta = 3\sin\theta - 4\sin^3\theta" /> を <InlineMath math="\theta = t/2" /> に使うと</p>
                <BlockMath math="\begin{aligned} \frac{\sin(3t/2)}{\sin(t/2)} &= 3 - 4\sin^2(t/2) \\ &= 3 - 2(1 - \cos t) = 1 + 2\cos t \end{aligned}" />
                <p>となり、<InlineMath math="D_1(t)" /> に一致する。<InlineMath math="t \to 0" /> の極限は <InlineMath math="3 = D_1(0)" /> で、閉じた形は <InlineMath math="t = 0" /> まで連続に延びる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ディリクレ核の形は、各点収束が簡単ではない理由を示しています。
            </p>

            <ContentBox type="remark" title="ディリクレ核の難点">
                <p><InlineMath math="D_N" /> は原点で高さ <InlineMath math="2N+1" /> の山を持ちますが、その外側でも振幅がほぼ <InlineMath math="1/|\sin(t/2)|" /> の振動を続け、符号を激しく変えます。実際、<InlineMath math="\displaystyle \frac{1}{2\pi}\int_{-\pi}^{\pi}|D_N(t)|\,dt" />（ルベーグ定数）は <InlineMath math="\frac{4}{\pi^2}\log N" /> 程度の速さで発散することが知られています。このため、連続関数であってもフーリエ級数がある点で発散する例が存在します（デュ・ボア＝レーモンの例）。各点収束を保証するには、連続性より強い条件が必要です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディリクレの定理</h2>

            <p className="leading-relaxed">
                収束を保証する条件として、跳びを許しつつ各区間では滑らかな関数のクラスを導入します。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.2-3 (区分的 <InlineMath math="C^1" /> 級関数)</span>}>
                <p>周期 <InlineMath math="2\pi" /> の関数 <InlineMath math="f" /> が<b>区分的 <InlineMath math="C^1" /> 級（piecewise <InlineMath math="C^1" />）</b>であるとは、分点 <InlineMath math="-\pi = x_0 < x_1 < \cdots < x_r = \pi" /> が存在して、各開区間 <InlineMath math="(x_{j-1}, x_j)" /> 上で <InlineMath math="f" /> が <InlineMath math="C^1" /> 級であり、<InlineMath math="f" /> と <InlineMath math="f'" /> が各分点で片側極限を持つことをいう。点 <InlineMath math="x" /> での右極限と左極限を <InlineMath math="f(x+0)" />、<InlineMath math="f(x-0)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-4 (区分的 <InlineMath math="C^1" /> 級関数の例)</span>}>
                <p>(1) 矩形波 <InlineMath math="\mathrm{sgn}\,x" /> は分点 <InlineMath math="0, \pm\pi" /> を除いて定数であり、区分的 <InlineMath math="C^1" /> 級である。<InlineMath math="x = 0" /> では <InlineMath math="f(0+0) = 1" />、<InlineMath math="f(0-0) = -1" /> である。</p>
                <p>(2) <InlineMath math="x" />（<InlineMath math="-\pi < x < \pi" />）と <InlineMath math="|x|" /> の周期延長も区分的 <InlineMath math="C^1" /> 級である。前者は <InlineMath math="x = \pm\pi" /> で跳び、後者は連続だが <InlineMath math="x = 0" /> で微分できない。</p>
                <p>(3) <InlineMath math="\sqrt{|x|}" /> の周期延長は区分的 <InlineMath math="C^1" /> 級でない。導関数 <InlineMath math="\mathrm{sgn}(x)/(2\sqrt{|x|})" /> が <InlineMath math="x \to 0" /> で発散し、片側極限を持たないからである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                区分的 <InlineMath math="C^1" /> 級の関数について、部分和の極限は次のように決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (ディリクレの定理)">
                <p>周期 <InlineMath math="2\pi" /> の関数 <InlineMath math="f" /> が区分的 <InlineMath math="C^1" /> 級ならば、すべての <InlineMath math="x \in \mathbb{R}" /> で</p>
                <BlockMath math="\lim_{N\to\infty} S_N f(x) = \frac{f(x+0) + f(x-0)}{2}" />
                <p>が成り立つ。特に、<InlineMath math="f" /> が連続な点では <InlineMath math="S_N f(x) \to f(x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> を固定する。<InlineMath math="D_N" /> は偶関数なので、Proposition 1.2-1 (3) の積分を <InlineMath math="[0, \pi]" /> と <InlineMath math="[-\pi, 0]" /> に分けて後者で <InlineMath math="t \mapsto -t" /> とすると</p>
                <BlockMath math="S_N f(x) = \frac{1}{2\pi}\int_0^{\pi}\big(f(x+t) + f(x-t)\big)D_N(t)\,dt" />
                <p>となる。また Proposition 1.2-1 (2) と偶関数性から <InlineMath math="\displaystyle \frac{1}{2\pi}\int_0^\pi D_N = \frac{1}{2}" /> である。よって</p>
                <BlockMath math="\begin{aligned} &S_N f(x) - \frac{f(x+0) + f(x-0)}{2} \\ &= \frac{1}{2\pi}\int_0^{\pi}\big(g_+(t) + g_-(t)\big)\sin\big((N + \tfrac{1}{2})t\big)\,dt \end{aligned}" />
                <p>と書ける。ここで <InlineMath math="0 < t \le \pi" /> に対して</p>
                <BlockMath math="g_{\pm}(t) = \frac{f(x \pm t) - f(x \pm 0)}{\sin(t/2)}" />
                <p>とおいた。</p>
                <p><InlineMath math="g_+" /> が <InlineMath math="(0, \pi]" /> 上で有界であることを示す。<InlineMath math="x" /> の右側の最初の分点までの区間 <InlineMath math="(x, x + \delta)" /> では <InlineMath math="f" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="f'" /> は片側極限を持つので有界（<InlineMath math="|f'| \le M" />）である。<InlineMath math="f" /> をこの区間の左端で <InlineMath math="f(x+0)" /> と定めると、閉区間で連続になり、平均値の定理から <InlineMath math="0 < t < \delta" /> で <InlineMath math="|f(x+t) - f(x+0)| \le Mt" /> となる。<InlineMath math="0 < t \le \pi" /> では <InlineMath math="\sin(t/2) \ge t/\pi" /> なので、<InlineMath math="|g_+(t)| \le \pi M" /> である。<InlineMath math="\delta \le t \le \pi" /> では分子は有界、分母は <InlineMath math="\sin(\delta/2) > 0" /> 以上なので、やはり有界である。<InlineMath math="g_-" /> も同様である。</p>
                <p>したがって <InlineMath math="g = g_+ + g_-" /> は <InlineMath math="(0, \pi]" /> 上で有界かつ可測である。加法定理 <InlineMath math="\sin((N+\tfrac{1}{2})t) = \sin Nt\cos\tfrac{t}{2} + \cos Nt\sin\tfrac{t}{2}" /> を用いると、上の積分は</p>
                <BlockMath math="\int_0^{\pi}g(t)\cos\tfrac{t}{2}\,\sin Nt\,dt + \int_0^{\pi}g(t)\sin\tfrac{t}{2}\,\cos Nt\,dt" />
                <p>となる。<InlineMath math="g(t)\cos\frac{t}{2}" /> と <InlineMath math="g(t)\sin\frac{t}{2}" /> を <InlineMath math="(0, \pi]" /> の外で 0 とした周期関数は <InlineMath math="L^1(\mathbb{T})" /> に属し、上の2つの積分はその <InlineMath math="b_N" />、<InlineMath math="a_N" /> の <InlineMath math="\pi" /> 倍である。Theorem 1.1-1 と Proposition 1.1-2 (1) より、これらは <InlineMath math="N \to \infty" /> で 0 に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ディリクレの定理を使うと、展開式に特定の点を代入して級数の和を求めることができます。
            </p>

            <ContentBox type="example" title="Example 1.2-5 (矩形波の各点収束とライプニッツの級数)">
                <p>Example 1.1-5 の矩形波 <InlineMath math="f" /> は区分的 <InlineMath math="C^1" /> 級である。不連続点 <InlineMath math="x = 0" /> では、部分和は左右極限の平均 <InlineMath math="(1 + (-1))/2 = 0" /> に収束する（実際、各項が 0 である）。連続点 <InlineMath math="x = \pi/2" /> では <InlineMath math="f(\pi/2) = 1" /> に収束する。<InlineMath math="\sin(n\pi/2)" /> は <InlineMath math="n = 1, 3, 5, \ldots" /> で <InlineMath math="1, -1, 1, \ldots" /> なので</p>
                <BlockMath math="1 = \frac{4}{\pi}\left(1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots\right)" />
                <p>となり、ライプニッツの級数 <InlineMath math="1 - \frac{1}{3} + \frac{1}{5} - \cdots = \frac{\pi}{4}" /> が得られる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-6 (バーゼル問題)">
                <p><InlineMath math="f(x) = x^2" />（<InlineMath math="-\pi \le x \le \pi" />）を周期延長すると、連続で区分的 <InlineMath math="C^1" /> 級の偶関数になる。<InlineMath math="\displaystyle a_0 = \frac{1}{\pi}\int_{-\pi}^{\pi}x^2\,dx = \frac{2\pi^2}{3}" /> であり、<InlineMath math="n \ge 1" /> では部分積分を2回行って</p>
                <BlockMath math="\begin{aligned} a_n &= \frac{2}{\pi}\int_0^{\pi}x^2\cos nx\,dx = -\frac{4}{\pi n}\int_0^{\pi}x\sin nx\,dx \\ &= -\frac{4}{\pi n}\cdot\frac{\pi(-1)^{n+1}}{n} = \frac{4(-1)^n}{n^2} \end{aligned}" />
                <p>となる（<InlineMath math="\displaystyle \int_0^\pi x\sin nx\,dx" /> は Example 1.1-6 で計算した）。Theorem 1.2-1 より、すべての <InlineMath math="x \in [-\pi, \pi]" /> で</p>
                <BlockMath math="x^2 = \frac{\pi^2}{3} + 4\sum_{n=1}^\infty\frac{(-1)^n}{n^2}\cos nx" />
                <p>である。<InlineMath math="x = \pi" /> を代入すると <InlineMath math="(-1)^n\cos n\pi = 1" /> なので <InlineMath math="\pi^2 = \frac{\pi^2}{3} + 4\sum\frac{1}{n^2}" /> となり、</p>
                <BlockMath math="\sum_{n=1}^\infty\frac{1}{n^2} = \frac{\pi^2}{6}" />
                <p>を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ディリクレの定理の証明から、収束についての重要な原理が読み取れます。
            </p>

            <ContentBox type="remark" title="局所性原理">
                <p>証明では、<InlineMath math="g_\pm" /> が可積分であることだけを使いました。<InlineMath math="f" /> を点 <InlineMath math="x" /> の近傍の外で変更しても、<InlineMath math="g_\pm" /> の可積分性は変わりません。したがって、点 <InlineMath math="x" /> での部分和が収束するかどうか、および極限の値は、<InlineMath math="x" /> の近くでの <InlineMath math="f" /> の振る舞いだけで決まります（リーマンの局所性原理）。また、証明は <InlineMath math="x" /> で片側の差商が有界であれば同じように進むので、区分的 <InlineMath math="C^1" /> 級という条件は「各点で片側リプシッツ条件を満たす」程度まで弱められます。一方、Remark「ディリクレ核の難点」で述べたように、連続性だけでは不十分です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「フーリエ級数の各点収束（ディリクレの定理）」を学びました。大切な点を次に整理します。続く §1.3 では「パーセバルの等式と<InlineMath math="L^2" />収束」に進みます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>部分和はディリクレ核 <InlineMath math="D_N(t) = \sin((N+\frac{1}{2})t)/\sin(t/2)" /> との積分で表される。</li>
                    <li>ディリクレ核は平均値 1 を持つが、符号を変えながら振動し、その <InlineMath math="L^1" /> ノルムは発散する。</li>
                    <li>区分的 <InlineMath math="C^1" /> 級の周期関数では、部分和は各点で左右極限の平均に収束する（ディリクレの定理）。</li>
                    <li>証明の鍵は、差商を <InlineMath math="\sin(t/2)" /> で割った関数の可積分性と、リーマン＝ルベーグの補題である。</li>
                    <li>展開式に特定の点を代入すると、ライプニッツの級数やバーゼル問題の値が得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
