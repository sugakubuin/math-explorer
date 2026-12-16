import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LowenheimSkolemTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コンパクト性定理で、有限と無限の区別が一階の論理では捉えきれないことがわかりました。本節では、無限の大きさ（濃度）の違いも捉えられないことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">下方定理と上方定理</h2>
            <p className="leading-relaxed">モデル存在定理が与えるモデルの大きさは、言語の大きさで抑えられていました。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (下方レーベンハイム＝スコーレムの定理)">
                <p>可算な言語の理論 <InlineMath math="T" /> がモデルをもつならば、<InlineMath math="T" /> は高々可算なモデルをもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>モデルをもつ理論は無矛盾である（Proposition 4.3-1）。モデル存在定理（Theorem 5.2-2）により、濃度が <InlineMath math="|\mathcal{L}| + \aleph_0 = \aleph_0" /> 以下のモデルがある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-1 (実数の理論の可算モデル)">
                <p><InlineMath math="(\mathbb{R}, 0, 1, +, \cdot, <)" /> で真な文の全体は、可算な言語の理論でモデルをもつ。よって可算なモデルがある。実は、実代数的数の全体がそのようなモデルになる（実閉体の理論）。</p>
            </ContentBox>
            <p className="leading-relaxed">逆に、無限モデルがあれば、いくらでも大きいモデルがあります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (上方レーベンハイム＝スコーレムの定理)">
                <p><InlineMath math="\mathcal{L}" />-理論 <InlineMath math="T" /> が無限モデルをもつならば、<InlineMath math="\kappa \geq |\mathcal{L}| + \aleph_0" /> を満たす任意の基数 <InlineMath math="\kappa" /> に対し、<InlineMath math="T" /> は濃度ちょうど <InlineMath math="\kappa" /> のモデルをもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>新しい定数 <InlineMath math="c_i" />（<InlineMath math="i \in I" />、<InlineMath math="|I| = \kappa" />）を加え、<InlineMath math="T' = T \cup \{c_i \neq c_j \mid i \neq j\}" /> とする。有限部分集合に現れる定数は有限個なので、<InlineMath math="T" /> の無限モデルでそれらを相異なる元と解釈できる。コンパクト性定理により <InlineMath math="T'" /> はモデルをもち、したがって無矛盾である。<InlineMath math="T'" /> の言語の大きさは <InlineMath math="\kappa" /> なので、モデル存在定理により、濃度 <InlineMath math="\kappa" /> 以下のモデル <InlineMath math="\mathcal{M}" /> がとれる。<InlineMath math="c_i" /> の解釈はすべて異なるので、<InlineMath math="\mathcal{M}" /> の濃度は <InlineMath math="\kappa" /> 以上である。よって濃度は <InlineMath math="\kappa" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 5.4-2 (非可算な「算術」)">
                <p><InlineMath math="\mathrm{Th}(\mathbb{N})" /> は無限モデル <InlineMath math="\mathbb{N}" /> をもつので、実数の濃度のモデルももつ。一階の文だけでは、自然数の全体を同型を除いて特定することはできない。</p>
            </ContentBox>
            <p className="leading-relaxed">したがって、無限構造を持つ理論は、決して一つの構造だけを特定できません。次に望めるのは、同じ濃度のモデルが一つしかないことです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">範疇性と完全性</h2>
            <p className="leading-relaxed">理論の性質を、モデルの一意性から導く方法があります。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (範疇性と完全な理論)">
                <p>無矛盾な理論 <InlineMath math="T" /> が、任意の文 <InlineMath math="\sigma" /> について <InlineMath math="T \vdash \sigma" /> または <InlineMath math="T \vdash \neg\sigma" /> を満たすとき、<InlineMath math="T" /> は<b>完全（complete）</b>であるという。濃度 <InlineMath math="\kappa" /> の <InlineMath math="T" /> のモデルがすべて同型であるとき（かつそのようなモデルがあるとき）、<InlineMath math="T" /> は <InlineMath math="\kappa" />-<b>範疇的（はんちゅうてき、categorical）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (集合の理論)">
                <p>記号のない言語で、<InlineMath math="T_\infty = \{\lambda_n \mid n \geq 2\}" /> は「無限集合の理論」である。濃度が等しい集合の間には全単射があるので、<InlineMath math="T_\infty" /> はすべての無限基数 <InlineMath math="\kappa" /> で <InlineMath math="\kappa" />-範疇的である。</p>
            </ContentBox>
            <p className="leading-relaxed">範疇性は、完全性の判定に使えます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (ウォシュ＝ヴォートの判定法)">
                <p>可算な言語の無矛盾な理論 <InlineMath math="T" /> が有限モデルをもたず、ある無限基数 <InlineMath math="\kappa" /> で <InlineMath math="\kappa" />-範疇的ならば、<InlineMath math="T" /> は完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> が完全でないとすると、ある文 <InlineMath math="\sigma" /> について <InlineMath math="T \cup \{\sigma\}" /> と <InlineMath math="T \cup \{\neg\sigma\}" /> はともに無矛盾である。それぞれのモデルがあり、仮定により無限モデルである。上方レーベンハイム＝スコーレムの定理により、濃度 <InlineMath math="\kappa" /> の <InlineMath math="T \cup \{\sigma\}" /> のモデルと <InlineMath math="T \cup \{\neg\sigma\}" /> のモデルがとれる。範疇性により両者は同型であるが、<InlineMath math="\sigma" /> の真偽が異なるので、Theorem 3.2-3 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">代表的な応用が、稠密な全順序の理論です。</p>

            <ContentBox type="theorem" title="Theorem 5.4-4 (カントールの定理)">
                <p>端点のない稠密な全順序の理論 <InlineMath math="\mathrm{DLO}" /> は <InlineMath math="\aleph_0" />-範疇的であり、したがって完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可算なモデル <InlineMath math="A = \{a_0, a_1, \dots\}" />、<InlineMath math="B = \{b_0, b_1, \dots\}" /> をとる。順序を保つ有限の対応を、交互に拡張していく（<b>往復論法、back-and-forth</b>）。偶数段階では、まだ対応のない <InlineMath math="a_i" /> で番号最小のものをとる。それが定義域の元と比べてどの区間にあるかに応じて、<InlineMath math="B" /> の対応する区間から元を選ぶ。<InlineMath math="B" /> は稠密で端点がないので、そのような元がある。奇数段階では <InlineMath math="A" /> と <InlineMath math="B" /> の役割を入れ替える。すべての段階の合併は、<InlineMath math="A" /> から <InlineMath math="B" /> への順序を保つ全単射である。</p>
                <p><InlineMath math="\mathrm{DLO}" /> のモデルは稠密なので無限である。Theorem 5.4-3 により <InlineMath math="\mathrm{DLO}" /> は完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">例を通して、内容を確認しましょう。</p>

            <ContentBox type="example" title="Example 5.4-4 (有理数と実数)">
                <p><InlineMath math="(\mathbb{Q}, <)" /> と <InlineMath math="(\mathbb{R}, <)" /> はともに <InlineMath math="\mathrm{DLO}" /> のモデルである。完全性により、両者は同じ文を真にする。上限の存在のような、両者を区別する性質は、部分集合への量化を必要とし、一階の文では書けない。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、集合論に適用すると、一見矛盾に見える結論が現れます。</p>

            <ContentBox type="example" title="Example 5.4-5 (スコーレムのパラドックス)">
                <p>集合論の公理系 ZFC が無矛盾ならば、下方定理により可算なモデル <InlineMath math="\mathcal{M}" /> がある。ところが ZFC は「非可算集合が存在する」ことを証明するので、<InlineMath math="\mathcal{M}" /> の中にも「非可算」な元がある。これは矛盾ではない。<InlineMath math="\mathcal{M}" /> での非可算性とは、「自然数からの全射が <InlineMath math="\mathcal{M}" /> の中に存在しない」ことである。外から見れば全射があっても、それが <InlineMath math="\mathcal{M}" /> の元でなければよい。</p>
            </ContentBox>
            <p className="leading-relaxed">「可算かどうか」は、どのような写像が存在する世界で考えるかに依存する、相対的な概念なのです。</p>

            <ContentBox type="remark" title="一階述語論理の特徴づけ">
                <p>コンパクト性と下方レーベンハイム＝スコーレムの性質は、一階述語論理の弱点に見えます。しかしリンドストレームは1969年、この2つの性質をともにもつ論理のうちで、一階述語論理が最も表現力の強いものであることを示しました。表現力と扱いやすさの間には、避けられない均衡があります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可算な言語の理論がモデルをもてば、高々可算なモデルをもつ。</li>
                    <li>無限モデルをもつ理論は、十分大きいすべての濃度のモデルをもつ。</li>
                    <li>有限モデルがなく、ある濃度で範疇的な理論は完全である。</li>
                    <li>スコーレムのパラドックスは、可算性が相対的な概念であることを示す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
