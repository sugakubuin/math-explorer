import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PropositionsAndConnectives() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">数理論理学は、数学の「文」と「証明」そのものを数学の対象として調べる分野です。出発点として、文の内部構造には立ち入らず、「かつ」「または」「ならば」などでの組み合わせ方だけに注目する命題論理を扱います。本節では、論理式という記号列を厳密に定め、その真偽の決まり方を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">命題変数と論理式</h2>
            <p className="leading-relaxed">「雨が降る」「<InlineMath math="n" /> は偶数である」のように、真か偽かが定まる主張を<b>命題（proposition）</b>と呼びます。命題の中身を忘れて組み合わせ方だけを調べるために、命題を表す記号と、結合を表す記号を用意します。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (命題変数と論理結合子)">
                <p>可算無限個の記号 <InlineMath math="p_0, p_1, p_2, \dots" /> を<b>命題変数（propositional variable）</b>と呼ぶ。以下では <InlineMath math="p, q, r" /> などとも書く。</p>
                <p>命題を組み合わせる次の記号を<b>論理結合子（logical connective）</b>と呼ぶ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><b>否定（negation）</b> <InlineMath math="\neg" /></li>
                    <li><b>連言（conjunction、論理積）</b> <InlineMath math="\land" /></li>
                    <li><b>選言（disjunction、論理和）</b> <InlineMath math="\lor" /></li>
                    <li><b>含意（implication、条件法）</b> <InlineMath math="\to" /></li>
                    <li><b>同値（biconditional、双条件法）</b> <InlineMath math="\leftrightarrow" /></li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (日常の文の記号化)">
                <p><InlineMath math="p" /> を「雨が降る」、<InlineMath math="q" /> を「試合は中止になる」とする。このとき「雨が降れば試合は中止になる」は <InlineMath math="p \to q" />、「雨が降らないか、試合は中止になる」は <InlineMath math="\neg p \lor q" /> と表される。</p>
            </ContentBox>
            <p className="leading-relaxed">記号を並べただけでは意味のない列もできてしまいます。そこで、正しく組み立てられた記号列を帰納的に定めます。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (論理式)">
                <p>次の規則を有限回適用して得られる記号列を、命題論理の<b>論理式（formula、整式、well-formed formula、wff）</b>と呼ぶ。</p>
                <p>(i) 命題変数は論理式である。</p>
                <p>(ii) <InlineMath math="\varphi" /> が論理式ならば、<InlineMath math="\neg \varphi" /> は論理式である。</p>
                <p>(iii) <InlineMath math="\varphi, \psi" /> が論理式ならば、<InlineMath math="(\varphi \land \psi)" />、<InlineMath math="(\varphi \lor \psi)" />、<InlineMath math="(\varphi \to \psi)" />、<InlineMath math="(\varphi \leftrightarrow \psi)" /> は論理式である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (論理式とそうでない列)">
                <p><InlineMath math="(p \to (q \lor \neg r))" /> は、<InlineMath math="q \lor \neg r" /> の部分を先に作り、次に <InlineMath math="p" /> と含意で結ぶことで得られる論理式である。一方、<InlineMath math="p\, q" /> や <InlineMath math="(\land p)" /> は、どの規則からも作れないので論理式ではない。</p>
                <p>なお、最も外側の括弧は省略してよい。また結合の強さを <InlineMath math="\neg" />、<InlineMath math="\land" /> と <InlineMath math="\lor" />、<InlineMath math="\to" /> と <InlineMath math="\leftrightarrow" /> の順と定め、<InlineMath math="\neg p \land q \to r" /> を <InlineMath math="((\neg p \land q) \to r)" /> の略記とする。</p>
            </ContentBox>
            <p className="leading-relaxed">論理式の定義が帰納的であることから、論理式全体についての性質は、組み立ての順に沿って証明できます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (構造的帰納法)">
                <p>論理式についての性質 <InlineMath math="P" /> が次を満たすとする。</p>
                <p>(1) すべての命題変数が <InlineMath math="P" /> をもつ。</p>
                <p>(2) <InlineMath math="\varphi" /> が <InlineMath math="P" /> をもてば <InlineMath math="\neg\varphi" /> も <InlineMath math="P" /> をもつ。</p>
                <p>(3) <InlineMath math="\varphi, \psi" /> が <InlineMath math="P" /> をもてば、4種類の二項結合子で結んだ論理式も <InlineMath math="P" /> をもつ。</p>
                <p>このとき、すべての論理式が <InlineMath math="P" /> をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" /> をもたない論理式があると仮定する。そのうち、規則の適用回数が最小のもの <InlineMath math="\chi" /> をとる。<InlineMath math="\chi" /> は命題変数ではない。(1) に反するからである。</p>
                <p>したがって <InlineMath math="\chi" /> は、より少ない適用回数で作られた論理式から (ii) または (iii) で得られる。最小性により、それらは <InlineMath math="P" /> をもつ。すると (2) または (3) により <InlineMath math="\chi" /> も <InlineMath math="P" /> をもち、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">構造的帰納法の最初の応用として、論理式の読み方が一通りであることを確かめます。これがあるからこそ、後で「論理式に値を割り当てる」定義が矛盾なく行えます。</p>

            <ContentBox type="lemma" title="Lemma 1.1-1 (一意可読性)">
                <p>省略を行わない論理式は、命題変数、<InlineMath math="\neg\alpha" />、<InlineMath math="(\alpha \circ \beta)" /> のいずれか一つの形をもち、<InlineMath math="\alpha" />、<InlineMath math="\beta" /> と二項結合子 <InlineMath math="\circ" /> は一意に定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>構造的帰納法により、どの論理式でも左括弧と右括弧の個数は等しい。さらに、論理式の空でない真の始切片は、「左括弧が右括弧より多い」か「<InlineMath math="\neg" /> だけからなる列」のいずれかであることも帰納法でわかる。どちらの場合も、その始切片は論理式ではない。</p>
                <p>先頭の記号が命題変数、<InlineMath math="\neg" />、左括弧のどれであるかで、3つの形は区別される。<InlineMath math="(\alpha \circ \beta) = (\alpha' \circ' \beta')" /> とする。<InlineMath math="\alpha" /> と <InlineMath math="\alpha'" /> の一方は他方の始切片である。真の始切片は論理式でないので、<InlineMath math="\alpha = \alpha'" /> である。したがって <InlineMath math="\circ = \circ'" />、<InlineMath math="\beta = \beta'" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">付値と真理表</h2>
            <p className="leading-relaxed">次に論理式の意味を定めます。命題論理では、各命題変数が真か偽かを決めれば、論理式全体の真偽が定まると考えます。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (付値)">
                <p>真を表す値 <InlineMath math="\mathrm{T}" /> と偽を表す値 <InlineMath math="\mathrm{F}" /> を<b>真理値（truth value）</b>と呼ぶ。命題変数全体から <InlineMath math="\{\mathrm{T}, \mathrm{F}\}" /> への写像 <InlineMath math="v" /> を<b>付値（valuation、真理値割り当て、truth assignment）</b>と呼ぶ。</p>
                <p><InlineMath math="v" /> は次の規則で論理式全体に拡張し、拡張した写像も <InlineMath math="v" /> と書く。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="v(\neg\varphi) = \mathrm{T}" /> となるのは、<InlineMath math="v(\varphi) = \mathrm{F}" /> のときである。</li>
                    <li><InlineMath math="v(\varphi \land \psi) = \mathrm{T}" /> となるのは、<InlineMath math="v(\varphi) = v(\psi) = \mathrm{T}" /> のときである。</li>
                    <li><InlineMath math="v(\varphi \lor \psi) = \mathrm{F}" /> となるのは、<InlineMath math="v(\varphi) = v(\psi) = \mathrm{F}" /> のときである。</li>
                    <li><InlineMath math="v(\varphi \to \psi) = \mathrm{F}" /> となるのは、<InlineMath math="v(\varphi) = \mathrm{T}" /> かつ <InlineMath math="v(\psi) = \mathrm{F}" /> のときである。</li>
                    <li><InlineMath math="v(\varphi \leftrightarrow \psi) = \mathrm{T}" /> となるのは、<InlineMath math="v(\varphi) = v(\psi)" /> のときである。</li>
                </ul>
                <p>Lemma 1.1-1 により、この拡張は一意に定まる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (真理表)">
                <p>付値の値を一覧にした表を<b>真理表（truth table）</b>という。<InlineMath math="p \to q" /> の真理表は次のようになる。</p>
                <BlockMath math="\begin{array}{cc|c} p & q & p \to q \\ \hline \mathrm{T} & \mathrm{T} & \mathrm{T} \\ \mathrm{T} & \mathrm{F} & \mathrm{F} \\ \mathrm{F} & \mathrm{T} & \mathrm{T} \\ \mathrm{F} & \mathrm{F} & \mathrm{T} \end{array}" />
                <p>前件 <InlineMath math="p" /> が偽である2つの行では、後件 <InlineMath math="q" /> によらず <InlineMath math="p \to q" /> は真である。</p>
            </ContentBox>
            <p className="leading-relaxed">論理式に現れない命題変数は、真偽に影響しないはずです。この当然の事実によって、真理表が有限の表で済みます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (値は現れる変数だけで決まる)">
                <p>付値 <InlineMath math="v, w" /> が、論理式 <InlineMath math="\varphi" /> に現れるすべての命題変数で一致するならば、次が成り立つ。</p>
                <BlockMath math="v(\varphi) = w(\varphi)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>構造的帰納法による。<InlineMath math="\varphi" /> が命題変数の場合は仮定そのものである。<InlineMath math="\varphi = \neg\alpha" /> や <InlineMath math="\varphi = (\alpha \circ \beta)" /> の場合、<InlineMath math="\alpha, \beta" /> に現れる変数は <InlineMath math="\varphi" /> にも現れる。帰納法の仮定から <InlineMath math="v(\alpha) = w(\alpha)" />、<InlineMath math="v(\beta) = w(\beta)" /> である。<InlineMath math="\varphi" /> の値はこれらの値だけで定まるので、<InlineMath math="v(\varphi) = w(\varphi)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、<InlineMath math="n" /> 個の命題変数を含む論理式の真偽は、<InlineMath math="2^n" /> 行の真理表を調べれば完全にわかります。</p>

            <ContentBox type="remark" title="「ならば」の真理値はなぜこう定めるのか">
                <p>日常語の「ならば」には因果関係の響きがありますが、論理学の含意は真理値だけで決まります。前件が偽のときに全体を真とするのは、「<InlineMath math="x > 2" /> ならば <InlineMath math="x > 1" />」がすべての実数 <InlineMath math="x" /> で正しい主張であってほしいからです。<InlineMath math="x = 0" /> を代入すると前件も後件も偽になりますが、この場合も全体は真でなければなりません。このような含意は<b>実質含意（material implication）</b>と呼ばれます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>論理式は、命題変数から論理結合子を使って帰納的に組み立てた記号列である。</li>
                    <li>論理式の性質は構造的帰納法で証明でき、論理式の読み方は一通りである。</li>
                    <li>付値は命題変数への真理値の割り当てであり、論理式全体の値を一意に定める。</li>
                    <li>論理式の値は、そこに現れる命題変数の値だけで決まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
