import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function ChomskyNormalForm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">文脈自由文法の規則は、右辺に任意の記号列を置けるので、形が多様です。そのまま性質を調べようとすると、場合分けが多くなります。そこで、規則の形を、ごく単純なものだけに制限しても、生成できる言語の族が変わらないことを示します。この、規則の形をそろえた文法を、標準形といいます。</p>

            <p className="leading-relaxed">この節では、チョムスキー標準形を定義し、この形の文法では、長さ <InlineMath math="n" /> の語の導出がちょうど <InlineMath math="2n - 1" /> ステップになることを示します。そのうえで、任意の文脈自由文法を標準形に直す手順を、3 つの補題（空規則の除去、単位規則の除去、終端記号の置き換えと規則の分割）に分けて証明し、定理にまとめます。標準形は、§3.4 のポンプの補題と、第 5 章の構文解析のアルゴリズムで使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チョムスキー標準形</h2>

            <ContentBox type="definition" title="Definition 3.2-1 (チョムスキー標準形)">
                <p>文脈自由文法 <InlineMath math="G = (V, \Sigma, P, S)" /> が<b>チョムスキー標準形（Chomsky normal form, CNF）</b>であるとは、すべての規則が次のどれかの形であることをいう。</p>
                <BlockMath math="A \to BC, \qquad A \to a, \qquad S \to \varepsilon" />
                <p>ここで <InlineMath math="A, B, C \in V" />、<InlineMath math="a \in \Sigma" /> であり、規則 <InlineMath math="S \to \varepsilon" /> は、開始記号 <InlineMath math="S" /> がどの規則の右辺にも現れないときに限って、許される。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (a^n b^n のチョムスキー標準形)">
                <p>非終端記号を <InlineMath math="S_0, S, A, B, C" />、開始記号を <InlineMath math="S_0" /> とし、規則を次のようにする。</p>
                <BlockMath math="\begin{aligned} S_0 &\to AC \mid AB \mid \varepsilon, \\ S &\to AC \mid AB, \\ C &\to SB, \\ A &\to a, \qquad B \to b \end{aligned}" />
                <p className="mt-2">この文法は、チョムスキー標準形で、言語 <InlineMath math="\{a^nb^n \mid n \ge 0\}" /> を生成する。<InlineMath math="S" /> は <InlineMath math="n \ge 1" /> の語 <InlineMath math="a^nb^n" /> を生成し、<InlineMath math="S \to AB" /> が <InlineMath math="ab" /> を、<InlineMath math="S \to AC" /> と <InlineMath math="C \to SB" /> が、内側の語の両側に <InlineMath math="a" /> と <InlineMath math="b" /> を付ける。開始記号 <InlineMath math="S_0" /> は右辺に現れないので、規則 <InlineMath math="S_0 \to \varepsilon" /> が許される。</p>
            </ContentBox>

            <p className="leading-relaxed">この形の文法では、構文木が二分木になるので、導出のステップ数が、語の長さだけで決まります。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (導出のステップ数)">
                <p>文法 <InlineMath math="G" /> がチョムスキー標準形で、<InlineMath math="w \in L(G)" /> の長さが <InlineMath math="n \ge 1" /> ならば、<InlineMath math="S \Rightarrow^* w" /> の導出は、どれもちょうど <InlineMath math="2n - 1" /> ステップである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>導出に現れる文形の長さを考える。開始記号 <InlineMath math="S" /> の長さは 1 で、最後の語 <InlineMath math="w" /> の長さは <InlineMath math="n" /> である。規則 <InlineMath math="A \to BC" /> を適用すると、文形の長さは 1 増え、規則 <InlineMath math="A \to a" /> を適用しても長さは変わらない。<InlineMath math="n \ge 1" /> のとき、規則 <InlineMath math="S \to \varepsilon" /> は使われない（<InlineMath math="S" /> が右辺に現れないので、一度使うと導出が終わるため）。したがって、<InlineMath math="A \to BC" /> を使うステップの個数は <InlineMath math="n - 1" /> である。また、<InlineMath math="w" /> の各文字は、規則 <InlineMath math="A \to a" /> のちょうど 1 回の適用で生じるので、このステップの個数は <InlineMath math="n" /> である。合計で <InlineMath math="(n - 1) + n = 2n - 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を、Example 3.2-1 の文法で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (aabb の導出のステップ数)">
                <p>Example 3.2-1 の文法で、<InlineMath math="aabb" /> の導出は、次の 7 ステップである。</p>
                <BlockMath math="\begin{aligned} S_0 &\Rightarrow AC \Rightarrow aC \Rightarrow aSB \\ &\Rightarrow aABB \Rightarrow aaBB \Rightarrow aabB \Rightarrow aabb \end{aligned}" />
                <p className="mt-2">語の長さは <InlineMath math="n = 4" /> なので、<InlineMath math="2n - 1 = 7" /> と一致する。規則 <InlineMath math="A \to BC" /> の形は 3 回（<InlineMath math="S_0 \to AC" />、<InlineMath math="C \to SB" />、<InlineMath math="S \to AB" />）、<InlineMath math="A \to a" /> の形は 4 回使われている。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>Example 3.2-2 の構文木。チョムスキー標準形の構文木は二分木で、内部の頂点が 3 個、葉の直前の頂点が 4 個である。</>}>
                <Fig3_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準形への変換</h2>

            <p className="leading-relaxed">任意の文法を標準形に直す手順は、3 段階です。まず、空語を生成する規則を除き、次に、非終端記号を 1 つだけ右辺にもつ規則（単位規則）を除き、最後に、残った規則を二分の形に整えます。最初の段階では、空語を生成できる非終端記号を知る必要があります。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (消去可能な非終端記号、空規則、単位規則)">
                <p>非終端記号 <InlineMath math="A" /> が<b>消去可能（nullable）</b>であるとは、<InlineMath math="A \Rightarrow^* \varepsilon" /> が成り立つことである。規則 <InlineMath math="A \to \varepsilon" /> を<b>空規則（<InlineMath math="\varepsilon" />-rule）</b>、規則 <InlineMath math="A \to B" />（<InlineMath math="B \in V" />）を<b>単位規則（unit rule）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (消去可能な非終端記号の求め方)">
                <p>文法 <InlineMath math="S \to AB \mid a,\ A \to aA \mid \varepsilon,\ B \to bB \mid \varepsilon" /> で、消去可能な記号を求める。空規則をもつ <InlineMath math="A, B" /> は消去可能である。次に、<InlineMath math="S \to AB" /> の右辺の記号がどちらも消去可能なので、<InlineMath math="S" /> も消去可能である。これ以上増えないので、消去可能な記号は <InlineMath math="\{S, A, B\}" /> である。一般に、右辺がすべて消去可能な記号からなる規則の左辺を、不動点に達するまで加えていくと、集合が求まる。</p>
            </ContentBox>

            <p className="leading-relaxed">空規則を除くには、消去可能な記号を右辺から「消した」場合の規則を、あらかじめ加えておきます。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (空規則の除去)">
                <p>任意の文脈自由文法 <InlineMath math="G" /> に対し、次をみたす文法 <InlineMath math="G'" /> が存在する。<InlineMath math="L(G') = L(G)" /> で、開始記号 <InlineMath math="S'" /> はどの右辺にも現れず、空規則は <InlineMath math="S' \to \varepsilon" /> だけである（<InlineMath math="\varepsilon \in L(G)" /> のときだけ含まれる）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>新しい開始記号 <InlineMath math="S'" /> と規則 <InlineMath math="S' \to S" /> を加え、消去可能な記号の集合 <InlineMath math="N" /> を求める。<InlineMath math="G" /> の各規則 <InlineMath math="A \to X_1 \cdots X_k" /> に対して、右辺から <InlineMath math="N" /> に属する記号を、任意の個数（0 個を含む）だけ取り去って得られる規則を、すべて加える（ただし右辺が空になるものは加えない）。そのうえで、すべての空規則を取り除き、<InlineMath math="\varepsilon \in L(G)" /> のとき（<InlineMath math="S \in N" /> のとき）に限り、規則 <InlineMath math="S' \to \varepsilon" /> を加える。これを <InlineMath math="G'" /> とする。</p>
                <p className="mt-2">空でない語 <InlineMath math="w" /> と非終端記号 <InlineMath math="A" /> に対し、<InlineMath math="A \Rightarrow^*_G w" /> と <InlineMath math="A \Rightarrow^*_{G'} w" /> が同値であることを、導出のステップ数に関する帰納法で示す。<InlineMath math="G'" /> の新しい規則は、<InlineMath math="G" /> で空語を生成できる記号を取り去ったものなので、<InlineMath math="G'" /> の導出は <InlineMath math="G" /> の導出に直せる。逆に <InlineMath math="A \Rightarrow X_1 \cdots X_k \Rightarrow^*_G w" /> とし、<InlineMath math="w = w_1 \cdots w_k" />（<InlineMath math="X_i \Rightarrow^* w_i" />）と分ける。<InlineMath math="w_i = \varepsilon" /> となる <InlineMath math="X_i" /> は消去可能なので、それらを取り去った規則が <InlineMath math="G'" /> にあり（<InlineMath math="w \neq \varepsilon" /> なので右辺は空でない）、残りの <InlineMath math="X_i \Rightarrow^* w_i" /> は、ステップ数が少なく、帰納法の仮定により <InlineMath math="G'" /> でも成り立つ。したがって、空でない語は <InlineMath math="G" /> と <InlineMath math="G'" /> で同じように生成され、空語は <InlineMath math="S' \to \varepsilon" /> の有無で一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に単位規則を除きます。単位規則だけで到達できる非終端記号の規則を、まとめて取り込めばよいのです。</p>

            <ContentBox type="lemma" title="Lemma 3.2-2 (単位規則の除去)">
                <p>空規則が、開始記号の <InlineMath math="S \to \varepsilon" />（<InlineMath math="S" /> は右辺に現れない）だけである文法 <InlineMath math="G" /> に対し、単位規則を含まず、<InlineMath math="L(G') = L(G)" /> である文法 <InlineMath math="G'" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各非終端記号 <InlineMath math="A" /> に対し、単位規則だけを使って <InlineMath math="A" /> から到達できる記号（<InlineMath math="A" /> 自身を含む）の集合を <InlineMath math="U(A)" /> とする。単位規則でない規則 <InlineMath math="B \to \alpha" /> と <InlineMath math="B \in U(A)" /> の組ごとに、規則 <InlineMath math="A \to \alpha" /> を加え、単位規則をすべて取り除いた文法を <InlineMath math="G'" /> とする。新しい規則 <InlineMath math="A \to \alpha" /> は、<InlineMath math="A \Rightarrow^* B \Rightarrow \alpha" /> に当たるので、<InlineMath math="L(G') \subseteq L(G)" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="A \Rightarrow^*_G w" />（<InlineMath math="w" /> は語）とする。単位規則を 1 つの非終端記号に適用しても、非終端記号 1 つが残るので、導出の最初の何ステップかは単位規則で、<InlineMath math="A \Rightarrow^* B" /> となり、最初に単位規則でない規則 <InlineMath math="B \to \alpha" /> が使われる。したがって <InlineMath math="B \in U(A)" />、<InlineMath math="A \to \alpha \in P'" /> であり、<InlineMath math="\alpha = X_1 \cdots X_k" /> の各記号は <InlineMath math="X_i \Rightarrow^* w_i" /> と、より少ないステップで語 <InlineMath math="w_i" /> に導出される。ステップ数に関する帰納法の仮定により、これらは <InlineMath math="G'" /> でも成り立つので、<InlineMath math="A \Rightarrow^*_{G'} w" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、右辺が長さ 2 以上の規則を、二分の形に直します。右辺に終端記号が混じる規則は、終端記号を専用の非終端記号に置き換えます。</p>

            <ContentBox type="lemma" title="Lemma 3.2-3 (終端記号の置き換えと規則の分割)">
                <p>空規則が <InlineMath math="S \to \varepsilon" /> だけで、単位規則を含まない文法 <InlineMath math="G" /> に対し、チョムスキー標準形で、<InlineMath math="L(G') = L(G)" /> となる文法 <InlineMath math="G'" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さ 2 以上の右辺に現れる終端記号 <InlineMath math="a" /> ごとに、新しい非終端記号 <InlineMath math="X_a" /> と規則 <InlineMath math="X_a \to a" /> を加え、右辺の <InlineMath math="a" /> を <InlineMath math="X_a" /> に置き換える。次に、長さ <InlineMath math="k \ge 3" /> の規則 <InlineMath math="A \to B_1B_2 \cdots B_k" /> を、新しい非終端記号 <InlineMath math="D_1, \ldots, D_{k-2}" />（この規則専用）を使って、次の <InlineMath math="k - 1" /> 個の規則に取り換える。</p>
                <BlockMath math="A \to B_1D_1, \ D_1 \to B_2D_2, \ \ldots, \ D_{k-2} \to B_{k-1}B_k" />
                <p>新しい非終端記号 <InlineMath math="X_a" /> は、規則に従って終端記号 <InlineMath math="a" /> だけを生成し、<InlineMath math="D_i" /> は、<InlineMath math="B_{i+1} \cdots B_k" /> だけを生成する。したがって、<InlineMath math="G" /> の規則 <InlineMath math="A \to \alpha" /> の 1 回の適用は、<InlineMath math="G'" /> の規則の列の適用に置き換えられ、その逆も成り立つ。よって <InlineMath math="L(G') = L(G)" /> であり、すべての規則が <InlineMath math="A \to BC" /> か <InlineMath math="A \to a" /> の形（と <InlineMath math="S \to \varepsilon" />）になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">3 つの補題を、順に組み合わせれば、標準形の存在定理が得られます。順序には意味があり、空規則の除去を先にしないと、単位規則の除去のあとで、また空規則が現れてしまいます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (チョムスキー標準形の存在)">
                <p>任意の文脈自由文法 <InlineMath math="G" /> に対し、チョムスキー標準形で <InlineMath math="L(G') = L(G)" /> となる文法 <InlineMath math="G'" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 3.2-1 により、空規則が <InlineMath math="S' \to \varepsilon" /> だけの文法を得る。これに Lemma 3.2-2 を適用する。Lemma 3.2-2 の構成で加わる規則は、空規則でない規則 <InlineMath math="B \to \alpha" /> の右辺 <InlineMath math="\alpha" /> をもつので、新しい空規則は生じない。また、開始記号は右辺に現れないので、<InlineMath math="S' \to \varepsilon" /> も他の記号の規則にはならない。最後に Lemma 3.2-3 を適用すると、チョムスキー標準形になる。いずれも言語を変えないので、<InlineMath math="L(G') = L(G)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な文法で、3 段階の変換を実行してみます。</p>

            <ContentBox type="example" title={<span>Example 3.2-4 (S → aSb | <InlineMath math="\varepsilon" /> の標準形)</span>}>
                <p>文法 <InlineMath math="S \to aSb \mid \varepsilon" /> を変換する。Lemma 3.2-1 で、新しい開始記号 <InlineMath math="S_0 \to S" /> を加える。消去可能なのは <InlineMath math="S" /> なので、<InlineMath math="S \to aSb" /> から <InlineMath math="S" /> を取り去った <InlineMath math="S \to ab" /> を加え、空規則を取り除き、<InlineMath math="S_0 \to \varepsilon" /> を加える。</p>
                <p className="mt-2">Lemma 3.2-2 で、単位規則 <InlineMath math="S_0 \to S" /> を取り込む。<InlineMath math="U(S_0) = \{S_0, S\}" /> なので、<InlineMath math="S_0 \to aSb \mid ab \mid \varepsilon" /> となる。Lemma 3.2-3 で、<InlineMath math="X_a \to a" />、<InlineMath math="X_b \to b" /> を加えて置き換え、<InlineMath math="X_aSX_b" /> を <InlineMath math="X_aD,\ D \to SX_b" /> に分割する。結果は次のとおりで、Example 3.2-1 と同じ構造をもつ。</p>
                <BlockMath math="\begin{aligned} S_0 &\to X_aD \mid X_aX_b \mid \varepsilon, \\ S &\to X_aD \mid X_aX_b, \\ D &\to SX_b, \\ X_a &\to a, \quad X_b \to b \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-5 (単位規則の除去)">
                <p>文法 <InlineMath math="S \to A \mid a,\ A \to B \mid b,\ B \to c" /> は、単位規則 <InlineMath math="S \to A" />、<InlineMath math="A \to B" /> をもつ。単位規則だけで到達できる記号の集合は、<InlineMath math="U(S) = \{S, A, B\}" />、<InlineMath math="U(A) = \{A, B\}" />、<InlineMath math="U(B) = \{B\}" /> である。単位規則でない規則 <InlineMath math="S \to a" />、<InlineMath math="A \to b" />、<InlineMath math="B \to c" /> を、それぞれ到達できる左辺にコピーすると、次の文法を得る。</p>
                <BlockMath math="S \to a \mid b \mid c, \qquad A \to b \mid c, \qquad B \to c" />
                <p className="mt-2">生成される言語は、変換の前後ともに <InlineMath math="\{a, b, c\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">標準形の長所と、変換のコストについて、補足します。</p>

            <ContentBox type="remark" title="標準形のコストと使いどころ">
                <p>変換で、文法の大きさがどれだけ増えるかも気になります。空規則の除去では、1 つの規則から、消去可能な記号の取り去り方の数だけ規則が増えるので、右辺に消去可能な記号が <InlineMath math="k" /> 個あると <InlineMath math="2^k" /> 個になりえます。ただし、先に長い右辺を二分の形に直してから空規則を除くと、増加を抑えられます。標準形は、§3.4 でポンプの補題の証明（構文木が二分木であることを使う）に、第 5 章で構文解析（CYK 法）に、使います。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、文法とは別の側から、文脈自由言語を特徴づけます。スタックをもつ有限オートマトン、プッシュダウンオートマトンです。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>チョムスキー標準形では、すべての規則が <InlineMath math="A \to BC" /> か <InlineMath math="A \to a" /> の形（と、開始記号の <InlineMath math="S \to \varepsilon" />）である。長さ <InlineMath math="n \ge 1" /> の語の導出は、ちょうど <InlineMath math="2n - 1" /> ステップである。</li>
                    <li>空規則の除去、単位規則の除去、終端記号の置き換えと規則の分割を、この順に行うと、任意の文脈自由文法を、同じ言語を生成する標準形に直せる（Theorem 3.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
