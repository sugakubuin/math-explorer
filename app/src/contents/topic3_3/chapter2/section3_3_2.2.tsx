import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MeasurableFunctionOperations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                可測関数どうしの和や積、可測関数列の極限は、再び可測関数になります。この性質のおかげで、積分論では「可測性を確かめる」作業をほとんど意識せずに済みます。この節では、四則演算・合成・極限操作で可測性が保たれることを示します。以下、<InlineMath math="(X, \mathcal{A})" /> を可測空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数演算と合成</h2>

            <p className="leading-relaxed">
                和 <InlineMath math="f + g" /> の可測性は、一見すると自明ではありません。<InlineMath math="\{f + g > a\}" /> を <InlineMath math="f" /> と <InlineMath math="g" /> のレベル集合で表すには、有理数の稠密性と可算性を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (代数演算と可測性)">
                <p><InlineMath math="f, g: X \to \mathbb{R}" /> を可測関数、<InlineMath math="c \in \mathbb{R}" /> とする。このとき <InlineMath math="cf" />、<InlineMath math="f + g" />、<InlineMath math="fg" />、<InlineMath math="\max\{f, g\}" />、<InlineMath math="\min\{f, g\}" />、<InlineMath math="|f|" /> は可測である。さらに、すべての <InlineMath math="x" /> で <InlineMath math="g(x) \neq 0" /> ならば、<InlineMath math="f/g" /> も可測である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>定数倍</b>：<InlineMath math="c > 0" /> ならば <InlineMath math="\{cf > a\} = \{f > a/c\}" />、<InlineMath math="c < 0" /> ならば <InlineMath math="\{cf > a\} = \{f < a/c\}" /> であり、Proposition 2.1-1 よりいずれも可測である。<InlineMath math="c = 0" /> ならば <InlineMath math="cf" /> は定数で、<InlineMath math="\{0 > a\}" /> は <InlineMath math="X" /> か <InlineMath math="\emptyset" /> である。</p>
                <p><b>和</b>：次の等式を示す。</p>
                <BlockMath math="\{f + g > a\} = \bigcup_{r \in \mathbb{Q}} \bigl(\{f > r\} \cap \{g > a - r\}\bigr)" />
                <p><InlineMath math="f(x) + g(x) > a" /> ならば <InlineMath math="f(x) > a - g(x)" /> なので、<InlineMath math="a - g(x) < r < f(x)" /> となる有理数 <InlineMath math="r" /> がとれ、<InlineMath math="f(x) > r" />、<InlineMath math="g(x) > a - r" /> である。逆に右辺の点では <InlineMath math="f(x) + g(x) > r + (a - r) = a" /> である。<InlineMath math="\mathbb{Q}" /> は可算なので、右辺は可測集合の可算和であり、可測である。</p>
                <p><b>積</b>：まず <InlineMath math="f^2" /> は可測である。実際 <InlineMath math="a < 0" /> ならば <InlineMath math="\{f^2 > a\} = X" />、<InlineMath math="a \ge 0" /> ならば</p>
                <BlockMath math="\{f^2 > a\} = \{f > \sqrt{a}\} \cup \{f < -\sqrt{a}\}" />
                <p>である。<InlineMath math="fg = \bigl((f + g)^2 - (f - g)^2\bigr)/4" /> と、和・定数倍の可測性から <InlineMath math="fg" /> は可測である。</p>
                <p><b>最大・最小・絶対値</b>：<InlineMath math="\{\max\{f, g\} > a\} = \{f > a\} \cup \{g > a\}" />、<InlineMath math="\{\min\{f, g\} > a\} = \{f > a\} \cap \{g > a\}" /> である。<InlineMath math="|f| = \max\{f, -f\}" /> である。</p>
                <p><b>商</b>：<InlineMath math="g \neq 0" /> のとき、<InlineMath math="1/g" /> について</p>
                <BlockMath math="\Bigl\{\frac{1}{g} > a\Bigr\} = \begin{cases} \{0 < g < 1/a\} & (a > 0) \\ \{g > 0\} & (a = 0) \\ \{g > 0\} \cup \{g < 1/a\} & (a < 0) \end{cases}" />
                <p>であり、いずれも可測である。よって <InlineMath math="f/g = f \cdot (1/g)" /> は可測である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                特性関数の和や積を、レベル集合まで具体的に計算してみます。
            </p>

            <ContentBox type="example" title="Example 2.2-1 (演算の確認)">
                <p><InlineMath math="\mathbb{R}" /> 上で <InlineMath math="f = \mathbf{1}_{[0, 2]}" />、<InlineMath math="g = \mathbf{1}_{[1, 3]}" /> とする。<InlineMath math="f + g" /> の値は <InlineMath math="0, 1, 2" /> であり、各レベル集合は</p>
                <BlockMath math="\begin{aligned} \{f + g = 2\} &= [1, 2], \\ \{f + g = 1\} &= [0, 1) \cup (2, 3], \\ \{f + g = 0\} &= (-\infty, 0) \cup (3, \infty) \end{aligned}" />
                <p>である。また <InlineMath math="fg = \mathbf{1}_{[0, 2] \cap [1, 3]} = \mathbf{1}_{[1, 2]}" /> であり、<InlineMath math="\{fg = 1\} = [1, 2]" /> である。いずれもボレル集合なので、<InlineMath math="f + g" /> と <InlineMath math="fg" /> はボレル可測である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に合成を考えます。外側の関数がボレル可測であれば、合成は可測になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (合成の可測性)">
                <p><InlineMath math="f: X \to \mathbb{R}" /> を可測関数、<InlineMath math="\varphi: \mathbb{R} \to \mathbb{R}" /> をボレル可測関数とする。このとき <InlineMath math="\varphi \circ f" /> は可測である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in \mathbb{R}" /> とする。<InlineMath math="\varphi" /> はボレル可測なので、<InlineMath math="B = \varphi^{-1}((a, \infty))" /> はボレル集合である。<InlineMath math="f" /> は可測なので、Proposition 2.1-1 (5) より</p>
                <BlockMath math="\{\varphi \circ f > a\} = f^{-1}(B) \in \mathcal{A}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                外側の関数に課した「ボレル可測」という仮定は、「ルベーグ可測」に弱めることができません。§1.5 の構成を使った反例があります。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (合成の例と注意)">
                <p>(1) <InlineMath math="f" /> が可測ならば、<InlineMath math="e^f" />、<InlineMath math="|f|^p" />（<InlineMath math="p > 0" />）、<InlineMath math="\sin f" /> は可測である。外側の関数 <InlineMath math="e^t" />、<InlineMath math="|t|^p" />、<InlineMath math="\sin t" /> は連続なのでボレル可測であり（Example 2.1-2）、Proposition 2.2-2 が使える。</p>
                <p>(2) Theorem 1.5-2 の証明の同相写像 <InlineMath math="h: [0, 1] \to [0, 2]" /> と、ボレル集合でないルベーグ可測集合 <InlineMath math="M \subset C" />、非可測集合 <InlineMath math="W = h(M)" /> を使う。<InlineMath math="g = h^{-1}" /> を <InlineMath math="y < 0" /> で <InlineMath math="0" />、<InlineMath math="y > 2" /> で <InlineMath math="1" /> とおいて <InlineMath math="\mathbb{R}" /> 上の連続関数に延長する。<InlineMath math="\varphi = \mathbf{1}_M" /> はルベーグ可測で（<InlineMath math="M \in \mathcal{L}" />）、<InlineMath math="g" /> は連続なのでルベーグ可測である。しかし <InlineMath math="[0, 2]" /> 上では <InlineMath math="g = h^{-1}" /> なので</p>
                <BlockMath math="\{\varphi \circ g > 1/2\} \cap [0, 2] = h(M) = W" />
                <p>である。<InlineMath math="\{\varphi \circ g > 1/2\}" /> がルベーグ可測ならば、<InlineMath math="[0, 2]" /> との共通部分 <InlineMath math="W" /> も可測になって矛盾する。よって <InlineMath math="\varphi \circ g" /> はルベーグ可測でない。<InlineMath math="g^{-1}(M)" /> を可測にするには、<InlineMath math="M" /> がボレル集合であることが必要だったのである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限と可測性</h2>

            <p className="leading-relaxed">
                関数列の上限・下限・上極限・下極限は、値が <InlineMath math="\pm\infty" /> になりうるので、拡張実数値関数として扱います（Definition 2.1-2）。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (極限操作の可測性)">
                <p><InlineMath math="f_n: X \to \overline{\mathbb{R}}" />（<InlineMath math="n = 1, 2, \dots" />）を拡張実数値可測関数とする。</p>
                <p>(1) <InlineMath math="\displaystyle \sup_n f_n" />、<InlineMath math="\displaystyle \inf_n f_n" />、<InlineMath math="\displaystyle \limsup_n f_n" />、<InlineMath math="\displaystyle \liminf_n f_n" /> は可測である。</p>
                <p>(2) すべての点で <InlineMath math="f_n(x)" /> が収束するならば、極限関数 <InlineMath math="\displaystyle \lim_n f_n" /> は可測である。</p>
                <p>(3) <InlineMath math="f_n(x)" /> が実数に収束する点 <InlineMath math="x" /> の集合は可測である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle \sup_n f_n(x) > a" /> となるのは、ある <InlineMath math="n" /> で <InlineMath math="f_n(x) > a" /> となるときなので</p>
                <BlockMath math="\Bigl\{\sup_n f_n > a\Bigr\} = \bigcup_{n=1}^\infty \{f_n > a\}" />
                <p>は可測である。同様に <InlineMath math="\displaystyle \{\inf_n f_n < a\} = \bigcup_n \{f_n < a\}" /> であり、不等号を変えた同値条件（Definition 2.1-2）から <InlineMath math="\displaystyle \inf_n f_n" /> も可測である。上極限と下極限は</p>
                <BlockMath math="\begin{aligned} \limsup_{n \to \infty} f_n &= \inf_{n \ge 1} \sup_{k \ge n} f_k, \\ \liminf_{n \to \infty} f_n &= \sup_{n \ge 1} \inf_{k \ge n} f_k \end{aligned}" />
                <p>と書けるので、上の結果を2回使えば可測である。</p>
                <p>(2) 収束する点では <InlineMath math="\lim f_n = \limsup f_n" /> なので、(1) から従う。</p>
                <p>(3) <InlineMath math="F = \limsup f_n" />、<InlineMath math="G = \liminf f_n" /> とおく。実数に収束する点の集合は <InlineMath math="\{F = G\} \cap \{F \in \mathbb{R}\}" /> である。<InlineMath math="\{F \in \mathbb{R}\} = \{F = \infty\}^c \cap \{F = -\infty\}^c" /> は Definition 2.1-2 より可測である。また</p>
                <BlockMath math="\{G < F\} = \bigcup_{r \in \mathbb{Q}} \bigl(\{G < r\} \cap \{r < F\}\bigr)" />
                <p>は可測であり、常に <InlineMath math="G \le F" /> なので <InlineMath math="\{F = G\} = \{G < F\}^c" /> も可測である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                連続関数の各点極限は連続とは限りませんが、可測性は保たれます。典型例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.2-3 (極限の可測性)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="f_n(x) = x^n" /> とする。<InlineMath math="0 \le x < 1" /> ならば <InlineMath math="x^n \to 0" />、<InlineMath math="x = 1" /> ならば <InlineMath math="x^n = 1" /> なので、極限は</p>
                <BlockMath math="\lim_{n \to \infty} f_n = \mathbf{1}_{\{1\}}" />
                <p>である。各 <InlineMath math="f_n" /> は連続だが、極限は <InlineMath math="x = 1" /> で不連続である。それでも <InlineMath math="\{1\}" /> はボレル集合なので、極限は Theorem 2.2-1 のとおりボレル可測である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                積分を定義するときは、まず非負値関数を扱い、一般の関数は正の部分と負の部分に分けて扱います。そのための記号を導入します。
            </p>

            <ContentBox type="definition" title="Definition 2.2-1 (正部分と負部分)">
                <p>関数 <InlineMath math="f: X \to \overline{\mathbb{R}}" /> に対して</p>
                <BlockMath math="f^+ = \max\{f, 0\}, \qquad f^- = \max\{-f, 0\}" />
                <p>をそれぞれ <InlineMath math="f" /> の<b>正部分（positive part）</b>、<b>負部分（negative part）</b>という。<InlineMath math="f^+, f^- \ge 0" /> であり、</p>
                <BlockMath math="f = f^+ - f^-, \qquad |f| = f^+ + f^-" />
                <p>が成り立つ。<InlineMath math="f" /> が可測ならば、Proposition 2.2-1 より <InlineMath math="f^+" />、<InlineMath math="f^-" /> も可測である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (正部分・負部分の計算)">
                <p><InlineMath math="[0, 2\pi]" /> 上で <InlineMath math="f(x) = \sin x" /> とする。<InlineMath math="[0, \pi]" /> では <InlineMath math="\sin x \ge 0" />、<InlineMath math="(\pi, 2\pi]" /> では <InlineMath math="\sin x \le 0" /> なので</p>
                <BlockMath math="\begin{aligned} f^+(x) &= \begin{cases} \sin x & (0 \le x \le \pi) \\ 0 & (\pi < x \le 2\pi) \end{cases} \\ f^-(x) &= \begin{cases} 0 & (0 \le x \le \pi) \\ -\sin x & (\pi < x \le 2\pi) \end{cases} \end{aligned}" />
                <p>である。たとえば <InlineMath math="x = 3\pi/2" /> では <InlineMath math="f^+ = 0" />、<InlineMath math="f^- = 1" /> であり、<InlineMath math="f = 0 - 1 = -1" />、<InlineMath math="|f| = 0 + 1 = 1" /> と確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                積分論では、零集合上での関数の値は問題になりません。完備な測度空間では、可測関数の値を零集合上で変えても可測性が保たれます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-3 (a.e. で等しい関数)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> を完備な測度空間とし、<InlineMath math="f: X \to \mathbb{R}" /> を可測関数とする。関数 <InlineMath math="g: X \to \mathbb{R}" /> が <InlineMath math="f = g" /> a.e. を満たすならば、<InlineMath math="g" /> は可測である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零集合 <InlineMath math="N" /> で、<InlineMath math="x \notin N" /> ならば <InlineMath math="f(x) = g(x)" /> となるものをとる。<InlineMath math="a \in \mathbb{R}" /> について</p>
                <BlockMath math="\{g > a\} = \bigl(\{f > a\} \setminus N\bigr) \cup \bigl(\{g > a\} \cap N\bigr)" />
                <p>である。第1項は可測集合の差なので可測である。第2項は零集合 <InlineMath math="N" /> の部分集合なので、完備性（Definition 1.4-2）より可測である。よって <InlineMath math="\{g > a\} \in \mathcal{A}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                至るところ不連続な関数でも、零集合上だけで定数と異なるならば、この命題で可測性がわかります。
            </p>

            <ContentBox type="example" title="Example 2.2-5 (ディリクレ関数)">
                <p><InlineMath math="\mathbb{R}" /> 上のディリクレ関数 <InlineMath math="\mathbf{1}_{\mathbb{Q}}" /> は、<InlineMath math="\mathbb{Q}" /> の外で定数関数 <InlineMath math="0" /> と一致する。<InlineMath math="\lambda(\mathbb{Q}) = 0" /> なので <InlineMath math="\mathbf{1}_{\mathbb{Q}} = 0" /> a.e. であり、<InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> は完備なので（Proposition 1.4-3）、Proposition 2.2-3 より <InlineMath math="\mathbf{1}_{\mathbb{Q}}" /> はルベーグ可測である。この関数はすべての点で不連続であり、リーマン積分はできないが、ルベーグ積分の対象になる（第3章）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の結果は、次章以降の収束定理を使うための前提条件になっています。
            </p>

            <ContentBox type="remark" title="なぜ可測性の保存が重要か">
                <p>第3章の単調収束定理や優収束定理は、「可測関数列 <InlineMath math="f_n" /> の極限 <InlineMath math="f" /> について <InlineMath math="\int f_n \to \int f" />」という形の主張です。極限 <InlineMath math="f" /> の積分が定義されるためには、<InlineMath math="f" /> が可測でなければなりません。Theorem 2.2-1 は、この前提が自動的に満たされることを保証します。リーマン積分では、リーマン可積分な関数の各点極限がリーマン可積分とは限らず（有理数を1つずつ加えていくとディリクレ関数に収束する）、これが極限操作を扱いにくくしていました。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「可測関数の性質と演算」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「単関数による近似」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可測関数の定数倍・和・積・商・最大・最小・絶対値は可測である。和の可測性は有理数の可算性を使って示す。</li>
                    <li>可測関数とボレル可測関数の合成は可測である。外側がルベーグ可測なだけでは成り立たない。</li>
                    <li>可測関数列の <InlineMath math="\sup" />、<InlineMath math="\inf" />、<InlineMath math="\limsup" />、<InlineMath math="\liminf" />、各点極限は可測である。</li>
                    <li>正部分と負部分 <InlineMath math="f^\pm" /> により <InlineMath math="f = f^+ - f^-" />、<InlineMath math="|f| = f^+ + f^-" /> と分解する。</li>
                    <li>完備な測度空間では、可測関数と a.e. で等しい関数は可測である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
