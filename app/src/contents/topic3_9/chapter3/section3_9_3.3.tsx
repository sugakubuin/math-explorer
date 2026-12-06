import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ZornsLemmaAndMaximalIdeals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}" /> のように具体的な環では極大イデアルを書き下せますが、一般の環で極大イデアルが存在するかどうかは自明ではありません。イデアルを順に大きくしていく操作が終わる保証がないからです。この節では、選択公理と同値なツォルンの補題を用いて、零環でない環には必ず極大イデアルが存在することを証明します。応用として局所環を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ツォルンの補題</h2>

            <p className="leading-relaxed">
                ツォルンの補題を述べるための順序の用語を復習します（2-4 素朴集合論 の Definition 6.2-1）。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (鎖・上界・極大元・帰納的順序集合)">
                <p><InlineMath math="(\Sigma, \leq)" /> を半順序集合とする。</p>
                <p className="mt-2">(1) 部分集合 <InlineMath math="C \subset \Sigma" /> の任意の 2 元が比較可能であるとき、<InlineMath math="C" /> を<b>鎖</b>（chain、全順序部分集合）という。</p>
                <p className="mt-2">(2) <InlineMath math="u \in \Sigma" /> がすべての <InlineMath math="c \in C" /> について</p>
                <BlockMath math="c \leq u" />
                <p>を満たすとき、<InlineMath math="u" /> を <InlineMath math="C" /> の<b>上界</b>（upper bound）という。</p>
                <p className="mt-2">(3) <InlineMath math="m \leq x" /> となる <InlineMath math="x \in \Sigma" /> が <InlineMath math="x = m" /> に限るとき、<InlineMath math="m" /> を <InlineMath math="\Sigma" /> の<b>極大元</b>（maximal element）という。</p>
                <p className="mt-2">(4) <InlineMath math="\Sigma" /> が空でなく、その任意の鎖が上界をもつとき、<InlineMath math="\Sigma" /> を<b>帰納的順序集合</b>（inductive ordered set）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (鎖と極大元)">
                <p><InlineMath math="\{1, 2, 3\}" /> の部分集合のうち <InlineMath math="\{1, 2, 3\}" /> 自身を除いたもの全体を、包含関係で順序づける。<InlineMath math="\emptyset \subset \{1\} \subset \{1, 2\}" /> は鎖である。<InlineMath math="\{1, 2\}" />、<InlineMath math="\{1, 3\}" />、<InlineMath math="\{2, 3\}" /> はいずれも極大元であり、極大元は一意とは限らない（最大元とは異なる）。</p>
                <p className="mt-2">一方、自然数全体 <InlineMath math="\mathbb{N}" /> は通常の順序で全体が鎖であるが上界をもたないので、帰納的順序集合ではなく、極大元もない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ツォルンの補題は 2-4 素朴集合論で選択公理から証明されています。ここでは主張を再掲します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (ツォルンの補題)">
                <p>帰納的順序集合は極大元をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2-4 素朴集合論 の Theorem 6.2-1 で、選択公理から証明した。逆にツォルンの補題から選択公理が導かれ、両者は同値である（2-4 素朴集合論 の Theorem 6.4-1）。本コースでは選択公理を仮定し、ツォルンの補題を自由に用いる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有限の場合には、ツォルンの補題は必要ありません。
            </p>

            <ContentBox type="example" title="Example 3.3-2 (有限の場合)">
                <p><InlineMath math="\Sigma" /> が空でない有限半順序集合なら、<InlineMath math="x_1 \in \Sigma" /> から始めて、<InlineMath math="x_1 < x_2 < \cdots" /> と真に大きい元を選べる限り選ぶ。元は有限個なのでこの操作は止まり、最後の元が極大元である。無限集合ではこの操作が終わらない可能性があり、無限回の選択をまとめて行うために選択公理が必要になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極大イデアルの存在</h2>

            <p className="leading-relaxed">
                真のイデアル全体を包含関係で順序づけ、ツォルンの補題を適用します。鍵は、真のイデアルであることが「<InlineMath math="1" /> を含まない」という 1 つの元についての条件で表せることです。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (クルルの定理)">
                <p>可換環 <InlineMath math="R" /> の任意の真のイデアル <InlineMath math="I" /> について、<InlineMath math="I \subset M" /> となる極大イデアル <InlineMath math="M" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Sigma" /> を <InlineMath math="I" /> を含む真のイデアル全体とし、包含関係で順序づける。<InlineMath math="I \in \Sigma" /> なので <InlineMath math="\Sigma" /> は空でない。</p>
                <p className="mt-2"><InlineMath math="C \subset \Sigma" /> を空でない鎖とし、<InlineMath math="\displaystyle U = \bigcup_{J \in C} J" /> とおく。<InlineMath math="a, b \in U" /> なら <InlineMath math="a \in J_1" />、<InlineMath math="b \in J_2" />（<InlineMath math="J_1, J_2 \in C" />）とでき、<InlineMath math="C" /> は鎖なので、たとえば <InlineMath math="J_1 \subset J_2" /> である。すると <InlineMath math="a - b \in J_2 \subset U" /> であり、<InlineMath math="ra \in J_1 \subset U" /> である。よって <InlineMath math="U" /> はイデアルである。各 <InlineMath math="J \in C" /> は <InlineMath math="1" /> を含まないので <InlineMath math="1 \notin U" />、すなわち <InlineMath math="U" /> は真のイデアルであり、<InlineMath math="I \subset U" /> である。よって <InlineMath math="U \in \Sigma" /> は <InlineMath math="C" /> の上界である。空の鎖は <InlineMath math="I" /> を上界にもつ。</p>
                <p className="mt-2">したがって <InlineMath math="\Sigma" /> は帰納的順序集合であり、ツォルンの補題（Theorem 3.3-1）より極大元 <InlineMath math="M" /> をもつ。<InlineMath math="M \subset J \subsetneq R" /> となるイデアル <InlineMath math="J" /> は <InlineMath math="\Sigma" /> に属するので <InlineMath math="J = M" /> であり、<InlineMath math="M" /> は極大イデアルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理を零イデアルと主イデアルに適用すると、次の系が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (極大イデアルの存在)">
                <p>(1) 零環でない可換環は極大イデアルをもつ。</p>
                <p className="mt-2">(2) 可換環 <InlineMath math="R" /> の元 <InlineMath math="a" /> が単元でなければ、<InlineMath math="a" /> を含む極大イデアルが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="1 \neq 0" /> なので <InlineMath math="(0)" /> は真のイデアルであり、Theorem 3.3-2 を適用すればよい。</p>
                <p className="mt-2">(2) <InlineMath math="a" /> が単元でなければ <InlineMath math="1 \notin (a)" /> なので、<InlineMath math="(a)" /> は真のイデアルである（<InlineMath math="1 = ab" /> なら <InlineMath math="a" /> は単元）。Theorem 3.3-2 を <InlineMath math="(a)" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な環では、極大イデアルを実際に見つけることができます。
            </p>

            <ContentBox type="example" title="Example 3.3-3 (極大イデアルへの拡大)">
                <p><InlineMath math="\mathbb{Z}" /> で <InlineMath math="(6)" /> を含む極大イデアルは <InlineMath math="(2)" /> と <InlineMath math="(3)" /> である。<InlineMath math="\mathbb{Z}[x]" /> で素イデアル <InlineMath math="(x)" /> は極大でないが、<InlineMath math="(x) \subset (2, x)" /> であり、<InlineMath math="(2, x)" /> は極大である（Example 3.2-2）。同様に <InlineMath math="(x) \subset (p, x)" />（<InlineMath math="p" /> は素数）も極大イデアルであり、<InlineMath math="I" /> を含む極大イデアルは一意とは限らない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                極大イデアルがただ 1 つしかない環は、特別な名前をもっています。
            </p>

            <ContentBox type="definition" title="Definition 3.3-2 (局所環)">
                <p>極大イデアルをただ 1 つだけもつ可換環を<b>局所環</b>（local ring）という。極大イデアル <InlineMath math="\mathfrak{m}" /> をもつ局所環 <InlineMath math="R" /> を <InlineMath math="(R, \mathfrak{m})" /> と書き、体 <InlineMath math="R/\mathfrak{m}" /> を<b>剰余体</b>（residue field）という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.3-4 (<InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> は局所環)</span>}>
                <p><InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> の極大イデアルは、<InlineMath math="8\mathbb{Z}" /> を含む <InlineMath math="\mathbb{Z}" /> の極大イデアル <InlineMath math="p\mathbb{Z}" />（<InlineMath math="p \mid 8" />）に対応するので（対応定理と第三同型定理）、<InlineMath math="(\bar{2})" /> だけである。よって <InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> は局所環で、剰余体は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> である。一方 <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> は極大イデアル <InlineMath math="(\bar{2})" />、<InlineMath math="(\bar{3})" /> をもつので局所環でない。体は極大イデアル <InlineMath math="(0)" /> だけをもつ局所環である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                局所環は、単元でない元の集合によって特徴づけられます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (局所環の特徴づけ)">
                <p>零環でない可換環 <InlineMath math="R" /> について、<InlineMath math="R" /> が局所環であることと、<InlineMath math="R" /> の単元でない元全体 <InlineMath math="R \setminus R^\times" /> がイデアルであることは同値である。このとき <InlineMath math="R \setminus R^\times" /> がただ 1 つの極大イデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>真のイデアルは単元を含まないので（Proposition 2.1-2）、どの極大イデアル <InlineMath math="M" /> も <InlineMath math="M \subset R \setminus R^\times" /> を満たす。また Corollary 3.3-1 (2) より、単元でない元はいずれかの極大イデアルに含まれるので、<InlineMath math="R \setminus R^\times" /> は極大イデアル全体の和集合である。</p>
                <p className="mt-2"><InlineMath math="R" /> が局所環で極大イデアルが <InlineMath math="\mathfrak{m}" /> だけなら、<InlineMath math="R \setminus R^\times = \mathfrak{m}" /> はイデアルである。逆に <InlineMath math="N = R \setminus R^\times" /> がイデアルなら、<InlineMath math="1 \notin N" /> より真のイデアルであり、任意の極大イデアル <InlineMath math="M" /> は <InlineMath math="M \subset N" /> を満たすので、極大性より <InlineMath math="M = N" /> である。よって極大イデアルは <InlineMath math="N" /> だけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ツォルンの補題の使用について補足します。
            </p>

            <ContentBox type="remark" title="ツォルンの補題を避けられる場合">
                <p>クルルの定理は一般には選択公理なしでは証明できません。しかし、イデアルの昇鎖が必ず止まる環（ネーター環、第 9 章）では、真のイデアルの集合に極大元が存在することがツォルンの補題なしで分かります。<InlineMath math="\mathbb{Z}" />、<InlineMath math="F[x]" />、<InlineMath math="\mathbb{Z}[x]" /> などはネーター環なので、具体的な計算で選択公理が問題になることはほとんどありません。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ツォルンの補題：任意の鎖が上界をもつ空でない半順序集合は極大元をもつ。</li>
                    <li>クルルの定理：真のイデアルは極大イデアルに含まれる。証明は鎖の和集合が <InlineMath math="1" /> を含まないことによる。</li>
                    <li>零環でない環は極大イデアルをもち、単元でない元は極大イデアルに含まれる。</li>
                    <li>極大イデアルがただ 1 つの環を局所環といい、単元でない元全体がイデアルをなすことと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
