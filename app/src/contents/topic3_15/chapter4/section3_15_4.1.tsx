import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NaturalDeduction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">数学の証明では、「<InlineMath math="\varphi" /> と仮定する」「任意の <InlineMath math="x" /> をとる」といった手順を自然に使います。ゲンツェン（G. Gentzen）の<b>自然演繹（natural deduction）</b>は、このような推論の型をそのまま規則にした証明体系です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">推論規則</h2>
            <p className="leading-relaxed">各行で「どの仮定のもとで、何が導けたか」を記録します。仮定の有限集合 <InlineMath math="\Gamma" /> から <InlineMath math="\varphi" /> が導けることを <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi" /> と書きます。<InlineMath math="\Gamma \cup \{\varphi\}" /> は <InlineMath math="\Gamma, \varphi" /> と略します。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (自然演繹の規則)">
                <p>次の規則を有限回使って得られる関係を <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi" /> とする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>仮定：<InlineMath math="\varphi \in \Gamma" /> ならば <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi" /></li>
                    <li><InlineMath math="\to" /> 導入：<InlineMath math="\Gamma, \varphi \vdash_{\mathrm{N}} \psi" /> から <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi \to \psi" /></li>
                    <li><InlineMath math="\to" /> 除去：<InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi \to \psi" /> と <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi" /> から <InlineMath math="\Gamma \vdash_{\mathrm{N}} \psi" /></li>
                    <li><InlineMath math="\neg" /> 導入：<InlineMath math="\Gamma, \varphi \vdash_{\mathrm{N}} \psi" /> と <InlineMath math="\Gamma, \varphi \vdash_{\mathrm{N}} \neg\psi" /> から <InlineMath math="\Gamma \vdash_{\mathrm{N}} \neg\varphi" /></li>
                    <li>二重否定除去：<InlineMath math="\Gamma \vdash_{\mathrm{N}} \neg\neg\varphi" /> から <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi" /></li>
                    <li><InlineMath math="\forall" /> 導入：<InlineMath math="x" /> が <InlineMath math="\Gamma" /> で自由でなく <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi" /> ならば <InlineMath math="\Gamma \vdash_{\mathrm{N}} \forall x\, \varphi" /></li>
                    <li><InlineMath math="\forall" /> 除去：<InlineMath math="\Gamma \vdash_{\mathrm{N}} \forall x\, \varphi" /> から <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi[t/x]" />（<InlineMath math="t" /> は代入可能）</li>
                    <li>等号導入：<InlineMath math="\Gamma \vdash_{\mathrm{N}} t = t" /></li>
                    <li>等号除去：<InlineMath math="\Gamma \vdash_{\mathrm{N}} t_1 = t_2" /> と <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi[t_1/x]" /> から <InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi[t_2/x]" />（<InlineMath math="t_1, t_2" /> は代入可能）</li>
                </ul>
                <p>また、<InlineMath math="\Gamma" /> より大きい仮定の集合に移っても、導出は有効とする（弱化。<InlineMath math="\forall" /> 導入で使う変数は、必要なら付け替える）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (対偶の導出)">
                <p><InlineMath math="\varphi \to \psi" /> と <InlineMath math="\neg\psi" /> を仮定し、さらに <InlineMath math="\varphi" /> を仮定する。<InlineMath math="\to" /> 除去で <InlineMath math="\psi" /> が得られ、<InlineMath math="\neg\psi" /> と合わせて <InlineMath math="\neg" /> 導入により <InlineMath math="\neg\varphi" /> を得る。よって次が成り立つ。</p>
                <BlockMath math="\varphi \to \psi,\ \neg\psi \vdash_{\mathrm{N}} \neg\varphi" />
                <p>さらに <InlineMath math="\to" /> 導入を2回使えば、<InlineMath math="\vdash_{\mathrm{N}} (\varphi \to \psi) \to (\neg\psi \to \neg\varphi)" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\to" /> 導入や <InlineMath math="\neg" /> 導入では、一時的に置いた仮定が結論の側から消えます。これを仮定の<b>解消（discharge）</b>といいます。</p>

            <ContentBox type="example" title="Example 4.1-2 (量化子を含む導出)">
                <p><InlineMath math="\forall x\, (P(x) \to Q(x))" /> と <InlineMath math="\forall x\, P(x)" /> を仮定する。<InlineMath math="\forall" /> 除去で <InlineMath math="P(x) \to Q(x)" /> と <InlineMath math="P(x)" /> を得て、<InlineMath math="\to" /> 除去で <InlineMath math="Q(x)" /> を得る。<InlineMath math="x" /> は2つの仮定で自由でないので、<InlineMath math="\forall" /> 導入により <InlineMath math="\forall x\, Q(x)" /> を得る。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\forall" /> 導入の変数条件は、「任意にとった <InlineMath math="x" />」には何の仮定も課されていないことを保証するものです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">他の結合子の規則</h2>
            <p className="leading-relaxed"><InlineMath math="\land, \lor, \exists" /> は略記でしたが、普段使う推論はそれぞれ導かれます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (連言と選言の規則)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="\varphi, \psi \vdash_{\mathrm{N}} \varphi \land \psi" /></p>
                <p>(2) <InlineMath math="\varphi \land \psi \vdash_{\mathrm{N}} \varphi" /> かつ <InlineMath math="\varphi \land \psi \vdash_{\mathrm{N}} \psi" /></p>
                <p>(3) <InlineMath math="\varphi \vdash_{\mathrm{N}} \varphi \lor \psi" /> かつ <InlineMath math="\psi \vdash_{\mathrm{N}} \varphi \lor \psi" /></p>
                <p>(4) <InlineMath math="\Gamma, \varphi \vdash_{\mathrm{N}} \chi" />、<InlineMath math="\Gamma, \psi \vdash_{\mathrm{N}} \chi" />、<InlineMath math="\Gamma \vdash_{\mathrm{N}} \varphi \lor \psi" /> ならば <InlineMath math="\Gamma \vdash_{\mathrm{N}} \chi" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\varphi \to \neg\psi" /> を仮定すると、<InlineMath math="\varphi" /> から <InlineMath math="\neg\psi" /> が出て、仮定の <InlineMath math="\psi" /> と矛盾する。<InlineMath math="\neg" /> 導入で <InlineMath math="\neg(\varphi \to \neg\psi)" /> を得る。</p>
                <p>(2) <InlineMath math="\varphi \land \psi" /> と <InlineMath math="\neg\varphi" /> を仮定する。<InlineMath math="\neg\varphi" /> と <InlineMath math="\varphi" /> を仮定する。さらに <InlineMath math="\psi" /> を仮定すると <InlineMath math="\varphi" /> と <InlineMath math="\neg\varphi" /> の両方があるので、<InlineMath math="\neg" /> 導入により <InlineMath math="\neg\psi" /> を得る。よって <InlineMath math="\varphi \to \neg\psi" /> が導け、<InlineMath math="\varphi \land \psi" /> と矛盾する。<InlineMath math="\neg" /> 導入と二重否定除去で <InlineMath math="\varphi" /> を得る。<InlineMath math="\psi" /> については、<InlineMath math="\neg\psi" /> を仮定すると <InlineMath math="\varphi \to \neg\psi" /> が導けて矛盾する。</p>
                <p>(3) 第1式は、<InlineMath math="\varphi" /> と <InlineMath math="\neg\varphi" /> を仮定すると、上と同じ方法で任意の <InlineMath math="\psi" /> が導けることによる。<InlineMath math="\to" /> 導入で <InlineMath math="\neg\varphi \to \psi" /> を得る。第2式は、<InlineMath math="\psi" /> を仮定して <InlineMath math="\to" /> 導入を使えばよい。</p>
                <p>(4) <InlineMath math="\neg\chi" /> を仮定する。<InlineMath math="\varphi" /> を仮定すると <InlineMath math="\chi" /> が導けて矛盾するので、<InlineMath math="\neg\varphi" /> を得る。<InlineMath math="\neg\varphi \to \psi" /> から <InlineMath math="\psi" /> が出て、さらに <InlineMath math="\chi" /> が出るので矛盾する。よって <InlineMath math="\neg\neg\chi" />、したがって <InlineMath math="\chi" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(4) は場合分けによる証明の形式化です。存在量化子についても、同様の規則が得られます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (存在量化子の規則)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="t" /> が <InlineMath math="\varphi" /> の <InlineMath math="x" /> に代入可能ならば</p>
                <BlockMath math="\varphi[t/x] \vdash_{\mathrm{N}} \exists x\, \varphi" />
                <p>(2) <InlineMath math="x" /> が <InlineMath math="\Gamma" /> と <InlineMath math="\chi" /> で自由でなく、<InlineMath math="\Gamma, \varphi \vdash_{\mathrm{N}} \chi" /> かつ <InlineMath math="\Gamma \vdash_{\mathrm{N}} \exists x\, \varphi" /> ならば</p>
                <BlockMath math="\Gamma \vdash_{\mathrm{N}} \chi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\forall x\, \neg\varphi" /> を仮定すると、<InlineMath math="\forall" /> 除去で <InlineMath math="\neg\varphi[t/x]" /> を得て、仮定の <InlineMath math="\varphi[t/x]" /> と矛盾する。<InlineMath math="\neg" /> 導入で <InlineMath math="\neg\forall x\, \neg\varphi" /> を得る。</p>
                <p>(2) <InlineMath math="\neg\chi" /> を仮定する。<InlineMath math="\varphi" /> を仮定すると <InlineMath math="\chi" /> が導けて矛盾するので、<InlineMath math="\Gamma, \neg\chi \vdash_{\mathrm{N}} \neg\varphi" /> である。<InlineMath math="x" /> は <InlineMath math="\Gamma" /> と <InlineMath math="\neg\chi" /> で自由でないので、<InlineMath math="\forall" /> 導入で <InlineMath math="\forall x\, \neg\varphi" /> を得る。これは <InlineMath math="\exists x\, \varphi" /> すなわち <InlineMath math="\neg\forall x\, \neg\varphi" /> と矛盾する。よって <InlineMath math="\neg\neg\chi" />、したがって <InlineMath math="\chi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.1-3 (排中律)">
                <p><InlineMath math="\neg(\varphi \lor \neg\varphi)" /> を仮定する。さらに <InlineMath math="\varphi" /> を仮定すると <InlineMath math="\varphi \lor \neg\varphi" /> が出て矛盾するので、<InlineMath math="\neg\varphi" /> を得る。すると再び <InlineMath math="\varphi \lor \neg\varphi" /> が出て矛盾する。よって <InlineMath math="\vdash_{\mathrm{N}} \varphi \lor \neg\varphi" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">Proposition 4.1-2 (2) は、「そのような <InlineMath math="x" /> を一つとって考える」という数学の常套手段に対応します。</p>

            <ContentBox type="remark" title="直観主義論理とカリー＝ハワード対応">
                <p>二重否定除去の規則を取り除いた体系は<b>直観主義論理</b>の自然演繹になります。そこでは排中律が一般には証明できず、「存在する」ことの証明は具体的な対象の構成を与えます。さらに直観主義の自然演繹の証明は、型付きラムダ計算のプログラムと対応します（カリー＝ハワード対応）。含意の導入が関数の定義に、除去が関数の適用にあたります。この対応は、定理証明支援系の理論的な基礎になっています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自然演繹は、結合子と量化子の導入規則・除去規則からなる。</li>
                    <li><InlineMath math="\to" /> 導入と <InlineMath math="\neg" /> 導入では、一時的な仮定が解消される。</li>
                    <li><InlineMath math="\forall" /> 導入では、変数が仮定で自由でないことが必要である。</li>
                    <li>場合分けや存在の消去などの推論は、基本規則から導かれる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
