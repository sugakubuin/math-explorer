import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1 } from '../figures/Figures';

export default function LLAndLRParsing() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">コンパイラは、プログラムの文字列を、文法に従って構文木に直す構文解析を、何万行もの入力に対して、ほとんど瞬時に行います。CYK 法のような 3 乗の手間では、とても間に合いません。そこで、文法に制限を設けて、入力を左から右へ 1 回だけ読み、次の 1 文字（先読み）だけを見て、規則を決定的に選べるようにします。</p>

            <p className="leading-relaxed">この節では、2 つの代表的な方法を学びます。1 つは、導出を、開始記号から下へ向かって予測する、LL(1) 法（上から下の解析）で、規則の選択に必要な集合 FIRST と FOLLOW を定義します。もう 1 つは、入力を読みながら、すでに読んだ部分を、規則の右辺と見つけて左辺に戻していく、LR 法（下から上の解析）で、LR(0) 項目と状態の機械を使います。実装では、第 3 章で調べたプッシュダウンオートマトンの考え方が、そのまま使われています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">FIRST と FOLLOW</h2>

            <p className="leading-relaxed">次の 1 文字だけで、使う規則を決めるには、「ある記号列から導出される語が、どの文字で始まりうるか」と、「ある非終端記号の直後に、どの文字が来うるか」を知っておく必要があります。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (FIRST と FOLLOW)">
                <p>文脈自由文法 <InlineMath math="G = (V, \Sigma, P, S)" /> と、記号列 <InlineMath math="\alpha \in (V \cup \Sigma)^*" /> に対し、次を定める。<InlineMath math="\alpha" /> が<b>消去可能（nullable）</b>であるとは、<InlineMath math="\alpha \Rightarrow^* \varepsilon" /> のことである。</p>
                <BlockMath math="\mathrm{FIRST}(\alpha) = \{a \in \Sigma \mid \alpha \Rightarrow^* a\beta\}" />
                <BlockMath math="\mathrm{FOLLOW}(A) = \{a \in \Sigma \cup \{\$\} \mid S\$ \Rightarrow^* \alpha Aa\beta\}" />
                <p>ここで <InlineMath math="\$" /> は、入力の末尾を表す記号である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (数式の文法の FIRST と FOLLOW)">
                <p>次の文法で、開始記号を <InlineMath math="E" /> とする。</p>
                <BlockMath math="\begin{aligned} E &\to TE', & E' &\to +TE' \mid \varepsilon, \\ T &\to FT', & T' &\to {*}FT' \mid \varepsilon, \\ F &\to (E) \mid a \end{aligned}" />
                <p className="mt-2">消去可能なのは <InlineMath math="E'" /> と <InlineMath math="T'" /> である。<InlineMath math="\mathrm{FIRST}(E) = \mathrm{FIRST}(T) = \mathrm{FIRST}(F) = \{(, a\}" />、<InlineMath math="\mathrm{FIRST}(E') = \{+\}" />、<InlineMath math="\mathrm{FIRST}(T') = \{*\}" /> である。FOLLOW は、規則の右辺で後ろに続く記号から求まる。<InlineMath math="\mathrm{FOLLOW}(E) = \mathrm{FOLLOW}(E') = \{), \$\}" /> であり、<InlineMath math="T" /> の後ろには <InlineMath math="E'" /> が続き、<InlineMath math="E'" /> が消去可能なので <InlineMath math="\mathrm{FOLLOW}(T) = \mathrm{FOLLOW}(T') = \{+, ), \$\}" /> である。<InlineMath math="F" /> の後ろには <InlineMath math="T'" /> が続くので <InlineMath math="\mathrm{FOLLOW}(F) = \{*, +, ), \$\}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">LL(1) 構文解析</h2>

            <p className="leading-relaxed">上から下の解析では、開始記号から出発して、次に読む 1 文字を手がかりに、規則を 1 つ選びます。選び方が、常に 1 通りに決まるための条件を、FIRST と FOLLOW で述べます。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (LL(1) 文法)">
                <p>文法 <InlineMath math="G" /> が <b>LL(1)</b> であるとは、同じ非終端記号 <InlineMath math="A" /> の、異なる 2 つの規則 <InlineMath math="A \to \alpha" /> と <InlineMath math="A \to \beta" /> のどの組についても、次の 3 つの条件が成り立つことである。</p>
                <p>(1) <InlineMath math="\mathrm{FIRST}(\alpha) \cap \mathrm{FIRST}(\beta) = \varnothing" /> である。</p>
                <p>(2) <InlineMath math="\alpha" /> と <InlineMath math="\beta" /> のうち、消去可能なものは高々 1 つである。</p>
                <p>(3) <InlineMath math="\beta" /> が消去可能ならば、<InlineMath math="\mathrm{FIRST}(\alpha) \cap \mathrm{FOLLOW}(A) = \varnothing" /> である（<InlineMath math="\alpha" /> が消去可能な場合も同様）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (Example 5.2-1 の文法は LL(1))">
                <p>Example 5.2-1 の文法で、同じ非終端記号の規則の組を調べる。<InlineMath math="E' \to +TE'" /> と <InlineMath math="E' \to \varepsilon" /> では、<InlineMath math="\mathrm{FIRST}(+TE') = \{+\}" /> で、右辺 <InlineMath math="\varepsilon" /> が消去可能であり、<InlineMath math="\{+\} \cap \mathrm{FOLLOW}(E') = \{+\} \cap \{), \$\} = \varnothing" /> が成り立つ。<InlineMath math="T'" /> の組も同様である。<InlineMath math="F \to (E)" /> と <InlineMath math="F \to a" /> では、<InlineMath math="\{(\} \cap \{a\} = \varnothing" /> である。したがって、この文法は LL(1) である。</p>
                <p className="mt-2">解析表は、次の先読みと、非終端記号の組に、使う規則を 1 つ決める。たとえば <InlineMath math="M[E, a]" /> と <InlineMath math="M[E, (]" /> は <InlineMath math="E \to TE'" />、<InlineMath math="M[E', +]" /> は <InlineMath math="E' \to +TE'" />、<InlineMath math="M[E', )]" /> と <InlineMath math="M[E', \$]" /> は <InlineMath math="E' \to \varepsilon" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">LL(1) の条件は、規則の選び方が一意であることを保証します。解析器は、スタックの上の非終端記号を、表で選んだ規則の右辺に置き換え、終端記号が上に来たら、入力と照合して下ろします。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (LL(1) 文法の予測解析)">
                <p>文法 <InlineMath math="G" /> が LL(1) ならば、次が成り立つ。</p>
                <p>(1) 入力の次の 1 文字を見て、使う規則が、高々 1 つに決まる。</p>
                <p>(2) 解析器は、<InlineMath math="w \in L(G)" /> なら <InlineMath math="w" /> の最左導出を出力して受理し、<InlineMath math="w \notin L(G)" /> なら拒否する。</p>
                <p>(3) <InlineMath math="G" /> は曖昧でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 最左導出の途中で、現在の形の最も左の非終端記号が <InlineMath math="A" />、残りの入力の先頭が <InlineMath math="a" /> とする。ここで <InlineMath math="A \to \alpha" /> を使って、この入力が導出できるためには、<InlineMath math="a \in \mathrm{FIRST}(\alpha)" />、または、<InlineMath math="\alpha" /> が消去可能で <InlineMath math="a \in \mathrm{FOLLOW}(A)" /> であることが必要である（FOLLOW の定義による）。LL(1) の条件 (1)(2)(3) は、この必要条件をみたす規則が、高々 1 つであることを保証する。</p>
                <p className="mt-2">(2) 解析器の各ステップは、最左導出の 1 ステップ、または、終端記号の照合に対応する。(1) により、各ステップの選択は一意で、入力が <InlineMath math="L(G)" /> に属するなら、それに至る最左導出に沿って進むので、受理に至る。属さないなら、どこかで、使える規則か照合が尽きて拒否する。</p>
                <p className="mt-2">(3) (1) により、語 <InlineMath math="w \in L(G)" /> の最左導出は、各ステップで規則が一意に決まるので、ただ 1 つである。Corollary 3.1-1 により、<InlineMath math="G" /> は曖昧でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">LL(1) の条件を、そのままの数式の文法はみたしません。左再帰（<InlineMath math="E \to E + T" /> のように、右辺が左辺の記号で始まる規則）があると、条件 (1) が崩れるからです。左再帰は、規則の書き換えで除けます。</p>

            <ContentBox type="example" title="Example 5.2-3 (左再帰の除去)">
                <p>文法 <InlineMath math="E \to E + T \mid T" /> は、<InlineMath math="\mathrm{FIRST}(E + T) = \mathrm{FIRST}(T) = \mathrm{FIRST}(T)" /> と重なるので、条件 (1) をみたさず、LL(1) でない。一般に、<InlineMath math="A \to A\alpha \mid \beta" /> を、次の 2 つの規則群に置き換えると、同じ言語が、左再帰なしで生成される。</p>
                <BlockMath math="A \to \beta A', \qquad A' \to \alpha A' \mid \varepsilon" />
                <p className="mt-2">これを <InlineMath math="E \to E + T \mid T" /> に適用すると、<InlineMath math="E \to TE',\ E' \to +TE' \mid \varepsilon" /> となり、Example 5.2-1 の文法が得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">LR 構文解析</h2>

            <p className="leading-relaxed">下から上の解析では、入力を左から読みながら、規則の右辺と一致する部分が見つかるたびに、左辺に置き換える（還元する）操作を行います。どこまで読んだかと、どの規則の途中にいるかを、点 <InlineMath math="\cdot" /> で表します。</p>

            <ContentBox type="definition" title="Definition 5.2-3 (LR(0) 項目)">
                <p>文法 <InlineMath math="G" /> に、新しい開始記号 <InlineMath math="S'" /> と規則 <InlineMath math="S' \to S" /> を加えた拡大文法を考える。規則 <InlineMath math="A \to \alpha\beta" /> の右辺に点を 1 つ置いた <InlineMath math="A \to \alpha \cdot \beta" /> を、<b>LR(0) 項目（item）</b>という。項目の集合 <InlineMath math="I" /> に対し、次を定める。</p>
                <p>(1) <b>閉包</b> <InlineMath math="\mathrm{closure}(I)" /> は、<InlineMath math="I" /> を含み、<InlineMath math="A \to \alpha \cdot B\beta" /> が属するとき、<InlineMath math="B" /> の規則 <InlineMath math="B \to \gamma" /> のすべてに対する <InlineMath math="B \to \cdot \gamma" /> も属する、最小の集合である。</p>
                <p>(2) <b>遷移</b>は、記号 <InlineMath math="X" /> に対し、<InlineMath math="\mathrm{goto}(I, X) = \mathrm{closure}(\{A \to \alpha X \cdot \beta \mid A \to \alpha \cdot X\beta \in I\})" /> である。</p>
                <p><InlineMath math="\mathrm{closure}(\{S' \to \cdot S\})" /> から、<InlineMath math="\mathrm{goto}" /> で到達できる項目集合を状態とする機械を、<b>LR(0) オートマトン</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-4 (S → (S) | a の LR(0) オートマトン)">
                <p>文法 <InlineMath math="S \to (S) \mid a" /> を拡大する。初期状態は、次のとおりである。</p>
                <BlockMath math="I_0 = \{S' \to \cdot S,\ S \to \cdot (S),\ S \to \cdot a\}" />
                <p className="mt-2">続く状態は、<InlineMath math="I_1 = \mathrm{goto}(I_0, S) = \{S' \to S \cdot\}" />、<InlineMath math="I_2 = \mathrm{goto}(I_0, ()= \{S \to (\cdot S),\ S \to \cdot (S),\ S \to \cdot a\}" />、<InlineMath math="I_3 = \mathrm{goto}(I_0, a) = \{S \to a \cdot\}" />、<InlineMath math="I_4 = \mathrm{goto}(I_2, S) = \{S \to (S \cdot )\}" />、<InlineMath math="I_5 = \mathrm{goto}(I_4, )) = \{S \to (S) \cdot\}" /> である。<InlineMath math="\mathrm{goto}(I_2, () = I_2" />、<InlineMath math="\mathrm{goto}(I_2, a) = I_3" /> であり、状態は 6 個で閉じる。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>Example 5.2-4 の LR(0) オートマトン。各状態に、項目の集合を書いた。点が右端にある項目（<InlineMath math="I_1, I_3, I_5" />）では、還元ができる。</>}>
                <Fig5_2_1 />
            </Figure>

            <p className="leading-relaxed">解析器は、状態のスタックと入力を使って動きます。動作は、先読みの文字と状態から決まります。点が右端にある項目の状態で、還元してよいかどうかを、FOLLOW を使って判断する方法を、SLR(1) といいます。</p>

            <ContentBox type="definition" title="Definition 5.2-4 (シフト還元解析と SLR(1))">
                <p><b>シフト還元解析（shift-reduce parsing）</b>は、状態のスタックと残りの入力をもち、次の動作をする。(シフト) 状態 <InlineMath math="I" /> で先読みが <InlineMath math="a" /> で、<InlineMath math="A \to \alpha \cdot a\beta \in I" /> なら、<InlineMath math="a" /> を読み、状態 <InlineMath math="\mathrm{goto}(I, a)" /> をスタックに積む。(還元) 状態 <InlineMath math="I" /> が項目 <InlineMath math="A \to \alpha \cdot" /> をもち、先読み <InlineMath math="a" /> が <InlineMath math="\mathrm{FOLLOW}(A)" /> に属するなら、<InlineMath math="|\alpha|" /> 個の状態をスタックから下ろし、一番上の状態 <InlineMath math="J" /> について <InlineMath math="\mathrm{goto}(J, A)" /> を積む。(受理) 状態が <InlineMath math="S' \to S \cdot" /> をもち、先読みが <InlineMath math="\$" /> なら受理する。文法が、どの状態でも、動作が高々 1 つに決まる（衝突がない）とき、<b>SLR(1) 文法</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-5 (((a)) の解析)">
                <p>Example 5.2-4 の文法で、語 <InlineMath math="((a))" /> を解析する。<InlineMath math="\mathrm{FOLLOW}(S) = \{), \$\}" /> である。状態のスタックは、次のように変わる。</p>
                <BlockMath math="\begin{aligned} [0] &\xrightarrow{\text{shift }(} [0,2] \xrightarrow{\text{shift }(} [0,2,2] \\ &\xrightarrow{\text{shift }a} [0,2,2,3] \xrightarrow{S \to a} [0,2,2,4] \\ &\xrightarrow{\text{shift }) } [0,2,2,4,5] \xrightarrow{S \to (S)} [0,2,4] \\ &\xrightarrow{\text{shift }) } [0,2,4,5] \xrightarrow{S \to (S)} [0,1] \end{aligned}" />
                <p className="mt-2">最後に、状態 1 で先読みが <InlineMath math="\$" /> なので、受理する。還元は、状態 3 と状態 5 だけで、先読みは <InlineMath math="), \$" /> のどちらかなので、衝突がなく、この文法は SLR(1) である。還元の順序は、構文木を、葉から根へ作る順（最右導出の逆順）である。</p>
            </ContentBox>

            <p className="leading-relaxed">実際のソフトウェアでの使われ方について、補足します。</p>

            <ContentBox type="remark" title="LL と LR、そして実際の道具">
                <p>LR 法は、LL 法より、はるかに広い範囲の文法を扱えます。先読みを増やした LR(1) や、状態を統合して小さくした LALR(1) が、yacc や bison などの、構文解析器の生成系で使われています。LL 法は、手で書きやすいので、再帰下降構文解析として、手書きの解析器や、ANTLR などで使われます。どちらも、文法から、プッシュダウンオートマトンに相当する解析器を、自動生成する点では、同じです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、同じ理論を、もう一方の側、正規表現のマッチングに応用します。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>FIRST と FOLLOW は、規則の選択に必要な先読みの集合である。LL(1) 文法では、次の 1 文字だけで、規則が一意に決まり、予測解析ができ、文法は曖昧でない（Theorem 5.2-1）。左再帰は書き換えで除ける。</li>
                    <li>LR 法は、LR(0) 項目の状態機械と、シフト還元の動作で、入力を下から上へ解析する。還元を FOLLOW で制限したものが SLR(1) である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
