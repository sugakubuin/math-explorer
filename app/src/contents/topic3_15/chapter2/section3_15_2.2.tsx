import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FormulasAndQuantifiers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">項は対象を指す表現でした。本節では、対象についての主張を表す論理式を定義します。「すべての」「ある」を表す量化子が、述語論理の表現力の源です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原子論理式と論理式</h2>
            <p className="leading-relaxed">最も単純な主張は、2つの対象が等しいこと、あるいはいくつかの対象がある関係にあることです。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (原子論理式)">
                <p>次の形の記号列を <InlineMath math="\mathcal{L}" /> の<b>原子論理式（atomic formula）</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="t_1 = t_2" />（<InlineMath math="t_1, t_2" /> は項）</li>
                    <li><InlineMath math="R(t_1, \dots, t_n)" />（<InlineMath math="R" /> は <InlineMath math="n" /> 項述語記号、<InlineMath math="t_i" /> は項）</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (原子論理式)">
                <p>順序環の言語で <InlineMath math="x + 1 = y" /> や <InlineMath math="x \cdot x < 1 + 1" /> は原子論理式である。2項述語記号 <InlineMath math="<" /> は <InlineMath math="<(t_1, t_2)" /> の代わりに <InlineMath math="t_1 < t_2" /> と書く。集合論の言語では、原子論理式は <InlineMath math="x \in y" /> と <InlineMath math="x = y" /> の2種類だけである。</p>
            </ContentBox>
            <p className="leading-relaxed">原子論理式を結合子と量化子で組み合わせて、一般の論理式を作ります。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (論理式)">
                <p><InlineMath math="\mathcal{L}" /> の<b>論理式（formula）</b>とは、次の規則を有限回適用して得られる記号列である。</p>
                <p>(i) 原子論理式は論理式である。</p>
                <p>(ii) <InlineMath math="\varphi, \psi" /> が論理式ならば、<InlineMath math="\neg\varphi" /> と <InlineMath math="(\varphi \to \psi)" /> は論理式である。</p>
                <p>(iii) <InlineMath math="\varphi" /> が論理式で <InlineMath math="x" /> が変数ならば、<InlineMath math="\forall x\, \varphi" /> は論理式である。</p>
                <p>他の記号は、次の略記とする。</p>
                <BlockMath math="\begin{aligned} \varphi \lor \psi &:= \neg\varphi \to \psi, \\ \varphi \land \psi &:= \neg(\varphi \to \neg\psi), \\ \varphi \leftrightarrow \psi &:= (\varphi \to \psi) \land (\psi \to \varphi), \\ \exists x\, \varphi &:= \neg\forall x\, \neg\varphi \end{aligned}" />
                <p><InlineMath math="\exists" /> を<b>存在量化子（existential quantifier）</b>という。また <InlineMath math="\neg(t_1 = t_2)" /> を <InlineMath math="t_1 \neq t_2" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (数学の主張の記号化)">
                <p>順序の言語で「任意の2元の間に第3の元がある」（稠密性）は、次の論理式で表される。</p>
                <BlockMath math="\begin{aligned} \forall x\, \forall y\, \bigl(& x < y \\ &\to \exists z\, (x < z \land z < y)\bigr) \end{aligned}" />
                <p>群の言語で「どの元にも逆元がある」は <InlineMath math="\forall x\, \exists y\, (x \cdot y = e \land y \cdot x = e)" /> と書ける。</p>
            </ContentBox>
            <p className="leading-relaxed">論理式も一通りに読めるので（証明は Lemma 1.1-1 と同様です）、構造的帰納法と再帰的定義が使えます。以下では、<InlineMath math="\neg, \to, \forall" /> の3つの場合だけを調べれば、すべての論理式について主張が示せます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (論理式の個数)">
                <p><InlineMath math="\mathcal{L}" /> が可算な言語ならば、<InlineMath math="\mathcal{L}" /> の論理式全体は可算無限集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>論理式は、可算個の記号からなる有限列なので、高々可算個である。<InlineMath math="v_n = v_n" />（<InlineMath math="n = 0, 1, \dots" />）はすべて異なる論理式なので、無限個ある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">量化子を含む論理式の意味は、量化子の並ぶ順序に強く依存します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量化子の順序と記法</h2>
            <p className="leading-relaxed">同じ記号を使っていても、<InlineMath math="\forall x \exists y" /> と <InlineMath math="\exists y \forall x" /> ではまったく違う主張になります。</p>

            <ContentBox type="example" title="Example 2.2-3 (量化子の順序)">
                <p>自然数の通常の大小関係で考える。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\forall x\, \exists y\, (x < y)" /> は「どの数にも、それより大きい数がある」を意味し、正しい。</li>
                    <li><InlineMath math="\exists y\, \forall x\, (x < y)" /> は「すべての数より大きい数がある」を意味し、誤りである。</li>
                </ul>
                <p>前者では <InlineMath math="y" /> を <InlineMath math="x" /> に応じて選べるが、後者では先に <InlineMath math="y" /> を一つ固定しなければならない。</p>
            </ContentBox>
            <p className="leading-relaxed">実際の数学では「<InlineMath math="\varepsilon > 0" /> を満たすすべての <InlineMath math="\varepsilon" /> に対して」のように、範囲を限った量化をよく使います。これは次の略記で表せます。</p>
            <BlockMath math="\begin{aligned} \forall x \in A\, \varphi &:= \forall x\, (x \in A \to \varphi), \\ \exists x \in A\, \varphi &:= \exists x\, (x \in A \land \varphi) \end{aligned}" />
            <p className="leading-relaxed">全称には含意を、存在には連言を使うことに注意してください。</p>

            <ContentBox type="example" title="Example 2.2-4 (連続性の記号化)">
                <p>順序体の言語に1項関数記号 <InlineMath math="f" /> を加えると、「<InlineMath math="f" /> が点 <InlineMath math="a" /> で連続である」は次の形に書ける。</p>
                <BlockMath math="\begin{aligned} \forall \varepsilon > 0\, & \exists \delta > 0\, \forall x\, \\ &\bigl(|x - a| < \delta \\ &\quad \to |f(x) - f(a)| < \varepsilon\bigr) \end{aligned}" />
                <p>ここで <InlineMath math="|x - a| < \delta" /> は、<InlineMath math="-\delta < x - a \land x - a < \delta" /> の略記である。</p>
            </ContentBox>
            <p className="leading-relaxed">一様連続性は、<InlineMath math="\exists \delta" /> と点に関する量化の順序を入れ替えて得られます。順序の違いが数学的な概念の違いになる、典型的な例です。</p>

            <ContentBox type="remark" title="量化子の記号の由来">
                <p><InlineMath math="\forall" /> は「すべて（All）」の A を、<InlineMath math="\exists" /> は「存在する（Exists）」の E を裏返した記号です。述語と量化子による論理の体系は、1879年にフレーゲが『概念記法』で初めて組織的に与えました。現在の記号の多くは、ペアノやゲンツェンらを経て定着したものです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原子論理式は、項の等式と述語記号の適用である。</li>
                    <li>論理式は、原子論理式から <InlineMath math="\neg, \to, \forall" /> で帰納的に作り、他の記号は略記とする。</li>
                    <li>量化子の順序を入れ替えると、一般に意味が変わる。</li>
                    <li>範囲を限った量化は、全称では含意、存在では連言で表す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
