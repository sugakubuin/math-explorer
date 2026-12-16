import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompletionOfMetricSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                有理数 <InlineMath math="\mathbb{Q}" /> が完備でなくても、私たちは実数 <InlineMath math="\mathbb{R}" /> という「穴を埋めた」世界を知っています。
                一般の距離空間に対しても、このように「足りない極限点をすべて付け加えて完備にする」操作が可能です。
                これを<strong>完備化</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備化の定義と一意性</h2>

            <p>
                距離空間 <InlineMath math="X" /> に足りない極限点を付け加えて完備にしたものを、<InlineMath math="X" /> の完備化と呼びます。ここでは、「<InlineMath math="X" /> をそのまま含み、かつ付け加えた点が <InlineMath math="X" /> からいくらでも近い」という条件で、これを正確に定義します。
            </p>

            <ContentBox type="definition" title="Definition 10.3-1 (完備化)">
                <p>距離空間 <InlineMath math="(X, d)" /> の <b>完備化（completion）</b> とは、完備距離空間 <InlineMath math="(\hat{X}, \hat{d})" /> と等長写像 <InlineMath math="\iota: X \to \hat{X}" />（Definition 9.3-1）の組であって、像 <InlineMath math="\iota(X)" /> が <InlineMath math="\hat{X}" /> で稠密（Definition 2.3-1）であるものをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.3-1 (完備化の例)">
                <p>(1) <InlineMath math="\mathbb{Q}" /> の完備化は、包含写像 <InlineMath math="\mathbb{Q} \hookrightarrow \mathbb{R}" /> である。<InlineMath math="\mathbb{R}" /> は完備であり（Theorem 10.2-1）、<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\mathbb{R}" /> で稠密だからである。</p>
                <p className="mt-2">(2) <InlineMath math="(0, 1)" /> の完備化は、包含写像 <InlineMath math="(0, 1) \hookrightarrow [0, 1]" /> である。<InlineMath math="[0, 1]" /> は <InlineMath math="\mathbb{R}" /> の閉集合なので完備であり（Proposition 10.1-3）、<InlineMath math="(0, 1)" /> は <InlineMath math="[0, 1]" /> で稠密である。</p>
                <p className="mt-2">(3) 完備な空間 <InlineMath math="X" /> の完備化は、恒等写像 <InlineMath math="X \to X" /> である。</p>
            </ContentBox>

            <p>
                完備化が等長同型を除いて一意に定まることを示すために、まず「稠密な部分集合上の等長写像は、全体へ一意に拡張できる」という補題を準備します。
            </p>

            <ContentBox type="lemma" title="Lemma 10.3-1 (等長写像の拡張)">
                <p><InlineMath math="(X, d)" /> を距離空間、<InlineMath math="A \subset X" /> を稠密な部分集合、<InlineMath math="(Y, e)" /> を完備距離空間とする。写像 <InlineMath math="f: A \to Y" /> が距離を保つ（すなわち <InlineMath math="e(f(a), f(a')) = d(a, a')" /> が任意の <InlineMath math="a, a' \in A" /> に対して成り立つ）ならば、距離を保つ写像 <InlineMath math="g: X \to Y" /> で <InlineMath math="g|_A = f" /> となるものがただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(存在) <InlineMath math="x \in X" /> とする。<InlineMath math="A" /> は稠密なので、<InlineMath math="A" /> の点列 <InlineMath math="a_n \to x" /> がある（Proposition 9.2-1）。<InlineMath math="\{a_n\}" /> はコーシー列であり（Proposition 10.1-1）、<InlineMath math="f" /> は距離を保つので <InlineMath math="\{f(a_n)\}" /> も <InlineMath math="Y" /> のコーシー列である。<InlineMath math="Y" /> は完備なので、<InlineMath math="f(a_n) \to y" /> となる <InlineMath math="y \in Y" /> がある。</p>
                <p className="mt-2"><InlineMath math="y" /> が点列の選び方によらないことを示す。<InlineMath math="a'_n \to x" /> を別の点列とすると、<InlineMath math="e(f(a_n), f(a'_n)) = d(a_n, a'_n) \leq d(a_n, x) + d(x, a'_n) \to 0" /> であるから、<InlineMath math="f(a'_n)" /> も同じ <InlineMath math="y" /> に収束する。そこで <InlineMath math="g(x) = y" /> と定める。<InlineMath math="x \in A" /> のときは定数列 <InlineMath math="a_n = x" /> をとれるので <InlineMath math="g(x) = f(x)" /> である。</p>
                <p className="mt-2"><InlineMath math="g" /> が距離を保つことを示す。<InlineMath math="x, x' \in X" /> とし、<InlineMath math="a_n \to x" />、<InlineMath math="a'_n \to x'" /> を <InlineMath math="A" /> の点列とする。<InlineMath math="|d(a_n, a'_n) - d(x, x')| \leq d(a_n, x) + d(a'_n, x') \to 0" /> であり、同様に <InlineMath math="e(f(a_n), f(a'_n)) \to e(g(x), g(x'))" /> であるから、</p>
                <BlockMath math="\begin{aligned} e(g(x), g(x')) &= \lim_{n \to \infty} e(f(a_n), f(a'_n)) \\ &= \lim_{n \to \infty} d(a_n, a'_n) = d(x, x') \end{aligned}" />
                <p className="mt-2">となる。</p>
                <p className="mt-2">(一意性) <InlineMath math="g, h" /> がともに条件をみたすとする。距離を保つ写像は連続であるから、<InlineMath math="a_n \to x" /> をみたす <InlineMath math="A" /> の点列に対して <InlineMath math="g(x) = \lim g(a_n) = \lim f(a_n) = \lim h(a_n) = h(x)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この補題を用いると、2つの完備化が本質的に同じものであることがわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 10.3-1 (完備化の一意性)">
                <p><InlineMath math="(Y, j)" /> と <InlineMath math="(Z, k)" /> を距離空間 <InlineMath math="X" /> の2つの完備化とする。このとき、全単射で距離を保つ写像 <InlineMath math="h: Y \to Z" /> で、<InlineMath math="h \circ j = k" /> をみたすものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="j" /> は距離を保つので単射であり、<InlineMath math="j(X)" /> は <InlineMath math="Y" /> で稠密である。写像 <InlineMath math="f = k \circ j^{-1}: j(X) \to Z" /> は距離を保ち、<InlineMath math="Z" /> は完備であるから、Lemma 10.3-1 により、距離を保つ <InlineMath math="h: Y \to Z" /> で <InlineMath math="h|_{j(X)} = f" />、すなわち <InlineMath math="h \circ j = k" /> をみたすものが存在する。</p>
                <p className="mt-2">同様に、距離を保つ <InlineMath math="g: Z \to Y" /> で <InlineMath math="g \circ k = j" /> をみたすものが存在する。このとき <InlineMath math="g \circ h: Y \to Y" /> は距離を保ち、<InlineMath math="j(X)" /> 上で恒等写像と一致する。Lemma 10.3-1 の一意性より <InlineMath math="g \circ h = \mathrm{id}_Y" /> であり、同様に <InlineMath math="h \circ g = \mathrm{id}_Z" /> である。よって <InlineMath math="h" /> は全単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシー列による完備化の構成</h2>

            <p>
                完備化は、「行き先のないコーシー列」に行き先（点）としての資格を与えることで構成されます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.3-1 (完備化の存在)">
                <p>任意の距離空間 <InlineMath math="(X, d)" /> は完備化をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(構成) <InlineMath math="X" /> のコーシー列全体を <InlineMath math="\mathcal{C}" /> とする。<InlineMath math="\{x_n\}, \{y_n\} \in \mathcal{C}" /> に対し、<InlineMath math="d(x_n, y_n) \to 0" /> のとき <InlineMath math="\{x_n\} \sim \{y_n\}" /> と定める。<InlineMath math="\sim" /> は同値関係である。反射律と対称律は明らかで、推移律は <InlineMath math="d(x_n, z_n) \leq d(x_n, y_n) + d(y_n, z_n)" /> から従う。商集合を <InlineMath math="\hat{X} = \mathcal{C}/\sim" /> とし、<InlineMath math="\{x_n\}" /> の類を <InlineMath math="[x_n]" /> と書く。</p>
                <p className="mt-2">(距離の定義) <InlineMath math="\{x_n\}, \{y_n\} \in \mathcal{C}" /> に対し、</p>
                <BlockMath math="|d(x_n, y_n) - d(x_m, y_m)| \leq d(x_n, x_m) + d(y_n, y_m)" />
                <p className="mt-2">であるから、<InlineMath math="\{d(x_n, y_n)\}" /> は <InlineMath math="\mathbb{R}" /> のコーシー列であり、Theorem 10.2-1 より収束する。<InlineMath math="\displaystyle \hat{d}([x_n], [y_n]) = \lim_{n \to \infty} d(x_n, y_n)" /> と定める。代表元の取り方によらないことは、<InlineMath math="\{x_n\} \sim \{x'_n\}" />、<InlineMath math="\{y_n\} \sim \{y'_n\}" /> のとき</p>
                <BlockMath math="\begin{aligned} |d(x_n, y_n) - d(x'_n, y'_n)| &\leq d(x_n, x'_n) \\ &\quad + d(y_n, y'_n) \to 0 \end{aligned}" />
                <p className="mt-2">となることから従う。<InlineMath math="\hat{d}" /> が距離の公理をみたすことは、対応する <InlineMath math="d" /> の性質の極限をとれば確かめられる。実際、<InlineMath math="\hat{d}([x_n], [y_n]) = 0" /> は定義より <InlineMath math="\{x_n\} \sim \{y_n\}" /> を意味する。</p>
                <p className="mt-2">(埋め込みと稠密性) <InlineMath math="\iota(x) = [x, x, x, \dots]" />（定数列の類）と定めると、<InlineMath math="\hat{d}(\iota(x), \iota(y)) = d(x, y)" /> であるから <InlineMath math="\iota" /> は等長写像である。<InlineMath math="[x_n] \in \hat{X}" /> と <InlineMath math="\varepsilon > 0" /> をとり、<InlineMath math="n, m > N" /> ならば <InlineMath math="d(x_n, x_m) < \varepsilon" /> となる <InlineMath math="N" /> をとる。<InlineMath math="k > N" /> ならば</p>
                <BlockMath math="\hat{d}(\iota(x_k), [x_n]) = \lim_{n \to \infty} d(x_k, x_n) \leq \varepsilon" />
                <p className="mt-2">となる。よって <InlineMath math="\iota(x_k) \to [x_n]" /> であり、<InlineMath math="\iota(X)" /> は <InlineMath math="\hat{X}" /> で稠密である。</p>
                <p className="mt-2">(完備性) <InlineMath math="\{\xi_k\}" /> を <InlineMath math="\hat{X}" /> のコーシー列とする。稠密性より、各 <InlineMath math="k" /> に対し <InlineMath math="\hat{d}(\xi_k, \iota(x_k)) < 1/k" /> となる <InlineMath math="x_k \in X" /> がある。このとき</p>
                <BlockMath math="d(x_k, x_m) = \hat{d}(\iota(x_k), \iota(x_m)) \leq \frac{1}{k} + \hat{d}(\xi_k, \xi_m) + \frac{1}{m}" />
                <p className="mt-2">であるから、<InlineMath math="\{x_k\}" /> は <InlineMath math="X" /> のコーシー列である。<InlineMath math="\xi = [x_k] \in \hat{X}" /> とおく。上の稠密性の議論より <InlineMath math="\hat{d}(\iota(x_k), \xi) \to 0" /> であり、</p>
                <BlockMath math="\hat{d}(\xi_k, \xi) \leq \hat{d}(\xi_k, \iota(x_k)) + \hat{d}(\iota(x_k), \xi) \to 0" />
                <p className="mt-2">となる。よって <InlineMath math="\xi_k \to \xi" /> であり、<InlineMath math="\hat{X}" /> は完備である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Theorem 10.3-1 の構成は、有理数から実数を作るカントールの方法を、一般の距離空間に拡張したものです。
            </p>

            <ContentBox type="example" title="Example 10.3-2 (有理数からの実数の構成)">
                <p><InlineMath math="X = \mathbb{Q}" /> に Theorem 10.3-1 の構成を適用すると、有理数のコーシー列の同値類全体として完備化 <InlineMath math="\hat{X}" /> が得られる。たとえば、<InlineMath math="\sqrt{2}" /> の切り捨て小数 <InlineMath math="1, 1.4, 1.41, 1.414, \dots" /> の列は <InlineMath math="\mathbb{Q}" /> のコーシー列であり、その同値類が <InlineMath math="\sqrt{2}" /> に対応する。有理数 <InlineMath math="r" /> は、定数列 <InlineMath math="r, r, \dots" /> の類として <InlineMath math="\hat{X}" /> に含まれる。Proposition 10.3-1 より、この <InlineMath math="\hat{X}" /> は <InlineMath math="\mathbb{R}" /> と等長同型である。</p>
            </ContentBox>


            <p>
                完備化は、解析学のさまざまな場面で空間を作る標準的な方法として使われます。
            </p>
            <ContentBox type="remark" title="完備化の具体例">
                <p>有理数 <InlineMath math="\mathbb{Q}" /> の完備化は実数 <InlineMath math="\mathbb{R}" /> です。また、連続関数の空間 <InlineMath math="C[a, b]" /> に <InlineMath math="L^p" /> 距離 <InlineMath math="\left( \int |f - g|^p \right)^{1/p}" /> を与えると完備でなくなりますが、その完備化として <InlineMath math="L^p" /> 空間が得られます（ルベーグ積分論で扱います）。このように、完備化は「足りない極限をすべて補った空間」を作る一般的な手続きです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「完備化の構成」の内容を、次にまとめます。続く §10.4 では「バナッハの不動点定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>完備化の意味</strong>：空間の穴を埋めて、すべてのコーシー列を収束させる操作。</li>
                    <li><strong>一意性</strong>：どんな構成法をとっても、得られる完備化は「形（距離構造）」が同じになる。</li>
                    <li><strong>構成の原理</strong>：収束先がなかった数列そのものを「新しい点」とみなす、数学における非常に普遍的なアイデア。</li>
                    <li>完備化の存在：コーシー列の同値類を新しい点とみなすことで、任意の距離空間に完備化が構成できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
