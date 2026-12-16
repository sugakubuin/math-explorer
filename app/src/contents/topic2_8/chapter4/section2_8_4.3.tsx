import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SimpleGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.2 では、正規部分群があれば商群が作れることを見ました。正規部分群 <InlineMath math="N" /> と商群 <InlineMath math="G/N" /> は、群 <InlineMath math="G" /> を「より小さな二つの群」に分解したものと考えられます。では、自明でない正規部分群をもたず、これ以上分解できない群とはどのようなものでしょうか。本節ではそのような群を単純群と呼び、アーベル群の場合に完全に決定します。さらに、単純性を判定するための道具として正規閉包を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単純群の定義とアーベル単純群</h2>

            <p>
                整数における素数のように、分解できない群に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (単純群)">
                <p>単位元だけからなる群でない群 <InlineMath math="G" /> で、正規部分群が <InlineMath math="\{e\}" /> と <InlineMath math="G" /> だけであるものを<b>単純群（simple group）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (単純群の例と非例)">
                <p>(1) <InlineMath math="p" /> を素数とすると、<InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> は単純群である。Theorem 3.3-1 より部分群が <InlineMath math="\{\overline{0}\}" /> と全体しかないので、正規部分群もこの二つだけである。</p>
                <p className="mt-2">(2) <InlineMath math="S_3" /> は単純群ではない。<InlineMath math="\langle (1\,2\,3) \rangle" /> は自明でない正規部分群である（Example 4.1-1）。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z}" /> は単純群ではない。<InlineMath math="2\mathbb{Z}" /> は自明でない部分群であり、<InlineMath math="\mathbb{Z}" /> はアーベル群なので正規部分群である。</p>

            </ContentBox>

            <p>
                アーベル群では部分群がすべて正規なので、単純性は「部分群が自明なものしかない」という条件になります。このことから、アーベル単純群は完全に決定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (アーベル単純群)">
                <p>アーベル群 <InlineMath math="G" /> が単純群であるための必要十分条件は、<InlineMath math="|G|" /> が素数であることである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|G|" /> が素数なら、Theorem 3.3-1 より <InlineMath math="G" /> の部分群は <InlineMath math="\{e\}" /> と <InlineMath math="G" /> だけであり、<InlineMath math="G \neq \{e\}" /> なので <InlineMath math="G" /> は単純群である。</p>
                <p className="mt-2">逆に、アーベル群 <InlineMath math="G" /> が単純群であるとする。Proposition 4.1-2 より部分群はすべて正規なので、<InlineMath math="G" /> の部分群は <InlineMath math="\{e\}" /> と <InlineMath math="G" /> だけである。<InlineMath math="G \neq \{e\}" /> なので <InlineMath math="a \neq e" /> がとれ、<InlineMath math="\langle a \rangle \neq \{e\}" /> より <InlineMath math="\langle a \rangle = G" /> である。</p>
                <p className="mt-2"><InlineMath math="G" /> が無限群だとすると、Theorem 2.2-1 (1) より <InlineMath math="a" /> の累乗はすべて相異なる。部分群 <InlineMath math="\langle a^2 \rangle" /> を考えると、<InlineMath math="a^2 \neq e" /> なので <InlineMath math="\langle a^2 \rangle \neq \{e\}" /> であり、<InlineMath math="a = a^{2k}" /> となる整数 <InlineMath math="k" /> はない（<InlineMath math="1 \neq 2k" />）ので <InlineMath math="a \notin \langle a^2 \rangle" />、すなわち <InlineMath math="\langle a^2 \rangle \neq G" /> である。これは矛盾である。</p>
                <p className="mt-2">よって <InlineMath math="G" /> は有限で、<InlineMath math="n = |G| = \mathrm{ord}(a) \geq 2" /> である。<InlineMath math="n" /> が合成数なら <InlineMath math="1 < d < n" /> となる約数 <InlineMath math="d" /> があり、Theorem 2.3-2 より位数 <InlineMath math="d" /> の部分群が存在して、それは <InlineMath math="\{e\}" /> でも <InlineMath math="G" /> でもない。これも矛盾なので、<InlineMath math="n" /> は素数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理を巡回群 <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> に当てはめてみます。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-2 (<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の単純性)</span>}>
                <p>Theorem 4.3-1 より、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" />（<InlineMath math="n \geq 2" />）が単純群であるのは <InlineMath math="n" /> が素数のときに限る。たとえば <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> は、自明でない正規部分群</p>
                <BlockMath math="\langle \overline{2} \rangle = \{\overline{0}, \overline{2}, \overline{4}\}, \qquad \langle \overline{3} \rangle = \{\overline{0}, \overline{3}\}" />
                <p className="mt-2">をもつので単純群ではない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規閉包による単純性の判定</h2>

            <p>
                非可換群の単純性を調べるには、ある元を含む正規部分群がどこまで大きくなるかを考えるのが有効です。正規部分群は共役で閉じているので、元 <InlineMath math="a" /> を含めば <InlineMath math="a" /> のすべての共役元も含みます。そこで、共役元全体が生成する部分群を考えます。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 (正規閉包)">
                <p>群 <InlineMath math="G" /> の部分集合 <InlineMath math="S" /> について、<InlineMath math="S" /> の元のすべての共役元で生成される部分群</p>
                <BlockMath math="\langle\langle S \rangle\rangle = \langle gsg^{-1} \mid g \in G, \ s \in S \rangle" />
                <p className="mt-2">を <InlineMath math="S" /> の<b>正規閉包（normal closure）</b>という。<InlineMath math="S = \{a\}" /> のときは <InlineMath math="\langle\langle a \rangle\rangle" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.3-3 (<InlineMath math="S_3" /> の正規閉包)</span>}>
                <p>(1) <InlineMath math="(1\,2)" /> の共役元は、Example 4.1-5 (1) の計算より <InlineMath math="(1\,2)" />、<InlineMath math="(1\,3)" />、<InlineMath math="(2\,3)" /> である。これらで生成される部分群は、Example 2.4-4 より <InlineMath math="S_3" /> 全体である。よって <InlineMath math="\langle\langle (1\,2) \rangle\rangle = S_3" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(1\,2\,3)" /> の共役元を求める。<InlineMath math="\langle (1\,2\,3) \rangle" /> は正規部分群なので、共役元はこの部分群に属し、Proposition 2.3-3 より位数 <InlineMath math="3" /> をもつので <InlineMath math="(1\,2\,3)" /> か <InlineMath math="(1\,3\,2)" /> である。実際 <InlineMath math="(1\,2)(1\,2\,3)(1\,2)^{-1} = (1\,3\,2)" /> である。よって <InlineMath math="\langle\langle (1\,2\,3) \rangle\rangle = \langle (1\,2\,3) \rangle" /> である。</p>

            </ContentBox>

            <p>
                名前のとおり、正規閉包は正規部分群になっています。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (正規閉包の最小性)">
                <p>群 <InlineMath math="G" /> の部分集合 <InlineMath math="S" /> について、<InlineMath math="\langle\langle S \rangle\rangle" /> は <InlineMath math="S" /> を含む <InlineMath math="G" /> の正規部分群であり、<InlineMath math="S" /> を含む任意の正規部分群 <InlineMath math="N" /> について <InlineMath math="\langle\langle S \rangle\rangle \subset N" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T = \{gsg^{-1} \mid g \in G, s \in S\}" /> とおくと、<InlineMath math="\langle\langle S \rangle\rangle = \langle T \rangle" /> である。<InlineMath math="x \in G" /> について <InlineMath math="x(gsg^{-1})x^{-1} = (xg)s(xg)^{-1} \in T" /> なので、<InlineMath math="T" /> は共役で閉じている。Proposition 2.4-3 より <InlineMath math="\langle T \rangle" /> の元は <InlineMath math="t_1^{\varepsilon_1} \cdots t_k^{\varepsilon_k}" />（<InlineMath math="t_i \in T" />、<InlineMath math="\varepsilon_i = \pm 1" />）と書け、</p>
                <BlockMath math="x\,t_1^{\varepsilon_1} \cdots t_k^{\varepsilon_k}\,x^{-1} = (xt_1x^{-1})^{\varepsilon_1} \cdots (xt_kx^{-1})^{\varepsilon_k}" />
                <p className="mt-2">である（隣り合う <InlineMath math="x^{-1}x" /> が打ち消し合い、<InlineMath math="(xtx^{-1})^{-1} = xt^{-1}x^{-1}" />）。右辺も同じ形の元なので <InlineMath math="\langle T \rangle" /> に属し、Proposition 4.1-1 (4) より <InlineMath math="\langle T \rangle \trianglelefteq G" /> である。<InlineMath math="g = e" /> とすれば <InlineMath math="S \subset T \subset \langle T \rangle" /> である。</p>
                <p className="mt-2"><InlineMath math="N" /> が <InlineMath math="S" /> を含む正規部分群なら、Proposition 4.1-1 (4) より <InlineMath math="T \subset N" /> であり、<InlineMath math="\langle T \rangle" /> の最小性（Definition 2.4-1）より <InlineMath math="\langle T \rangle \subset N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この最小性を使うと、単純性を一つ一つの元の正規閉包で判定できます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (正規閉包による単純性の判定)">
                <p>単位元だけからなる群でない群 <InlineMath math="G" /> について、次の 2 条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="G" /> は単純群である。</p>
                <p className="mt-2">(2) 単位元以外のすべての元 <InlineMath math="a" /> について <InlineMath math="\langle\langle a \rangle\rangle = G" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="a \neq e" /> とする。Proposition 4.3-1 より <InlineMath math="\langle\langle a \rangle\rangle" /> は <InlineMath math="a" /> を含む正規部分群であり、<InlineMath math="\{e\}" /> ではない。<InlineMath math="G" /> は単純なので <InlineMath math="\langle\langle a \rangle\rangle = G" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="N \trianglelefteq G" />、<InlineMath math="N \neq \{e\}" /> とし、<InlineMath math="a \in N" />、<InlineMath math="a \neq e" /> をとる。Proposition 4.3-1 より <InlineMath math="G = \langle\langle a \rangle\rangle \subset N" /> なので <InlineMath math="N = G" /> である。よって <InlineMath math="G" /> の正規部分群は <InlineMath math="\{e\}" /> と <InlineMath math="G" /> だけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この判定法を <InlineMath math="S_3" /> に当てはめます。
            </p>

            <ContentBox type="example" title={<span>Example 4.3-4 (<InlineMath math="S_3" /> の単純性の判定)</span>}>
                <p>Example 4.3-3 (2) より <InlineMath math="\langle\langle (1\,2\,3) \rangle\rangle = \langle (1\,2\,3) \rangle \neq S_3" /> なので、Proposition 4.3-2 より <InlineMath math="S_3" /> は単純群でない。一方、互換 <InlineMath math="(1\,2)" /> については <InlineMath math="\langle\langle (1\,2) \rangle\rangle = S_3" /> である。単純でないことを示すには、正規閉包が全体にならない元を一つ見つければよい。§7.2 で <InlineMath math="A_n" />（<InlineMath math="n \geq 5" />）の単純性を証明するときには、逆向きの (2) <InlineMath math="\Rightarrow" /> (1) の考え方を使う。</p>

            </ContentBox>

            <p>
                アーベル単純群は素数位数の巡回群だけでしたが、非可換単純群には豊かな世界が広がっています。
            </p>

            <ContentBox type="remark" title="非可換単純群と有限単純群の分類">
                <p>もっとも小さい非可換単純群は、位数 <InlineMath math="60" /> の交代群 <InlineMath math="A_5" /> です（§7.2 で <InlineMath math="A_n" />（<InlineMath math="n \geq 5" />）の単純性を証明します）。有限単純群は、素数位数の巡回群、交代群 <InlineMath math="A_n" />（<InlineMath math="n \geq 5" />）、行列群から作られるリー型の群の系列と、どの系列にも属さない 26 個の散在型単純群に分類されることが知られています。この分類定理は 20 世紀後半に多くの数学者の共同作業で完成した、数学史上もっとも長い証明の一つです。単純群を「素数」にたとえると、有限群を単純群に分解する理論（ジョルダン＝ヘルダーの定理）はより進んだ群論で扱います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「単純群」を学びました。大切な点を次に整理します。続く §4.4 では「可解群」に進みます。
            </p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規部分群が <InlineMath math="\{e\}" /> と自身だけの群（<InlineMath math="\neq \{e\}" />）を単純群という。</li>
                    <li>アーベル群が単純群であるのは、位数が素数のときに限る。<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> が単純なのは <InlineMath math="n" /> が素数のときである。</li>
                    <li>正規閉包 <InlineMath math="\langle\langle S \rangle\rangle" /> は <InlineMath math="S" /> を含む最小の正規部分群である。</li>
                    <li>群が単純であることは、単位元以外のすべての元の正規閉包が全体になることと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
