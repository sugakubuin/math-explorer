import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertSystemForPredicateLogic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">§1.3 のヒルベルト流の体系を、述語論理に拡張します。公理を少し増やすだけで、推論規則は MP のままにできます。本節では、この体系の基本的な性質を調べ、自然演繹と同じものが証明できることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">公理と形式的証明</h2>
            <p className="leading-relaxed">量化子と等号の性質を表す公理を追加します。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (述語論理の公理)">
                <p>次の形の論理式、およびそれらに全称量化子をいくつか前置して得られる論理式を<b>論理公理（logical axiom）</b>とする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>(H1)〜(H3)：Definition 1.3-1 の3つの図式</li>
                    <li>(Q1)：<InlineMath math="t" /> が <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能なとき</li>
                </ul>
                <BlockMath math="\forall x\, \varphi \to \varphi[t/x]" />
                <ul className="list-disc list-inside space-y-1">
                    <li>(Q2)</li>
                </ul>
                <BlockMath math="\begin{aligned} &\forall x\, (\varphi \to \psi) \\ &\quad \to (\forall x\, \varphi \to \forall x\, \psi) \end{aligned}" />
                <ul className="list-disc list-inside space-y-1">
                    <li>(Q3)：<InlineMath math="x \notin \mathrm{FV}(\varphi)" /> のとき</li>
                </ul>
                <BlockMath math="\varphi \to \forall x\, \varphi" />
                <ul className="list-disc list-inside space-y-1">
                    <li>(E1)</li>
                </ul>
                <BlockMath math="x = x" />
                <ul className="list-disc list-inside space-y-1">
                    <li>(E2)：<InlineMath math="\varphi" /> が原子論理式で、<InlineMath math="\varphi'" /> が <InlineMath math="\varphi" /> の中の <InlineMath math="x" /> のいくつかを <InlineMath math="y" /> に置き換えたものであるとき</li>
                </ul>
                <BlockMath math="x = y \to (\varphi \to \varphi')" />
                <p>推論規則はモーダス・ポネンスだけとする。<InlineMath math="\Gamma \vdash \varphi" /> の定義は Definition 1.3-2 と同じで、公理を論理公理とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (全称から存在へ)">
                <p>(Q1) により <InlineMath math="\forall x\, \varphi \to \varphi" /> と <InlineMath math="\forall x\, \neg\varphi \to \neg\varphi" /> は公理である。後者の対偶をとると <InlineMath math="\varphi \to \neg\forall x\, \neg\varphi" />、すなわち <InlineMath math="\varphi \to \exists x\, \varphi" /> が得られる。2つを三段論法でつなぐと <InlineMath math="\vdash \forall x\, \varphi \to \exists x\, \varphi" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">推論規則が MP だけなので、§1.3 と §1.4 の議論の多くがそのまま使えます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (命題論理からの引き継ぎ)">
                <p>次が成り立つ。</p>
                <p>(1) トートロジーの命題変数に論理式を代入して得られる論理式は、証明可能である。</p>
                <p>(2) 演繹定理：<InlineMath math="\Gamma \cup \{\varphi\} \vdash \psi" /> と <InlineMath math="\Gamma \vdash \varphi \to \psi" /> は同値である。</p>
                <p>(3) <InlineMath math="\Gamma \cup \{\neg\varphi\}" /> が矛盾するならば <InlineMath math="\Gamma \vdash \varphi" /> であり、<InlineMath math="\Gamma \cup \{\varphi\}" /> が矛盾するならば <InlineMath math="\Gamma \vdash \neg\varphi" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 完全性定理（Theorem 1.4-2）により、トートロジーには (H1)〜(H3) と MP による証明がある。その全体で命題変数に論理式を代入すれば、述語論理の証明になる。</p>
                <p>(2) Theorem 1.3-1 の証明は、(H1)、(H2)、MP と、公理か仮定である行の扱いだけを使うので、そのまま通用する。</p>
                <p>(3) Proposition 1.4-1 の証明は、演繹定理と (H1)〜(H3) だけを使うので、そのまま通用する。ここで「矛盾する」とは、すべての論理式が証明できることである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(1) により、以下では命題論理の範囲の推論は断りなく使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般化に関する定理</h2>
            <p className="leading-relaxed">「任意の <InlineMath math="x" /> をとって示した」ことから <InlineMath math="\forall x" /> を結論する推論は、公理の形の工夫により定理として得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (一般化定理)">
                <p><InlineMath math="\Gamma \vdash \varphi" /> で、<InlineMath math="x" /> が <InlineMath math="\Gamma" /> のどの論理式でも自由でないならば、次が成り立つ。</p>
                <BlockMath math="\Gamma \vdash \forall x\, \varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi" /> の形式的証明の各行 <InlineMath math="\alpha" /> について、<InlineMath math="\Gamma \vdash \forall x\, \alpha" /> を順に示す。</p>
                <p><InlineMath math="\alpha" /> が論理公理ならば、<InlineMath math="\forall x\, \alpha" /> も論理公理である。<InlineMath math="\alpha \in \Gamma" /> ならば、<InlineMath math="x \notin \mathrm{FV}(\alpha)" /> なので (Q3) の <InlineMath math="\alpha \to \forall x\, \alpha" /> と MP を使う。<InlineMath math="\alpha" /> が <InlineMath math="\beta" /> と <InlineMath math="\beta \to \alpha" /> から得られた場合、帰納法の仮定の <InlineMath math="\forall x\, \beta" /> と <InlineMath math="\forall x\, (\beta \to \alpha)" /> に、(Q2) と MP を2回使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定数記号は、仮定に現れなければ、任意の対象の名前とみなせます。これは Chapter 5 で重要になります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-3 (定数に関する一般化)">
                <p>定数記号 <InlineMath math="c" /> が <InlineMath math="\Gamma" /> にも <InlineMath math="\varphi" /> にも現れないとする。<InlineMath math="\Gamma \vdash \varphi[c/x]" /> ならば、次が成り立つ。</p>
                <BlockMath math="\Gamma \vdash \forall x\, \varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi[c/x]" /> の証明で使う仮定の有限集合を <InlineMath math="\Gamma_0" /> とする。この証明にも <InlineMath math="\varphi" /> にも現れない変数 <InlineMath math="y" /> をとり、証明の全体で <InlineMath math="c" /> を <InlineMath math="y" /> に置き換える。論理公理は同じ型の論理公理に移り、<InlineMath math="\Gamma_0" /> の式は変化せず、MP の形も保たれる。よって <InlineMath math="\Gamma_0 \vdash \varphi[y/x]" /> である。<InlineMath math="y" /> は <InlineMath math="\Gamma_0" /> に現れないので、一般化定理により <InlineMath math="\Gamma_0 \vdash \forall y\, \varphi[y/x]" /> となる。</p>
                <p>(Q1) により、<InlineMath math="\forall y\, \varphi[y/x]" /> から <InlineMath math="y" /> に <InlineMath math="x" /> を代入した <InlineMath math="\varphi" /> が得られる。<InlineMath math="x" /> は <InlineMath math="\forall y\, \varphi[y/x]" /> で自由でないので、再び一般化定理により <InlineMath math="\forall x\, \varphi" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自然演繹との同値性</h2>
            <p className="leading-relaxed">2つの体系は見かけがまったく異なりますが、証明できるものは一致します。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (等しい項の置き換え)">
                <p><InlineMath math="t_1, t_2" /> が <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能ならば、次が成り立つ。</p>
                <BlockMath math="t_1 = t_2 \vdash \varphi[t_1/x] \to \varphi[t_2/x]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、(E1) と (E2) の全称閉包を (Q1) で項に当てはめると、<InlineMath math="t_1 = t_2 \vdash t_2 = t_1" /> が得られる。</p>
                <p><InlineMath math="\varphi" /> に関する帰納法で、<InlineMath math="t_1, t_2" /> の役割を入れ替えた主張も同時に示す。原子論理式の場合は、(E2) の全称閉包を (Q1) で項に当てはめればよい。<InlineMath math="\neg\psi" /> の場合は、入れ替えた主張の対偶をとる。<InlineMath math="\psi \to \chi" /> の場合は、<InlineMath math="\psi" /> には入れ替えた主張、<InlineMath math="\chi" /> には元の主張を使う。</p>
                <p><InlineMath math="\forall z\, \psi" /> の場合、<InlineMath math="x" /> が自由でなければ明らかである。自由ならば <InlineMath math="z \neq x" /> で、代入可能性により <InlineMath math="z" /> は <InlineMath math="t_1, t_2" /> に現れない。帰納法の仮定の <InlineMath math="t_1 = t_2 \vdash \psi[t_1/x] \to \psi[t_2/x]" /> に一般化定理を使い、(Q2) を適用すれば、<InlineMath math="\forall z\, \psi[t_1/x] \to \forall z\, \psi[t_2/x]" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題で、自然演繹の等号除去がヒルベルト流で実現できます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-4 (2つの体系の同値性)">
                <p>有限集合 <InlineMath math="\Gamma" /> と論理式 <InlineMath math="\varphi" /> について、次の2条件は同値である。</p>
                <BlockMath math="\Gamma \vdash \varphi, \qquad \Gamma \vdash_{\mathrm{N}} \varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左から右：自然演繹で論理公理がすべて導ければよい（MP は <InlineMath math="\to" /> 除去である）。(H1) と (H2) は <InlineMath math="\to" /> 導入と除去で導ける。(H3) は、<InlineMath math="\neg\varphi \to \neg\psi" /> と <InlineMath math="\psi" /> を仮定し、<InlineMath math="\neg\varphi" /> を仮定して矛盾を導き、二重否定除去で <InlineMath math="\varphi" /> を得る。(Q1) は <InlineMath math="\forall" /> 除去、(Q2) と (Q3) は <InlineMath math="\forall" /> 除去と <InlineMath math="\forall" /> 導入、(E1) は等号導入、(E2) は等号除去による。全称閉包は、仮定がないので <InlineMath math="\forall" /> 導入で得られる。</p>
                <p>右から左：自然演繹の各規則が <InlineMath math="\vdash" /> でも成り立つことを示す。仮定の規則は明らかで、<InlineMath math="\to" /> 導入は演繹定理、<InlineMath math="\to" /> 除去は MP である。<InlineMath math="\neg" /> 導入は、<InlineMath math="\Gamma, \varphi" /> が矛盾するので Theorem 4.2-1 (3) による。二重否定除去はトートロジー <InlineMath math="\neg\neg\varphi \to \varphi" /> による。<InlineMath math="\forall" /> 導入は一般化定理、<InlineMath math="\forall" /> 除去は (Q1)、等号導入は (E1) の全称閉包と (Q1)、等号除去は Lemma 4.2-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.2-2 (体系の使い分け)">
                <p><InlineMath math="\vdash \forall x\, (P(x) \to P(x))" /> は、ヒルベルト流ではトートロジー <InlineMath math="P(x) \to P(x)" /> に一般化定理を使えば得られる。自然演繹では、<InlineMath math="P(x)" /> を仮定して解消し、<InlineMath math="\forall" /> 導入を使う。どちらで考えてもよいことを Theorem 4.2-4 が保証する。</p>
            </ContentBox>
            <p className="leading-relaxed">以後は、証明を作るときは自然演繹の推論を使い、体系の性質を調べるときはヒルベルト流を使います。</p>

            <ContentBox type="remark" title="公理系の選び方は一つではない">
                <p>述語論理のヒルベルト流の体系には、いくつもの流儀があります。本節のように公理の全称閉包を公理として MP だけを規則にするもの（エンダートンの教科書の方式）や、「<InlineMath math="\varphi" /> から <InlineMath math="\forall x\, \varphi" />」という一般化規則を追加するものがあります。後者では、演繹定理に変数の条件が必要になります。どの方式でも、文の理論から証明できる文の全体は同じです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>述語論理の公理は、命題論理の公理に量化子と等号の公理を加えたものである。</li>
                    <li>演繹定理と、トートロジーの代入例の証明可能性が引き継がれる。</li>
                    <li>仮定で自由でない変数や、仮定に現れない定数については一般化できる。</li>
                    <li>ヒルベルト流と自然演繹は、同じ帰結を証明する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
