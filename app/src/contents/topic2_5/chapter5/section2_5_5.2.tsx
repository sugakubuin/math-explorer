import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1 } from '../figures/Figures';

export default function ProductTopology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                2つの位相空間 <InlineMath math="X, Y" /> が与えられたとき、その直積集合 <InlineMath math="X \times Y" /> にはどのような位相を入れるのが最も「自然」でしょうか。
                トポロジーにおける自然さの基準は、各成分への「射影」が連続になること、そして直積への写像の連続性が成分ごとの連続性で判定できる（普遍性）ことにあります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限積位相の定義</h2>

            <p>
                射影を連続にする最小限の開集合をベースに位相を構成します。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (積位相)">
                <p>
                    2つの位相空間 <InlineMath math="X, Y" /> の直積集合 <InlineMath math="X \times Y" /> 上の<strong>積位相 (Product Topology)</strong> とは、
                    次の集合族を準開基として生成される位相のことをいう：
                    <BlockMath math="\mathcal{S} = \{ p_X^{-1}(U) \mid U \in \mathcal{O}_X \} \cup \{ p_Y^{-1}(V) \mid V \in \mathcal{O}_Y \}" />
                    ここで、<InlineMath math="p_X, p_Y" /> はそれぞれ <InlineMath math="X, Y" /> への射影写像である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (離散空間と実数直線の積)">
                <p><InlineMath math="X = \{a, b\}" /> に離散位相を、<InlineMath math="Y = \mathbb{R}" /> に通常の位相を入れる。射影による準開基の元は <InlineMath math="p_X^{-1}(\{a\}) = \{a\} \times \mathbb{R}" />、<InlineMath math="p_X^{-1}(\{b\}) = \{b\} \times \mathbb{R}" />、<InlineMath math="p_Y^{-1}(V) = X \times V" />（<InlineMath math="V" /> は <InlineMath math="\mathbb{R}" /> の開集合）である。有限個の共通部分をとると、<InlineMath math="\{a\} \times V" />、<InlineMath math="\{b\} \times V" /> の形の集合が得られる。したがって <InlineMath math="X \times Y" /> の開集合は、<InlineMath math="\mathbb{R}" /> の開集合 <InlineMath math="V_a, V_b" /> を用いて <InlineMath math="(\{a\} \times V_a) \cup (\{b\} \times V_b)" /> と書ける集合である。すなわち <InlineMath math="X \times Y" /> は、<InlineMath math="\mathbb{R}" /> のコピー <InlineMath math="\{a\} \times \mathbb{R}" /> と <InlineMath math="\{b\} \times \mathbb{R}" /> を並べた空間になる。</p>
            </ContentBox>

            <p>
                一般の有限積について、積位相の開集合は、開集合の直積（長方形）の和集合として具体的に書けます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (積位相の開基)">
                <p>位相空間 <InlineMath math="X, Y" /> の積位相は、<InlineMath math="\{ U \times V \mid U \in \mathcal{O}_X,\ V \in \mathcal{O}_Y \}" /> を開基とする。すなわち、<InlineMath math="X \times Y" /> の開集合は、<InlineMath math="X" /> の開集合と <InlineMath math="Y" /> の開集合の直積の和集合として表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>準開基 <InlineMath math="\mathcal{S}" /> の元は <InlineMath math="U \times Y = p_X^{-1}(U)" /> と <InlineMath math="X \times V = p_Y^{-1}(V)" /> の形であり、有限個の共通部分は、<InlineMath math="(U_1 \times Y) \cap \dots \cap (U_m \times Y) \cap (X \times V_1) \cap \dots \cap (X \times V_n) = (U_1 \cap \dots \cap U_m) \times (V_1 \cap \dots \cap V_n)" /> となる（空の共通部分は <InlineMath math="X" /> または <InlineMath math="Y" /> とみなす）。これは <InlineMath math="X" /> の開集合と <InlineMath math="Y" /> の開集合の直積である。逆に、<InlineMath math="U \times V = (U \times Y) \cap (X \times V)" /> は準開基の元の共通部分である。よって準開基の有限交叉全体は <InlineMath math="\{ U \times V \}" /> に一致し、これは開基である（Definition 1.4-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>積位相。<InlineMath math="X" /> の開集合 <InlineMath math="U" /> と <InlineMath math="Y" /> の開集合 <InlineMath math="V" /> の積 <InlineMath math="U\times V" /> が、<InlineMath math="X\times Y" /> の開基をなす。</>}>
                <Fig5_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積空間の普遍性</h2>

            <p>
                積位相が「正しい」定義である理由は、以下の性質に集約されます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (積空間の普遍性)">
                <p>
                    位相空間 <InlineMath math="Z" /> から積空間 <InlineMath math="X \times Y" /> への写像 <InlineMath math="f: Z \to X \times Y" /> が連続であるための必要十分条件は、
                    各成分の写像 <InlineMath math="f_1 = p_1 \circ f: Z \to X" /> および <InlineMath math="f_2 = p_2 \circ f: Z \to Y" /> が連続であることである。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Longrightarrow" />) <InlineMath math="f" /> が連続ならば、射影 <InlineMath math="p_1, p_2" /> も連続であるから、連続写像の合成として <InlineMath math="f_1 = p_1 \circ f" />、<InlineMath math="f_2 = p_2 \circ f" /> も連続である（Proposition 3.3-1）。</p>
                <p className="mt-2">(<InlineMath math="\Longleftarrow" />) <InlineMath math="f_1, f_2" /> が連続であるとする。Proposition 5.2-1 より <InlineMath math="\{ U \times V \}" /> は <InlineMath math="X \times Y" /> の開基であるから、Proposition 3.1-1 (1) より、各 <InlineMath math="U \times V" /> の逆像が開集合であることを示せば十分である。次が成り立つ。</p>
                <BlockMath math="f^{-1}(U \times V) = f_1^{-1}(U) \cap f_2^{-1}(V)" />
                <p className="mt-2">仮定より <InlineMath math="f_1^{-1}(U)" /> と <InlineMath math="f_2^{-1}(V)" /> は <InlineMath math="Z" /> の開集合であり、その共通部分も開集合である。よって <InlineMath math="f" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                積位相が、よく知られた位相と一致することを確かめます。
            </p>
            <ContentBox type="example" title={<span>Example 5.2-2 (<InlineMath math="\mathbb{R}^2" /> の積位相と通常の位相)</span>}>
                <p><InlineMath math="\mathbb{R} \times \mathbb{R}" /> の積位相 <InlineMath math="\mathcal{O}_{\mathrm{prod}}" /> が、ユークリッド距離から定まる通常の位相 <InlineMath math="\mathcal{O}_d" /> と一致することを示す。</p>
                <p className="mt-2"><InlineMath math="\mathcal{O}_{\mathrm{prod}} \subset \mathcal{O}_d" />：<InlineMath math="U, V" /> を <InlineMath math="\mathbb{R}" /> の開集合とし、<InlineMath math="p = (x, y) \in U \times V" /> とする。<InlineMath math="(x - \varepsilon, x + \varepsilon) \subset U" />、<InlineMath math="(y - \varepsilon, y + \varepsilon) \subset V" /> をみたす <InlineMath math="\varepsilon > 0" /> をとると、<InlineMath math="p" /> を中心とする半径 <InlineMath math="\varepsilon" /> の開球は <InlineMath math="U \times V" /> に含まれる。よって <InlineMath math="U \times V \in \mathcal{O}_d" /> であり、Proposition 5.2-1 より <InlineMath math="\mathcal{O}_{\mathrm{prod}} \subset \mathcal{O}_d" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathcal{O}_d \subset \mathcal{O}_{\mathrm{prod}}" />：<InlineMath math="W \in \mathcal{O}_d" /> と <InlineMath math="q = (x, y) \in W" /> をとる。<InlineMath math="q" /> を中心とする半径 <InlineMath math="\varepsilon" /> の開球が <InlineMath math="W" /> に含まれるような <InlineMath math="\varepsilon > 0" /> があり、<InlineMath math="\delta = \varepsilon / \sqrt{2}" /> とおくと、開長方形 <InlineMath math="(x - \delta, x + \delta) \times (y - \delta, y + \delta)" /> は <InlineMath math="q" /> を含み、この開球に含まれる。よって <InlineMath math="W" /> は開長方形の和集合であり、<InlineMath math="W \in \mathcal{O}_{\mathrm{prod}}" /> である。</p>
            </ContentBox>

            <p>
                積位相では、射影が開写像になるという性質も成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (射影は開写像)">
                <p>位相空間 <InlineMath math="X, Y" /> について、射影 <InlineMath math="p_X: X \times Y \to X" /> と <InlineMath math="p_Y: X \times Y \to Y" /> は開写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W" /> を <InlineMath math="X \times Y" /> の開集合とする。Proposition 5.2-1 より <InlineMath math="\displaystyle W = \bigcup_{\lambda} (U_\lambda \times V_\lambda)" /> と書ける。<InlineMath math="U_\lambda \times V_\lambda = \emptyset" /> の項は除いてよいので、すべての <InlineMath math="\lambda" /> について <InlineMath math="U_\lambda, V_\lambda" /> は空でないとする。このとき <InlineMath math="\displaystyle p_X(W) = \bigcup_\lambda U_\lambda" /> は <InlineMath math="X" /> の開集合である。<InlineMath math="p_Y" /> についても同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                射影が開写像であることを、具体的な例で確かめます。
            </p>
            <ContentBox type="example" title="Example 5.2-3 (開円板の射影)">
                <p><InlineMath math="p_X: \mathbb{R}^2 \to \mathbb{R}" /> による開円板 <InlineMath math="\{ (x, y) \mid x^2 + y^2 < 1 \}" /> の像は開区間 <InlineMath math="(-1, 1)" /> である。一方、閉集合 <InlineMath math="\{ (x, y) \mid xy = 1 \}" /> の像は <InlineMath math="\mathbb{R} \setminus \{0\}" /> であるから、<InlineMath math="p_X" /> は閉写像でない（Example 4.1-2）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">任意個の積空間</h2>

            <p>
                無限個の空間の直積に対しても、射影による始位相として積位相を定義することができます。
            </p>

            <ContentBox type="definition" title="Definition 5.2-2 (任意個の積位相)">
                <p>位相空間の族 <InlineMath math="\{(X_\alpha, \mathcal{O}_\alpha)\}_{\alpha \in \Lambda}" /> の直積集合 <InlineMath math="\displaystyle \prod_{\alpha \in \Lambda} X_\alpha" /> と射影 <InlineMath math="p_\alpha: \prod X_\alpha \to X_\alpha" /> について、射影の族 <InlineMath math="\{p_\alpha\}" /> による始位相（Definition 3.4-1）を <b>積位相（product topology）</b> という。すなわち、<InlineMath math="p_\alpha^{-1}(U)" />（<InlineMath math="U \in \mathcal{O}_\alpha" />）を準開基とする位相である。その開基は、有限個の <InlineMath math="\alpha" /> を除いて <InlineMath math="U_\alpha = X_\alpha" /> であるような <InlineMath math="\prod U_\alpha" />（<InlineMath math="U_\alpha \in \mathcal{O}_\alpha" />）の全体である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-4 (積位相と箱位相の違い)">
                <p><InlineMath math="\displaystyle \mathbb{R}^\mathbb{N} = \prod_{n \geq 1} \mathbb{R}" /> の部分集合 <InlineMath math="\displaystyle U = \prod_{n \geq 1} (-1/n, 1/n)" /> を考える。すべての成分で開集合を指定する箱位相では <InlineMath math="U" /> は開集合であるが、積位相では開集合でない。実際、<InlineMath math="0 = (0, 0, \dots) \in U" /> を含む積位相の基本開集合 <InlineMath math="\prod U_n" /> は、ある <InlineMath math="N" /> について <InlineMath math="n > N" /> では <InlineMath math="U_n = \mathbb{R}" /> であるから、<InlineMath math="U_{N+1} = \mathbb{R} \not\subset (-1/(N+1), 1/(N+1))" /> より <InlineMath math="U" /> に含まれない。</p>
            </ContentBox>


            <p>
                有限個の積から、任意個の積へと普遍性を広げます。
            </p>
            <ContentBox type="corollary" title="Corollary 5.2-1 (任意個の積空間の普遍性)">
                <p>位相空間 <InlineMath math="Z" /> から積空間 <InlineMath math="\displaystyle \prod_{\alpha \in \Lambda} X_\alpha" /> への写像 <InlineMath math="f: Z \to \prod X_\alpha" /> が連続であることは、すべての成分 <InlineMath math="p_\alpha \circ f: Z \to X_\alpha" /> が連続であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積位相は射影の族 <InlineMath math="\{p_\alpha\}" /> による始位相であるから（Definition 5.2-2）、Theorem 3.4-1 より従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                普遍性を使うと、無限次元空間への写像の連続性を成分ごとに調べられます。
            </p>
            <ContentBox type="example" title="Example 5.2-5 (無限次元空間への写像)">
                <p>写像 <InlineMath math="f: \mathbb{R} \to \mathbb{R}^\mathbb{N}" />、<InlineMath math="f(t) = (t, t^2, t^3, \dots)" /> の第 <InlineMath math="n" /> 成分 <InlineMath math="t \mapsto t^n" /> は連続であるから、Corollary 5.2-1 より <InlineMath math="f" /> は積位相に関して連続である。</p>
            </ContentBox>



            <p>
                無限個の積では、箱位相よりも積位相が標準的に使われます。その理由を整理します。
            </p>
            <ContentBox type="remark" title="箱位相ではなく積位相を用いる理由">
                <p>無限積を考えるとき、すべての成分で開集合を指定する「箱位相」を使うと、直積への写像の連続性が成分ごとに判定できなくなります。たとえば <InlineMath math="f(t) = (t, t, t, \dots)" /> の各成分は連続ですが、<InlineMath math="U = \prod (-1/n, 1/n)" /> の逆像は <InlineMath math="f^{-1}(U) = \{0\}" /> であり、<InlineMath math="\mathbb{R}" /> の開集合でないので、箱位相では <InlineMath math="f" /> は連続になりません。そこで無限積では、有限個の成分以外は全体 <InlineMath math="X_\alpha" /> であるような集合のみを開基とする積位相（チコノフ位相）を採用します。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「有限積位相の定義と普遍性」を学びました。大切な点を次に整理します。続く §5.3 では「商位相と商空間」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>積位相</strong>は、各成分への射影を連続にする最も粗い（開集合の少ない）位相である。</li>
                    <li>積空間への写像の連続性は、成分ごとに判定できる（<strong>普遍性</strong>）。</li>
                    <li>開基は成分ごとの開集合の直積（長方形のような形）で与えられる。</li>
                    <li>積位相の開基は開集合の直積 <InlineMath math="U \times V" /> であり、射影は開写像である。</li>
                    <li>任意個の積位相は射影の族による始位相であり、普遍性（Corollary 5.2-1）が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
