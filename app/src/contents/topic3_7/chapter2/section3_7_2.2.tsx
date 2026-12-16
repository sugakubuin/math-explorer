import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function DistributionFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §2.1 で確率変数の分布 <InlineMath math="P_X" /> を <InlineMath math="\mathbb{R}" /> 上の確率測度として定めました。しかし、すべてのボレル集合での値を扱うのは大変です。この節では、半直線 <InlineMath math="(-\infty, x]" /> での値だけを並べた関数、すなわち分布関数を導入し、それが分布を完全に決めることを示します。さらに、分布関数であるための条件を特徴づけ、その証明に使う分位点関数が乱数生成や §6.4 の収束理論にも役立つことを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分布関数の定義と性質</h2>

            <p className="leading-relaxed">
                Theorem 1.2-1 によれば、半直線全体が <InlineMath math="\mathcal{B}(\mathbb{R})" /> を生成します。そこで、半直線の確率だけを記録した 1 変数関数を考えます。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (分布関数)">
                <p>確率変数 <InlineMath math="X" /> に対して</p>
                <BlockMath math="F_X(x) = P(X \le x) \qquad (x \in \mathbb{R})" />
                <p>で定まる関数 <InlineMath math="F_X : \mathbb{R} \to [0,1]" /> を <InlineMath math="X" /> の<b>分布関数（累積分布関数、cumulative distribution function、CDF）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (2 値の確率変数と一様な確率変数)">
                <p>(1) <InlineMath math="P(X = 1) = p" />、<InlineMath math="P(X = 0) = 1 - p" /> とすると</p>
                <BlockMath math="F_X(x) = \begin{cases} 0 & (x < 0) \\ 1 - p & (0 \le x < 1) \\ 1 & (x \ge 1) \end{cases}" />
                <p>であり、0 と 1 で跳ぶ階段関数である。<InlineMath math="x = 0" /> では値 <InlineMath math="1 - p" /> をとり、右から近づいた値と一致する。</p>
                <p>(2) <InlineMath math="X" /> を Example 1.3-3 の <InlineMath math="[0,1]" /> 上の一様な点 <InlineMath math="X(\omega) = \omega" /> とすると、<InlineMath math="0 \le x \le 1" /> で <InlineMath math="F_X(x) = P([0, x]) = x" /> であり、<InlineMath math="x < 0" /> で 0、<InlineMath math="x > 1" /> で 1 である。これは連続関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                どちらの例でも、分布関数は単調に増加して 0 から 1 まで動き、跳びの点では右側の値をとっています。これは一般に成り立つ性質です。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (分布関数の性質)">
                <p><InlineMath math="F = F_X" /> を確率変数 <InlineMath math="X" /> の分布関数とする。</p>
                <p>(1) 単調非減少：<InlineMath math="x \le y" /> なら <InlineMath math="F(x) \le F(y)" />。</p>
                <p>(2) 右連続：各 <InlineMath math="x" /> で <InlineMath math="\displaystyle \lim_{y \downarrow x} F(y) = F(x)" />。</p>
                <p>(3) <InlineMath math="\displaystyle \lim_{x \to -\infty} F(x) = 0" />、<InlineMath math="\displaystyle \lim_{x \to \infty} F(x) = 1" />。</p>
                <p>(4) 左極限 <InlineMath math="\displaystyle F(x-) = \lim_{y \uparrow x} F(y)" /> が存在して <InlineMath math="F(x-) = P(X < x)" /> であり、<InlineMath math="P(X = x) = F(x) - F(x-)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x \le y" /> なら <InlineMath math="\{X \le x\} \subset \{X \le y\}" /> なので、単調性（Proposition 1.3-1 (4)）から従う。</p>
                <p>(2) <InlineMath math="F" /> は単調なので、<InlineMath math="y_n \downarrow x" /> となる列で極限を調べれば十分である。<InlineMath math="\{X \le y_n\}" /> は減少列で、その共通部分は <InlineMath math="\{X \le x\}" /> である（<InlineMath math="X(\omega) \le y_n" /> がすべての <InlineMath math="n" /> で成り立つことと <InlineMath math="X(\omega) \le x" /> は同値）。確率測度の連続性（Theorem 1.3-1 (2)）より <InlineMath math="F(y_n) \to F(x)" /> である。</p>
                <p>(3) <InlineMath math="x_n \downarrow -\infty" /> なら <InlineMath math="\{X \le x_n\}" /> は減少列で共通部分は <InlineMath math="\emptyset" /> なので <InlineMath math="F(x_n) \to 0" /> である。<InlineMath math="x_n \uparrow \infty" /> なら <InlineMath math="\{X \le x_n\}" /> は増加列で和は <InlineMath math="\Omega" /> なので <InlineMath math="F(x_n) \to 1" /> である。単調性から、列のとり方によらず極限が定まる。</p>
                <p>(4) <InlineMath math="y_n \uparrow x" />、<InlineMath math="y_n < x" /> とすると、<InlineMath math="\{X \le y_n\}" /> は増加列で和は <InlineMath math="\{X < x\}" /> なので、Theorem 1.3-1 (1) より <InlineMath math="F(y_n) \to P(X < x)" /> である。単調性から左極限が存在して <InlineMath math="P(X < x)" /> に等しい。<InlineMath math="\{X = x\} = \{X \le x\} \setminus \{X < x\}" /> から後半が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (4) により、分布関数の跳びの大きさはその点の確率に等しくなります。無限個の跳びをもつ例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (無限個の跳びをもつ分布関数)">
                <p><InlineMath math="P(X = k) = 2^{-k}" />（<InlineMath math="k = 1, 2, \ldots" />）とする（Example 1.3-2）。<InlineMath math="x < 1" /> なら <InlineMath math="F(x) = 0" /> であり、<InlineMath math="x \ge 1" /> なら、<InlineMath math="\lfloor x \rfloor" /> を <InlineMath math="x" /> 以下の最大の整数として</p>
                <BlockMath math="F(x) = \sum_{k=1}^{\lfloor x \rfloor} 2^{-k} = 1 - 2^{-\lfloor x \rfloor}" />
                <p>である。整数 <InlineMath math="k \ge 1" /> での跳びは <InlineMath math="F(k) - F(k-) = (1 - 2^{-k}) - (1 - 2^{-(k-1)}) = 2^{-k}" /> で、<InlineMath math="P(X = k)" /> に一致する。<InlineMath math="F(k)" /> は右側の区間 <InlineMath math="[k, k+1)" /> での値に等しく、右連続になっている。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>無限個の跳びをもつ分布関数。<InlineMath math="F(x)=1-2^{-\lfloor x\rfloor}" /> は、整数 <InlineMath math="k" /> で <InlineMath math="2^{-k}" /> だけ跳び、右連続である。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">
                跳びは無限個ありえますが、可算個を超えることはありません。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (不連続点の個数)">
                <p>分布関数 <InlineMath math="F" /> の不連続点の集合は高々可算である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> は右連続なので、<InlineMath math="x" /> が不連続点であることは跳び <InlineMath math="F(x) - F(x-)" /> が正であることと同値である。<InlineMath math="m \ge 1" /> に対し、跳びが <InlineMath math="1/m" /> より大きい点の集合を <InlineMath math="D_m" /> とする。<InlineMath math="D_m" /> から相異なる点 <InlineMath math="x_1 < \cdots < x_r" /> をとると、Theorem 2.2-1 (4) より跳びの和は互いに素な事象 <InlineMath math="\{X = x_i\}" /> の確率の和なので</p>
                <BlockMath math="\frac{r}{m} < \sum_{i=1}^r P(X = x_i) \le 1" />
                <p>となる。よって <InlineMath math="D_m" /> は <InlineMath math="m" /> 個未満の点からなる有限集合である。不連続点の集合は <InlineMath math="\displaystyle \bigcup_m D_m" /> なので、高々可算である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分布関数による分布の決定</h2>

            <p className="leading-relaxed">
                分布関数は半直線の確率しか記録していませんが、それだけで分布全体が決まります。証明には測度論の測度の一意性定理を使います。これは「共通部分で閉じた生成系の上で一致する 2 つの確率測度は、生成された <InlineMath math="\sigma" />-加法族の上で一致する」という主張です。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (分布関数は分布を決める)">
                <p>確率変数 <InlineMath math="X, Y" /> について <InlineMath math="F_X = F_Y" /> ならば、すべてのボレル集合 <InlineMath math="B" /> で <InlineMath math="P(X \in B) = P(Y \in B)" />、すなわち <InlineMath math="P_X = P_Y" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>半直線の族 <InlineMath math="\mathcal{P} = \{(-\infty, x] : x \in \mathbb{R}\}" /> は共通部分で閉じている。実際 <InlineMath math="(-\infty, x] \cap (-\infty, y] = (-\infty, \min(x, y)]" /> である。仮定より、2 つの確率測度 <InlineMath math="P_X" /> と <InlineMath math="P_Y" />（Proposition 2.1-4）は <InlineMath math="\mathcal{P}" /> の上で一致する。測度の一意性定理（3-3 測度論 の Theorem 1.2-2）により、両者は <InlineMath math="\sigma(\mathcal{P})" /> の上で一致する。Theorem 1.2-1 より <InlineMath math="\sigma(\mathcal{P}) = \mathcal{B}(\mathbb{R})" /> なので、<InlineMath math="P_X = P_Y" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                実際の計算では、区間や 1 点の確率を分布関数の値と左極限で表すと便利です。
            </p>

            <ContentBox type="example" title="Example 2.2-3 (分布関数から確率を計算する)">
                <p>分布関数が <InlineMath math="F(x) = 1 - e^{-x}" />（<InlineMath math="x \ge 0" />）、<InlineMath math="F(x) = 0" />（<InlineMath math="x < 0" />）の確率変数 <InlineMath math="X" />（§2.4 の指数分布）を考える。<InlineMath math="a < b" /> に対して <InlineMath math="P(a < X \le b) = F(b) - F(a)" /> なので</p>
                <BlockMath math="P(1 < X \le 2) = e^{-1} - e^{-2} \approx 0.233" />
                <p>である。<InlineMath math="F" /> は連続なので Theorem 2.2-1 (4) より各点で <InlineMath math="P(X = x) = 0" /> であり、<InlineMath math="P(1 \le X \le 2)" /> も同じ値になる。また <InlineMath math="P(X > 3) = 1 - F(3) = e^{-3} \approx 0.050" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分布関数の特徴づけ</h2>

            <p className="leading-relaxed">
                Theorem 2.2-1 の (1)(2)(3) を満たす関数は、必ずある確率変数の分布関数になります。その証明では、<InlineMath math="F" /> の「逆関数」を一様な乱数に代入します。<InlineMath math="F" /> は狭義単調とも連続とも限らないので、逆関数を次のように一般化します。
            </p>

            <ContentBox type="definition" title="Definition 2.2-2 (分位点関数)">
                <p><InlineMath math="F" /> を (1)(2)(3) を満たす関数とする。<InlineMath math="0 < u < 1" /> に対して</p>
                <BlockMath math="F^{-1}(u) = \inf\{x \in \mathbb{R} : F(x) \ge u\}" />
                <p>と定め、<InlineMath math="F^{-1}" /> を <InlineMath math="F" /> の<b>分位点関数（一般化逆関数、quantile function）</b>という。(3) より集合 <InlineMath math="\{x : F(x) \ge u\}" /> は空でなく下に有界なので、<InlineMath math="F^{-1}(u)" /> は実数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (分位点関数の計算)">
                <p>(1) <InlineMath math="F(x) = 1 - e^{-\lambda x}" />（<InlineMath math="x \ge 0" />）は <InlineMath math="[0, \infty)" /> 上で連続かつ狭義増加なので、<InlineMath math="F(x) = u" /> を解いて</p>
                <BlockMath math="F^{-1}(u) = -\frac{\log(1 - u)}{\lambda}" />
                <p>となり、通常の逆関数に一致する。</p>
                <p>(2) Example 2.2-1 (1) の階段関数では、<InlineMath math="F(x) \ge u" /> となる <InlineMath math="x" /> の範囲は <InlineMath math="u \le 1 - p" /> なら <InlineMath math="[0, \infty)" />、<InlineMath math="u > 1 - p" /> なら <InlineMath math="[1, \infty)" /> である。よって</p>
                <BlockMath math="F^{-1}(u) = \begin{cases} 0 & (0 < u \le 1 - p) \\ 1 & (1 - p < u < 1) \end{cases}" />
                <p>であり、<InlineMath math="F^{-1}" /> は値 0 と 1 だけをとる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                分位点関数の要となる性質は、次の同値関係です。ここで <InlineMath math="F" /> の右連続性が本質的に使われます。
            </p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (分位点関数の基本性質)">
                <p><InlineMath math="F" /> を (1)(2)(3) を満たす関数とする。<InlineMath math="0 < u < 1" /> と <InlineMath math="x \in \mathbb{R}" /> に対して</p>
                <BlockMath math="F^{-1}(u) \le x \iff u \le F(x)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S_u = \{y : F(y) \ge u\}" /> とおく。<InlineMath math="F" /> は単調非減少なので、<InlineMath math="y \in S_u" /> かつ <InlineMath math="y' \ge y" /> なら <InlineMath math="y' \in S_u" /> である。さらに <InlineMath math="F^{-1}(u) = \inf S_u" /> 自身が <InlineMath math="S_u" /> に属する。実際、<InlineMath math="y_n \in S_u" />、<InlineMath math="y_n \downarrow F^{-1}(u)" /> となる列をとれば、右連続性から <InlineMath math="\displaystyle F(F^{-1}(u)) = \lim_n F(y_n) \ge u" /> である。</p>
                <p>(<InlineMath math="\Leftarrow" />) <InlineMath math="u \le F(x)" /> なら <InlineMath math="x \in S_u" /> なので、下限の定義から <InlineMath math="F^{-1}(u) \le x" /> である。</p>
                <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="F^{-1}(u) \le x" /> なら、<InlineMath math="F^{-1}(u) \in S_u" /> と上で述べた性質から <InlineMath math="x \in S_u" />、すなわち <InlineMath math="F(x) \ge u" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この補題を使えば、分布関数の特徴づけが証明できます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-3 (分布関数の特徴づけ)">
                <p>関数 <InlineMath math="F : \mathbb{R} \to [0,1]" /> が Theorem 2.2-1 の (1) 単調非減少、(2) 右連続、(3) <InlineMath math="F(-\infty) = 0" />、<InlineMath math="F(\infty) = 1" /> を満たすならば、<InlineMath math="F" /> を分布関数とする確率変数が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>確率空間として <InlineMath math="\Omega = (0, 1)" />、<InlineMath math="\mathcal{F} = \mathcal{B}((0,1))" />、<InlineMath math="P" /> = ルベーグ測度をとる（Example 1.3-3 と同様）。<InlineMath math="X(u) = F^{-1}(u)" /> とおく。Lemma 2.2-1 より、各 <InlineMath math="x" /> について</p>
                <BlockMath math="\{u \in (0,1) : X(u) \le x\} = \{u \in (0,1) : u \le F(x)\}" />
                <p>である。右辺は区間 <InlineMath math="(0, F(x)] \cap (0, 1)" /> なので事象であり、Proposition 2.1-1 より <InlineMath math="X" /> は確率変数である。その確率は区間の長さ <InlineMath math="F(x)" /> に等しい（<InlineMath math="F(x) = 1" /> のときも <InlineMath math="(0,1)" /> の長さは 1）。よって <InlineMath math="P(X \le x) = F(x)" /> であり、<InlineMath math="F_X = F" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この証明は、そのまま乱数を作る手順になっています。
            </p>

            <ContentBox type="example" title="Example 2.2-5 (指数型の乱数の生成)">
                <p><InlineMath math="U" /> を <InlineMath math="(0,1)" /> 上の一様な確率変数とする。Example 2.2-4 (1) と Theorem 2.2-3 の証明より</p>
                <BlockMath math="X = -\frac{\log(1 - U)}{\lambda}" />
                <p>は分布関数 <InlineMath math="1 - e^{-\lambda x}" />（<InlineMath math="x \ge 0" />）をもつ。直接確かめると、<InlineMath math="x \ge 0" /> に対して</p>
                <BlockMath math="P(X \le x) = P(U \le 1 - e^{-\lambda x}) = 1 - e^{-\lambda x}" />
                <p>である。同様に Example 2.2-4 (2) の <InlineMath math="F^{-1}(U)" /> は、<InlineMath math="U > 1 - p" /> のとき 1 をとるので、確率 <InlineMath math="p" /> で 1 となる 2 値の確率変数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この構成法は、計算機での乱数生成と、理論の両方で使われます。
            </p>

            <ContentBox type="remark" title="逆関数法とその応用">
                <p>計算機は <InlineMath math="(0,1)" /> 上の一様乱数を高速に作れるので、分位点関数が計算できる分布なら、<InlineMath math="F^{-1}(U)" /> によって乱数が作れます。これを<b>逆関数法（inverse transform sampling）</b>といい、§8.5 のモンテカルロ法の基礎になります。理論面では、同じ一様乱数 <InlineMath math="U" /> に異なる分布関数の分位点関数を代入すると、異なる分布の確率変数を一つの確率空間上に「そろえて」作れます。§6.4 では、この考え方を使って、分布収束を概収束に置き換えるスコロホッドの表現定理を証明します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「分布関数の定義と性質」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「離散型確率変数と確率質量関数」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分布関数 <InlineMath math="F_X(x) = P(X \le x)" /> は単調非減少で右連続、<InlineMath math="-\infty" /> で 0、<InlineMath math="\infty" /> で 1 となり、跳びの大きさが 1 点の確率に等しい。</li>
                    <li>不連続点は高々可算個である。</li>
                    <li>分布関数が等しければ分布は等しい（測度の一意性定理）。</li>
                    <li>上の 3 条件を満たす関数は必ず分布関数であり、分位点関数 <InlineMath math="F^{-1}(U)" /> がその確率変数を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
