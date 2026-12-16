import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ContinuityInMetricSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                位相空間における連続性の定義は「開集合の逆像が開集合であること」でしたが、距離空間ではこれを馴染み深い <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法で表現できます。
                また、距離空間は「第一可算」という良い性質を持つため、位相的な概念を「点列の収束」という言葉で完全に置き換えることが可能です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> による連続性</h2>

            <p>
                微積分学の基礎となる <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> 論法が、位相的な連続性の定義と完全に一致することを確認しましょう。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (連続性の定義の同値性)">
                <p>2つの距離空間 <InlineMath math="(X, d_X)" />、<InlineMath math="(Y, d_Y)" /> の間の写像 <InlineMath math="f: X \to Y" /> に対し、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は位相的な意味で連続である（任意の開集合 <InlineMath math="V \subset Y" /> の逆像が開集合）。</p>
                <p className="mt-2">(2) 任意の <InlineMath math="x \in X" /> と任意の <InlineMath math="\varepsilon > 0" /> に対し、ある <InlineMath math="\delta > 0" /> が存在して、任意の <InlineMath math="x' \in X" /> について</p>
                <BlockMath math="d_X(x, x') < \delta \implies d_Y(f(x), f(x')) < \varepsilon" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    (1) <InlineMath math="\implies" /> (2) を示す。点 <InlineMath math="x \in X" /> と <InlineMath math="\varepsilon > 0" /> をとる。 <InlineMath math="V = B(f(x); \varepsilon)" /> は <InlineMath math="Y" /> の開集合である。
                    (1) より <InlineMath math="f^{-1}(V)" /> は <InlineMath math="X" /> の開集合であり <InlineMath math="x" /> を含む。
                    開集合の定義より、ある <InlineMath math="\delta > 0" /> が存在して <InlineMath math="B(x; \delta) \subset f^{-1}(V)" /> となる。
                    これはまさに (2) の条件である。
                </p>
                <p className="mt-4">
                    (2) <InlineMath math="\implies" /> (1) を示す。 <InlineMath math="V \subset Y" /> を任意の開集合とし、 <InlineMath math="x \in f^{-1}(V)" /> をとる。
                    <InlineMath math="f(x) \in V" /> であり <InlineMath math="V" /> は開集合なので、ある <InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="B(f(x); \varepsilon) \subset V" /> となる。
                    仮定 (2) より対応する <InlineMath math="\delta > 0" /> が存在し、 <InlineMath math="f(B(x; \delta)) \subset B(f(x); \varepsilon) \subset V" /> 、
                    すなわち <InlineMath math="B(x; \delta) \subset f^{-1}(V)" /> となる。
                    よって <InlineMath math="f^{-1}(V)" /> はその各点の周りに開球を含むため、開集合である。
                    <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                </p>
            </ContentBox>

            <p className="mt-4">
                これにより、位相空間論における一般的・抽象的な結果を、距離空間という具体的な舞台で自由に使い分けることが可能になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">点列収束による特徴づけ</h2>

            <p>
                距離空間では、各点の周りに「可算な」近傍基（例えば半径 <InlineMath math="1/n" /> の開球の族）を持つため、極限操作が非常に扱いやすくなります。
            </p>

            <ContentBox type="proposition" title="Proposition 9.2-1 (点列による位相的性質の判定)">
                <p>距離空間 <InlineMath math="X, Y" /> において、次が成り立つ。</p>
                <p className="mt-2">(1) 閉包：<InlineMath math="x \in \overline{A}" /> であることは、<InlineMath math="A" /> 内の点列 <InlineMath math="\{a_n\}" /> で <InlineMath math="x" /> に収束するものが存在することと同値である。</p>
                <p className="mt-2">(2) 連続性：<InlineMath math="f: X \to Y" /> が点 <InlineMath math="a" /> で連続であることは、<InlineMath math="a" /> に収束する任意の点列 <InlineMath math="x_n \to a" /> に対し <InlineMath math="f(x_n) \to f(a)" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) (<InlineMath math="\Longleftarrow" />) <InlineMath math="a_n \in A" />、<InlineMath math="a_n \to x" /> とする。<InlineMath math="x" /> を含む任意の開集合 <InlineMath math="U" /> は、ある <InlineMath math="B(x; \varepsilon)" /> を含み、十分大きい <InlineMath math="n" /> について <InlineMath math="a_n \in B(x; \varepsilon)" /> であるから <InlineMath math="U \cap A \neq \emptyset" /> である。よって <InlineMath math="x \in \overline{A}" /> である（Proposition 2.2-2 (1)）。(<InlineMath math="\Longrightarrow" />) <InlineMath math="x \in \overline{A}" /> ならば、各 <InlineMath math="n" /> について <InlineMath math="B(x; 1/n) \cap A \neq \emptyset" /> である（Proposition 2.2-2 (1)）。その交わりから点 <InlineMath math="a_n" /> を選ぶと、<InlineMath math="d(a_n, x) < 1/n" /> であり、<InlineMath math="a_n \to x" /> である。</p>
                <p className="mt-2">(2) (<InlineMath math="\Longrightarrow" />) <InlineMath math="f" /> が <InlineMath math="a" /> で連続で、<InlineMath math="x_n \to a" /> とする。任意の <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="\delta > 0" /> を <InlineMath math="d(x, a) < \delta \implies d(f(x), f(a)) < \varepsilon" /> となるようにとり、<InlineMath math="n" /> が大きければ <InlineMath math="d(x_n, a) < \delta" /> であるから、<InlineMath math="d(f(x_n), f(a)) < \varepsilon" /> である。(<InlineMath math="\Longleftarrow" />) 対偶を示す。<InlineMath math="f" /> が <InlineMath math="a" /> で連続でないとすると、ある <InlineMath math="\varepsilon > 0" /> が存在して、任意の <InlineMath math="\delta > 0" /> に対して <InlineMath math="d(x, a) < \delta" /> かつ <InlineMath math="d(f(x), f(a)) \geq \varepsilon" /> となる点 <InlineMath math="x" /> がとれる。<InlineMath math="\delta = 1/n" /> に対する点を <InlineMath math="x_n" /> とおくと、<InlineMath math="x_n \to a" /> であるが、<InlineMath math="f(x_n)" /> は <InlineMath math="f(a)" /> に収束しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                点列による連続性の判定が、実際にどう使われるかを見ます。
            </p>
            <ContentBox type="example" title="Example 9.2-1 (点列連続性の利用)">
                <p><InlineMath math="\mathbb{R}" /> 上の関数 <InlineMath math="f(x) = \sin(1/x)" />（<InlineMath math="x \neq 0" />）、<InlineMath math="f(0) = 0" /> は点 <InlineMath math="0" /> で連続でない。点列 <InlineMath math="x_n = 1/(\pi/2 + 2\pi n)" /> は <InlineMath math="0" /> に収束するが、<InlineMath math="f(x_n) = 1" /> であるから <InlineMath math="f(x_n)" /> は <InlineMath math="f(0) = 0" /> に収束しない。Proposition 9.2-1 (2) により、これは不連続性を示している。</p>
                <p className="mt-2">また、<InlineMath math="0 \in \overline{(0, 1)}" /> であることは、<InlineMath math="0" /> に収束する点列 <InlineMath math="1/n \in (0, 1)" /> があることからわかる。このように、点列による判定は、すべての開集合を調べるよりも容易な場合が多い。</p>
            </ContentBox>

            <p>
                距離空間の位相的性質として、第一可算公理とハウスドルフ性は基本的です。
            </p>

            <ContentBox type="proposition" title="Proposition 9.2-2 (距離空間の基本的な性質)">
                <p>距離空間は第一可算公理を満たし、ハウスドルフ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in X" /> とする。<InlineMath math="\{ B(x; 1/n) \mid n \in \mathbb{N} \}" /> は可算個であり、<InlineMath math="x" /> の近傍基である。実際、<InlineMath math="x" /> の近傍 <InlineMath math="N" /> は開集合 <InlineMath math="U \ni x" /> を含み、<InlineMath math="B(x; \varepsilon) \subset U" /> となる <InlineMath math="\varepsilon" /> について <InlineMath math="1/n < \varepsilon" /> となる <InlineMath math="n" /> をとれば <InlineMath math="B(x; 1/n) \subset N" /> である。よって第一可算公理が成り立つ。<InlineMath math="x \neq y" /> ならば <InlineMath math="r = d(x, y)/2 > 0" /> であり、<InlineMath math="B(x; r)" /> と <InlineMath math="B(y; r)" /> は開集合で、<InlineMath math="z" /> が両方に属すれば <InlineMath math="d(x, y) \leq d(x, z) + d(z, y) < 2r = d(x, y)" /> となり矛盾するから、交わらない。よってハウスドルフである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                実数直線では、近傍基を具体的に与えられます。
            </p>
            <ContentBox type="example" title="Example 9.2-2 (実数直線の近傍基)">
                <p><InlineMath math="\mathbb{R}" /> の点 <InlineMath math="x" /> では、<InlineMath math="\{ (x - 1/n, x + 1/n) \}_{n \geq 1}" /> が可算な近傍基である（Example 2.5-1）。<InlineMath math="\mathbb{R}^n" /> でも同様である。</p>
            </ContentBox>


            <p>
                距離空間が第一可算公理をみたす理由を整理します。
            </p>
            <ContentBox type="remark" title="第一可算公理との関係">
                <p>
                    このように「点列」が位相的性質を完全に支配できる空間を、<strong>第一可算空間</strong>と呼びます。
                    距離空間は、各点において <InlineMath math="\{ B(x; 1/n) \mid n \in \mathbb{N} \}" /> という可算近傍基を持つため、常に第一可算となります。
                    一般の位相空間では、この「点列による判定」が必ずしも成功しない場合があることに注意が必要です。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「距離空間での連続性・収束」を学びました。大切な点を次に整理します。続く §9.3 では「距離空間の等長写像」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>連続性</strong>：位相的な「開集合の逆像」と、距離による「<InlineMath math="\varepsilon" />-<InlineMath math="\delta" />」は同値。</li>
                    <li><strong>点列の威力</strong>：距離空間では、連続性やコンパクト性の判定を点列の収束で行える。</li>
                    <li><strong>可算性</strong>：これらの性質は、距離空間が各点に可算な近傍基（開球）を持つことに由来する。</li>
                    <li>距離空間は第一可算公理を満たすハウスドルフ空間であり、閉包と連続性は点列で判定できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
