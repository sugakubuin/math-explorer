import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FieldOfFractions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                有理数は整数の分数 <InlineMath math="a/b" /> として作られます。この構成は、整数環に限らず任意の整域に対して行うことができ、整域を含む最小の体が得られます。この節では商体を構成し、その普遍性を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商体の構成</h2>

            <p className="leading-relaxed">
                分数 <InlineMath math="a/b" /> を組 <InlineMath math="(a, b)" /> で表し、<InlineMath math="a/b = c/d" /> となる条件 <InlineMath math="ad = bc" /> で組を同一視します。たとえば <InlineMath math="(1, 2)" /> と <InlineMath math="(2, 4)" /> は組としては異なりますが、<InlineMath math="1 \cdot 4 = 2 \cdot 2" /> なので同じ分数 <InlineMath math="1/2" /> を表します。分母が <InlineMath math="0" /> の組を除くのは、割り算ができないからです。この同一視が同値関係になること、特に推移律が成り立つことは自明ではなく、そこで整域であること（消去法則）が効いてきます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (商体の構成)">
                <p><InlineMath math="D" /> を整域とし、<InlineMath math="X = \{(a, b) \mid a, b \in D,\ b \neq 0\}" /> とおく。</p>
                <p className="mt-2">(1) <InlineMath math="(a, b) \sim (c, d) \iff ad = bc" /> は <InlineMath math="X" /> 上の同値関係である。<InlineMath math="(a, b)" /> の同値類を <InlineMath math="a/b" /> と書く。</p>
                <p className="mt-2">(2) 商集合 <InlineMath math="X/\!\sim" /> に</p>
                <BlockMath math="\frac{a}{b} + \frac{c}{d} = \frac{ad + bc}{bd}, \quad \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}" />
                <p>と演算を定めると well-defined であり、体になる。</p>
                <p className="mt-2">(3) <InlineMath math="\iota : D \to X/\!\sim" />、<InlineMath math="a \mapsto a/1" /> は単射な環準同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 反射律と対称律は明らかである。<InlineMath math="(a, b) \sim (c, d)" />、<InlineMath math="(c, d) \sim (e, f)" /> とすると <InlineMath math="ad = bc" />、<InlineMath math="cf = de" /> である。</p>
                <BlockMath math="d(af) = (ad)f = bcf = b(de) = d(be)" />
                <p>で <InlineMath math="d \neq 0" />、<InlineMath math="D" /> は整域なので消去法則より <InlineMath math="af = be" />、すなわち <InlineMath math="(a, b) \sim (e, f)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="b, d \neq 0" /> なら <InlineMath math="bd \neq 0" /> なので、右辺は <InlineMath math="X" /> の元を与える。<InlineMath math="(a, b) \sim (a', b')" /> とすると <InlineMath math="ab' = a'b" /> であり、</p>
                <BlockMath math="\begin{aligned} (ad + bc)b'd &= ab'd^2 + bb'cd \\ &= a'bd^2 + bb'cd \\ &= (a'd + b'c)bd \end{aligned}" />
                <p>より和は代表元によらない。積も <InlineMath math="ac \cdot b'd = a'c \cdot bd" /> から同様である（<InlineMath math="c/d" /> 側の取り替えも対称である）。環の公理は通常の分数の計算と同じ手順で確かめられ、零元は <InlineMath math="0/1" />、単位元は <InlineMath math="1/1" /> である。<InlineMath math="a/b \neq 0/1" /> なら <InlineMath math="a \neq 0" /> なので <InlineMath math="b/a" /> が定義でき、<InlineMath math="(a/b)(b/a) = ab/(ab) = 1/1" /> である。<InlineMath math="1 \cdot 1 \neq 0 \cdot 1" /> より <InlineMath math="1/1 \neq 0/1" /> であり、体である。</p>
                <p className="mt-2">(3) <InlineMath math="\iota" /> が環準同型であることは演算の定義から分かる。<InlineMath math="a/1 = 0/1" /> なら <InlineMath math="a = 0" /> なので単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この構成で得られた体に名前を付けます。整数環から有理数体を作る手続きを、そのまま一般の整域に広げたものなので、「分数の体」という意味の名前が付いています。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (商体)">
                <p>Theorem 4.3-1 で構成した体を整域 <InlineMath math="D" /> の<b>商体</b>（field of fractions、分数体）といい、<InlineMath math="\mathrm{Frac}(D)" /> または <InlineMath math="Q(D)" /> と書く。<InlineMath math="\iota" /> によって <InlineMath math="D" /> を <InlineMath math="\mathrm{Frac}(D)" /> の部分環とみなす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (商体の例)">
                <p>(1) <InlineMath math="\mathrm{Frac}(\mathbb{Z}) = \mathbb{Q}" /> である。これは有理数の構成そのものである。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{Frac}(\mathbb{Z}[i]) = \mathbb{Q}(i) = \{a + bi \mid a, b \in \mathbb{Q}\}" /> である。実際 <InlineMath math="\mathbb{Q}(i)" /> の元は分母を払って <InlineMath math="(m + ni)/k" />（<InlineMath math="k \in \mathbb{Z}" />）と書け、逆に <InlineMath math="\alpha/\beta = \alpha\bar{\beta}/|\beta|^2" /> は <InlineMath math="\mathbb{Q}(i)" /> に属する。</p>
                <p className="mt-2">(3) 体 <InlineMath math="F" /> 上の多項式環の商体 <InlineMath math="\mathrm{Frac}(F[x]) = F(x)" /> を<b>有理関数体</b>という。その元は <InlineMath math="f/g" />（<InlineMath math="g \neq 0" />）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商体の普遍性</h2>

            <p className="leading-relaxed">
                商体は「<InlineMath math="D" /> を含む最小の体」です。このことを、体への埋め込みが商体を経由するという形で述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (商体の普遍性)">
                <p>整域 <InlineMath math="D" /> から体 <InlineMath math="K" /> への単射な環準同型 <InlineMath math="f : D \to K" /> について、<InlineMath math="\tilde{f} \circ \iota = f" /> を満たす環準同型 <InlineMath math="\tilde{f} : \mathrm{Frac}(D) \to K" /> がただ 1 つ存在する。それは <InlineMath math="\tilde{f}(a/b) = f(a)f(b)^{-1}" /> で与えられ、単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b \neq 0" /> なら <InlineMath math="f" /> の単射性より <InlineMath math="f(b) \neq 0" /> なので、<InlineMath math="f(b)^{-1}" /> が存在する。<InlineMath math="a/b = a'/b'" /> なら <InlineMath math="ab' = a'b" /> なので <InlineMath math="f(a)f(b') = f(a')f(b)" /> であり、<InlineMath math="f(a)f(b)^{-1} = f(a')f(b')^{-1}" /> である。よって <InlineMath math="\tilde{f}" /> は well-defined である。和と積を保つことは</p>
                <BlockMath math="\begin{aligned} \tilde{f}\Bigl(\frac{ad + bc}{bd}\Bigr) &= \frac{f(a)f(d) + f(b)f(c)}{f(b)f(d)} \\ &= \frac{f(a)}{f(b)} + \frac{f(c)}{f(d)} \end{aligned}" />
                <p>などの体 <InlineMath math="K" /> での計算から従う。<InlineMath math="\tilde{f}(a/1) = f(a)" /> である。一意性は、準同型 <InlineMath math="g" /> が <InlineMath math="g(a/1) = f(a)" /> を満たせば <InlineMath math="g(a/b)g(b/1) = g(a/1)" /> より <InlineMath math="g(a/b) = f(a)f(b)^{-1}" /> となることから従う。<InlineMath math="\tilde{f}" /> は体からの準同型で、核は <InlineMath math="1" /> を含まないイデアルなので <InlineMath math="(0)" /> であり、単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                普遍性を使うと、商体を具体的な体の中に実現できます。商体は同値類という抽象的な対象として作りましたが、<InlineMath math="D" /> がすでに大きな体（<InlineMath math="\mathbb{R}" /> や <InlineMath math="\mathbb{C}" /> など）の中にあれば、その体の中の分数全体と同一視できます。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-2 (<InlineMath math="\mathrm{Frac}(\mathbb{Z}[\sqrt{2}])" />)</span>}>
                <p>包含 <InlineMath math="\mathbb{Z}[\sqrt{2}] \to \mathbb{R}" /> に普遍性を適用すると、単射 <InlineMath math="\mathrm{Frac}(\mathbb{Z}[\sqrt{2}]) \to \mathbb{R}" /> が得られる。その像は分数 <InlineMath math="\alpha/\beta" /> 全体である。<InlineMath math="\beta = c + d\sqrt{2} \neq 0" /> なら <InlineMath math="c^2 - 2d^2 \neq 0" />（<InlineMath math="\sqrt{2}" /> は無理数）なので、</p>
                <BlockMath math="\frac{a + b\sqrt{2}}{c + d\sqrt{2}} = \frac{(a + b\sqrt{2})(c - d\sqrt{2})}{c^2 - 2d^2}" />
                <p>は <InlineMath math="p + q\sqrt{2}" />（<InlineMath math="p, q \in \mathbb{Q}" />）の形である。逆にこの形の数は分母を払えば分数で書ける。よって <InlineMath math="\mathrm{Frac}(\mathbb{Z}[\sqrt{2}]) \cong \mathbb{Q}(\sqrt{2}) = \{p + q\sqrt{2} \mid p, q \in \mathbb{Q}\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                普遍性から、商体は整域を含む体の中で最小であることが分かります。体は割り算について閉じているので、<InlineMath math="D" /> を含む体は、<InlineMath math="D" /> の元どうしの分数をすべて含まなければなりません。商体は、その分数だけでできた体です。
            </p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (商体の最小性)">
                <p>体 <InlineMath math="K" /> が整域 <InlineMath math="D" /> を部分環として含めば、<InlineMath math="K" /> は <InlineMath math="\mathrm{Frac}(D)" /> と同型な部分体 <InlineMath math="\{ab^{-1} \mid a, b \in D,\ b \neq 0\}" /> を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>包含写像 <InlineMath math="D \to K" /> に Theorem 4.3-2 を適用すると、単射準同型 <InlineMath math="\tilde{f} : \mathrm{Frac}(D) \to K" /> が得られる。その像は <InlineMath math="\{ab^{-1}\}" /> であり、<InlineMath math="\tilde{f}" /> によって <InlineMath math="\mathrm{Frac}(D)" /> と同型である。体と同型な部分環は部分体である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                もともと体である環に、この構成を適用してみます。
            </p>

            <ContentBox type="example" title="Example 4.3-3 (体の商体)">
                <p>体 <InlineMath math="F" /> について、恒等写像 <InlineMath math="F \to F" /> に Theorem 4.3-2 を適用すると、<InlineMath math="\tilde{f}(a/b) = ab^{-1}" /> は単射であり、<InlineMath math="a/1 \mapsto a" /> より全射でもある。よって <InlineMath math="\mathrm{Frac}(F) \cong F" /> である。たとえば <InlineMath math="\mathrm{Frac}(\mathbb{Q}) = \mathbb{Q}" /> であり、分数の分数は再び分数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                商体の構成には整域であることが必要です。たとえば <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> では <InlineMath math="2 \cdot 3 = 0" /> なので、もし <InlineMath math="2" /> と <InlineMath math="3" /> の逆元があれば、<InlineMath math="1 = 2^{-1} \cdot 2 \cdot 3 \cdot 3^{-1} = 0" /> となって矛盾します。
            </p>

            <ContentBox type="remark" title="零因子をもつ環は体に埋め込めない">
                <p>環 <InlineMath math="R" /> が体 <InlineMath math="K" /> の部分環なら、<InlineMath math="K" /> は整域なので <InlineMath math="R" /> も整域です。したがって零因子をもつ環を体に埋め込むことはできません。Theorem 4.3-1 の証明でも、推移律で消去法則を使いました。零因子をもつ環で「一部の元だけを分母に許す」構成が、次節の局所化です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整域 <InlineMath math="D" /> の元の組 <InlineMath math="(a, b)" />（<InlineMath math="b \neq 0" />）を <InlineMath math="ad = bc" /> で同一視すると、分数の演算で体 <InlineMath math="\mathrm{Frac}(D)" /> が得られる。</li>
                    <li>推移律の証明に整域性（消去法則）が使われる。</li>
                    <li>普遍性：整域から体への単射準同型は、商体からの準同型にただ 1 通りに延長される。</li>
                    <li><InlineMath math="\mathrm{Frac}(\mathbb{Z}) = \mathbb{Q}" />、<InlineMath math="\mathrm{Frac}(\mathbb{Z}[i]) = \mathbb{Q}(i)" />、<InlineMath math="\mathrm{Frac}(F[x]) = F(x)" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
