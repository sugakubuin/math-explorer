import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HomomorphismsDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 4 までは、一つの群の内部構造を調べてきました。本章からは、二つの群を結ぶ写像を考えます。群の演算を保つ写像を準同型写像といい、これを使うと異なる群どうしの関係を調べたり、群の一部の情報だけを取り出したりできます。本節では準同型写像を定義し、その基本性質と、像・核という二つの部分群を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準同型写像と基本性質</h2>

            <p>
                指数関数は <InlineMath math="e^{x + y} = e^x e^y" /> をみたし、足し算を掛け算に移します。行列式は <InlineMath math="\det(AB) = \det A \det B" /> をみたし、行列の積を数の積に移します。このように、演算を保つ写像を一般に考えます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (準同型写像)">
                <p>群 <InlineMath math="G, G'" /> の間の写像 <InlineMath math="f : G \to G'" /> が、すべての <InlineMath math="a, b \in G" /> について</p>
                <BlockMath math="f(ab) = f(a)f(b)" />
                <p className="mt-2">をみたすとき、<InlineMath math="f" /> を<b>準同型写像（homomorphism）</b>または<b>準同型</b>という。左辺の積は <InlineMath math="G" /> の演算、右辺の積は <InlineMath math="G'" /> の演算である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (準同型の例)">
                <p>(1) <InlineMath math="\det : GL_n(\mathbb{R}) \to \mathbb{R}^{\times}" /> は、<InlineMath math="\det(AB) = \det A \det B" /> より準同型である。</p>
                <p className="mt-2">(2) <InlineMath math="\exp : (\mathbb{R}, +) \to (\mathbb{R}_{>0}, \times)" />、<InlineMath math="x \mapsto e^x" /> は、<InlineMath math="e^{x + y} = e^x e^y" /> より準同型である。</p>
                <p className="mt-2">(3) <InlineMath math="\pi : \mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}" />、<InlineMath math="a \mapsto \overline{a}" /> は、<InlineMath math="\overline{a + b} = \overline{a} + \overline{b}" /> より準同型である。</p>
                <p className="mt-2">(4) 任意の群 <InlineMath math="G, G'" /> について、すべての元を <InlineMath math="G'" /> の単位元 <InlineMath math="e'" /> に写す写像は準同型である。これを<b>自明な準同型</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (準同型でない例)">
                <p>(1) <InlineMath math="f : \mathbb{Z} \to \mathbb{Z}" />、<InlineMath math="f(x) = x + 1" /> は準同型でない。<InlineMath math="f(0 + 0) = 1" /> だが <InlineMath math="f(0) + f(0) = 2" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="g : (\mathbb{R}, +) \to (\mathbb{R}, +)" />、<InlineMath math="g(x) = x^2" /> は準同型でない。<InlineMath math="g(1 + 1) = 4" /> だが <InlineMath math="g(1) + g(1) = 2" /> である。</p>

            </ContentBox>

            <p>
                準同型は積を保つことしか要求していませんが、単位元・逆元・累乗も自動的に保ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (準同型の基本性質)">
                <p><InlineMath math="f : G \to G'" /> を準同型とし、<InlineMath math="e, e'" /> をそれぞれ <InlineMath math="G, G'" /> の単位元とする。このとき、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="f(e) = e'" /></p>
                <p className="mt-2">(2) すべての <InlineMath math="a \in G" /> について <InlineMath math="f(a^{-1}) = f(a)^{-1}" /></p>
                <p className="mt-2">(3) すべての <InlineMath math="a \in G" /> と整数 <InlineMath math="n" /> について <InlineMath math="f(a^n) = f(a)^n" /></p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f(e) = f(ee) = f(e)f(e)" /> である。これを <InlineMath math="e'f(e) = f(e)f(e)" /> と見て、<InlineMath math="G'" /> の右簡約法則（Proposition 1.4-4）を使うと <InlineMath math="f(e) = e'" /> である。</p>
                <p className="mt-2">(2) (1) より <InlineMath math="f(a)f(a^{-1}) = f(aa^{-1}) = f(e) = e'" />、同様に <InlineMath math="f(a^{-1})f(a) = e'" /> である。逆元の一意性（Proposition 1.4-2）より <InlineMath math="f(a^{-1}) = f(a)^{-1}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="n \geq 0" /> では帰納法で、<InlineMath math="f(a^0) = f(e) = e' = f(a)^0" />、<InlineMath math="f(a^{n+1}) = f(a^n a) = f(a)^n f(a) = f(a)^{n+1}" /> である。<InlineMath math="n < 0" /> では (2) を使って <InlineMath math="f(a^n) = f((a^{-1})^{-n}) = f(a^{-1})^{-n} = (f(a)^{-1})^{-n} = f(a)^n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                準同型どうしの合成も準同型であり、準同型は元の位数を「割り切る方向」にしか変えません。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (合成と位数)">
                <p>(1) <InlineMath math="f : G \to G'" />、<InlineMath math="g : G' \to G''" /> が準同型ならば、合成 <InlineMath math="g \circ f : G \to G''" /> も準同型である。</p>
                <p className="mt-2">(2) <InlineMath math="f : G \to G'" /> を準同型とし、<InlineMath math="a \in G" /> の位数が有限とする。このとき <InlineMath math="\mathrm{ord}(f(a))" /> は <InlineMath math="\mathrm{ord}(a)" /> を割り切る。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(g \circ f)(ab) = g(f(a)f(b)) = g(f(a))\,g(f(b))" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="n = \mathrm{ord}(a)" /> とすると、Proposition 5.1-1 (3) より <InlineMath math="f(a)^n = f(a^n) = f(e) = e'" /> である。Proposition 2.3-1 より <InlineMath math="\mathrm{ord}(f(a))" /> は <InlineMath math="n" /> を割り切る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                位数の制約は、準同型が存在するかどうかを判定する強力な道具になります。
            </p>

            <ContentBox type="example" title={<span>Example 5.1-3 (<InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> から <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> への準同型)</span>}>
                <p><InlineMath math="f : \mathbb{Z}/3\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z}" /> を準同型とする。Proposition 5.1-2 (2) より <InlineMath math="\mathrm{ord}(f(\overline{1}))" /> は <InlineMath math="3" /> を割り切り、Corollary 3.2-1 より <InlineMath math="4" /> も割り切る。よって <InlineMath math="\mathrm{ord}(f(\overline{1})) = 1" />、すなわち <InlineMath math="f(\overline{1}) = \overline{0}" /> である。すると Proposition 5.1-1 (3) より <InlineMath math="f(\overline{k}) = kf(\overline{1}) = \overline{0}" /> であり、<InlineMath math="f" /> は自明な準同型に限る。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">像と核</h2>

            <p>
                準同型 <InlineMath math="f" /> には、二つの重要な部分集合が付随します。<InlineMath math="f" /> が実際にとる値の全体と、単位元に写る元の全体です。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (像と核)">
                <p>準同型 <InlineMath math="f : G \to G'" /> について、</p>
                <BlockMath math="\begin{aligned} \mathrm{Im}\, f &= f(G) = \{f(a) \mid a \in G\}, \\ \mathrm{Ker}\, f &= \{a \in G \mid f(a) = e'\} \end{aligned}" />
                <p className="mt-2">をそれぞれ <InlineMath math="f" /> の<b>像（image）</b>、<b>核（kernel）</b>という。核は <InlineMath math="\ker f" /> とも書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (像と核の計算)">
                <p>(1) <InlineMath math="\det : GL_n(\mathbb{R}) \to \mathbb{R}^{\times}" /> の核は <InlineMath math="SL_n(\mathbb{R})" /> である。像は <InlineMath math="\mathbb{R}^{\times}" /> 全体であり、<InlineMath math="t \neq 0" /> に対して対角行列 <InlineMath math="\mathrm{diag}(t, 1, \ldots, 1)" />（対角成分が順に <InlineMath math="t, 1, \ldots, 1" /> で、それ以外の成分が <InlineMath math="0" /> の行列。一般に <InlineMath math="\mathrm{diag}(a_1, \ldots, a_n)" /> は対角成分が <InlineMath math="a_1, \ldots, a_n" /> の対角行列を表す）の行列式が <InlineMath math="t" /> になる。</p>
                <p className="mt-2">(2) <InlineMath math="\pi : \mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}" /> の核は <InlineMath math="\{a \mid \overline{a} = \overline{0}\} = n\mathbb{Z}" />、像は <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> 全体である。</p>
                <p className="mt-2">(3) <InlineMath math="f : \mathbb{C}^{\times} \to \mathbb{R}^{\times}" />、<InlineMath math="f(z) = |z|" /> は <InlineMath math="|zw| = |z||w|" /> より準同型である。核は単位円 <InlineMath math="S^1" />、像は正の実数全体 <InlineMath math="\mathbb{R}_{>0}" /> である。</p>

            </ContentBox>

            <p>
                例では、像も核も部分群になっていました。これは一般に成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-3 (像と逆像は部分群)">
                <p><InlineMath math="f : G \to G'" /> を準同型とする。</p>
                <p className="mt-2">(1) <InlineMath math="H \leq G" /> ならば <InlineMath math="f(H) \leq G'" /> である。とくに <InlineMath math="\mathrm{Im}\, f \leq G'" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="H' \leq G'" /> ならば <InlineMath math="f^{-1}(H') = \{a \in G \mid f(a) \in H'\} \leq G" /> である。とくに <InlineMath math="\mathrm{Ker}\, f = f^{-1}(\{e'\}) \leq G" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="e' = f(e) \in f(H)" /> である。<InlineMath math="f(a), f(b) \in f(H)" />（<InlineMath math="a, b \in H" />）について、Proposition 5.1-1 より <InlineMath math="f(a)f(b)^{-1} = f(ab^{-1})" /> であり、<InlineMath math="ab^{-1} \in H" /> なので <InlineMath math="f(H)" /> に属する。Proposition 2.1-3 より <InlineMath math="f(H) \leq G'" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f(e) = e' \in H'" /> より <InlineMath math="e \in f^{-1}(H')" /> である。<InlineMath math="a, b \in f^{-1}(H')" /> なら <InlineMath math="f(ab^{-1}) = f(a)f(b)^{-1} \in H'" /> なので <InlineMath math="ab^{-1} \in f^{-1}(H')" /> である。Proposition 2.1-3 より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                核は、準同型が単射かどうかを判定するのに使えます。単射性を調べるのに、すべての組を比べる必要はなく、単位元に写る元だけを見れば十分です。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-4 (単射性の判定)">
                <p>準同型 <InlineMath math="f : G \to G'" /> について、<InlineMath math="f" /> が単射であることと <InlineMath math="\mathrm{Ker}\, f = \{e\}" /> であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が単射とする。<InlineMath math="a \in \mathrm{Ker}\, f" /> なら <InlineMath math="f(a) = e' = f(e)" /> なので <InlineMath math="a = e" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="\mathrm{Ker}\, f = \{e\}" /> とする。<InlineMath math="f(a) = f(b)" /> なら <InlineMath math="f(ab^{-1}) = f(a)f(b)^{-1} = e'" /> なので <InlineMath math="ab^{-1} \in \mathrm{Ker}\, f = \{e\}" />、すなわち <InlineMath math="a = b" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                単射な準同型と単射でない準同型を比べてみます。
            </p>

            <ContentBox type="example" title="Example 5.1-5 (単射性の判定例)">
                <p>(1) <InlineMath math="f : \mathbb{Z} \to \mathbb{Z}" />、<InlineMath math="f(x) = 3x" /> は準同型で、<InlineMath math="3x = 0" /> なら <InlineMath math="x = 0" /> なので <InlineMath math="\mathrm{Ker}\, f = \{0\}" /> である。Proposition 5.1-4 より <InlineMath math="f" /> は単射である。像は <InlineMath math="3\mathbb{Z}" /> であり、全射ではない。</p>
                <p className="mt-2">(2) <InlineMath math="g : \mathbb{C}^{\times} \to \mathbb{C}^{\times}" />、<InlineMath math="g(z) = z^2" /> は <InlineMath math="\mathbb{C}^{\times}" /> がアーベル群なので準同型である（Proposition 1.4-7）。<InlineMath math="0" /> でない複素数はすべて 2 乗根をもつので <InlineMath math="g" /> は全射だが、<InlineMath math="\mathrm{Ker}\, g = \{z \mid z^2 = 1\} = \{1, -1\}" /> なので単射ではない。実際 <InlineMath math="g(1) = g(-1)" /> である。</p>

            </ContentBox>

            <p>
                準同型は、ある群の構造を別の群に写し取る写像です。歴史的にも重要な例があります。
            </p>

            <ContentBox type="remark" title="掛け算を足し算に変える写像">
                <p>対数関数 <InlineMath math="\log : (\mathbb{R}_{>0}, \times) \to (\mathbb{R}, +)" /> は <InlineMath math="\log(xy) = \log x + \log y" /> をみたす準同型です。17 世紀にネイピアが対数を発明すると、大きな数の掛け算を足し算に変えて計算できるようになり、天文学の計算が飛躍的に楽になりました。計算尺は、対数目盛りの長さを足すことで掛け算を行う道具です。準同型という見方は、こうした「難しい演算を易しい演算に移す」発想を一般化したものです。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「準同型写像の定義」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「核と正規部分群」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="f(ab) = f(a)f(b)" /> をみたす写像を準同型という。<InlineMath math="\det" />、<InlineMath math="\exp" />、<InlineMath math="\mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}" /> は準同型である。</li>
                    <li>準同型は単位元・逆元・累乗を保ち、準同型の合成は準同型である。<InlineMath math="\mathrm{ord}(f(a))" /> は <InlineMath math="\mathrm{ord}(a)" /> を割り切る。</li>
                    <li>像 <InlineMath math="\mathrm{Im}\, f" /> と核 <InlineMath math="\mathrm{Ker}\, f" /> は部分群であり、一般に部分群の像と逆像は部分群である。</li>
                    <li><InlineMath math="f" /> が単射であることと <InlineMath math="\mathrm{Ker}\, f = \{e\}" /> は同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
