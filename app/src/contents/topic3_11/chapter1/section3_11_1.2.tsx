import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DoubleDualSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                双対空間 <InlineMath math="V^*" /> もベクトル空間なので、その双対空間 <InlineMath math="V^{**}" /> を考えることができます。有限次元では <InlineMath math="V^*" /> も <InlineMath math="V^{**}" /> も <InlineMath math="V" /> と同じ次元をもちますが、<InlineMath math="V" /> と <InlineMath math="V^{**}" /> の間には基底を使わずに定まる「自然な」同型がある一方、<InlineMath math="V" /> と <InlineMath math="V^*" /> の間にはそれがありません。この節ではこの違いを具体的に確かめます（2-1 線形代数学II §4.4 の復習と発展）。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">評価写像</h2>

            <p className="leading-relaxed">
                ベクトル <InlineMath math="v" /> を固定すると、「線形形式 <InlineMath math="\varphi" /> に <InlineMath math="v" /> を代入する」という操作は <InlineMath math="\varphi" /> について線形です。つまり <InlineMath math="v" /> は <InlineMath math="V^*" /> 上の線形形式とみなせます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (二重双対空間と評価写像)">
                <p><InlineMath math="V^{**} = (V^*)^*" /> を <InlineMath math="V" /> の<b>二重双対空間（double dual space）</b>という。<InlineMath math="v \in V" /> に対し、<InlineMath math="\mathrm{ev}_v \in V^{**}" /> を</p>
                <BlockMath math="\mathrm{ev}_v(\varphi) = \varphi(v) \qquad (\varphi \in V^*)" />
                <p>で定める。写像 <InlineMath math="\iota_V : V \to V^{**}" />、<InlineMath math="v \mapsto \mathrm{ev}_v" /> を<b>評価写像（evaluation map）</b>または<b>自然な埋め込み（natural embedding）</b>という。2-1 線形代数学II の Definition 4.4-2 では <InlineMath math="\mathrm{ev}_v" /> を <InlineMath math="\Phi_{\boldsymbol{x}}" />、<InlineMath math="\iota_V" /> を <InlineMath math="J" /> と書いた。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (評価写像の値)">
                <p><InlineMath math="v = (3, -1) \in \mathbb{R}^2" /> とし、<InlineMath math="e^1, e^2" /> を標準基底の双対基底とする。このとき</p>
                <BlockMath math="\begin{aligned} \mathrm{ev}_v(e^1) &= e^1(v) = 3, \\ \mathrm{ev}_v(e^2) &= e^2(v) = -1, \\ \mathrm{ev}_v(2e^1 + 5e^2) &= 6 - 5 = 1 \end{aligned}" />
                <p>である。最後の値は <InlineMath math="2\,\mathrm{ev}_v(e^1) + 5\,\mathrm{ev}_v(e^2) = 6 - 5" /> とも計算でき、<InlineMath math="\mathrm{ev}_v" /> が <InlineMath math="V^*" /> 上で線形であることを反映している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\iota_V" /> はどんなベクトル空間についても単射です。これは「<InlineMath math="0" /> でないベクトルは、ある線形形式で検出できる」ということにほかなりません。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (評価写像は単射線形写像)">
                <p><InlineMath math="\iota_V : V \to V^{**}" /> は線形写像である。また、<InlineMath math="v \neq 0" /> ならば <InlineMath math="\varphi(v) \neq 0" /> となる <InlineMath math="\varphi \in V^*" /> が存在する。したがって <InlineMath math="\iota_V" /> は単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v, w \in V" />、<InlineMath math="a, b \in K" />、<InlineMath math="\varphi \in V^*" /> について</p>
                <BlockMath math="\begin{aligned} \mathrm{ev}_{av + bw}(\varphi) &= \varphi(av + bw) \\ &= a\varphi(v) + b\varphi(w) \\ &= (a\,\mathrm{ev}_v + b\,\mathrm{ev}_w)(\varphi) \end{aligned}" />
                <p>なので <InlineMath math="\iota_V" /> は線形である。次に <InlineMath math="v \neq 0" /> とする。<InlineMath math="v" /> 一つからなる組は一次独立なので、これを延長して <InlineMath math="V" /> の基底 <InlineMath math="e_1 = v, e_2, \ldots, e_n" /> がとれる。その双対基底の <InlineMath math="\varphi = e^1" /> は <InlineMath math="\varphi(v) = 1 \neq 0" /> を満たす。したがって <InlineMath math="v \neq 0" /> なら <InlineMath math="\mathrm{ev}_v \neq 0" /> であり、<InlineMath math="\ker \iota_V = \{0\}" />、すなわち <InlineMath math="\iota_V" /> は単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限次元での自然な同型</h2>

            <p className="leading-relaxed">
                有限次元では、次元の比較から単射性が全射性に格上げされます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (自然な同型)">
                <p><InlineMath math="V" /> が有限次元ならば、評価写像は同型</p>
                <BlockMath math="\iota_V : V \xrightarrow{\ \cong\ } V^{**}" />
                <p>である。さらに、<InlineMath math="V" /> の基底 <InlineMath math="e_1, \ldots, e_n" /> について、<InlineMath math="\mathrm{ev}_{e_1}, \ldots, \mathrm{ev}_{e_n}" /> は双対基底 <InlineMath math="e^1, \ldots, e^n" /> の双対基底である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.1-1 を <InlineMath math="V" /> と <InlineMath math="V^*" /> に適用すると <InlineMath math="\dim V^{**} = \dim V^* = \dim V" /> である。Proposition 1.2-1 より <InlineMath math="\iota_V" /> は単射なので、次元定理（2-1 線形代数学II §3.3）により <InlineMath math="\dim \mathrm{Im}\, \iota_V = \dim V = \dim V^{**}" /> となり、<InlineMath math="\iota_V" /> は全射でもある。よって同型である。また</p>
                <BlockMath math="\mathrm{ev}_{e_i}(e^j) = e^j(e_i) = \delta^j_i" />
                <p>なので、<InlineMath math="\mathrm{ev}_{e_i}" /> は <InlineMath math="e^1, \ldots, e^n" /> の双対基底の条件を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この同型によって、有限次元ではベクトル <InlineMath math="v" /> と <InlineMath math="\mathrm{ev}_v" /> を同一視し、<InlineMath math="\varphi(v)" /> を「<InlineMath math="v" /> が <InlineMath math="\varphi" /> に作用した値」とも読めるようになります。成分で確かめてみます。
            </p>

            <ContentBox type="example" title="Example 1.2-2 (二重双対での成分)">
                <p>Example 1.2-1 の <InlineMath math="\mathrm{ev}_v" /> を <InlineMath math="V^{**}" /> の基底 <InlineMath math="\mathrm{ev}_{e_1}, \mathrm{ev}_{e_2}" /> で展開する。Theorem 1.1-1 を <InlineMath math="V^*" /> に適用すると、係数は <InlineMath math="e^1, e^2" /> での値なので</p>
                <BlockMath math="\mathrm{ev}_v = 3\,\mathrm{ev}_{e_1} - \mathrm{ev}_{e_2}" />
                <p>である。これは <InlineMath math="v = 3e_1 - e_2" /> の成分と同じであり、<InlineMath math="\iota_V(v) = \mathrm{ev}_v" /> と線形性 <InlineMath math="\iota_V(3e_1 - e_2) = 3\iota_V(e_1) - \iota_V(e_2)" /> に合っている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\iota_V" /> が「自然」であるとは、基底を選ばずに定義されているというだけでなく、線形写像と両立するという意味です。ここでは §1.3 で詳しく扱う双対写像 <InlineMath math="f^*(\psi) = \psi \circ f" /> を先取りして使います。<InlineMath math="f^{**} = (f^*)^*" /> は <InlineMath math="V^{**} \to W^{**}" /> の線形写像で、<InlineMath math="f^{**}(\Theta) = \Theta \circ f^*" /> です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (評価写像の自然性)">
                <p>線形写像 <InlineMath math="f : V \to W" /> について、</p>
                <BlockMath math="f^{**} \circ \iota_V = \iota_W \circ f" />
                <p>が成り立つ。すなわち、<InlineMath math="V \to W \to W^{**}" /> と <InlineMath math="V \to V^{**} \to W^{**}" /> の <InlineMath math="2" /> 通りの合成は一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v \in V" /> と <InlineMath math="\psi \in W^*" /> で両辺を評価する。左辺は</p>
                <BlockMath math="\begin{aligned} \bigl(f^{**}(\mathrm{ev}_v)\bigr)(\psi) &= \mathrm{ev}_v(f^*\psi) \\ &= (\psi \circ f)(v) = \psi(f(v)) \end{aligned}" />
                <p>であり、右辺は <InlineMath math="\mathrm{ev}_{f(v)}(\psi) = \psi(f(v))" /> である。両者は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                一方、<InlineMath math="V" /> と <InlineMath math="V^*" /> も次元が等しいので同型ですが、その同型は基底を選んで初めて書けます。基底の取り方を変えると同型そのものが変わってしまうことを、具体的に確認しましょう。
            </p>

            <ContentBox type="example" title={<span>Example 1.2-3 (<InlineMath math="V" /> と <InlineMath math="V^*" /> の同型は自然でない)</span>}>
                <p>基底 <InlineMath math="b_1, \ldots, b_n" /> を選び、<InlineMath math="b_i \mapsto b^i" /> で定まる同型 <InlineMath math="V \to V^*" /> を考える。<InlineMath math="V = \mathbb{R}^2" /> で比べる。</p>
                <p className="mt-2">(1) 基底 <InlineMath math="(e_1, e_2)" /> を使うと、<InlineMath math="e_1 \mapsto e^1" /> である。</p>
                <p className="mt-2">(2) 基底 <InlineMath math="(b_1, b_2) = (2e_1, e_2)" /> を使う。双対基底は <InlineMath math="b^1 = \frac{1}{2}e^1" />、<InlineMath math="b^2 = e^2" /> である（<InlineMath math="b^1(b_1) = \frac{1}{2} \cdot 2 = 1" />）。同型は <InlineMath math="2e_1 = b_1 \mapsto b^1 = \frac{1}{2}e^1" /> なので、線形性から</p>
                <BlockMath math="e_1 \mapsto \frac{1}{4}e^1" />
                <p>となる。</p>
                <p className="mt-2">同じベクトル <InlineMath math="e_1" /> の行き先が基底によって <InlineMath math="e^1" /> と <InlineMath math="\frac{1}{4}e^1" /> に分かれるので、この同型は基底から独立には定まらない。これに対し <InlineMath math="\iota_V" /> の定義 <InlineMath math="\mathrm{ev}_v(\varphi) = \varphi(v)" /> には基底がまったく現れない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.2-3 で同型が基底に依存したのは、<InlineMath math="V" /> の上に「ベクトルどうしの内積」のような追加の構造がないからです。§2.4 では、内積などの非退化な双線形形式を与えると <InlineMath math="V \cong V^*" /> が基底によらずに定まることを見ます。最後に、有限次元という仮定の役割について補足します。
            </p>

            <ContentBox type="remark" title="無限次元の場合と「自然」の意味">
                <p>Proposition 1.2-1 の単射性は無限次元でも成り立ちます（基底の延長には選択公理を用います）が、全射性は成り立ちません。たとえば多項式の空間 <InlineMath math="V = K[x]" /> は可算次元ですが、線形形式は基底 <InlineMath math="1, x, x^2, \ldots" /> での値を自由に選べるので <InlineMath math="V^*" /> は数列全体 <InlineMath math="K^{\mathbb{N}}" /> と同一視でき、<InlineMath math="V^{**}" /> はさらに大きくなります。関数解析では位相を考えた双対空間で同じ問題を扱い、<InlineMath math="\iota_V" /> が全射になる空間を回帰的（reflexive）と呼びます。また、Proposition 1.2-2 のような「すべての線形写像と両立する」という意味の自然性は、圏論で自然変換として定式化されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「二重双対空間<InlineMath math="V^{**}" />」を学びました。大切な点を次に整理します。続く §1.3 では「転置写像」に進みます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>評価写像 <InlineMath math="\iota_V : V \to V^{**}" />、<InlineMath math="\mathrm{ev}_v(\varphi) = \varphi(v)" /> は基底を使わずに定まる単射線形写像である。</li>
                    <li>有限次元では <InlineMath math="\iota_V" /> は同型で、<InlineMath math="\mathrm{ev}_{e_i}" /> は <InlineMath math="e^i" /> の双対基底になる。</li>
                    <li><InlineMath math="f^{**} \circ \iota_V = \iota_W \circ f" />（自然性）が成り立つ。</li>
                    <li><InlineMath math="V \cong V^*" /> は基底の選び方に依存し、自然な同型ではない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
