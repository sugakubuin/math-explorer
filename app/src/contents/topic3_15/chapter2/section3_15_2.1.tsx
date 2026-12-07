import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FirstOrderLanguages() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">命題論理では「すべての自然数には次の数がある」といった文の内部を分析できません。対象を指す表現と、対象についての述語、そして「すべて」「ある」を扱える論理が必要です。これが<b>一階述語論理（first-order logic、第一階述語論理、述語論理 predicate logic）</b>です。本節では、その言語の部品と、対象を指す表現である項を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">形式言語の構成要素</h2>
            <p className="leading-relaxed">扱う数学の分野ごとに、必要な定数や演算や関係の記号は異なります。そこで、分野ごとに記号の組を指定します。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (一階の言語)">
                <p><b>一階の言語（first-order language、シグネチャ signature）</b> <InlineMath math="\mathcal{L}" /> とは、次の記号の集合の組である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><b>定数記号（constant symbol）</b></li>
                    <li>各 <InlineMath math="n \geq 1" /> についての <InlineMath math="n" /> 項<b>関数記号（function symbol）</b></li>
                    <li>各 <InlineMath math="n \geq 1" /> についての <InlineMath math="n" /> 項<b>述語記号（predicate symbol、関係記号 relation symbol）</b></li>
                </ul>
                <p>どの言語にも共通して、次の<b>論理記号</b>を使う。可算無限個の<b>変数（variable）</b> <InlineMath math="v_0, v_1, v_2, \dots" />、結合子 <InlineMath math="\neg, \to" />、<b>全称量化子（universal quantifier）</b> <InlineMath math="\forall" />、<b>等号</b> <InlineMath math="=" />、括弧とコンマである。</p>
                <p>記号の個数を <InlineMath math="|\mathcal{L}|" /> と書き、定数・関数・述語の記号が高々可算個のとき <InlineMath math="\mathcal{L}" /> を<b>可算な言語</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (代表的な言語)">
                <ul className="list-disc list-inside space-y-1">
                    <li>群の言語 <InlineMath math="\{e, \cdot, {}^{-1}\}" />：定数記号 <InlineMath math="e" />、2項関数記号 <InlineMath math="\cdot" />、1項関数記号 <InlineMath math="{}^{-1}" /></li>
                    <li>順序の言語 <InlineMath math="\{<\}" />：2項述語記号 <InlineMath math="<" /></li>
                    <li>順序環の言語 <InlineMath math="\{0, 1, +, -, \cdot, <\}" /></li>
                    <li>算術の言語 <InlineMath math="\{0, S, +, \cdot\}" />：<InlineMath math="S" /> は1項関数記号</li>
                    <li>集合論の言語 <InlineMath math="\{\in\}" />：2項述語記号 <InlineMath math="\in" /> だけ</li>
                </ul>
            </ContentBox>
            <p className="leading-relaxed">記号には、この段階では何の意味もありません。<InlineMath math="+" /> が足し算を表すかどうかは、Chapter 3 で解釈を与えて初めて決まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">項の帰納的定義</h2>
            <p className="leading-relaxed">次に、「対象を指し示す表現」を定義します。数学の式でいえば <InlineMath math="x + 1" /> や <InlineMath math="(x \cdot y) + z" /> にあたるものです。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (項)">
                <p><InlineMath math="\mathcal{L}" /> の<b>項（term）</b>とは、次の規則を有限回適用して得られる記号列である。</p>
                <p>(i) 変数と定数記号は項である。</p>
                <p>(ii) <InlineMath math="f" /> が <InlineMath math="n" /> 項関数記号で <InlineMath math="t_1, \dots, t_n" /> が項ならば、<InlineMath math="f(t_1, \dots, t_n)" /> は項である。</p>
                <p>変数を含まない項を<b>閉項（closed term、基礎項 ground term）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (算術の言語の項)">
                <p><InlineMath math="0" />、<InlineMath math="v_0" />、<InlineMath math="S(0)" />、<InlineMath math="+(v_0, S(0))" /> はすべて項である。2項関数記号は、読みやすさのため <InlineMath math="v_0 + S(0)" /> のように中置で書く。<InlineMath math="0" />、<InlineMath math="S(0)" />、<InlineMath math="S(S(0)) + 0" /> は閉項である。一方 <InlineMath math="v_0 = 0" /> は、項ではなく次節で定める論理式である。</p>
            </ContentBox>
            <p className="leading-relaxed">項も帰納的に定義されているので、論理式の場合と同じように帰納法と再帰的定義が使えます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (項の帰納法と一意可読性)">
                <p>次が成り立つ。</p>
                <p>(1) 変数と定数記号が性質 <InlineMath math="P" /> をもち、<InlineMath math="t_1, \dots, t_n" /> が <InlineMath math="P" /> をもてば <InlineMath math="f(t_1, \dots, t_n)" /> も <InlineMath math="P" /> をもつならば、すべての項が <InlineMath math="P" /> をもつ。</p>
                <p>(2) 変数でも定数記号でもない項は、<InlineMath math="f(t_1, \dots, t_n)" /> の形にただ一通りに表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="P" /> をもたない項があるとし、規則の適用回数が最小のものを <InlineMath math="t" /> とする。<InlineMath math="t" /> は変数でも定数記号でもないので <InlineMath math="f(t_1, \dots, t_n)" /> の形であり、各 <InlineMath math="t_i" /> は最小性により <InlineMath math="P" /> をもつ。仮定から <InlineMath math="t" /> も <InlineMath math="P" /> をもち、矛盾する。</p>
                <p>(2) (1) により、どの項の真の始切片も項でないことがわかる。実際、真の始切片は左括弧が右括弧より多いか、関数記号1文字だけである。<InlineMath math="f(t_1, \dots, t_n) = g(s_1, \dots, s_m)" /> ならば、先頭の記号から <InlineMath math="f = g" />、<InlineMath math="n = m" /> である。<InlineMath math="t_1" /> と <InlineMath math="s_1" /> は一方が他方の始切片なので <InlineMath math="t_1 = s_1" /> となり、順に <InlineMath math="t_i = s_i" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一意可読性があるので、項の「値」を <InlineMath math="t_i" /> の値から定める、という定義が矛盾なく行えます。次に、項がどれだけあるかを確認しておきます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (可算な言語の項の個数)">
                <p><InlineMath math="\mathcal{L}" /> が可算な言語ならば、<InlineMath math="\mathcal{L}" /> の項全体は可算無限集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>項は、可算個の記号からなる有限の記号列である。可算集合の有限列全体は可算なので（2-4 素朴集合論）、項全体は高々可算である。一方、変数 <InlineMath math="v_0, v_1, \dots" /> はすべて項なので、無限個ある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 2.1-3 (閉項が表すもの)">
                <p>算術の言語で <InlineMath math="S" /> を <InlineMath math="n" /> 回適用した閉項 <InlineMath math="S(S(\cdots S(0) \cdots))" /> を <InlineMath math="\overline{n}" /> と書き、<InlineMath math="n" /> の<b>数項（numeral）</b>と呼ぶ。たとえば <InlineMath math="\overline{2} = S(S(0))" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">数項のように、言語の中の表現が数学の対象の「名前」になることが、後の議論の鍵になります。</p>

            <ContentBox type="remark" title="「一階」の意味">
                <p>一階述語論理では、変数が動くのは対象だけです。対象の集合や関数を変数にして「すべての部分集合について」と量化する論理は<b>二階述語論理</b>と呼ばれます。二階論理は表現力が高い反面、後で扱う完全性定理やコンパクト性定理が成り立ちません。通常の数学は、集合論という一階の理論の中で「集合」を対象とすることで表現されます（Chapter 7）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一階の言語は、定数記号・関数記号・述語記号を指定して定まる。</li>
                    <li>項は、変数と定数記号から関数記号を使って帰納的に作る。</li>
                    <li>項は一通りに読め、帰納法と再帰的定義が使える。</li>
                    <li>可算な言語の項は可算無限個である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
