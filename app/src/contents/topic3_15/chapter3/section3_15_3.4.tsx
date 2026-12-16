import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrenexAndSkolemization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">量化子が式の中に散らばっていると、論理式の意味を読み取りにくく、機械的にも扱いにくくなります。本節では、量化子をすべて先頭に集める冠頭標準形（かんとうひょうじゅんけい）と、存在量化子を関数記号で置き換えるスコーレム化を学びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">冠頭標準形</h2>
            <p className="leading-relaxed">まず、目標となる形を定めます。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (冠頭標準形)">
                <p>量化子を含まない論理式 <InlineMath math="\alpha" />（<b>母式 matrix</b>）と、<InlineMath math="Q_i \in \{\forall, \exists\}" /> を使って、次の形に書ける論理式を<b>冠頭標準形（冠頭形、prenex normal form）</b>という。先頭の量化子の列を<b>冠頭部（prefix）</b>という。</p>
                <BlockMath math="Q_1 x_1 \cdots Q_n x_n\, \alpha" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (冠頭形とそうでない式)">
                <p><InlineMath math="\forall x\, \exists y\, (P(x) \to R(x, y))" /> は冠頭形である。<InlineMath math="\forall x\, P(x) \to \exists y\, Q(y)" /> は、量化子が含意の内側にあるので冠頭形でない。</p>
            </ContentBox>
            <p className="leading-relaxed">どの論理式も、意味を変えずにこの形へ直すことができます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (冠頭標準形定理)">
                <p>任意の論理式は、ある冠頭標準形の論理式と論理的に同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>論理式の構成に関する帰納法で示す。原子論理式はそのまま冠頭形である。<InlineMath math="\varphi" /> が冠頭形 <InlineMath math="Q_1 x_1 \cdots Q_n x_n\, \alpha" /> と同値ならば、量化子の双対性（Proposition 3.3-4）より、<InlineMath math="\neg\varphi" /> は各 <InlineMath math="Q_i" /> を <InlineMath math="\forall" /> と <InlineMath math="\exists" /> で入れ替えて <InlineMath math="\neg\alpha" /> を母式とする式と同値である。<InlineMath math="\forall x\, \varphi" /> は量化子を1つ前に加えればよい。</p>
                <p><InlineMath math="\varphi \to \psi" /> の場合、束縛変数を付け替えて、<InlineMath math="\varphi" /> の束縛変数は <InlineMath math="\psi" /> に現れず、逆も同様であるとしてよい。<InlineMath math="x" /> が <InlineMath math="\chi" /> に自由に現れないとき、対象領域が空でないことから次の同値が成り立つ。</p>
                <BlockMath math="\begin{aligned} (\forall x\, \beta \to \chi) &\equiv \exists x\, (\beta \to \chi) \\ (\exists x\, \beta \to \chi) &\equiv \forall x\, (\beta \to \chi) \\ (\chi \to \forall x\, \beta) &\equiv \forall x\, (\chi \to \beta) \\ (\chi \to \exists x\, \beta) &\equiv \exists x\, (\chi \to \beta) \end{aligned}" />
                <p>これらを繰り返し使うと、量化子をすべて先頭に出せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">前件から量化子を出すと、種類が入れ替わることに注意します。</p>

            <ContentBox type="example" title="Example 3.4-2 (冠頭形への変形)">
                <p><InlineMath math="\forall x\, P(x) \to \forall x\, Q(x)" /> は、まず後件の変数を付け替えて <InlineMath math="\forall x\, P(x) \to \forall y\, Q(y)" /> とする。量化子を順に出すと <InlineMath math="\exists x\, \forall y\, (P(x) \to Q(y))" /> を得る。後件の量化子を先に出せば <InlineMath math="\forall y\, \exists x\, (P(x) \to Q(y))" /> となるので、冠頭形は一意ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、存在量化子を取り除きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スコーレム化</h2>
            <p className="leading-relaxed"><InlineMath math="\forall x\, \exists y" /> という形は、「<InlineMath math="x" /> に応じて <InlineMath math="y" /> を選べる」という意味です。その選び方に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (スコーレム化)">
                <p>冠頭形の文で、最初の存在量化子が <InlineMath math="\forall x_1 \cdots \forall x_k\, \exists y\, \beta" /> の形で現れるとする。新しい <InlineMath math="k" /> 変数関数記号 <InlineMath math="f" />（<InlineMath math="k = 0" /> なら新しい定数記号）を使い、次の文に置き換える。</p>
                <BlockMath math="\forall x_1 \cdots \forall x_k\, \beta[f(x_1, \dots, x_k)/y]" />
                <p>これを存在量化子がなくなるまで繰り返して得る全称の文 <InlineMath math="\sigma^S" /> を、<InlineMath math="\sigma" /> の<b>スコーレム標準形（Skolem normal form）</b>という。この操作を<b>スコーレム化（Skolemization）</b>、追加した記号を<b>スコーレム関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (スコーレム化の計算)">
                <p><InlineMath math="\forall x\, \exists y\, R(x, y)" /> は <InlineMath math="\forall x\, R(x, f(x))" /> になる。<InlineMath math="\exists u\, \forall x\, \exists y\, R(u, x, y)" /> は、まず定数 <InlineMath math="c" /> を使って <InlineMath math="\forall x\, \exists y\, R(c, x, y)" /> となり、次に <InlineMath math="\forall x\, R(c, x, g(x))" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">得られる式は、元の式と同値ではありません。言語が広がっているからです。しかし、充足可能かどうかは変わりません。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (スコーレム化と充足可能性)">
                <p>冠頭形の文 <InlineMath math="\sigma" /> が充足可能であることと、そのスコーレム標準形 <InlineMath math="\sigma^S" /> が充足可能であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1回の置き換えについて示せばよい。束縛変数を付け替えて、代入 <InlineMath math="\beta[f(\bar{x})/y]" /> が許されるとしてよい。</p>
                <p>構造 <InlineMath math="\mathcal{M}'" /> が置き換え後の文を満たすならば、各 <InlineMath math="\bar{a}" /> に対して <InlineMath math="f^{\mathcal{M}'}(\bar{a})" /> が <InlineMath math="y" /> の例になる（代入の補題）。よって <InlineMath math="f" /> を忘れた構造は元の文を満たす。</p>
                <p>逆に <InlineMath math="\mathcal{M} \models \forall \bar{x}\, \exists y\, \beta" /> とする。各 <InlineMath math="\bar{a} \in M^k" /> について、<InlineMath math="\beta" /> を満たす <InlineMath math="y" /> の値の集合は空でない。選択公理により、その中から1つを選ぶ関数をとり、<InlineMath math="f" /> の解釈とする。この拡張した構造は <InlineMath math="\forall \bar{x}\, \beta[f(\bar{x})/y]" /> を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理により、充足可能性を調べる問題は、全称の文だけを考えれば済みます。</p>

            <ContentBox type="remark" title="自動定理証明の前処理">
                <p><InlineMath math="\Gamma \models \varphi" /> を示すには、<InlineMath math="\Gamma \cup \{\neg\varphi\}" /> が充足不可能であることを示せば十分です（Proposition 3.3-1）。コンピュータによる証明では、これらの文を冠頭形にし、スコーレム化し、母式を連言標準形に直してから探索します。その後の方法が、§5.5 の導出原理です。なお、妥当性を保つ変形をしたいときは、双対的に全称量化子を関数記号に置き換えます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>任意の論理式は、冠頭標準形と論理的に同値である。</li>
                    <li>スコーレム化は、存在量化子を関数記号に置き換えて全称の文を作る。</li>
                    <li>スコーレム化は、論理的同値は保たないが、充足可能性は保つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
