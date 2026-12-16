import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RiemannIntegrability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、「網目を細かくするほど、下和は（増加して）真の面積に下から近づき、上和は（減少して）真の面積に上から近づく」ことを見ました。
                ならば、考えうる<strong>すべてのあらゆる分割</strong>に対する下和の「最大値（上限）」と上和の「最小値（下限）」は、それぞれ面積の「下からの最善の近似」「上からの最善の近似」を意味するはずです。これらが一致するとき、はじめて「積分（面積）」が唯一つに確定します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン可積分であることの定義</h2>

            <ContentBox type="definition" title="Definition 9.2-1 (上積分と下積分)">
                <p>
                    有界関数 <InlineMath math="f" /> について、あらゆる可能な分割 <InlineMath math="\Delta" /> を考えたときの、下和の上限と上和の下限をそれぞれ次のように定義する。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4 ml-4">
                    <li>
                        <strong>下積分 (Lower integral):</strong> <InlineMath math="\displaystyle \underline{\int_a^b} f(x) dx = \sup_{\Delta} L(f, \Delta)" />
                    </li>
                    <li>
                        <strong>上積分 (Upper integral):</strong> <InlineMath math="\displaystyle \overline{\int_a^b} f(x) dx = \inf_{\Delta} U(f, \Delta)" />
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-1 (ディリクレ関数)">
                <p>ディリクレ関数は任意の分割で <InlineMath math="U = 1" />、<InlineMath math="L = 0" /> であるから、上積分は <InlineMath math="1" />、下積分は <InlineMath math="0" /> であり、両者は一致しない。したがって、ディリクレ関数はリーマン可積分でない。</p>
            </ContentBox>

            <p>
                Proposition 9.1-2 により、任意の下和は任意の上和を超えないことが分かっているので、必ず <strong>下積分 <InlineMath math="\leq" /> 上積分</strong> となります。
            </p>

            <ContentBox type="definition" title="Definition 9.2-2 (リーマン可積分)">
                <p>
                    上積分と下積分が一致するとき、すなわち
                </p>
                <BlockMath math="\underline{\int_a^b} f(x) dx = \overline{\int_a^b} f(x) dx" />
                <p>
                    が成り立つとき、関数 <InlineMath math="f(x)" /> は区間 <InlineMath math="[a, b]" /> 上で<strong>リーマン可積分</strong>（Riemann integrable）である（あるいは単に「積分可能」である）という。
                </p>
                <p className="mt-4">
                    この共通の値を <InlineMath math="f" /> の（リーマン）定積分と呼び、<InlineMath math="\displaystyle \int_a^b f(x) dx" /> と表す。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-2 (定義による積分の計算)">
                <p><InlineMath math="f(x) = x" /> について、Example 9.1-2 より</p>
                <BlockMath math="L(f, \Delta_n) = \dfrac{n - 1}{2n} \le \underline{\int_0^1}f \le \overline{\int_0^1}f \le U(f, \Delta_n) = \dfrac{n + 1}{2n}" />
                <p className="mt-2">であり、両端は <InlineMath math="n \to \infty" /> で <InlineMath math="1/2" /> に収束するので、上積分と下積分はともに <InlineMath math="1/2" /> である。よって <InlineMath math="\displaystyle \int_0^1x\,dx = \dfrac{1}{2}" /> である。同様に <InlineMath math="f(x) = x^2" /> では、Example 9.1-4 より <InlineMath math="U - L = \dfrac{1}{n} \to 0" /> であり、両端は <InlineMath math="1/3" /> に収束するので、<InlineMath math="\displaystyle \int_0^1x^2\,dx = \dfrac{1}{3}" /> である。</p>
            </ContentBox>

            <p>
                もし関数が「無茶苦茶に振動しすぎていて、どんなに分割を細かくしても、各小区間の中で跳ね回り続ける」ような場合、上和の最小値と下和の最大値の間にどうしても埋まらない「隙間」が残ります。そのような関数は「リーマン積分不可能」と判定されます（例: ディリクレ関数）。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可積分性の必要十分条件</h2>

            <p>
                定義は美しいですが、毎回あらゆる上限・下限を求めるのは非現実的です。そこで、極限の言葉（<InlineMath math="\varepsilon" />）で使いやすく翻訳したものが次のダルブーによる判定条件です。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (可積分の必要十分条件)">
                <p>
                    有界関数 <InlineMath math="f" /> が区間 <InlineMath math="[a, b]" /> でリーマン可積分であるための必要十分条件は、任意の <InlineMath math="\varepsilon > 0" /> に対して、ある分割 <InlineMath math="\Delta" /> が存在して
                </p>
                <BlockMath math="U(f, \Delta) - L(f, \Delta) < \varepsilon" />
                <p>
                    を満たすことである。（すなわち、上和と下和で作る長方形の「面積の差（隙間）」をいくらでも小さくできる分割が存在すること）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><strong>（十分性：条件 ⇒ 可積分性の証明）</strong><br />
                    任意の <InlineMath math="\varepsilon > 0" /> に対し条件を満たす <InlineMath math="\Delta" /> があるとする。<br />
                    上積分と下積分の定義から、</p>
                <BlockMath math="L(f, \Delta) \leq \underline{\int_a^b} f \leq \overline{\int_a^b} f \leq U(f, \Delta)" />
                <p className="mt-2">が常に成り立つ。したがって、</p>
                <BlockMath math="0 \leq \overline{\int_a^b} f - \underline{\int_a^b} f \leq U(f, \Delta) - L(f, \Delta) < \varepsilon" />
                <p>
                    左端と右端の差は任意の <InlineMath math="\varepsilon > 0" /> より小さいため、<InlineMath math="\overline{\int} f - \underline{\int} f = 0" /> でなければならない。すなわち上積分と下積分は一致し、可積分である。
                </p>
                <p className="mt-4">
                    <strong>（必要性：可積分性 ⇒ 条件の証明）</strong><br />
                    可積分であるとし、その共通の積分値を <InlineMath math="I" /> とする。任意の <InlineMath math="\varepsilon > 0" /> をとる。<br />
                    上限・下限の性質（それにいくらでも近づく要素が集合内に存在する）により、ある分割 <InlineMath math="\Delta_1, \Delta_2" /> が存在して以下を満たす。
                </p>
                <BlockMath math="U(f, \Delta_1) < I + \frac{\varepsilon}{2}, \quad L(f, \Delta_2) > I - \frac{\varepsilon}{2}" />
                <p className="mt-4">
                    ここで新しい分割 <InlineMath math="\Delta = \Delta_1 \cup \Delta_2" /> （共通の細分）をとる。Proposition 9.1-1 の単調性から、上和は細分で小さく（または同じ）、下和は大きくなるので、
                </p>
                <BlockMath math="U(f, \Delta) \leq U(f, \Delta_1) < I + \frac{\varepsilon}{2}" />
                <BlockMath math="L(f, \Delta) \geq L(f, \Delta_2) > I - \frac{\varepsilon}{2}" />
                <p>
                    この2式の差をとれば、
                </p>
                <BlockMath math="U(f, \Delta) - L(f, \Delta) < \left(I + \frac{\varepsilon}{2}\right) - \left(I - \frac{\varepsilon}{2}\right) = \varepsilon" />
                <p>
                    となり、求めるべき分割 <InlineMath math="\Delta" /> が存在することが示された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 9.2-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 9.2-3 (条件の適用)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="f(x) = 0" /> (<InlineMath math="x \neq 1/2" />)、<InlineMath math="f(1/2) = 1" /> とする。<InlineMath math="0 < \eta < 1/4" /> に対して分割 <InlineMath math="\Delta = \{0, 1/2 - \eta, 1/2 + \eta, 1\}" /> をとると、<InlineMath math="L(f, \Delta) = 0" />、<InlineMath math="U(f, \Delta) = 2\eta" /> であるから、<InlineMath math="U - L = 2\eta" /> は <InlineMath math="\eta" /> をいくらでも小さくとれば <InlineMath math="\varepsilon" /> 未満にできる。したがって <InlineMath math="f" /> は可積分であり、下和が <InlineMath math="0" /> であるから積分は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続関数は積分可能である</h2>

            <p>
                実用の観点からは「結局、初等関数のような普通の関数は積分できるのか」が問題になります。解析学の重要な成果の一つとして、「連続関数は絶対に積分できる」という保証が与えられています。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-2 (連続関数の可積分性)">
                <p>
                    閉区間 <InlineMath math="[a, b]" /> 上の関数 <InlineMath math="f(x)" /> が<strong>連続</strong>であるならば、<InlineMath math="f" /> は <InlineMath math="[a, b]" /> 上でリーマン可積分である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    Chapter 5 で学んだ「ハイネ＝カントールの定理（Theorem 5.2-1）」を用いる。閉区間上の連続関数は<strong>一様連続</strong>である。<br />
                    すなわち、任意の <InlineMath math="\varepsilon > 0" /> に対し、ある <InlineMath math="\delta > 0" /> が存在して、区間内の任意の <InlineMath math="x, y" /> について
                </p>
                <BlockMath math="|x - y| < \delta \implies |f(x) - f(y)| < \frac{\varepsilon}{b - a}" />
                <p>
                    とすることができる。
                </p>
                <p className="mt-4">
                    ここで、区間 <InlineMath math="[a, b]" /> を幅がすべて <InlineMath math="\delta" /> 未満となるような細かい分割 <InlineMath math="\Delta" /> に分ける（最大の幅 <InlineMath math="|\Delta| < \delta" />）。<br />
                    すると、各小区間 <InlineMath math="I_i" /> においても、幅が <InlineMath math="\delta" /> 未満であるため、関数値の最大差（上限と下限の差）は
                </p>
                <BlockMath math="M_i - m_i < \frac{\varepsilon}{b - a}" />
                <p>
                    に抑えられる（最大値・最小値定理により <InlineMath math="M_i, m_i" /> は実際に <InlineMath math="I_i" /> 内の点で達成されるため）。
                </p>
                <p className="mt-4">
                    この分割 <InlineMath math="\Delta" /> について、上和と下和の差を計算する。
                </p>
                <BlockMath math="\begin{aligned} U(f, \Delta) - L(f, \Delta) &= \sum_{i=1}^n M_i \Delta x_i - \sum_{i=1}^n m_i \Delta x_i \\ &= \sum_{i=1}^n (M_i - m_i) \Delta x_i \\ &< \sum_{i=1}^n \left( \frac{\varepsilon}{b - a} \right) \Delta x_i \\ &= \frac{\varepsilon}{b - a} \sum_{i=1}^n \Delta x_i \\ &= \frac{\varepsilon}{b - a} \times (b - a) = \varepsilon \end{aligned}" />
                <p className="mt-4">
                    Theorem 9.2-1 の可積分の十分条件が満たされたため、<InlineMath math="f" /> はリーマン可積分であることが厳密に証明された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">単調関数とリーマン和</h2>

            <p>
                連続でない関数でも、単調であれば可積分になります。さらに、積分は分割の幅を <InlineMath math="0" /> に近づけたときのリーマン和の極限としても特徴づけられます。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-3 (単調関数の可積分性)">
                <p>閉区間 <InlineMath math="[a, b]" /> 上の単調関数は、リーマン可積分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単調増加の場合を示す（単調減少の場合は <InlineMath math="-f" /> に適用すればよい）。<InlineMath math="[a, b]" /> の <InlineMath math="n" /> 等分割 <InlineMath math="\Delta_n" /> では、<InlineMath math="M_i = f(x_i)" />、<InlineMath math="m_i = f(x_{i-1})" />、<InlineMath math="\Delta x_i = (b - a)/n" /> であるから、</p>
                <BlockMath math="\begin{aligned} U(f, \Delta_n) - L(f, \Delta_n) &= \frac{b - a}{n}\sum_{i=1}^{n}\{f(x_i) - f(x_{i-1})\} \\ &= \frac{(f(b) - f(a))(b - a)}{n} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="n" /> を大きくすれば <InlineMath math="\varepsilon" /> 未満にできるので、Theorem 9.2-1 により <InlineMath math="f" /> は可積分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 9.2-3 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 9.2-4 (不連続な可積分関数)">
                <p>Example 4.5-2 の関数は、有理数全体で不連続であるが単調増加であるから、可積分である。このように、不連続点が稠密であっても、可積分な関数がある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「リーマン和による特徴づけ」についての定理を述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-4 (リーマン和による特徴づけ)">
                <p>有界関数 <InlineMath math="f" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は <InlineMath math="[a, b]" /> 上でリーマン可積分で、積分値は <InlineMath math="I" /> である。</p>
                <p className="mt-2">(2) 任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="|\Delta| < \delta" /> をみたす任意の分割 <InlineMath math="\Delta" /> と、各小区間 <InlineMath math="I_i" /> の任意の点 <InlineMath math="\xi_i" /> について、リーマン和 <InlineMath math="\displaystyle S = \sum_{i=1}^{n}f(\xi_i)\Delta x_i" /> が <InlineMath math="|S - I| < \varepsilon" /> をみたす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) ⇒</p>
                <p className="mt-2">(1)：<InlineMath math="\varepsilon > 0" /> に対する <InlineMath math="\delta" /> をとり、<InlineMath math="|\Delta| < \delta" /> をみたす分割 <InlineMath math="\Delta" /> を1つ選ぶ。各 <InlineMath math="I_i" /> で <InlineMath math="f(\xi_i) > M_i - \varepsilon/(b - a)" /> となる <InlineMath math="\xi_i" /> をとると <InlineMath math="U(f, \Delta) < S + \varepsilon < I + 2\varepsilon" /> であり、同様に <InlineMath math="L(f, \Delta) > I - 2\varepsilon" /> である。よって <InlineMath math="U - L < 4\varepsilon" /> であり、Theorem 9.2-1 により <InlineMath math="f" /> は可積分である。積分値は</p>
                <BlockMath math="[L(f, \Delta), U(f, \Delta)] \subseteq (I - 2\varepsilon, I + 2\varepsilon)" />
                <p className="mt-2">に入るので、<InlineMath math="I" /> に等しい。</p>
                <p className="mt-2">(1) ⇒</p>
                <p className="mt-2">(2)：<InlineMath math="|f| \le K" /> とする。<InlineMath math="\varepsilon > 0" /> に対して、Theorem 9.2-1 により <InlineMath math="U(f, \Delta_0) - L(f, \Delta_0) < \varepsilon/2" /> をみたす分割 <InlineMath math="\Delta_0" /> をとり、その分点の個数を <InlineMath math="N" /> とする。<InlineMath math="\delta = \dfrac{\varepsilon}{8KN}" /> とおく。<InlineMath math="|\Delta| < \delta" /> をみたす任意の分割 <InlineMath math="\Delta" /> について、<InlineMath math="\Delta \cup \Delta_0" /> は <InlineMath math="\Delta" /> に高々 <InlineMath math="N" /> 個の分点を加えたもので、各分点の追加で上和は高々 <InlineMath math="2K\delta" /> しか減らないので、</p>
                <BlockMath math="U(f, \Delta) \le U(f, \Delta \cup \Delta_0) + 2KN\delta \le U(f, \Delta_0) + 2KN\delta" />
                <p className="mt-2">である。同様に <InlineMath math="L(f, \Delta) \ge L(f, \Delta_0) - 2KN\delta" /> である。したがって</p>
                <BlockMath math="U(f, \Delta) - L(f, \Delta) < \dfrac{\varepsilon}{2} + 4KN\delta = \varepsilon" />
                <p className="mt-2">であり、<InlineMath math="L(f, \Delta) \le S, I \le U(f, \Delta)" /> から <InlineMath math="|S - I| < \varepsilon" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 9.2-4 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 9.2-5 (リーマン和の極限)">
                <BlockMath math="\sum_{k=1}^{n}\frac{1}{n + k} = \sum_{k=1}^{n}\frac{1}{1 + k/n}\cdot\frac{1}{n}" />
                <p>は、連続関数 <InlineMath math="f(x) = \dfrac{1}{1 + x}" /> の <InlineMath math="[0, 1]" /> 上での <InlineMath math="n" /> 等分割のリーマン和（<InlineMath math="\xi_k = k/n" />）である。したがって、<InlineMath math="n \to \infty" /> で <InlineMath math="\displaystyle \int_0^1\frac{dx}{1 + x} = \ln 2" /> に収束する（Theorem 9.4-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「ルベーグの可積分条件」について補足しておきます。
            </p>

            <ContentBox type="remark" title="ルベーグの可積分条件">
                <p>有界関数がリーマン可積分であることは、その不連続点の集合が零集合であることと同値であることが知られています（ルベーグの可積分条件）。これを用いると、Example 4.5-2 の関数や、有限個の点で値を変えた関数が可積分であることを、まとめて理解できます。詳しくは測度論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「リーマン可積分性の定義と条件」を学びました。大切な点を次に整理します。続く §9.3 では「リーマン積分の基本性質」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リーマン積分の存在は、「下からの近似極限（下積分）」と「上からの近似極限（上積分）」が一致することとして定義される。</li>
                    <li>可積分であるための必要十分条件は、上和と下和の差をいくらでも小さく抑える分割が存在することである。</li>
                    <li>閉区間上の連続関数は（一様連続性を持ち、変動幅をいくらでも小さくできるため）必ずリーマン可積分である。</li>
                    <li>単調関数は可積分であり、積分は分割の幅を <InlineMath math="0" /> に近づけたときのリーマン和の極限で特徴づけられる (Theorem 9.2-3、Theorem 9.2-4)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
