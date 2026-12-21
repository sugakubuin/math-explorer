import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function RealClosedFieldsAndQE() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでは、連立方程式の解を、複素数や代数閉体で考えてきました。しかし、実数の世界では、不等式が現れ、「すべての実数 <InlineMath math="x" /> について〜」「ある実数 <InlineMath math="y" /> が存在して〜」のような、量化子（すべて、ある）を含む問題が自然に現れます。実数の多項式の等式と不等式だけで書ける命題は、量化子を取り除いて、等式と不等式だけで書き直せます。この事実を、タルスキ＝ザイデンベルクの定理といいます。</p>

            <p className="leading-relaxed">この節では、実閉体での量化子消去の主張を述べます。一般の定理の証明は長いので概略にとどめ、二次方程式の場合は完全に示します。最後に、量化子消去から、実閉体の理論が決定可能であることを導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順序体と実閉体</h2>

            <p className="leading-relaxed">この節で使う順序体と実閉体は、4-11 体論II の §6.1 と §6.2 で扱いました。ここでは、使う事実だけを確認します。順序体は、和と積が大小関係と両立する全順序体です。有理数体 <InlineMath math="\mathbb{Q}" /> と実数体 <InlineMath math="\mathbb{R}" /> は順序体で、順序体では、すべての元の平方は 0 以上になり、標数は 0 です。したがって、複素数体や有限体は、どのように順序を入れても順序体になりません。</p>

            <p className="leading-relaxed">実閉体は、4-11 体論II の Theorem 6.2-1 により、次の条件を満たす順序体として特徴づけられます。正の元が平方根を持ち、奇数次の多項式が根を持ちます。<InlineMath math="\mathbb{R}" /> は実閉体ですが、<InlineMath math="\mathbb{Q}" /> は、<InlineMath math="2 > 0" /> が平方根を持たないので、実閉体ではありません。さらに、4-11 体論II の Corollary 6.2-1 により、実閉体の順序はただ 1 つで、正の元は、0 でない平方の全体です。つまり、実閉体 <InlineMath math="R" /> では、<InlineMath math="a \in R" /> が平方であることと、<InlineMath math="a \ge 0" /> であることが同値です。この節では、この事実を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量化子消去</h2>

            <p className="leading-relaxed">多項式の等式と不等式から、論理記号と量化子で作られる式を、1 階の論理式といいます。量化子を含まない式で定義される集合が、半代数的集合です。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (1 階の論理式と半代数的集合)">
                <p>実閉体 <InlineMath math="R" /> 上で、<InlineMath math="R" /> の元を係数とする多項式 <InlineMath math="p" /> について、<InlineMath math="p = 0" /> と <InlineMath math="p > 0" /> を<b>原子論理式</b>という。原子論理式から、論理記号 <InlineMath math="\land" />（かつ）、<InlineMath math="\lor" />（または）、<InlineMath math="\lnot" />（でない）と、量化子 <InlineMath math="\exists" />（ある）、<InlineMath math="\forall" />（すべての）を使って作られる式を、<b>1 階の論理式（first-order formula）</b>という。量化子を含まない論理式で定義される <InlineMath math="R^n" /> の部分集合を、<b>半代数的集合（semialgebraic set）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (単位円の射影)">
                <p>単位円を <InlineMath math="x" /> 軸へ射影した集合は、量化子を含む論理式 <InlineMath math="\exists y\,(x^2 + y^2 = 1)" /> で書ける。<InlineMath math="x^2 + y^2 = 1" /> を満たす実数 <InlineMath math="y" /> があることは、<InlineMath math="1 - x^2 \ge 0" /> と同値なので、この集合は、量化子を含まない式 <InlineMath math="\lnot (x^2 - 1 > 0)" />、すなわち <InlineMath math="-1 \le x \le 1" /> で書ける。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 6.1-1 のような量化子の消去は、いつでもできます。これが、タルスキ＝ザイデンベルクの定理です。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (タルスキ＝ザイデンベルクの定理)">
                <p>実閉体 <InlineMath math="R" /> 上の 1 階の論理式 <InlineMath math="\varphi(x_1, \ldots, x_n)" /> に対し、量化子を含まない論理式 <InlineMath math="\psi(x_1, \ldots, x_n)" /> で、すべての <InlineMath math="(a_1, \ldots, a_n) \in R^n" /> について、<InlineMath math="\varphi(a)" /> と <InlineMath math="\psi(a)" /> が同値であるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）量化子を 1 つずつ消す。<InlineMath math="\forall = \lnot \exists \lnot" /> と書き換えれば、最も内側の <InlineMath math="\exists y\,\theta(x, y)" /> を消せばよい（<InlineMath math="\theta" /> は量化子を含まない）。<InlineMath math="\theta" /> を、選言標準形に直し、各選言項について、<InlineMath math="p_i(x, y) = 0" /> と <InlineMath math="q_j(x, y) > 0" /> の連言を調べればよい。</p>
                <p className="mt-2">パラメータ <InlineMath math="x" /> を固定すると、これらは <InlineMath math="y" /> の 1 変数多項式で、連言を満たす実数 <InlineMath math="y" /> が存在するかどうかは、これらの多項式の実根の個数と、根の位置の順序で決まる。1 変数多項式の実根の個数は、スツルム列（多項式とその導関数から、ユークリッドの互除法で作る列）の符号の変化で数えられる。スツルム列の各項の係数は、<InlineMath math="x" /> の多項式で、その符号（正、負、零）の場合分けごとに、「ある <InlineMath math="y" /> が存在する」ことが、<InlineMath math="x" /> の多項式の符号条件になる。この場合分けをすべて集めると、量化子を含まない論理式 <InlineMath math="\psi" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一般の場合は複雑ですが、二次方程式の場合は、場合分けと平方完成で、量化子が直接消せます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (二次方程式の量化子消去)">
                <p>実閉体 <InlineMath math="R" /> で、<InlineMath math="\exists x\,(a x^2 + b x + c = 0)" /> は、次の量化子を含まない式と同値である。</p>
                <BlockMath math="\bigl( a \ne 0 \land b^2 - 4ac \ge 0 \bigr) \ \lor\ \bigl( a = 0 \land b \ne 0 \bigr) \ \lor\ \bigl( a = 0 \land b = 0 \land c = 0 \bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \ne 0" /> のとき、平方完成で、<InlineMath math="a x^2 + b x + c = a \bigl( (x + b/2a)^2 - (b^2 - 4ac)/4a^2 \bigr)" /> である。これが根を持つことは、<InlineMath math="(b^2 - 4ac)/4a^2" /> が、ある元の平方であることと同値である。実閉体では、平方であることは <InlineMath math="0" /> 以上であることと同値（4-11 体論II の Corollary 6.2-1）なので、<InlineMath math="b^2 - 4ac \ge 0" /> と同値である。</p>
                <p className="mt-2"><InlineMath math="a = 0" /> のとき、方程式は <InlineMath math="b x + c = 0" /> で、<InlineMath math="b \ne 0" /> なら根 <InlineMath math="x = -c/b" /> を持ち、<InlineMath math="b = 0" /> なら、<InlineMath math="c = 0" /> のときだけ根を持つ（すべての <InlineMath math="x" /> が根）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">パラメータが付いた具体例で、量化子消去を実行してみます。</p>

            <ContentBox type="example" title="Example 6.1-2 (係数付きの量化子消去)">
                <p><InlineMath math="\exists y\,(x^2 + y^2 = 1 \land y > 1/2)" /> を、量化子を含まない式に直す。<InlineMath math="y > 1/2" /> から <InlineMath math="y > 0" /> で、<InlineMath math="y^2 = 1 - x^2" /> を満たす正の <InlineMath math="y" /> は、<InlineMath math="1 - x^2 > 0" /> のとき、<InlineMath math="y = \sqrt{1 - x^2}" /> である。この <InlineMath math="y" /> が <InlineMath math="1/2" /> より大きいことは、<InlineMath math="1 - x^2 > 1/4" /> と同値で、すなわち <InlineMath math="x^2 < 3/4" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="\exists y\,(x^2 + y^2 = 1 \land y > 1/2) \iff x^2 < \frac{3}{4}" />
            </ContentBox>

            <p className="leading-relaxed">この例の様子を、図で確かめます。</p>

            <Figure label="Figure 6.1-1" caption={<>単位円 <InlineMath math="x^2 + y^2 = 1" /> のうち <InlineMath math="y > 1/2" /> の部分（太い弧）を <InlineMath math="x" /> 軸に射影すると、区間 <InlineMath math="-\sqrt{3}/2 < x < \sqrt{3}/2" />、すなわち <InlineMath math="x^2 < 3/4" /> になる（Example 6.1-2）。</>}>
                <Fig6_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">決定問題への応用</h2>

            <p className="leading-relaxed">量化子が消せるということは、「すべての」「ある」を含む主張を、機械的に判定できる、ということです。これを、決定可能性といいます。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (決定可能性と射影)">
                <p>実閉体の初等理論は決定可能である。すなわち、<InlineMath math="R" /> 上の、自由変数を持たない 1 階の論理式（閉じた式）の真偽は、有限回の計算で判定できる。また、半代数的集合の射影は、半代数的集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉じた式 <InlineMath math="\varphi" /> に Theorem 6.1-1 を適用すると、量化子を含まず、自由変数も持たない式 <InlineMath math="\psi" /> が得られる。<InlineMath math="\psi" /> は、整数の定数を係数とする多項式の、定数どうしの等式と不等式の、論理結合なので、四則演算で、真偽が計算できる。</p>
                <p className="mt-2">射影：<InlineMath math="S \subset R^{n+1}" /> が量化子を含まない式 <InlineMath math="\theta" /> で定義されるとき、射影 <InlineMath math="\{x : \exists y\, \theta(x, y)\}" /> は、Theorem 6.1-1 により、量化子を含まない式で定義される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">もう 1 つ、「すべての」を含む例を見ます。パラメータ付きの多項式が、つねに 0 以上になる条件を求める問題です。</p>

            <ContentBox type="example" title="Example 6.1-3 (つねに 0 以上になる条件)">
                <p><InlineMath math="\forall x\,(x^4 - 4x^2 + c \ge 0)" /> は、<InlineMath math="c \ge 4" /> と同値である。実際、<InlineMath math="x^4 - 4x^2 + c = (x^2 - 2)^2 + (c - 4)" /> で、<InlineMath math="c \ge 4" /> なら、すべての <InlineMath math="x" /> で 0 以上である。<InlineMath math="c < 4" /> なら、<InlineMath math="x = \sqrt{2}" /> で値が <InlineMath math="c - 4 < 0" /> になり、成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">量化子消去の実際の計算についての注意を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (計算量と円筒代数分解)">
                <p>Theorem 6.1-1 の証明は、場合分けの数が、量化子の個数に対して爆発的に増えるので、そのまま実装すると、とても遅くなります。実際に使われる標準的な方法は、次の節で調べる円筒代数分解です。それでも、変数の個数に対して、計算量が二重指数的に増えることは避けられず、量化子消去は、変数が数個の問題に、使える範囲が限られます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実閉体は、正の元の平方根と、奇数次の多項式の根を持つ順序体で、その順序はただ 1 つである。平方であることと 0 以上であることは同値である（体論II）。</li>
                    <li>タルスキ＝ザイデンベルクの定理：実閉体上の 1 階の論理式は、量化子を含まない式と同値である。</li>
                    <li>実閉体の初等理論は決定可能で、半代数的集合の射影は半代数的集合である。</li>
                    <li>量化子消去の標準的な実現方法は円筒代数分解で、計算量は変数の個数について二重指数的である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
