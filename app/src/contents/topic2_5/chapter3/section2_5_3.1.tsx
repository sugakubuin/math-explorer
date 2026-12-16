import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ContinuityDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                解析学における連続性の概念を抽象化し、位相空間の言葉で表現すると、驚くほどシンプルで美しい定義が得られます。
                開集合という「空間の構造」が、写像によってどのように保たれるか。それが連続性の本質です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続写像の定義</h2>

            <p>
                位相空間における連続性は、「開集合の逆像」を用いて定義されます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (連続写像)">
                <p>
                    2つの位相空間 <InlineMath math="(X, \mathcal{O}_X)" /> と <InlineMath math="(Y, \mathcal{O}_Y)" /> の間の写像
                    <InlineMath math="f: X \to Y" /> が<strong>連続 (Continuous)</strong> であるとは、
                    <InlineMath math="Y" /> の任意の開集合 <InlineMath math="V \in \mathcal{O}_Y" /> に対して、
                    その逆像 <InlineMath math="f^{-1}(V)" /> が <InlineMath math="X" /> の開集合であることをいう。
                </p>
                <BlockMath math="\forall V \in \mathcal{O}_Y \implies f^{-1}(V) \in \mathcal{O}_X" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (実関数の連続性)">
                <p>
                    実数直線 <InlineMath math="\mathbb{R}" /> 上の関数 <InlineMath math="f(x) = 2x" /> が通常の位相に関して連続であることを確認する。
                    <InlineMath math="\mathbb{R}" /> の任意の開集合は開区間の和集合なので、任意の開区間 <InlineMath math="V = (a, b)" /> の逆像が開集合（開区間）であることを示せば十分である。
                </p>
                <BlockMath math="f^{-1}((a, b)) = \{ x \in \mathbb{R} \mid a < 2x < b \} = \left( \frac{a}{2}, \frac{b}{2} \right)" />
                <p className="mt-2">
                    結果は再び開区間となり、開集合である。したがって、<InlineMath math="f(x) = 2x" /> は連続である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (位相による連続性の違い)">
                <p>同じ写像でも、定義域と値域にどの位相を入れるかによって連続性は変わる。集合 <InlineMath math="\mathbb{R}" /> に離散位相 <InlineMath math="\mathcal{O}_d" />（すべての部分集合が開集合）と通常の位相 <InlineMath math="\mathcal{O}" /> を入れ、恒等写像を考える。</p>
                <p className="mt-2"><InlineMath math="\mathrm{id}: (\mathbb{R}, \mathcal{O}_d) \to (\mathbb{R}, \mathcal{O})" /> は連続である。<InlineMath math="\mathcal{O}" /> の任意の開集合 <InlineMath math="V" /> について <InlineMath math="\mathrm{id}^{-1}(V) = V" /> は <InlineMath math="\mathcal{O}_d" /> の開集合だからである。</p>
                <p className="mt-2">一方、逆向きの恒等写像 <InlineMath math="\mathrm{id}: (\mathbb{R}, \mathcal{O}) \to (\mathbb{R}, \mathcal{O}_d)" /> は連続でない。<InlineMath math="\{0\}" /> は <InlineMath math="\mathcal{O}_d" /> の開集合であるが、<InlineMath math="\mathrm{id}^{-1}(\{0\}) = \{0\}" /> は通常の位相で開集合でないからである。</p>
            </ContentBox>

            <p className="mt-4">
                この定義は非常に抽象的ですが、「近い点は近い点へ移る」という私たちが知っている連続性の直感を、
                座標や距離を使わずに「開集合の重なり」だけで捉え直したものと言えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> との対応</h2>

            <p>
                大学初年次で学ぶ実関数や距離空間における連続性の定義と、この位相的な定義がどのように結びついているかを確認しましょう。
            </p>

            <ContentBox type="remark" title="距離空間における連続性">
                <p>
                    距離空間において、点 <InlineMath math="x" /> での連続性は、任意の <InlineMath math="\varepsilon > 0" /> に対して
                    ある <InlineMath math="\delta > 0" /> が存在して
                    <InlineMath math="d(x, y) < \delta \implies d(f(x), f(y)) < \varepsilon" /> となることでした。
                </p>
                <p className="mt-4">
                    これは、<InlineMath math="f(x)" /> の半径 <InlineMath math="\varepsilon" /> の開球の逆像が、
                    <InlineMath math="x" /> の半径 <InlineMath math="\delta" /> の開球を包み込んでいることを意味します。
                    距離空間の開集合は開球の和集合として表されるため、
                    「開集合の逆像が開集合である」という位相空間の定義は、まさにこの <InlineMath math="\varepsilon-\delta" /> の議論を一般化したものなのです。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">点における連続性</h2>

            <p>
                写像全体が連続であると言う前に、まず特定の「一点」で連続であることを定義できます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-2 (点における連続性)">
                <p>写像 <InlineMath math="f: X \to Y" /> が点 <InlineMath math="x \in X" /> において連続であるとは、<InlineMath math="f(x)" /> の任意の近傍 <InlineMath math="V \in \mathcal{V}(f(x))" /> に対して、<InlineMath math="f(U) \subset V" /> を満たす <InlineMath math="x" /> の近傍 <InlineMath math="U \in \mathcal{V}(x)" /> が存在することをいう（近傍・近傍系 <InlineMath math="\mathcal{V}(x)" /> は Definition 2.4-1）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (点における連続性の確認)">
                <p><InlineMath math="f: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = 2x" /> は点 <InlineMath math="x = 1" /> で連続である。<InlineMath math="f(1) = 2" /> の任意の近傍 <InlineMath math="V" /> は、ある <InlineMath math="\varepsilon > 0" /> について <InlineMath math="(2 - \varepsilon, 2 + \varepsilon)" /> を含む。<InlineMath math="U = (1 - \varepsilon/2, 1 + \varepsilon/2)" /> は <InlineMath math="1" /> の近傍であり、<InlineMath math="f(U) = (2 - \varepsilon, 2 + \varepsilon) \subset V" /> である。</p>
                <p className="mt-2">一方、<InlineMath math="h(x) = 0" /> <InlineMath math="(x < 0)" />、<InlineMath math="h(x) = 1" /> <InlineMath math="(x \geq 0)" /> は点 <InlineMath math="x = 0" /> で連続でない。<InlineMath math="V = (1/2, 3/2)" /> は <InlineMath math="h(0) = 1" /> の近傍であるが、<InlineMath math="0" /> の任意の近傍 <InlineMath math="U" /> は負の数 <InlineMath math="t" /> を含み、<InlineMath math="h(t) = 0 \notin V" /> であるから <InlineMath math="h(U) \subset V" /> とならない。</p>
            </ContentBox>

            <p className="mt-4">
                写像 <InlineMath math="f" /> が <InlineMath math="X" /> のすべての点で連続であることと、
                Definition 3.1-1 の「連続写像」であることは同値です。この証明は次節 §3.2 で詳しく扱います。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (恒等写像と定数写像)">
                <ul className="list-disc list-inside space-y-2">
                    <li><strong>恒等写像</strong> <InlineMath math="\mathrm{id}_X: X \to X" /> は常に連続である。任意の開集合 <InlineMath math="V" /> に対して、<InlineMath math="\mathrm{id}_X^{-1}(V) = V" /> も開集合だからである。</li>
                    <li><strong>定数写像</strong> <InlineMath math="f(x) = c" /> は常に連続である。任意の開集合 <InlineMath math="V" /> に対して、 その逆像は <InlineMath math="c \in V" /> ならば <InlineMath math="X" /> 全体であり、<InlineMath math="c \notin V" /> ならば空集合 <InlineMath math="\emptyset" /> となるが、これらはいずれも開集合だからである。</li>
                </ul>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">開基・準開基による判定と位相の強弱</h2>

            <p>
                連続性の定義は、すべての開集合を調べることを要求します。実際には、開基や準開基の元だけを調べれば十分であることが多く、この事実は連続性の確認を大きく簡単にします。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (開基・準開基による連続性の判定)">
                <p><InlineMath math="X, Y" /> を位相空間、<InlineMath math="f: X \to Y" /> を写像とする。</p>
                <p className="mt-2">(1) <InlineMath math="\mathcal{B}" /> が <InlineMath math="Y" /> の開基であるとき、<InlineMath math="f" /> が連続であることは、任意の <InlineMath math="B \in \mathcal{B}" /> について <InlineMath math="f^{-1}(B)" /> が <InlineMath math="X" /> の開集合であることと同値である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathcal{S}" /> が <InlineMath math="Y" /> の準開基であるとき、<InlineMath math="f" /> が連続であることは、任意の <InlineMath math="S \in \mathcal{S}" /> について <InlineMath math="f^{-1}(S)" /> が <InlineMath math="X" /> の開集合であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>いずれも、<InlineMath math="f" /> が連続ならば条件が成り立つことは、開基・準開基の元が開集合であることから明らかである。逆を示す。</p>
                <p className="mt-2">(1) <InlineMath math="V" /> を <InlineMath math="Y" /> の開集合とする。開基の定義より、<InlineMath math="V" /> は開基の元の和集合 <InlineMath math="\displaystyle V = \bigcup_{\lambda} B_\lambda" /> と書ける。逆像は和集合を保つので、<InlineMath math="\displaystyle f^{-1}(V) = \bigcup_{\lambda} f^{-1}(B_\lambda)" /> であり、仮定より各 <InlineMath math="f^{-1}(B_\lambda)" /> は開集合であるから、<InlineMath math="f^{-1}(V)" /> は開集合である。</p>
                <p className="mt-2">(2) <InlineMath math="V" /> を <InlineMath math="Y" /> の開集合とする。Theorem 1.4-1 より、<InlineMath math="V" /> は <InlineMath math="\mathcal{S}" /> の有限個の元の共通部分の和集合として <InlineMath math="\displaystyle V = \bigcup_{\lambda} (S_{\lambda,1} \cap \dots \cap S_{\lambda,k_\lambda})" /> と書ける。逆像は和集合と共通部分を保つので、次が成り立つ。</p>
                <BlockMath math="f^{-1}(V) = \bigcup_{\lambda} \left( f^{-1}(S_{\lambda,1}) \cap \dots \cap f^{-1}(S_{\lambda,k_\lambda}) \right)" />
                <p className="mt-2">仮定より各 <InlineMath math="f^{-1}(S_{\lambda,i})" /> は開集合であり、有限個の開集合の共通部分は開集合、任意個の開集合の和集合は開集合であるから、<InlineMath math="f^{-1}(V)" /> は開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                連続性の判定を、簡単な実関数で実際に行ってみましょう。
            </p>
            <ContentBox type="example" title="Example 3.1-5 (2乗関数の連続性)">
                <p><InlineMath math="f: \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = x^2" /> が通常の位相で連続であることを、準開基 <InlineMath math="\{(a, \infty), (-\infty, b) \mid a, b \in \mathbb{R}\}" /> を用いて示す。</p>
                <p className="mt-2"><InlineMath math="a < 0" /> のとき <InlineMath math="f^{-1}((a, \infty)) = \mathbb{R}" />、<InlineMath math="a \geq 0" /> のとき <InlineMath math="f^{-1}((a, \infty)) = (-\infty, -\sqrt{a}) \cup (\sqrt{a}, \infty)" /> である。また <InlineMath math="b \leq 0" /> のとき <InlineMath math="f^{-1}((-\infty, b)) = \emptyset" />、<InlineMath math="b > 0" /> のとき <InlineMath math="f^{-1}((-\infty, b)) = (-\sqrt{b}, \sqrt{b})" /> である。いずれも開集合であるから、Proposition 3.1-1 (2) より <InlineMath math="f" /> は連続である。</p>
            </ContentBox>

            <p>
                次に、同じ集合に2つの位相が入っているとき、恒等写像の連続性が位相の強弱と対応することを確認します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (位相の強弱と恒等写像)">
                <p>集合 <InlineMath math="X" /> 上の2つの位相 <InlineMath math="\mathcal{O}_1, \mathcal{O}_2" /> について、恒等写像 <InlineMath math="\mathrm{id}: (X, \mathcal{O}_1) \to (X, \mathcal{O}_2)" /> が連続であることは、<InlineMath math="\mathcal{O}_2 \subset \mathcal{O}_1" /> であること、すなわち <InlineMath math="\mathcal{O}_1" /> が <InlineMath math="\mathcal{O}_2" /> より強い（細かい）ことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="V \subset X" /> について <InlineMath math="\mathrm{id}^{-1}(V) = V" /> である。したがって <InlineMath math="\mathrm{id}" /> が連続であることは、「<InlineMath math="V \in \mathcal{O}_2" /> ならば <InlineMath math="V \in \mathcal{O}_1" />」が成り立つこと、すなわち <InlineMath math="\mathcal{O}_2 \subset \mathcal{O}_1" /> であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                位相が異なれば連続性も変わることを、離散位相と密着位相で見ます。
            </p>
            <ContentBox type="example" title="Example 3.1-6 (離散位相と密着位相)">
                <p><InlineMath math="X" /> 上の任意の位相 <InlineMath math="\mathcal{O}" /> について、離散位相 <InlineMath math="\mathcal{O}_d" /> は <InlineMath math="\mathcal{O}" /> より強く、<InlineMath math="\mathcal{O}" /> は密着位相 <InlineMath math="\mathcal{O}_i = \{\emptyset, X\}" /> より強い。よって Proposition 3.1-2 より、恒等写像 <InlineMath math="(X, \mathcal{O}_d) \to (X, \mathcal{O})" /> と <InlineMath math="(X, \mathcal{O}) \to (X, \mathcal{O}_i)" /> はともに連続である。Example 3.1-2 は <InlineMath math="X = \mathbb{R}" />、<InlineMath math="\mathcal{O}" /> を通常の位相とした場合である。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「開集合による連続性の定義」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「連続性の同値条件」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>連続写像</strong>とは、任意の開集合の逆像が再び開集合となる写像である。</li>
                    <li>この定義は、距離空間における <InlineMath math="\varepsilon-\delta" /> 連続性の位相的な一般化である。</li>
                    <li>一点での連続性は、像の近傍に対して逆像の中に近傍が取れることとして定義される。</li>
                    <li>恒等写像や定数写像は、あらゆる位相空間において連続な写像の基本的な例である。</li>
                    <li>開基や準開基の元の逆像が開集合であることを確かめれば、連続性の判定には十分である。</li>
                    <li>恒等写像 <InlineMath math="(X, \mathcal{O}_1) \to (X, \mathcal{O}_2)" /> が連続であることは、<InlineMath math="\mathcal{O}_1" /> が <InlineMath math="\mathcal{O}_2" /> より強いことと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
