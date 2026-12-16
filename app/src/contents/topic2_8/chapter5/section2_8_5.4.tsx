import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AutomorphismGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.3 で同型写像を学びました。群から自分自身への同型写像は、群の「対称性」を表すものと考えられます。本節では、そのような自己同型全体が群をなすことを示し、具体的な群について自己同型群を計算します。さらに、共役によって得られる内部自己同型と、すべての自己同型で保たれる特性部分群を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己同型群</h2>

            <p>
                図形の対称性が「図形を自分自身に重ねる変換」であるように、群の対称性は群を自分自身に写す同型写像です。
            </p>

            <ContentBox type="definition" title="Definition 5.4-1 (自己同型)">
                <p>群 <InlineMath math="G" /> から <InlineMath math="G" /> への同型写像を、<InlineMath math="G" /> の<b>自己同型（automorphism）</b>という。<InlineMath math="G" /> の自己同型全体を <InlineMath math="\mathrm{Aut}(G)" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (自己同型の例)">
                <p>(1) <InlineMath math="\mathrm{Aut}(\mathbb{Z}) = \{\mathrm{id}, -\mathrm{id}\}" /> である。準同型 <InlineMath math="f : \mathbb{Z} \to \mathbb{Z}" /> は Proposition 5.1-1 (3) より <InlineMath math="f(k) = kf(1)" /> をみたすので、<InlineMath math="f(1) = m" /> で決まり、<InlineMath math="\mathrm{Im}\, f = m\mathbb{Z}" /> である。全射になるのは <InlineMath math="m\mathbb{Z} = \mathbb{Z}" />、すなわち <InlineMath math="m = \pm 1" /> のときであり、このとき <InlineMath math="f = \pm \mathrm{id}" /> は全単射である。</p>
                <p className="mt-2">(2) <InlineMath math="G" /> がアーベル群なら、<InlineMath math="f(x) = x^{-1}" /> は自己同型である。実際 <InlineMath math="f(xy) = (xy)^{-1} = y^{-1}x^{-1} = x^{-1}y^{-1} = f(x)f(y)" /> であり、<InlineMath math="f \circ f = \mathrm{id}" /> なので全単射である。非可換群ではこの <InlineMath math="f" /> は準同型でない。</p>

            </ContentBox>

            <p>
                自己同型を次々に施すと、また自己同型になります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (自己同型群)">
                <p><InlineMath math="\mathrm{Aut}(G)" /> は写像の合成について群をなし、<InlineMath math="S_G" /> の部分群である。<InlineMath math="\mathrm{Aut}(G)" /> を <InlineMath math="G" /> の<b>自己同型群（automorphism group）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Aut}(G)" /> は全単射の集合なので <InlineMath math="S_G" /> の部分集合であり、恒等写像を含むので空でない。<InlineMath math="f, g \in \mathrm{Aut}(G)" /> について、Proposition 5.3-1 (1) より <InlineMath math="g^{-1}" /> は同型写像であり、Proposition 5.1-2 (1) より <InlineMath math="f \circ g^{-1}" /> は準同型で、全単射でもあるので <InlineMath math="\mathrm{Aut}(G)" /> に属する。Proposition 2.1-3 より <InlineMath math="\mathrm{Aut}(G) \leq S_G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                巡回群 <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の自己同型群は、整数論でおなじみの群と同型になります。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 5.4-1 (<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の自己同型群)</span>}>
                <p>正の整数 <InlineMath math="n" /> について</p>
                <BlockMath math="\mathrm{Aut}(\mathbb{Z}/n\mathbb{Z}) \cong (\mathbb{Z}/n\mathbb{Z})^{\times}" />
                <p className="mt-2">である。具体的には、<InlineMath math="\overline{k} \in (\mathbb{Z}/n\mathbb{Z})^{\times}" /> に自己同型 <InlineMath math="f_k(x) = kx" /> を対応させる写像が同型写像である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整数 <InlineMath math="k" /> について <InlineMath math="f_k(x) = kx" />（<InlineMath math="x" /> の <InlineMath math="k" /> 倍）と定めると、<InlineMath math="f_k(x + y) = kx + ky" /> より <InlineMath math="f_k" /> は準同型であり、<InlineMath math="f_k" /> は <InlineMath math="\overline{k}" /> だけで決まる。逆に準同型 <InlineMath math="f : \mathbb{Z}/n\mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}" /> は、<InlineMath math="f(\overline{1}) = \overline{k}" /> とおくと <InlineMath math="f(\overline{x}) = f(x\overline{1}) = x\overline{k} = f_k(\overline{x})" /> をみたすので、<InlineMath math="f = f_k" /> である。</p>
                <p className="mt-2"><InlineMath math="f_k" /> の像は <InlineMath math="\{x\overline{k}\} = \langle \overline{k} \rangle" /> である。<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> は有限集合なので、<InlineMath math="f_k" /> が全単射であることは全射であること、すなわち <InlineMath math="\langle \overline{k} \rangle = \mathbb{Z}/n\mathbb{Z}" /> と同値であり、Theorem 2.3-1 よりこれは <InlineMath math="\gcd(k, n) = 1" /> と同値である。</p>
                <p className="mt-2">よって <InlineMath math="\Phi : (\mathbb{Z}/n\mathbb{Z})^{\times} \to \mathrm{Aut}(\mathbb{Z}/n\mathbb{Z})" />、<InlineMath math="\overline{k} \mapsto f_k" /> は well-defined な全単射である。さらに <InlineMath math="(f_k \circ f_l)(x) = k(lx) = (kl)x = f_{kl}(x)" /> なので <InlineMath math="\Phi" /> は準同型であり、同型写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理と、他の群の計算例を見てみます。
            </p>

            <ContentBox type="example" title="Example 5.4-2 (自己同型群の計算)">
                <p>(1) <InlineMath math="\mathrm{Aut}(\mathbb{Z}/8\mathbb{Z}) \cong (\mathbb{Z}/8\mathbb{Z})^{\times}" /> であり、自己同型は <InlineMath math="x \mapsto x" />、<InlineMath math="3x" />、<InlineMath math="5x" />、<InlineMath math="7x" /> の 4 個である。<InlineMath math="3^2 \equiv 5^2 \equiv 7^2 \equiv 1 \pmod{8}" /> なので、どの自己同型も 2 回施すと恒等写像になる。</p>
                <p className="mt-2">(2) <InlineMath math="V = \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z} = \{e, a, b, c\}" />（Example 1.2-9 の記号）とする。<InlineMath math="V" /> の自己同型は位数を保つので（Proposition 5.3-2）、<InlineMath math="e" /> を固定し <InlineMath math="\{a, b, c\}" /> を並べ替える。逆に、<InlineMath math="e" /> を固定して <InlineMath math="\{a, b, c\}" /> を任意に並べ替える全単射 <InlineMath math="f" /> は自己同型である。実際、<InlineMath math="V" /> の演算は「同じ元の和は <InlineMath math="e" />、異なる非単位元の和は残りの非単位元」で決まり、<InlineMath math="f" /> はこの規則を保つ。よって <InlineMath math="\mathrm{Aut}(V)" /> は <InlineMath math="\{a, b, c\}" /> の置換全体と同じものであり、<InlineMath math="\mathrm{Aut}(V) \cong S_3" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内部自己同型</h2>

            <p>
                非可換群には、群自身の元から作られる自己同型があります。それが共役による写像です。
            </p>

            <ContentBox type="definition" title="Definition 5.4-2 (内部自己同型)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="g" /> について、写像</p>
                <BlockMath math="\iota_g : G \to G, \qquad \iota_g(x) = gxg^{-1}" />
                <p className="mt-2">を <InlineMath math="g" /> による<b>内部自己同型（inner automorphism）</b>という。内部自己同型全体を <InlineMath math="\mathrm{Inn}(G)" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (内部自己同型の計算)">
                <p>(1) <InlineMath math="S_3" /> で <InlineMath math="\iota_{(1\,2)}" /> を計算する。Example 1.4-2 などの計算から</p>
                <BlockMath math="\begin{aligned} \iota_{(1\,2)}((1\,3)) &= (1\,2)(1\,3)(1\,2) \\ &= (1\,3\,2)(1\,2) = (2\,3), \\ \iota_{(1\,2)}((1\,2\,3)) &= (1\,2)(1\,2\,3)(1\,2) \\ &= (2\,3)(1\,2) = (1\,3\,2) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\iota_{(1\,2)}" /> は文字 <InlineMath math="1" /> と <InlineMath math="2" /> の名前を入れ替える操作になっている。</p>
                <p className="mt-2">(2) <InlineMath math="G" /> がアーベル群なら、<InlineMath math="\iota_g(x) = gxg^{-1} = x" /> なので、すべての内部自己同型は恒等写像である。</p>

            </ContentBox>

            <p>
                内部自己同型について、基本的な性質をまとめます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (内部自己同型の性質)">
                <p>群 <InlineMath math="G" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) 各 <InlineMath math="\iota_g" /> は <InlineMath math="G" /> の自己同型である。</p>
                <p className="mt-2">(2) 写像 <InlineMath math="G \to \mathrm{Aut}(G)" />、<InlineMath math="g \mapsto \iota_g" /> は準同型であり、その核は中心 <InlineMath math="Z(G)" />、像は <InlineMath math="\mathrm{Inn}(G)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathrm{Inn}(G) \trianglelefteq \mathrm{Aut}(G)" /> である。より詳しく、<InlineMath math="f \in \mathrm{Aut}(G)" /> について <InlineMath math="f \circ \iota_g \circ f^{-1} = \iota_{f(g)}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\iota_g(xy) = gxyg^{-1} = (gxg^{-1})(gyg^{-1}) = \iota_g(x)\iota_g(y)" /> なので準同型である。また</p>
                <BlockMath math="\begin{aligned} \iota_g(\iota_h(x)) &= g(hxh^{-1})g^{-1} \\ &= (gh)x(gh)^{-1} = \iota_{gh}(x) \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="\iota_e = \mathrm{id}" /> なので、<InlineMath math="\iota_g \circ \iota_{g^{-1}} = \iota_{g^{-1}} \circ \iota_g = \mathrm{id}" /> である。よって <InlineMath math="\iota_g" /> は全単射であり、自己同型である。</p>
                <p className="mt-2">(2) (1) の計算 <InlineMath math="\iota_{gh} = \iota_g \circ \iota_h" /> より準同型である。<InlineMath math="\iota_g = \mathrm{id}" /> は、すべての <InlineMath math="x" /> で <InlineMath math="gxg^{-1} = x" />、すなわち <InlineMath math="gx = xg" /> であることと同値なので、核は <InlineMath math="Z(G)" /> である。像が <InlineMath math="\mathrm{Inn}(G)" /> であることは定義による。Proposition 5.1-3 より <InlineMath math="\mathrm{Inn}(G) \leq \mathrm{Aut}(G)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="x \in G" /> について、<InlineMath math="f" /> が準同型であることから</p>
                <BlockMath math="\begin{aligned} f(\iota_g(f^{-1}(x))) &= f(g)\,f(f^{-1}(x))\,f(g^{-1}) \\ &= f(g)\,x\,f(g)^{-1} = \iota_{f(g)}(x) \end{aligned}" />
                <p className="mt-2">である。よって <InlineMath math="\mathrm{Inn}(G)" /> は <InlineMath math="\mathrm{Aut}(G)" /> の元による共役で閉じており、Proposition 4.1-1 (4) より正規部分群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、内部自己同型の個数が中心からわかります。
            </p>

            <ContentBox type="example" title={<span>Example 5.4-4 (<InlineMath math="\mathrm{Inn}(S_3)" /> の位数)</span>}>
                <p><InlineMath math="Z(S_3) = \{e\}" />（Example 2.1-4）なので、Proposition 5.4-2 (2) と Proposition 5.1-4 より <InlineMath math="g \mapsto \iota_g" /> は単射である。よって <InlineMath math="\mathrm{Inn}(S_3)" /> は 6 個の相異なる自己同型からなり、<InlineMath math="S_3" /> と同型である。一方、アーベル群 <InlineMath math="G" /> では核が <InlineMath math="Z(G) = G" /> 全体なので、<InlineMath math="\mathrm{Inn}(G) = \{\mathrm{id}\}" /> である。</p>

            </ContentBox>

            <p>
                Proposition 5.4-2 (3) により、自己同型群を内部自己同型群で割った商群が考えられます。
            </p>

            <ContentBox type="remark" title="外部自己同型群">
                <p>商群 <InlineMath math="\mathrm{Out}(G) = \mathrm{Aut}(G)/\mathrm{Inn}(G)" /> を <InlineMath math="G" /> の外部自己同型群といいます。内部自己同型は群の中の元による「見かけの対称性」であり、<InlineMath math="\mathrm{Out}(G)" /> は群の外側から見た本質的な対称性を表します。アーベル群では <InlineMath math="\mathrm{Inn}(G)" /> が自明なので <InlineMath math="\mathrm{Out}(G) = \mathrm{Aut}(G)" /> です。対称群 <InlineMath math="S_n" /> では、ほとんどの <InlineMath math="n" /> で自己同型がすべて内部自己同型になりますが、<InlineMath math="n = 6" /> のときだけ内部でない自己同型が存在することが知られており、有名な例外現象になっています。なお、<InlineMath math="\mathrm{Inn}(G) \cong G/Z(G)" /> であることは §6.1 で示します。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特性部分群</h2>

            <p>
                正規部分群は内部自己同型で保たれる部分群でした。すべての自己同型で保たれる部分群は、さらに強い条件をみたします。
            </p>

            <ContentBox type="definition" title="Definition 5.4-3 (特性部分群)">
                <p>群 <InlineMath math="G" /> の部分群 <InlineMath math="H" /> が、すべての <InlineMath math="f \in \mathrm{Aut}(G)" /> について</p>
                <BlockMath math="f(H) = H" />
                <p>をみたすとき、<InlineMath math="H" /> を <InlineMath math="G" /> の<b>特性部分群（characteristic subgroup）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.4-5 (特性部分群の例)">
                <p>(1) 中心 <InlineMath math="Z(G)" /> は特性部分群である。<InlineMath math="z \in Z(G)" />、<InlineMath math="f \in \mathrm{Aut}(G)" /> とする。任意の <InlineMath math="y \in G" /> は <InlineMath math="y = f(x)" /> と書け、<InlineMath math="f(z)y = f(zx) = f(xz) = yf(z)" /> なので <InlineMath math="f(z) \in Z(G)" /> である。よって <InlineMath math="f(Z(G)) \subset Z(G)" /> であり、<InlineMath math="f^{-1}" /> にも同じ議論を使うと <InlineMath math="Z(G) \subset f(Z(G))" /> である。</p>
                <p className="mt-2">(2) 交換子群 <InlineMath math="[G, G]" /> は特性部分群である。<InlineMath math="f([a, b]) = [f(a), f(b)]" /> なので、<InlineMath math="f" /> は交換子を交換子に写し、<InlineMath math="f([G, G]) \subset [G, G]" /> である。<InlineMath math="f^{-1}" /> についても同様である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の部分群はすべて特性部分群である。Theorem 2.3-2 より位数 <InlineMath math="d" /> の部分群 <InlineMath math="H" /> はただ一つであり、自己同型 <InlineMath math="f" /> による像 <InlineMath math="f(H)" /> も位数 <InlineMath math="d" /> の部分群なので、<InlineMath math="f(H) = H" /> である。</p>

            </ContentBox>

            <p>
                名前は新しいものの、特性部分群は正規部分群の特別な場合です。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-3 (特性部分群は正規)">
                <p>群 <InlineMath math="G" /> の特性部分群は <InlineMath math="G" /> の正規部分群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" /> を特性部分群とし、<InlineMath math="g \in G" /> とする。Proposition 5.4-2 (1) より <InlineMath math="\iota_g \in \mathrm{Aut}(G)" /> なので、<InlineMath math="gHg^{-1} = \iota_g(H) = H" /> である。Proposition 4.1-1 (2) より <InlineMath math="H \trianglelefteq G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                逆は成り立ちません。アーベル群ではすべての部分群が正規ですが、特性部分群とは限りません。
            </p>

            <ContentBox type="example" title="Example 5.4-6 (正規だが特性部分群でない例)">
                <p><InlineMath math="V = \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> の部分群 <InlineMath math="H = \{(\overline{0}, \overline{0}), (\overline{1}, \overline{0})\}" /> は、<InlineMath math="V" /> がアーベル群なので正規部分群である。一方、成分を入れ替える写像 <InlineMath math="f(x, y) = (y, x)" /> は <InlineMath math="V" /> の自己同型であり、<InlineMath math="f(H) = \{(\overline{0}, \overline{0}), (\overline{0}, \overline{1})\} \neq H" /> である。よって <InlineMath math="H" /> は特性部分群でない。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「自己同型群」の内容を、次にまとめます。次の第6章では「準同型定理」を学びます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>群 <InlineMath math="G" /> の自己同型全体 <InlineMath math="\mathrm{Aut}(G)" /> は合成について群をなす。<InlineMath math="\mathrm{Aut}(\mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathrm{Aut}(\mathbb{Z}/n\mathbb{Z}) \cong (\mathbb{Z}/n\mathbb{Z})^{\times}" />、<InlineMath math="\mathrm{Aut}(\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}) \cong S_3" /> である。</li>
                    <li>内部自己同型 <InlineMath math="\iota_g(x) = gxg^{-1}" /> について、<InlineMath math="g \mapsto \iota_g" /> は核が <InlineMath math="Z(G)" /> の準同型であり、<InlineMath math="\mathrm{Inn}(G) \trianglelefteq \mathrm{Aut}(G)" /> である。</li>
                    <li>すべての自己同型で保たれる部分群を特性部分群という。<InlineMath math="Z(G)" />、<InlineMath math="[G, G]" /> は特性部分群であり、特性部分群は正規部分群であるが、逆は成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
