import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DefinitionOfDifferentiability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 4 および 5 では、関数の「連続性」（グラフが繋がっているか、極限値と関数値が一致するか）を中心に理論を展開しました。
                本章では、関数のもう一つの極めて重要な性質である「微分可能性」について実解析の立場から厳密に定義し、その結果導かれる強力な定理群（平均値定理やテイラーの定理など）の証明を行います。
                まずは、微分可能性の厳密な定義とその連続性との関係から始めます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分可能性の定義</h2>

            <p>
                微分とは、初等的には「グラフの接線の傾き」や「関数の瞬間的な変化率」として理解されます。これを極限の概念（<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法）を用いて厳密に定式化します。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (微分可能性・導関数)">
                <p>
                    開区間 <InlineMath math="I" /> 上で定義された関数 <InlineMath math="f" /> が、点 <InlineMath math="a \in I" /> において<strong>微分可能</strong>（differentiable）であるとは、極限
                </p>
                <BlockMath math="\lim_{h \to 0} \frac{f(a+h) - f(a)}{h} \quad \left( または \lim_{x \to a} \frac{f(x) - f(a)}{x - a} \right)" />
                <p>
                    が実数の値として存在することである。この極限値を <InlineMath math="f'(a)" /> や <InlineMath math="\frac{df}{dx}(a)" /> などと書き、点 <InlineMath math="a" /> における<strong>微分係数</strong>（derivative at a point）と呼ぶ。
                </p>
                <p className="mt-4">
                    関数 <InlineMath math="f" /> が区間 <InlineMath math="I" /> 内の<strong>すべての点</strong>で微分可能であるとき、その関数は <InlineMath math="I" /> 上で微分可能であるという。このとき、各点 <InlineMath math="x" /> にその微分係数 <InlineMath math="f'(x)" /> を対応させる関数を、もとの関数の<strong>導関数</strong>（derivative function）と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (定義による微分)">
                <p><InlineMath math="f(x) = x^n" /> (<InlineMath math="n" /> は自然数) について、二項定理により</p>
                <BlockMath math="(x + h)^n - x^n = \sum_{k=1}^{n}\binom{n}{k}x^{n-k}h^k" />
                <p className="mt-2">であるから、</p>
                <BlockMath math="\begin{aligned} \frac{(x + h)^n - x^n}{h} &= nx^{n-1} + \sum_{k=2}^{n}\binom{n}{k}x^{n-k}h^{k-1} \to nx^{n-1} \\ &\quad (h \to 0) \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="f'(x) = nx^{n-1}" /> を得る。一方、<InlineMath math="f(x) = |x|" /> は <InlineMath math="x = 0" /> で <InlineMath math="\dfrac{f(h) - f(0)}{h} = \dfrac{|h|}{h}" /> であり、<InlineMath math="h \to +0" /> で <InlineMath math="1" />、<InlineMath math="h \to -0" /> で <InlineMath math="-1" /> に収束する。左右の極限が一致しないので、<InlineMath math="|x|" /> は <InlineMath math="0" /> で微分可能でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (導関数が不連続な例)">
                <p><InlineMath math="f(x) = x^2\sin(1/x)" /> (<InlineMath math="x \neq 0" />)、<InlineMath math="f(0) = 0" /> とする。<InlineMath math="x = 0" /> では <InlineMath math="\dfrac{f(h) - f(0)}{h} = h\sin(1/h)" /> であり、<InlineMath math="|h\sin(1/h)| \le |h| \to 0" /> であるから <InlineMath math="f'(0) = 0" /> である。一方 <InlineMath math="x \neq 0" /> では <InlineMath math="f'(x) = 2x\sin(1/x) - \cos(1/x)" /> であり、<InlineMath math="x_n = \dfrac{1}{2n\pi}" /> とおくと <InlineMath math="x_n \to 0" /> であるが <InlineMath math="f'(x_n) = -1 \not\to 0 = f'(0)" /> である。よって <InlineMath math="f'" /> は <InlineMath math="0" /> で連続でない。</p>
            </ContentBox>

            <p>
                微分係数 <InlineMath math="\frac{f(x) - f(a)}{x - a}" /> は、点 <InlineMath math="(a, f(a))" /> と点 <InlineMath math="(x, f(x))" /> を結んだ直線の傾き（平均変化率）を表しています。微分可能性とは、点 <InlineMath math="x" /> を点 <InlineMath math="a" /> に近づけたときに、この割線の傾きが一つの有限な値（接線の傾き）に収束することを意味します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分可能ならば連続</h2>

            <p>
                関数の微分可能性は、関数の連続性よりも「強い」条件です。なぜなら、グラフが滑らかに変化して接線を引けるためには、大前提としてグラフが途切れておらず繋がっている必要があるからです。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (微分可能性は連続性を含意する)">
                <p>
                    関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> において微分可能であるならば、<InlineMath math="f" /> は点 <InlineMath math="a" /> において連続である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f" /> が点 <InlineMath math="a" /> で微分可能であるから、極限 <InlineMath math="\displaystyle \lim_{x \to a} \frac{f(x) - f(a)}{x - a} = f'(a)" /> が存在する。
                    連続性、すなわち <InlineMath math="\displaystyle \lim_{x \to a} f(x) = f(a)" /> （あるいは <InlineMath math="\displaystyle \lim_{x \to a} \{f(x) - f(a)\} = 0" />）を示せばよい。
                </p>
                <p className="mt-4">
                    <InlineMath math="x \neq a" /> のとき、恒等式
                </p>
                <BlockMath math="f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a)" />
                <p>
                    が成り立つ。両辺について <InlineMath math="x \to a" /> の極限をとる。極限の積の性質より、それぞれの極限が存在していれば分配できるので、
                </p>
                <BlockMath math="\begin{aligned} &\lim_{x \to a} \{ f(x) - f(a) \} \\ &= \left( \lim_{x \to a} \frac{f(x) - f(a)}{x - a} \right) \cdot \left( \lim_{x \to a} (x - a) \right) \\ &= f'(a) \cdot 0 = 0 \end{aligned}" />
                <p>
                    となり、<InlineMath math="\displaystyle \lim_{x \to a} f(x) = f(a)" /> が導かれた。よって <InlineMath math="f" /> は <InlineMath math="a" /> で連続である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理の「逆」は成り立ちません。つまり、「連続であっても微分可能でない点」は簡単に構成できます。代表的な例は絶対値関数 <InlineMath math="f(x) = |x|" /> です。この関数は原点 <InlineMath math="x = 0" /> で連続ですが、右側극한（傾き <InlineMath math="1" />）と左側極限（傾き <InlineMath math="-1" />）が一致しないため、原点で微分不可能です。グラフが「尖っている（鋭角を持つ）」点では微分は定義できません。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (連続だが微分可能でない例)">
                <p><InlineMath math="f(x) = |x|" /> は <InlineMath math="||x| - |a|| \le |x - a|" /> より <InlineMath math="\mathbb{R}" /> 上で連続であるが、<InlineMath math="x = 0" /> で微分可能でない（Example 6.1-1）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">微分の計算規則</h2>

            <p>
                微分の計算規則を、微分可能性の定義から導いておきます。合成関数の微分については、差分商を割り算の形のまま扱うと <InlineMath math="f(x) = f(a)" /> となる点が問題になるため、次のような補助関数を用いる方法をとります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (微分の計算規則)">
                <p><InlineMath math="f, g" /> が点 <InlineMath math="a" /> で微分可能であるとする。このとき次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="f \pm g" />、<InlineMath math="cf" /> (<InlineMath math="c" /> は定数)、<InlineMath math="fg" /> も <InlineMath math="a" /> で微分可能であり、<InlineMath math="(f \pm g)' = f' \pm g'" />、<InlineMath math="(cf)' = cf'" />、<InlineMath math="(fg)' = f'g + fg'" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="g(a) \neq 0" /> ならば、<InlineMath math="f/g" /> も <InlineMath math="a" /> で微分可能であり、<InlineMath math="(f/g)' = \dfrac{f'g - fg'}{g^2}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="f" /> が <InlineMath math="a" /> で、<InlineMath math="g" /> が <InlineMath math="f(a)" /> で微分可能ならば、<InlineMath math="g \circ f" /> は <InlineMath math="a" /> で微分可能であり、<InlineMath math="(g \circ f)'(a) = g'(f(a))\,f'(a)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和・差・定数倍は極限の線形性から従う。積については、</p>
                <BlockMath math="\begin{aligned} &\frac{f(a + h)g(a + h) - f(a)g(a)}{h} \\ &\quad = f(a + h)\cdot\frac{g(a + h) - g(a)}{h} \\ &\qquad + \frac{f(a + h) - f(a)}{h}\cdot g(a) \end{aligned}" />
                <p className="mt-2">と変形し、<InlineMath math="f" /> が <InlineMath math="a" /> で連続である（Theorem 6.1-1）ことから、<InlineMath math="h \to 0" /> で <InlineMath math="f(a)g'(a) + f'(a)g(a)" /> に収束する。</p>
                <p className="mt-2">商については、まず <InlineMath math="1/g" /> を考える。<InlineMath math="g" /> は <InlineMath math="a" /> で連続で <InlineMath math="g(a) \neq 0" /> であるから、<InlineMath math="a" /> の近くで <InlineMath math="g \neq 0" /> であり、</p>
                <BlockMath math="\begin{aligned} &\frac{1}{h}\left(\frac{1}{g(a + h)} - \frac{1}{g(a)}\right) \\ &\quad = -\frac{g(a + h) - g(a)}{h}\cdot\frac{1}{g(a + h)g(a)} \to -\frac{g'(a)}{g(a)^2} \end{aligned}" />
                <p className="mt-2">となる。これに積の公式を適用して <InlineMath math="(f/g)'" /> を得る。</p>
                <p className="mt-2">合成については、<InlineMath math="b = f(a)" /> とおき、<InlineMath math="\varphi(y) = \dfrac{g(y) - g(b)}{y - b}" /> (<InlineMath math="y \neq b" />)、<InlineMath math="\varphi(b) = g'(b)" /> と定める。<InlineMath math="g" /> が <InlineMath math="b" /> で微分可能であるから <InlineMath math="\varphi" /> は <InlineMath math="b" /> で連続であり、すべての <InlineMath math="y" /> について <InlineMath math="g(y) - g(b) = \varphi(y)(y - b)" /> が成り立つ。したがって</p>
                <BlockMath math="\begin{aligned} &\frac{g(f(a + h)) - g(f(a))}{h} \\ &\quad = \varphi(f(a + h))\cdot\frac{f(a + h) - f(a)}{h} \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="f" /> が <InlineMath math="a" /> で連続であるから <InlineMath math="f(a + h) \to b" />、<InlineMath math="\varphi" /> の連続性から <InlineMath math="\varphi(f(a + h)) \to \varphi(b) = g'(b)" /> となる。よって右辺は <InlineMath math="g'(f(a))f'(a)" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.1-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-4 (連鎖律の確認)">
                <p><InlineMath math="f(x) = \sin(x^2)" /> は、<InlineMath math="u(x) = x^2" /> と <InlineMath math="s(y) = \sin y" /> の合成 <InlineMath math="s \circ u" /> である。点 <InlineMath math="a" /> で <InlineMath math="b = a^2" /> とおくと、補助関数 <InlineMath math="\varphi(y) = \dfrac{\sin y - \sin b}{y - b}" /> (<InlineMath math="y \neq b" />)、<InlineMath math="\varphi(b) = \cos b" /> は <InlineMath math="b" /> で連続であり、</p>
                <BlockMath math="\begin{aligned} \dfrac{f(a + h) - f(a)}{h} &= \varphi((a + h)^2)\cdot\dfrac{(a + h)^2 - a^2}{h} \\ &\to \cos(a^2)\cdot 2a \end{aligned}" />
                <p className="mt-2">となる。よって <InlineMath math="f'(x) = 2x\cos(x^2)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                続いて、命題「逆関数の微分」に進みます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (逆関数の微分)">
                <p><InlineMath math="f" /> が区間 <InlineMath math="I" /> 上で連続かつ狭義単調で、<InlineMath math="a \in I" /> で微分可能かつ <InlineMath math="f'(a) \neq 0" /> ならば、逆関数 <InlineMath math="f^{-1}" /> は <InlineMath math="b = f(a)" /> で微分可能であり、<InlineMath math="(f^{-1})'(b) = \dfrac{1}{f'(a)}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g = f^{-1}" /> とおく。Theorem 4.5-3 により <InlineMath math="g" /> は連続である。<InlineMath math="y \neq b" /> をとり <InlineMath math="x = g(y)" /> とおくと、<InlineMath math="g" /> は単射であるから <InlineMath math="x \neq a" /> であり、</p>
                <BlockMath math="\frac{g(y) - g(b)}{y - b} = \frac{x - a}{f(x) - f(a)} = \left(\frac{f(x) - f(a)}{x - a}\right)^{-1}" />
                <p className="mt-2">となる。<InlineMath math="y \to b" /> のとき <InlineMath math="g" /> の連続性により <InlineMath math="x \to a" /> であるから、右辺は <InlineMath math="1/f'(a)" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.1-2 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title="Example 6.1-5 (逆関数の微分の適用)">
                <p><InlineMath math="f(x) = x^n" /> は <InlineMath math="(0, \infty)" /> 上で連続かつ狭義単調増加であり、<InlineMath math="f'(a) = na^{n-1} \neq 0" /> である。逆関数 <InlineMath math="x \mapsto x^{1/n}" /> の導関数は、<InlineMath math="a = x^{1/n}" /> として</p>
                <BlockMath math="\dfrac{1}{n a^{n-1}} = \dfrac{1}{n}x^{\frac{1}{n} - 1}" />
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続だが至る所微分不可能な関数</h2>

            <p>
                絶対値関数は 1 点だけで微分不可能でしたが、では「すべての点で連続（繋がっている）であるにもかかわらず、全く微分できない（グラフのどの点にも接線が引けない）」ような関数は存在するのでしょうか。
                19世紀まで、数学者の多くは「連続関数であれば、少なくともほとんどの点では微分可能だろう」と信じていました。しかし、カール・ワイエルシュトラスがこの直感を打ち破る決定的な反例を提示しました。
            </p>

            <ContentBox type="remark" title="ワイエルシュトラス関数">
                <p>
                    次の級数（関数項級数）で定義される関数は、実数全体で一様連続ですが、<strong>どの点でも微分できません</strong>。
                </p>
                <BlockMath math="W(x) = \sum_{n=0}^{\infty} a^n \cos(b^n \pi x)" />
                <p>
                    ここで、<InlineMath math="0 < a < 1" /> とし、<InlineMath math="b" /> は <InlineMath math="ab > 1 + \frac{3}{2}\pi" /> をみたす奇数とします。
                </p>
                <div className="mt-4 font-semibold">関数の性質の直感的な説明:</div>
                <p className="mt-2">
                    この関数は、大きな波（低周波）に小さな波（高周波）を無限に足し合わせて作られています。係数 <InlineMath math="a^n" /> が <InlineMath math="0" /> に収束するので、各項の振幅はどんどん小さくなり、和は連続な（つながった）グラフになります（ワイエルシュトラスの M 判定法による一様収束。第8章で扱います）。<br />
                    しかし、周波数を表す <InlineMath math="b^n" /> が非常に速く増大する（<InlineMath math="ab > 1" /> という条件が重要です）ため、どれだけグラフを拡大しても、より細かな「ギザギザ」が次々に現れます。そのため、どの点でもグラフは平らにならず、差分商が一定の傾きに収束することがありません。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                もう1つ、注意しておくことがあります。
            </p>

            <ContentBox type="remark" title="フラクタルとの関係">
                <p>
                    ワイエルシュトラス関数は、現代の言葉で言えば「フラクタル（自己相似性）」の性質を持つ関数の先駆的な例です。どんなに微小な領域を拡大しても複雑なパターンのままというこの振る舞いは、海岸線の長さの計測や、株式市場の価格変動（ランダムウォークやブラウン運動のパスも確率1で至る所微分不可能）といった分野で自然界・社会の現象を記述する重要なモデルとなっています。
                </p>
            </ContentBox>

            <p>
                ワイエルシュトラス関数のような反例の存在は、図や直感だけに頼る議論の危険性を示し、「極限」や「微分」といった概念を厳密な <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法で基礎づける（実解析の構築）強い動機となりました。
                次節 §6.2 では、そのような厳密な微分理論の基軸となる「平均値定理」の証明に取り掛かります。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>関数の微分可能性（微分係数）は、平均変化率の極限として厳密に定義される。</li>
                    <li>点において微分可能であれば、その点で必ず連続である（微分可能は連続の十分条件）。</li>
                    <li>連続関数であっても微分可能とは限らない。ワイエルシュトラス関数のように「至る所連続だが、至る所微分不可能」な極端な関数（フラクタル構造）も存在する。</li>
                    <li>微分の計算規則と逆関数の微分は、差分商の極限から厳密に導かれる (Proposition 6.1-1, Proposition 6.1-2)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
