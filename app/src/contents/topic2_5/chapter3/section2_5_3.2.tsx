import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function ContinuityEquivalences() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「開集合の逆像が開集合」という連続性の定義は、閉集合、近傍、あるいは閉包といった他の位相的概念を用いても同値に言い換えることができます。
                状況に応じて最適な条件を選択できるようになることが、位相空間論を使いこなす第一歩です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続性の同値条件</h2>

            <p>
                以下の命題は、位相空間における連続性の多面的な性質を一つにまとめた非常に重要な定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (連続性の同値条件)">
                <p>位相空間 <InlineMath math="X, Y" /> の間の写像 <InlineMath math="f: X \to Y" /> に対して、次の5つの条件は互いに同値である。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は連続である（<InlineMath math="Y" /> の任意の開集合の逆像が <InlineMath math="X" /> の開集合である）。</p>
                <p className="mt-2">(2) <InlineMath math="Y" /> の任意の閉集合 <InlineMath math="F" /> に対し、<InlineMath math="f^{-1}(F)" /> は <InlineMath math="X" /> の閉集合である。</p>
                <p className="mt-2">(3) 任意の点 <InlineMath math="x \in X" /> において <InlineMath math="f" /> は連続である（Definition 3.1-2）。</p>
                <p className="mt-2">(4) 任意の点 <InlineMath math="x \in X" /> と <InlineMath math="f(x)" /> の任意の近傍 <InlineMath math="V" /> に対して、<InlineMath math="f^{-1}(V)" /> は <InlineMath math="x" /> の近傍である。</p>
                <p className="mt-2">(5) 任意の部分集合 <InlineMath math="A \subset X" /> に対し、<InlineMath math="f(\overline{A}) \subset \overline{f(A)}" /> である。</p>
            </ContentBox>


            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\iff" /> (2)：逆像と補集合について <InlineMath math="f^{-1}(Y \setminus F) = X \setminus f^{-1}(F)" /> が成り立つ。<InlineMath math="F" /> が閉集合であることは <InlineMath math="Y \setminus F" /> が開集合であることと同値であり、<InlineMath math="f^{-1}(F)" /> が閉集合であることは <InlineMath math="X \setminus f^{-1}(F) = f^{-1}(Y \setminus F)" /> が開集合であることと同値である。したがって、(1) は「任意の開集合 <InlineMath math="W = Y \setminus F" /> について <InlineMath math="f^{-1}(W)" /> が開集合」、(2) は「任意の閉集合 <InlineMath math="F" /> について <InlineMath math="f^{-1}(F)" /> が閉集合」であり、補集合をとることで互いに言い換えられる。</p>
                <p className="mt-2">(3) <InlineMath math="\iff" /> (4)：点 <InlineMath math="x" /> と <InlineMath math="f(x)" /> の近傍 <InlineMath math="V" /> をとる。<InlineMath math="f(U) \subset V" /> は <InlineMath math="U \subset f^{-1}(V)" /> と同値である。(3) を仮定すると、<InlineMath math="x" /> の近傍 <InlineMath math="U" /> で <InlineMath math="U \subset f^{-1}(V)" /> となるものがあり、近傍を含む集合は近傍であるから <InlineMath math="f^{-1}(V)" /> は <InlineMath math="x" /> の近傍である。逆に (4) を仮定すると、<InlineMath math="U = f^{-1}(V)" /> が <InlineMath math="x" /> の近傍で <InlineMath math="f(U) \subset V" /> をみたす。</p>
                <p className="mt-2">(1) <InlineMath math="\implies" /> (4)：<InlineMath math="x \in X" /> と <InlineMath math="f(x)" /> の近傍 <InlineMath math="V" /> をとる。近傍の定義より <InlineMath math="f(x) \in W \subset V" /> をみたす開集合 <InlineMath math="W" /> がある。<InlineMath math="f" /> は連続であるから <InlineMath math="f^{-1}(W)" /> は <InlineMath math="x" /> を含む開集合であり、<InlineMath math="f^{-1}(W) \subset f^{-1}(V)" /> であるから、<InlineMath math="f^{-1}(V)" /> は <InlineMath math="x" /> の近傍である。</p>
                <p className="mt-2">(4) <InlineMath math="\implies" /> (1)：<InlineMath math="W" /> を <InlineMath math="Y" /> の開集合とする。任意の <InlineMath math="x \in f^{-1}(W)" /> について、<InlineMath math="W" /> は <InlineMath math="f(x)" /> の近傍であるから、(4) より <InlineMath math="f^{-1}(W)" /> は <InlineMath math="x" /> の近傍である。よって <InlineMath math="x \in U_x \subset f^{-1}(W)" /> をみたす開集合 <InlineMath math="U_x" /> が存在し、<InlineMath math="\displaystyle f^{-1}(W) = \bigcup_{x \in f^{-1}(W)} U_x" /> は開集合の和集合として開集合である。</p>
                <p className="mt-2">(2) <InlineMath math="\implies" /> (5)：<InlineMath math="A \subset X" /> とする。<InlineMath math="\overline{f(A)}" /> は閉集合であるから、(2) より <InlineMath math="f^{-1}(\overline{f(A)})" /> は閉集合であり、<InlineMath math="A" /> を含む。閉包は <InlineMath math="A" /> を含む最小の閉集合であるから <InlineMath math="\overline{A} \subset f^{-1}(\overline{f(A)})" /> であり、これは <InlineMath math="f(\overline{A}) \subset \overline{f(A)}" /> を意味する。</p>
                <p className="mt-2">(5) <InlineMath math="\implies" /> (2)：<InlineMath math="F" /> を <InlineMath math="Y" /> の閉集合とし、<InlineMath math="A = f^{-1}(F)" /> とおく。<InlineMath math="f(A) \subset F" /> であるから、(5) より <InlineMath math="f(\overline{A}) \subset \overline{f(A)} \subset \overline{F} = F" /> である。よって <InlineMath math="\overline{A} \subset f^{-1}(F) = A" /> であり、<InlineMath math="A \subset \overline{A}" /> と合わせて <InlineMath math="\overline{A} = A" />、すなわち <InlineMath math="f^{-1}(F)" /> は閉集合である。</p>
                <p className="mt-2">以上で (1)〜(5) はすべて同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>連続写像と開集合。<InlineMath math="Y" /> の開集合 <InlineMath math="V" /> の逆像 <InlineMath math="f^{-1}(V)" /> は、<InlineMath math="X" /> の開集合である。</>}>
                <Fig3_2_1 />
            </Figure>

            <p>
                同値条件を使うと、連続性の確認も、不連続性の確認も、状況に合わせて最も扱いやすい形で行えます。まず閉集合による条件の使い方を見ましょう。
            </p>

            <ContentBox type="example" title="Example 3.2-1 (連続関数の零点集合は閉集合)">
                <p><InlineMath math="X" /> を位相空間とし、<InlineMath math="f: X \to \mathbb{R}" /> を通常の位相に関して連続な関数とする。一点集合 <InlineMath math="\{0\}" /> は <InlineMath math="\mathbb{R}" /> の閉集合である（補集合 <InlineMath math="(-\infty, 0) \cup (0, \infty)" /> が開集合である）。したがって Theorem 3.2-1 (2) より、次の零点集合は <InlineMath math="X" /> の閉集合である。</p>
                <BlockMath math="f^{-1}(\{0\}) = \{ x \in X \mid f(x) = 0 \}" />
                <p className="mt-2">たとえば <InlineMath math="f(x, y) = x^2 + y^2 - 1" /> の零点集合である単位円 <InlineMath math="\{(x, y) \mid x^2 + y^2 = 1\}" /> は <InlineMath math="\mathbb{R}^2" /> の閉集合である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (閉包による不連続性の判定)">
                <p><InlineMath math="\mathbb{R}" /> の通常の位相で、<InlineMath math="h(x) = 0" /> <InlineMath math="(x < 0)" />、<InlineMath math="h(x) = 1" /> <InlineMath math="(x \geq 0)" /> とおく。<InlineMath math="A = (-\infty, 0)" /> とすると、<InlineMath math="\overline{A} = (-\infty, 0]" /> であるから <InlineMath math="h(\overline{A}) = \{0, 1\}" /> である。一方 <InlineMath math="h(A) = \{0\}" /> は閉集合であるから <InlineMath math="\overline{h(A)} = \{0\}" /> である。したがって <InlineMath math="h(\overline{A}) \not\subset \overline{h(A)}" /> であり、Theorem 3.2-1 (5) より <InlineMath math="h" /> は連続でない。</p>
            </ContentBox>

            <p className="mt-4">
                条件 (5) は「境界における挙動」をうまく捉えています。
                連続写像は、集合の「触点」を、移った先の集合の「触点」へと移します。
                逆に言えば、不連続な箇所ではこの包含関係が崩れ、点がどこか遠くへ「ジャンプ」してしまうことを意味します。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">連続関数による集合の表示</h2>

            <p>
                実数値連続関数は、不等式で定まる集合が開集合や閉集合になることを保証します。解析学で頻繁に使われる、次の結果です。
            </p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (連続関数と不等式で定まる集合)">
                <p><InlineMath math="X" /> を位相空間、<InlineMath math="f: X \to \mathbb{R}" /> を連続な関数とし、<InlineMath math="c \in \mathbb{R}" /> とする。このとき、<InlineMath math="\{ x \in X \mid f(x) \leq c \}" /> は <InlineMath math="X" /> の閉集合であり、<InlineMath math="\{ x \in X \mid f(x) > c \}" /> は <InlineMath math="X" /> の開集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(-\infty, c]" /> は <InlineMath math="\mathbb{R}" /> の閉集合である（補集合 <InlineMath math="(c, \infty)" /> が開集合である）から、Theorem 3.2-1 (2) より <InlineMath math="f^{-1}((-\infty, c]) = \{ x \mid f(x) \leq c \}" /> は <InlineMath math="X" /> の閉集合である。また <InlineMath math="(c, \infty)" /> は開集合であるから、連続性の定義より <InlineMath math="f^{-1}((c, \infty)) = \{ x \mid f(x) > c \}" /> は <InlineMath math="X" /> の開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                連続性の同値な条件を使うと、集合が開か閉かを簡単に判定できます。
            </p>
            <ContentBox type="example" title="Example 3.2-3 (閉円板と開円板)">
                <p><InlineMath math="f(x, y) = x^2 + y^2" /> は <InlineMath math="\mathbb{R}^2" /> 上の連続関数であるから、Corollary 3.2-1 より、閉円板 <InlineMath math="\{ (x, y) \mid x^2 + y^2 \leq 1 \}" /> は閉集合であり、<InlineMath math="\{ (x, y) \mid x^2 + y^2 > 1 \}" /> は開集合である。</p>
            </ContentBox>

            <p>
                定義に出てきた近傍を用いても、連続性を言い換えられます。
            </p>
            <ContentBox type="remark" title="近傍による特徴づけ">
                <p>
                    解析学では、連続性を「極限を保存する性質」として捉えることが多いですが、
                    条件 (4) は「点 <InlineMath math="x" /> の十分近く（近傍）が、点 <InlineMath math="f(x)" /> の指定された近傍の中に収まる」
                    という、幾何学的に扱いやすい視点を提供してくれます。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「連続性の同値条件」の内容を、次にまとめます。続く §3.3 では「連続写像の合成と制限」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続性は、開集合だけでなく、閉集合の逆像が閉集合であることによっても定義できる。</li>
                    <li>写像全体が連続であることと、各点において（近傍の意味で）連続であることは同値である。</li>
                    <li>閉包を用いた特徴づけ <InlineMath math="f(\overline{A}) \subset \overline{f(A)}" /> は、極限操作との相性が良い。</li>
                    <li>これらの同値条件を使い分けることで、抽象的な位相空間の議論がスムーズに行える。</li>
                    <li>実数値連続関数について、<InlineMath math="\{f \leq c\}" /> は閉集合、<InlineMath math="\{f > c\}" /> は開集合である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
