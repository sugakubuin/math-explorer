import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_3_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>可測空間 <InlineMath math="(X, \mathcal{A})" /> 上の関数 <InlineMath math="f: X \to \mathbb{R}" /> が可測関数であることの定義を述べよ。また、<InlineMath math="f" /> が可測ならば、各 <InlineMath math="a \in \mathbb{R}" /> について <InlineMath math="\{f = a\}" /> が可測であることを説明せよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="a \in \mathbb{R}" /> について <InlineMath math="\{f > a\} = \{x \in X \mid f(x) > a\} \in \mathcal{A}" /> が成り立つとき、<InlineMath math="f" /> を可測関数という（Definition 2.1-1）。</p>
                        <p className="mt-4">Proposition 2.1-1 より <InlineMath math="\{f \ge a\}" /> と <InlineMath math="\{f \le a\}" /> はともに可測であり、</p>
                        <BlockMath math="\{f = a\} = \{f \ge a\} \cap \{f \le a\}" />
                        <p>なので、<InlineMath math="\{f = a\}" /> も可測である。<InlineMath math="\{a\}" /> がボレル集合であることから、Proposition 2.1-1 (5) を使ってもよい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>測度空間 <InlineMath math="(X, \mathcal{A}, \mu)" /> 上の実数値可測関数の列 <InlineMath math="f_n" /> と可測関数 <InlineMath math="f" /> について、次の定義を述べよ。</p>
                    <p>(1) <InlineMath math="f_n" /> が <InlineMath math="f" /> に概収束する。</p>
                    <p>(2) <InlineMath math="f_n" /> が <InlineMath math="f" /> に測度収束する。</p>
                    <ExerciseSolution>
                        <p>(1) 零集合 <InlineMath math="N" />（<InlineMath math="\mu(N) = 0" />）があって、すべての <InlineMath math="x \notin N" /> について <InlineMath math="f_n(x) \to f(x)" /> となることである（Definition 2.4-1）。</p>
                        <p className="mt-4">(2) 任意の <InlineMath math="\varepsilon > 0" /> について</p>
                        <BlockMath math="\lim_{n \to \infty} \mu(\{|f_n - f| \ge \varepsilon\}) = 0" />
                        <p>となることである（Definition 2.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p><InlineMath math="\mathbb{R}" /> 上の単関数</p>
                    <BlockMath math="s = \mathbf{1}_{[0, 3)} + \mathbf{1}_{[1, 2)} - 2 \cdot \mathbf{1}_{[2, 4)}" />
                    <p>を標準形（相異なる値 <InlineMath math="a_i" /> と <InlineMath math="A_i = \{s = a_i\}" /> による表示）に書き直せ。また、正部分 <InlineMath math="s^+" /> と負部分 <InlineMath math="s^-" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>区間ごとに値を計算すると、<InlineMath math="[0, 1)" /> で <InlineMath math="1" />、<InlineMath math="[1, 2)" /> で <InlineMath math="1 + 1 = 2" />、<InlineMath math="[2, 3)" /> で <InlineMath math="1 - 2 = -1" />、<InlineMath math="[3, 4)" /> で <InlineMath math="-2" />、それ以外で <InlineMath math="0" /> である。よって標準形は（Definition 2.3-1）</p>
                        <BlockMath math="\begin{aligned} s = {} &\mathbf{1}_{[0, 1)} + 2 \cdot \mathbf{1}_{[1, 2)} - \mathbf{1}_{[2, 3)} \\ &- 2 \cdot \mathbf{1}_{[3, 4)} + 0 \cdot \mathbf{1}_{\mathbb{R} \setminus [0, 4)} \end{aligned}" />
                        <p>である。Definition 2.2-1 より</p>
                        <BlockMath math="\begin{aligned} s^+ &= \mathbf{1}_{[0, 1)} + 2 \cdot \mathbf{1}_{[1, 2)}, \\ s^- &= \mathbf{1}_{[2, 3)} + 2 \cdot \mathbf{1}_{[3, 4)} \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p><InlineMath math="\mu" /> を <InlineMath math="[0, 1]" /> 上に制限したルベーグ測度とし、<InlineMath math="T: [0, 1] \to \mathbb{R}" /> を <InlineMath math="0 < x \le 1" /> で <InlineMath math="T(x) = -\log x" />、<InlineMath math="T(0) = 0" /> と定める。<InlineMath math="T" /> がルベーグ可測であることを示し、<InlineMath math="0 \le a < b" /> について像測度 <InlineMath math="T_*\mu([a, b])" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><b>可測性</b>：<InlineMath math="0 < x \le 1" /> では <InlineMath math="-\log x > a \iff x < e^{-a}" /> であり、<InlineMath math="T(0) = 0" /> である。よって</p>
                        <BlockMath math="\{T > a\} = \begin{cases} [0, 1] & (a < 0) \\ (0, e^{-a}) & (a \ge 0) \end{cases}" />
                        <p>であり、いずれもボレル集合なので <InlineMath math="T" /> は可測である（Definition 2.1-1）。</p>
                        <p className="mt-4"><b>像測度</b>：<InlineMath math="0 < a < b" /> ならば <InlineMath math="T^{-1}([a, b]) = [e^{-b}, e^{-a}]" />、<InlineMath math="a = 0" /> ならば <InlineMath math="T^{-1}([0, b]) = \{0\} \cup [e^{-b}, 1]" /> である。1点の測度は <InlineMath math="0" /> なので、どちらの場合も Definition 2.1-3 より</p>
                        <BlockMath math="T_*\mu([a, b]) = \mu(T^{-1}([a, b])) = e^{-a} - e^{-b}" />
                        <p>である。たとえば <InlineMath math="T_*\mu([0, \log 2]) = 1 - 1/2 = 1/2" /> である。この像測度は、確率論で指数分布と呼ばれるものである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="f_n" /> を可測空間 <InlineMath math="(X, \mathcal{A})" /> 上の実数値可測関数の列とする。<InlineMath math="f_n(x) \to 0" /> となる点 <InlineMath math="x" /> の集合 <InlineMath math="A" /> が</p>
                    <BlockMath math="A = \bigcap_{k=1}^\infty \bigcup_{n=1}^\infty \bigcap_{m=n}^\infty \Bigl\{|f_m| < \frac{1}{k}\Bigr\}" />
                    <p>と書けることを示し、<InlineMath math="A \in \mathcal{A}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f_m(x) \to 0" /> であることは、「任意の <InlineMath math="k \ge 1" /> について、ある <InlineMath math="n" /> があって、すべての <InlineMath math="m \ge n" /> で <InlineMath math="|f_m(x)| < 1/k" />」と同値である（<InlineMath math="\varepsilon" /> を <InlineMath math="1/k" /> に限ってよいのは、任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="1/k < \varepsilon" /> となる <InlineMath math="k" /> があるからである）。「任意の」を共通部分 <InlineMath math="\bigcap" />、「ある」を和集合 <InlineMath math="\bigcup" /> に置き換えると、与えられた表示を得る。</p>
                        <p className="mt-4"><InlineMath math="|f_m|" /> は可測なので（Proposition 2.2-1）、<InlineMath math="\{|f_m| < 1/k\}" /> は可測である（Proposition 2.1-1）。<InlineMath math="A" /> はこれらの可算個の共通部分と和集合を3回とったものなので、<InlineMath math="A \in \mathcal{A}" /> である（Proposition 1.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p><InlineMath math="[0, 2]" /> 上の <InlineMath math="f(x) = x^2" /> に対して、非負値可測関数を近似する単関数</p>
                    <BlockMath math="s_n = \sum_{k=1}^{n2^n} \frac{k - 1}{2^n} \mathbf{1}_{E_{n,k}} + n \mathbf{1}_{\{f \ge n\}}" />
                    <p>を考える。ここで <InlineMath math="E_{n,k} = \{(k - 1)2^{-n} \le f < k2^{-n}\}" /> である。<InlineMath math="s_1" /> を具体的に書き、<InlineMath math="s_2(1.2)" /> と <InlineMath math="s_2(1.5)" /> の値を求めよ。</p>
                    <ExerciseSolution>
                        <p><b><InlineMath math="s_1" /></b>：刻みは <InlineMath math="1/2" />、打ち切りの高さは <InlineMath math="1" /> である。<InlineMath math="x \in [0, 2]" /> について</p>
                        <BlockMath math="\begin{aligned} 0 \le x^2 < 1/2 &\iff 0 \le x < 1/\sqrt{2}, \\ 1/2 \le x^2 < 1 &\iff 1/\sqrt{2} \le x < 1, \\ x^2 \ge 1 &\iff 1 \le x \le 2 \end{aligned}" />
                        <p>なので</p>
                        <BlockMath math="s_1 = \frac{1}{2} \mathbf{1}_{[1/\sqrt{2}, 1)} + \mathbf{1}_{[1, 2]}" />
                        <p>である。</p>
                        <p className="mt-4"><b><InlineMath math="s_2" /></b>：刻みは <InlineMath math="1/4" />、打ち切りの高さは <InlineMath math="2" /> であり、<InlineMath math="f(x) < 2" /> のとき <InlineMath math="s_2(x) = \lfloor 4f(x) \rfloor / 4" />、<InlineMath math="f(x) \ge 2" /> のとき <InlineMath math="s_2(x) = 2" /> である（Theorem 2.3-1 の証明）。</p>
                        <p><InlineMath math="f(1.2) = 1.44 < 2" />、<InlineMath math="\lfloor 4 \times 1.44 \rfloor = \lfloor 5.76 \rfloor = 5" /> より <InlineMath math="s_2(1.2) = 5/4" /> である。誤差は <InlineMath math="1.44 - 1.25 = 0.19 < 1/4" /> である。</p>
                        <p><InlineMath math="f(1.5) = 2.25 \ge 2" /> より <InlineMath math="s_2(1.5) = 2" /> である。この点では打ち切りのため、誤差 <InlineMath math="0.25" /> は刻み幅による評価の外にある。<InlineMath math="n \ge 5" /> ならば <InlineMath math="f \le 4 < n" /> なので、<InlineMath math="[0, 2]" /> 全体で <InlineMath math="0 \le f - s_n < 2^{-n}" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="([0, 1], \mathcal{L}, \lambda)" /> 上で <InlineMath math="f_n(x) = \dfrac{nx}{1 + n^2x^2}" /> とする。</p>
                    <p>(1) <InlineMath math="f_n" /> は各点で <InlineMath math="0" /> に収束するが、<InlineMath math="[0, 1]" /> 上で一様収束しないことを示せ。</p>
                    <p>(2) 任意の <InlineMath math="0 < \delta < 1" /> について、<InlineMath math="[\delta, 1]" /> 上では一様収束することを示せ。</p>
                    <p>(3) <InlineMath math="n \ge 4" /> について <InlineMath math="\lambda(\{f_n \ge 1/4\})" /> を計算し、<InlineMath math="f_n" /> が <InlineMath math="0" /> に測度収束することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="f_n(0) = 0" /> である。<InlineMath math="x > 0" /> ならば <InlineMath math="0 \le f_n(x) \le nx / (n^2x^2) = 1/(nx) \to 0" /> である。一方 <InlineMath math="1/n \in [0, 1]" /> で <InlineMath math="f_n(1/n) = 1/2" /> なので、<InlineMath math="\displaystyle \sup_{[0, 1]} |f_n| \ge 1/2" /> であり、一様収束しない。</p>
                        <p className="mt-4">(2) <InlineMath math="x \in [\delta, 1]" /> ならば (1) の評価より <InlineMath math="0 \le f_n(x) \le 1/(n\delta)" /> なので、<InlineMath math="\displaystyle \sup_{[\delta, 1]} |f_n| \le 1/(n\delta) \to 0" /> である。これはエゴロフの定理（Theorem 2.5-1）の結論を、除外集合 <InlineMath math="[0, \delta)" /> で具体的に実現したものである。</p>
                        <p className="mt-4">(3) <InlineMath math="t = nx \ge 0" /> とおくと、</p>
                        <BlockMath math="\begin{aligned} f_n(x) \ge \frac{1}{4} &\iff 4t \ge 1 + t^2 \\ &\iff t^2 - 4t + 1 \le 0 \\ &\iff 2 - \sqrt{3} \le t \le 2 + \sqrt{3} \end{aligned}" />
                        <p>である。<InlineMath math="n \ge 4 > 2 + \sqrt{3}" /> ならば <InlineMath math="(2 + \sqrt{3})/n < 1" /> なので</p>
                        <BlockMath math="\Bigl\{f_n \ge \frac{1}{4}\Bigr\} = \Bigl[\frac{2 - \sqrt{3}}{n},\ \frac{2 + \sqrt{3}}{n}\Bigr]" />
                        <p>であり、その測度は <InlineMath math="2\sqrt{3}/n \to 0" /> である。一般の <InlineMath math="\varepsilon > 0" /> については、<InlineMath math="\lambda([0, 1]) < \infty" /> と各点収束から Theorem 2.4-1 により測度収束がわかる。(2) と Corollary 2.5-1 からも同じ結論が得られる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>(1) <InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> がすべての点で微分可能ならば、導関数 <InlineMath math="f'" /> はボレル可測であることを示せ。</p>
                    <p>(2) <InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> が連続ならば、拡張実数値関数</p>
                    <BlockMath math="D^+f(x) = \limsup_{h \downarrow 0} \frac{f(x + h) - f(x)}{h}" />
                    <p>はボレル可測であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="g_n(x) = n\bigl(f(x + 1/n) - f(x)\bigr)" /> とおく。<InlineMath math="f" /> は微分可能なので連続であり、<InlineMath math="g_n" /> は連続関数である。よって <InlineMath math="g_n" /> はボレル可測である（Example 2.1-2）。微分の定義で <InlineMath math="h = 1/n" /> とすれば、すべての <InlineMath math="x" /> で <InlineMath math="g_n(x) \to f'(x)" /> である。Theorem 2.2-1 (2) より、各点極限 <InlineMath math="f'" /> はボレル可測である。</p>
                        <p className="mt-4">(2) <InlineMath math="q(x, h) = (f(x + h) - f(x))/h" />（<InlineMath math="h > 0" />）とおくと、上極限の定義より</p>
                        <BlockMath math="D^+f(x) = \inf_{n \ge 1} \sup_{0 < h < 1/n} q(x, h)" />
                        <p>である。<InlineMath math="x" /> を固定すると <InlineMath math="h \mapsto q(x, h)" /> は <InlineMath math="(0, \infty)" /> 上で連続なので、<InlineMath math="(0, 1/n)" /> の任意の <InlineMath math="h" /> は有理数 <InlineMath math="r_j \to h" /> で近似でき、<InlineMath math="q(x, r_j) \to q(x, h)" /> である。したがって</p>
                        <BlockMath math="\sup_{0 < h < 1/n} q(x, h) = \sup_{h \in \mathbb{Q} \cap (0, 1/n)} q(x, h)" />
                        <p>である。各有理数 <InlineMath math="h" /> について <InlineMath math="x \mapsto q(x, h)" /> は連続なのでボレル可測であり、右辺は可算個のボレル可測関数の上限なので、拡張実数値ボレル可測関数である（Theorem 2.2-1 (1)）。さらにその下限 <InlineMath math="D^+f" /> も Theorem 2.2-1 (1) よりボレル可測である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とし、<InlineMath math="f_n, g_n, f, g" /> を実数値可測関数とする。</p>
                    <p>(1) <InlineMath math="f_n" /> が <InlineMath math="f" /> にも <InlineMath math="g" /> にも測度収束するならば、<InlineMath math="f = g" /> a.e. であることを示せ。</p>
                    <p>(2) <InlineMath math="f_n" /> が <InlineMath math="f" /> に、<InlineMath math="g_n" /> が <InlineMath math="g" /> に測度収束するならば、<InlineMath math="f_n + g_n" /> は <InlineMath math="f + g" /> に測度収束することを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\varepsilon > 0" /> とする。三角不等式 <InlineMath math="|f - g| \le |f - f_n| + |f_n - g|" /> より、<InlineMath math="|f(x) - g(x)| \ge 2\varepsilon" /> ならば <InlineMath math="|f_n(x) - f(x)| \ge \varepsilon" /> または <InlineMath math="|f_n(x) - g(x)| \ge \varepsilon" /> である。よって、すべての <InlineMath math="n" /> について</p>
                        <BlockMath math="\begin{aligned} &\mu(\{|f - g| \ge 2\varepsilon\}) \\ &\quad \le \mu(\{|f_n - f| \ge \varepsilon\}) + \mu(\{|f_n - g| \ge \varepsilon\}) \end{aligned}" />
                        <p>である（Proposition 1.2-1）。右辺は <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束し（Definition 2.4-2）、左辺は <InlineMath math="n" /> によらないので、<InlineMath math="\mu(\{|f - g| \ge 2\varepsilon\}) = 0" /> である。</p>
                        <BlockMath math="\{f \neq g\} = \bigcup_{k=1}^\infty \Bigl\{|f - g| \ge \frac{1}{k}\Bigr\}" />
                        <p>は零集合の可算和なので零集合であり、<InlineMath math="f = g" /> a.e. である。</p>
                        <p className="mt-4">(2) <InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="|(f_n + g_n) - (f + g)| \le |f_n - f| + |g_n - g|" /> より</p>
                        <BlockMath math="\begin{aligned} &\{|(f_n + g_n) - (f + g)| \ge \varepsilon\} \\ &\quad \subset \Bigl\{|f_n - f| \ge \frac{\varepsilon}{2}\Bigr\} \cup \Bigl\{|g_n - g| \ge \frac{\varepsilon}{2}\Bigr\} \end{aligned}" />
                        <p>である。右辺の2つの集合の測度は仮定より <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束するので、劣加法性より左辺の測度も <InlineMath math="0" /> に収束する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="f: [0, 1] \to \mathbb{R}" /> をルベーグ可測関数とする。<InlineMath math="\mathbb{R}" /> 上の連続関数の列 <InlineMath math="g_n" /> で、<InlineMath math="[0, 1]" /> 上で <InlineMath math="g_n \to f" /> a.e. となるものが存在することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda([0, 1]) = 1 < \infty" /> なので、Corollary 2.6-1 を <InlineMath math="\delta = 2^{-n}" /> に適用すると、<InlineMath math="\mathbb{R}" /> 上の連続関数 <InlineMath math="g_n" /> で</p>
                        <BlockMath math="A_n = \{x \in [0, 1] \mid f(x) \neq g_n(x)\}, \qquad \lambda(A_n) < 2^{-n}" />
                        <p>を満たすものがとれる。<InlineMath math="f - g_n" /> は <InlineMath math="[0, 1]" /> 上の可測関数なので（Proposition 2.2-1）、<InlineMath math="A_n = \{|f - g_n| > 0\}" /> は可測である。</p>
                        <p className="mt-4"><InlineMath math="\displaystyle N = \bigcap_{m \ge 1} \bigcup_{n \ge m} A_n" /> とおく。すべての <InlineMath math="m" /> について、劣加法性より</p>
                        <BlockMath math="\lambda(N) \le \sum_{n \ge m} \lambda(A_n) \le \sum_{n \ge m} 2^{-n} = 2^{-m+1}" />
                        <p>なので、<InlineMath math="\lambda(N) = 0" /> である。</p>
                        <p className="mt-4"><InlineMath math="x \in [0, 1] \setminus N" /> ならば、ある <InlineMath math="m" /> があって、<InlineMath math="n \ge m" /> のすべてで <InlineMath math="x \notin A_n" />、すなわち <InlineMath math="g_n(x) = f(x)" /> である。よって <InlineMath math="g_n(x) \to f(x)" /> であり、<InlineMath math="[0, 1]" /> 上で <InlineMath math="g_n \to f" /> a.e. である（Definition 2.4-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
