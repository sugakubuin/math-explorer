import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompletenessTheoremStatement() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">健全性定理により、証明できる式は論理的帰結です。逆に、論理的帰結はすべて証明できるでしょうか。1929年にゲーデル（K. Gödel）は、この問いに肯定的な答えを与えました。本節ではその主張と意味を整理し、証明は次節で行います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の主張</h2>
            <p className="leading-relaxed">完全性定理は、次の形で述べられます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (ゲーデルの完全性定理)">
                <p>任意の言語の論理式の集合 <InlineMath math="\Gamma" /> と論理式 <InlineMath math="\varphi" /> について、<InlineMath math="\Gamma \models \varphi" /> ならば次が成り立つ。</p>
                <BlockMath math="\Gamma \vdash \varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次節の Theorem 5.2-2 により、無矛盾な理論はモデルをもつ。この事実から結論を導くことを、以下の Proposition 5.1-1 と Proposition 5.1-2 で示す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明の核心は、「無矛盾な理論からモデルを作る」ことにあります。この形への言い換えを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (モデル存在との関係)">
                <p>すべての無矛盾な理論がモデルをもつならば、理論 <InlineMath math="T" /> と文 <InlineMath math="\sigma" /> について、<InlineMath math="T \models \sigma" /> ならば <InlineMath math="T \vdash \sigma" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対偶を示す。<InlineMath math="T \vdash \sigma" /> でないとする。Theorem 4.2-1 (3) により、<InlineMath math="T \cup \{\neg\sigma\}" /> は無矛盾である。仮定により、そのモデル <InlineMath math="\mathcal{M}" /> がある。<InlineMath math="\mathcal{M}" /> は <InlineMath math="T" /> のモデルで <InlineMath math="\sigma" /> が偽なので、<InlineMath math="T \models \sigma" /> は成り立たない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.1-1 (群論の定理は証明できる)">
                <p>「すべての元が <InlineMath math="x \cdot x = e" /> を満たす群は可換である」という文は、すべての群で真なので <InlineMath math="T_{\mathrm{grp}}" /> の論理的帰結である。完全性定理により、群の公理からの形式的証明が必ず存在する。</p>
            </ContentBox>
            <p className="leading-relaxed">自由変数を含む論理式の場合は、変数を新しい定数に置き換えて、文の場合に帰着します。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (自由変数がある場合への拡張)">
                <p>すべての言語の理論と文について <InlineMath math="T \models \sigma" /> から <InlineMath math="T \vdash \sigma" /> が従うならば、論理式の集合と論理式についても同じことが成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Gamma \models \varphi" /> とする。各変数 <InlineMath math="x" /> に新しい定数記号 <InlineMath math="c_x" /> を用意し、<InlineMath math="\Gamma" /> と <InlineMath math="\varphi" /> の自由出現を <InlineMath math="c_x" /> に置き換えたものを <InlineMath math="\Gamma'" />、<InlineMath math="\varphi'" /> とする。拡大した言語の構造は、<InlineMath math="c_x" /> の解釈を <InlineMath math="x" /> の値とみなせるので、<InlineMath math="\Gamma' \models \varphi'" /> である。<InlineMath math="\Gamma'" /> と <InlineMath math="\varphi'" /> は文からなるので、仮定により <InlineMath math="\Gamma' \vdash \varphi'" /> となる。</p>
                <p>この証明が使う仮定は有限個の <InlineMath math="\gamma_1', \dots, \gamma_n'" /> である。演繹定理により <InlineMath math="\vdash \gamma_1' \to (\cdots \to (\gamma_n' \to \varphi'))" /> となる。これは、<InlineMath math="\psi = \gamma_1 \to (\cdots \to (\gamma_n \to \varphi))" /> の自由変数に定数 <InlineMath math="c_x" /> を代入したものである。定数に関する一般化（Theorem 4.2-3）を繰り返すと、<InlineMath math="\psi" /> の全称閉包が証明できる。(Q1) により <InlineMath math="\vdash \psi" /> となり、演繹定理により <InlineMath math="\Gamma \vdash \varphi" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の意味</h2>
            <p className="leading-relaxed">健全性定理と合わせると、2つの関係は完全に一致します。</p>

            <ContentBox type="corollary" title="Corollary 5.1-1 (証明可能性と帰結の一致)">
                <p>論理式の集合 <InlineMath math="\Gamma" /> と論理式 <InlineMath math="\varphi" /> について、次の2条件は同値である。</p>
                <BlockMath math="\Gamma \vdash \varphi, \qquad \Gamma \models \varphi" />
                <p>特に、論理式が妥当であることと、論理公理だけから証明できることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左から右は健全性定理（Theorem 4.3-1）、右から左は完全性定理（Theorem 5.1-1）である。後半は <InlineMath math="\Gamma" /> を空集合とした場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺は「すべての構造について」という、手の届かない形の主張でした。それが「有限の記号列が一つ存在する」という形に言い換えられたのです。</p>

            <ContentBox type="corollary" title="Corollary 5.1-2 (妥当式の列挙可能性)">
                <p>可算で記号が機械的に列挙できる言語では、妥当な論理式の全体を、アルゴリズムで順に列挙できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>記号の有限列は順に列挙できる。各列について、それが形式的証明であるかどうかは、公理の形と MP の適用を確かめることで有限の手順で判定できる。証明であれば最後の行を出力する。Corollary 5.1-1 により、出力される式の全体は妥当式の全体と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 5.1-2 (半分だけの判定)">
                <p><InlineMath math="\varphi" /> が妥当ならば、この列挙はいつか <InlineMath math="\varphi" /> を出力する。しかし <InlineMath math="\varphi" /> が妥当でない場合、いくら待っても出力されないだけで、「妥当でない」と判定することはできない。実際、§3.3 の備考で述べたように、妥当性を判定するアルゴリズムは存在しない。</p>
            </ContentBox>
            <p className="leading-relaxed">このように、完全性定理は述語論理の「正しさ」を、機械的に確認できる証拠によって特徴づけています。</p>

            <ContentBox type="remark" title="ヒルベルトの問いへの答え">
                <p>1928年、ヒルベルトとアッケルマンは、述語論理の公理系が妥当式をすべて証明できるかを未解決問題として挙げました。ゲーデルは翌年の学位論文でこれを肯定的に解決しました。その直後の1931年、ゲーデルは算術の公理系については「すべての真な文を証明する」ことが不可能であることを示しました。前者は論理の完全性、後者は理論の不完全性です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完全性定理：<InlineMath math="\Gamma \models \varphi" /> ならば <InlineMath math="\Gamma \vdash \varphi" /> である。</li>
                    <li>文の場合は、「無矛盾な理論はモデルをもつ」ことに帰着する。</li>
                    <li>健全性定理と合わせて、<InlineMath math="\vdash" /> と <InlineMath math="\models" /> は一致する。</li>
                    <li>系として、妥当式の全体は列挙可能である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
