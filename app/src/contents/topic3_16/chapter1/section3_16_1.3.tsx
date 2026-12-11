import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1, Fig1_3_2 } from '../figures/Figures';

export default function IsomorphismsMonosEpis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">「同型」「単射」「全射」は、どの分野にも現れる概念です。圏には元がないので、これらを射の合成だけで定義し直します。得られる定義が、元を使う定義と一致するかどうかは圏ごとに異なります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同型射</h2>
            <p className="leading-relaxed">2つの対象が圏の中で区別できないことを、互いに打ち消し合う射の存在で表します。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (同型射)">
                <p>射 <InlineMath math="f \colon A \to B" /> が<b>同型射（isomorphism、可逆射）</b>であるとは、次を満たす射 <InlineMath math="g \colon B \to A" /> が存在することをいう。</p>
                <BlockMath math="\begin{aligned} g \circ f &= \mathrm{id}_A, \\ f \circ g &= \mathrm{id}_B \end{aligned}" />
                <p>この <InlineMath math="g" /> を <InlineMath math="f" /> の<b>逆射（inverse）</b>といい、<InlineMath math="f^{-1}" /> と書く。同型射 <InlineMath math="A \to B" /> が存在するとき、<InlineMath math="A" /> と <InlineMath math="B" /> は<b>同型（isomorphic）</b>であるといい、<InlineMath math="A \cong B" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (各圏の同型射)">
                <p><InlineMath math="\mathbf{Set}" /> の同型射は全単射である。<InlineMath math="\mathbf{Grp}" /> では群の同型写像、<InlineMath math="\mathbf{Top}" /> では同相写像、<InlineMath math="\mathbf{hTop}" /> ではホモトピー同値を代表元にもつ射である。<InlineMath math="\mathbf{B}M" /> の同型射は <InlineMath math="M" /> の可逆元である。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>同型射と逆射。一般の場合を示した。</>}>
                <Fig1_3_1 />
            </Figure>
            <p className="leading-relaxed">どの分野の「同型」も、一つの定義にまとまりました。逆射は一通りに定まります。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (同型射の基本性質)">
                <p>次が成り立つ。</p>
                <p>(1) 同型射の逆射はただ1つである。</p>
                <p>(2) <InlineMath math="f \colon A \to B" /> と <InlineMath math="g \colon B \to C" /> が同型射ならば、<InlineMath math="g \circ f" /> も同型射で、次が成り立つ。</p>
                <BlockMath math="(g \circ f)^{-1} = f^{-1} \circ g^{-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="g, g'" /> がともに <InlineMath math="f" /> の逆射ならば、次のようになる。</p>
                <BlockMath math="g = g \circ (f \circ g') = (g \circ f) \circ g' = g'" />
                <p>(2) 結合律により <InlineMath math="(f^{-1} g^{-1})(g f) = f^{-1} f = \mathrm{id}_A" /> である。同様に <InlineMath math="(g f)(f^{-1} g^{-1}) = \mathrm{id}_C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">恒等射は同型射であり、(1)、(2) と合わせると、同型 <InlineMath math="\cong" /> は同値関係であることがわかります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モノ射とエピ射</h2>
            <p className="leading-relaxed">次に、単射と全射にあたる概念を定めます。単射 <InlineMath math="f" /> の特徴は、<InlineMath math="f" /> を通した後で区別できないものは、通す前から同じだということです。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (モノ射・エピ射)">
                <p>射 <InlineMath math="f \colon A \to B" /> が<b>モノ射（monomorphism、単型射）</b>であるとは、任意の対象 <InlineMath math="X" /> と射 <InlineMath math="g, h \colon X \to A" /> について次が成り立つことをいう。</p>
                <BlockMath math="f \circ g = f \circ h \implies g = h" />
                <p><InlineMath math="f" /> が<b>エピ射（epimorphism、全型射）</b>であるとは、任意の対象 <InlineMath math="Y" /> と射 <InlineMath math="g, h \colon B \to Y" /> について次が成り立つことをいう。</p>
                <BlockMath math="g \circ f = h \circ f \implies g = h" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (同型射はモノ射かつエピ射)">
                <p><InlineMath math="f" /> が同型射で <InlineMath math="f g = f h" /> ならば、左から <InlineMath math="f^{-1}" /> を合成して <InlineMath math="g = h" /> を得る。よって <InlineMath math="f" /> はモノ射である。右から <InlineMath math="f^{-1}" /> を合成すればエピ射であることもわかる。</p>
            </ContentBox>
            <p className="leading-relaxed">集合の圏では、期待どおりの結果になります。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (集合の圏のモノ射とエピ射)">
                <p><InlineMath math="\mathbf{Set}" /> の射 <InlineMath math="f \colon A \to B" /> について次が成り立つ。</p>
                <p>(1) <InlineMath math="f" /> がモノ射であることと、<InlineMath math="f" /> が単射であることは同値である。</p>
                <p>(2) <InlineMath math="f" /> がエピ射であることと、<InlineMath math="f" /> が全射であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f" /> が単射で <InlineMath math="f g = f h" /> ならば、各 <InlineMath math="x" /> で <InlineMath math="f(g(x)) = f(h(x))" /> なので <InlineMath math="g(x) = h(x)" /> である。逆に <InlineMath math="f" /> がモノ射で <InlineMath math="f(a) = f(a')" /> とする。1点集合 <InlineMath math="\{\ast\}" /> から <InlineMath math="a, a'" /> を指す写像を <InlineMath math="g, h" /> とすると <InlineMath math="f g = f h" /> なので <InlineMath math="g = h" />、すなわち <InlineMath math="a = a'" /> である。</p>
                <p>(2) <InlineMath math="f" /> が全射ならば、各 <InlineMath math="b" /> は <InlineMath math="b = f(a)" /> と書けるので、<InlineMath math="g f = h f" /> から <InlineMath math="g(b) = h(b)" /> を得る。逆に <InlineMath math="f" /> がエピ射とする。<InlineMath math="g \colon B \to \{0, 1\}" /> を <InlineMath math="f(A)" /> の特性関数、<InlineMath math="h" /> を定数写像 <InlineMath math="1" /> とすると <InlineMath math="g f = h f" /> である。よって <InlineMath math="g = h" /> となり、<InlineMath math="f(A) = B" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ところが、ほかの圏では、元を使う性質と一致しないことがあります。</p>

            <ContentBox type="example" title="Example 1.3-3 (全射でないエピ射)">
                <p><InlineMath math="\mathbf{Ring}" /> の包含 <InlineMath math="\iota \colon \mathbb{Z} \to \mathbb{Q}" /> はエピ射である。<InlineMath math="g, h \colon \mathbb{Q} \to R" /> が <InlineMath math="g \iota = h \iota" /> を満たすとする。整数 <InlineMath math="n \neq 0" /> について、<InlineMath math="g(1/n)" /> と <InlineMath math="h(1/n)" /> はともに <InlineMath math="g(n) = h(n)" /> の逆元なので一致する。よって <InlineMath math="g(m/n) = g(m) g(1/n) = h(m/n)" /> である。<InlineMath math="\iota" /> はモノ射でもあるが、全射でないので同型射ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">このように、モノ射かつエピ射であっても同型射とは限りません。同型射であることを保証するには、一方の側の逆射があると有効です。</p>

            <ContentBox type="proposition" title="Proposition 1.3-3 (分裂モノ射)">
                <p>射 <InlineMath math="f \colon A \to B" /> に <InlineMath math="r f = \mathrm{id}_A" /> となる射 <InlineMath math="r \colon B \to A" /> があるとする。このような <InlineMath math="f" /> を<b>分裂モノ射（split monomorphism、セクション section）</b>、<InlineMath math="r" /> を<b>分裂エピ射（split epimorphism、レトラクション retraction）</b>という。次が成り立つ。</p>
                <p>(1) <InlineMath math="f" /> はモノ射であり、<InlineMath math="r" /> はエピ射である。</p>
                <p>(2) <InlineMath math="f" /> がさらにエピ射ならば、<InlineMath math="f" /> は同型射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f g = f h" /> ならば <InlineMath math="g = r f g = r f h = h" /> である。<InlineMath math="g r = h r" /> ならば <InlineMath math="g = g r f = h r f = h" /> である。</p>
                <p>(2) <InlineMath math="(f r) f = f (r f) = f = \mathrm{id}_B f" /> である。<InlineMath math="f" /> はエピ射なので <InlineMath math="f r = \mathrm{id}_B" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.3-2" caption={<>分裂モノ射 <InlineMath math="m" /> と、その左逆 <InlineMath math="r" />。</>}>
                <Fig1_3_2 />
            </Figure>
            <p className="leading-relaxed">位相幾何学のレトラクション <InlineMath math="r \colon X \to A" /> は、包含写像 <InlineMath math="A \to X" /> が分裂モノ射であることを述べています。</p>

            <ContentBox type="remark" title="群の圏のエピ射">
                <p><InlineMath math="\mathbf{Grp}" /> でも、エピ射は全射準同型と一致します。ただし、その証明は自明ではなく、融合積などの構成を使います。一方 <InlineMath math="\mathbf{Ring}" /> の例のように、構造によっては一致しません。「単射・全射」と「モノ射・エピ射」は、圏ごとに確かめる必要があります。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、与えられた圏から新しい圏を作る2つの方法を扱います。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>同型射は両側の逆射をもつ射であり、逆射は一意である。</li>
                    <li>モノ射は左から、エピ射は右から打ち消せる射である。</li>
                    <li><InlineMath math="\mathbf{Set}" /> では単射・全射と一致するが、一般の圏では一致するとは限らない。</li>
                    <li>モノ射かつエピ射でも同型射とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
