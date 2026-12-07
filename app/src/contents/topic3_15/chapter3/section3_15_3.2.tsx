import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TarskiSatisfaction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">構造と割り当てが与えられると、論理式の真偽を定義できます。この定義はタルスキ（A. Tarski）によるもので、「<InlineMath math="\forall x" />」という記号の意味を、対象領域のすべての元についての条件として与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">充足関係の帰納的定義</h2>
            <p className="leading-relaxed">割り当て <InlineMath math="s" /> の、変数 <InlineMath math="x" /> に対する値だけを <InlineMath math="a \in M" /> に変えたものを <InlineMath math="s(x \mapsto a)" /> と書きます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (充足関係)">
                <p>構造 <InlineMath math="\mathcal{M}" /> と割り当て <InlineMath math="s" /> が論理式 <InlineMath math="\varphi" /> を<b>充足する（satisfy）</b>ことを <InlineMath math="\mathcal{M} \models \varphi[s]" /> と書き、次の再帰で定める。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathcal{M} \models (t_1 = t_2)[s]" /> は、<InlineMath math="t_1^{\mathcal{M}}[s] = t_2^{\mathcal{M}}[s]" /> のとき</li>
                    <li><InlineMath math="\mathcal{M} \models R(t_1, \dots, t_n)[s]" /> は、<InlineMath math="(t_1^{\mathcal{M}}[s], \dots, t_n^{\mathcal{M}}[s]) \in R^{\mathcal{M}}" /> のとき</li>
                    <li><InlineMath math="\mathcal{M} \models \neg\varphi[s]" /> は、<InlineMath math="\mathcal{M} \models \varphi[s]" /> でないとき</li>
                    <li><InlineMath math="\mathcal{M} \models (\varphi \to \psi)[s]" /> は、<InlineMath math="\mathcal{M} \models \varphi[s]" /> でないか、<InlineMath math="\mathcal{M} \models \psi[s]" /> のとき</li>
                    <li><InlineMath math="\mathcal{M} \models \forall x\, \varphi[s]" /> は、すべての <InlineMath math="a \in M" /> で <InlineMath math="\mathcal{M} \models \varphi[s(x \mapsto a)]" /> のとき</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (充足の判定)">
                <p><InlineMath math="\mathcal{M} = (\mathbb{N}, <)" />、<InlineMath math="s(x) = 0" /> とする。<InlineMath math="\forall y\, \neg(y < x)" /> は、すべての自然数 <InlineMath math="a" /> について <InlineMath math="a < 0" /> でないので充足される。<InlineMath math="s(x) = 3" /> とすると、<InlineMath math="a = 0" /> が <InlineMath math="a < 3" /> を満たすので充足されない。</p>
            </ContentBox>
            <p className="leading-relaxed">略記した記号も、期待どおりの意味をもちます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (略記の意味)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="\mathcal{M} \models (\varphi \land \psi)[s]" /> は、<InlineMath math="\varphi, \psi" /> がともに充足されることと同値である。</p>
                <p>(2) <InlineMath math="\mathcal{M} \models (\varphi \lor \psi)[s]" /> は、<InlineMath math="\varphi, \psi" /> の少なくとも一方が充足されることと同値である。</p>
                <p>(3) <InlineMath math="\mathcal{M} \models \exists x\, \varphi[s]" /> は、ある <InlineMath math="a \in M" /> で <InlineMath math="\mathcal{M} \models \varphi[s(x \mapsto a)]" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\neg(\varphi \to \neg\psi)" /> が充足されるのは、<InlineMath math="\varphi \to \neg\psi" /> が充足されないとき、すなわち <InlineMath math="\varphi" /> が充足され <InlineMath math="\neg\psi" /> が充足されないときである。</p>
                <p>(2) <InlineMath math="\neg\varphi \to \psi" /> が充足されないのは、<InlineMath math="\neg\varphi" /> が充足され <InlineMath math="\psi" /> が充足されないときである。</p>
                <p>(3) <InlineMath math="\neg\forall x\, \neg\varphi" /> が充足されるのは、「すべての <InlineMath math="a" /> で <InlineMath math="\neg\varphi" /> が充足される」が偽のとき、すなわちある <InlineMath math="a" /> で <InlineMath math="\varphi" /> が充足されるときである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">割り当てと代入に関する補題</h2>
            <p className="leading-relaxed">充足関係が、自由変数への割り当てだけに依存することを確認します。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (一致の補題)">
                <p>割り当て <InlineMath math="s, s'" /> が <InlineMath math="\mathrm{FV}(\varphi)" /> の上で一致するならば、次の2条件は同値である。</p>
                <BlockMath math="\mathcal{M} \models \varphi[s], \qquad \mathcal{M} \models \varphi[s']" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi" /> に関する帰納法で、すべての <InlineMath math="s, s'" /> について同時に示す。原子論理式の場合は Proposition 3.1-1 による。<InlineMath math="\neg" /> と <InlineMath math="\to" /> の場合は帰納法の仮定から明らかに従う。</p>
                <p><InlineMath math="\varphi = \forall x\, \psi" /> の場合、任意の <InlineMath math="a \in M" /> について、<InlineMath math="s(x \mapsto a)" /> と <InlineMath math="s'(x \mapsto a)" /> は <InlineMath math="\mathrm{FV}(\psi) \subseteq \mathrm{FV}(\varphi) \cup \{x\}" /> の上で一致する。帰納法の仮定により、<InlineMath math="\psi" /> の充足は両者で同値である。<InlineMath math="a" /> は任意なので、<InlineMath math="\varphi" /> の充足も同値になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特に文 <InlineMath math="\sigma" /> の充足は、割り当てによりません。このとき <InlineMath math="\mathcal{M} \models \sigma" /> と書き、<InlineMath math="\sigma" /> は <InlineMath math="\mathcal{M}" /> で<b>真（true）</b>である、あるいは <InlineMath math="\mathcal{M}" /> は <InlineMath math="\sigma" /> の<b>モデル</b>であるといいます。理論 <InlineMath math="T" /> のすべての文が真のとき、<InlineMath math="\mathcal{M} \models T" /> と書き、<InlineMath math="\mathcal{M}" /> を <InlineMath math="T" /> のモデルと呼びます。</p>
            <p className="leading-relaxed">次は、構文上の代入と、意味の上での値の取り替えが対応することを述べる補題です。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (代入の補題)">
                <p>項 <InlineMath math="t" /> が <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能ならば、<InlineMath math="a = t^{\mathcal{M}}[s]" /> とおくと、次の2条件は同値である。</p>
                <BlockMath math="\mathcal{M} \models \varphi[t/x]\,[s]" />
                <BlockMath math="\mathcal{M} \models \varphi[s(x \mapsto a)]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず項 <InlineMath math="u" /> について、<InlineMath math="u" /> の中の <InlineMath math="x" /> を <InlineMath math="t" /> に置き換えた項 <InlineMath math="u'" /> は <InlineMath math="u'^{\mathcal{M}}[s] = u^{\mathcal{M}}[s(x \mapsto a)]" /> を満たす。これは項の帰納法でわかる。これにより原子論理式の場合が従い、<InlineMath math="\neg" /> と <InlineMath math="\to" /> の場合は帰納法の仮定から従う。</p>
                <p><InlineMath math="\varphi = \forall y\, \psi" /> の場合を考える。<InlineMath math="x \notin \mathrm{FV}(\varphi)" /> ならば、<InlineMath math="\varphi[t/x] = \varphi" /> であり、Theorem 3.2-1 により主張が成り立つ。<InlineMath math="x \in \mathrm{FV}(\varphi)" /> ならば、<InlineMath math="y \neq x" /> であり、代入可能性により <InlineMath math="y" /> は <InlineMath math="t" /> に現れない。<InlineMath math="\varphi[t/x] = \forall y\, \psi[t/x]" /> の充足は、すべての <InlineMath math="b \in M" /> で <InlineMath math="\psi[t/x]" /> が <InlineMath math="s(y \mapsto b)" /> で充足されることである。<InlineMath math="y" /> が <InlineMath math="t" /> に現れないので <InlineMath math="t" /> の値は変わらず <InlineMath math="a" /> である。帰納法の仮定により、これは <InlineMath math="\psi" /> が <InlineMath math="s(y \mapsto b)(x \mapsto a)" /> で充足されることと同値である。<InlineMath math="x \neq y" /> なので順序を入れ替えられ、<InlineMath math="\forall y\, \psi" /> が <InlineMath math="s(x \mapsto a)" /> で充足されることになる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (代入可能性が必要な理由)">
                <p><InlineMath math="\mathcal{M} = (\mathbb{N}, <)" />、<InlineMath math="\varphi = \exists y\, (x < y)" />、<InlineMath math="t = y" />、<InlineMath math="s(y) = 0" /> とする。<InlineMath math="\varphi" /> は <InlineMath math="s(x \mapsto 0)" /> で充足されるが、<InlineMath math="\varphi[y/x] = \exists y\, (y < y)" /> は充足されない。代入可能でないと、補題は成り立たない。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、同型な構造は同じ文を真にすることを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-3 (同型不変性)">
                <p><InlineMath math="h \colon \mathcal{M} \to \mathcal{N}" /> が同型写像ならば、任意の文 <InlineMath math="\sigma" /> について次の2条件は同値である。</p>
                <BlockMath math="\mathcal{M} \models \sigma, \qquad \mathcal{N} \models \sigma" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>より強く、任意の論理式 <InlineMath math="\varphi" /> と割り当て <InlineMath math="s" /> について、<InlineMath math="\mathcal{M} \models \varphi[s]" /> と <InlineMath math="\mathcal{N} \models \varphi[h \circ s]" /> が同値であることを帰納法で示す。原子論理式の場合は Proposition 3.1-2、<InlineMath math="h" /> の単射性、述語の解釈が保たれることによる。<InlineMath math="\neg" /> と <InlineMath math="\to" /> の場合は明らかである。<InlineMath math="\forall x\, \psi" /> の場合は、<InlineMath math="h" /> が全射なので <InlineMath math="N" /> の元はすべて <InlineMath math="h(a)" /> の形であり、<InlineMath math="h \circ s(x \mapsto a) = (h \circ s)(x \mapsto h(a))" /> であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同型不変性の対偶を使うと、2つの構造が同型でないことを、一方だけで真になる文を見つけて示せます。</p>

            <ContentBox type="remark" title="定義は循環していないか">
                <p>「<InlineMath math="\forall x\, \varphi" /> が真とは、すべての <InlineMath math="a" /> で <InlineMath math="\varphi" /> が真であること」という定義は、同じことを言い換えているだけに見えるかもしれません。大切なのは、定義される側が記号列（対象言語）で、定義に使う側が普段の数学の言葉（メタ言語）だという区別です。タルスキはさらに、十分に強い体系の「真」という述語は、その体系の言語の中では定義できないことを示しました（§6.3）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>充足関係は、論理式の構成に沿った再帰で定義される。</li>
                    <li>充足は、自由変数への割り当てだけで決まる（一致の補題）。</li>
                    <li>代入可能な項の代入は、変数の値の取り替えに対応する（代入の補題）。</li>
                    <li>同型な構造では、同じ文が真になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
