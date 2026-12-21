import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1, Fig3_1_2 } from '../figures/Figures';

export default function ContextFreeGrammarsAndParseTrees() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 2 章で見たように、有限オートマトンは、0 の個数と 1 の個数を比べる、括弧の対応を調べるといった、「いくらでも大きな数を覚える」必要のある判定ができません。このような入れ子の構造をもつ言語を、自然に記述する枠組みが、文法です。プログラミング言語の構文や、数式の書き方を定める規則は、文法によって書かれています。</p>

            <p className="leading-relaxed">この節では、文脈自由文法を定義します。文法は、「記号を、別の記号の列に書き換える規則」の集まりで、開始記号から規則を何度も適用して、記号を文字だけにしていくと、語が得られます。この書き換えの過程（導出）を、木の形で表したものが構文木で、導出と構文木の対応を、定理として示します。最後に、同じ語が複数の構文木をもつ曖昧性という現象を調べ、曖昧でない文法の書き方を、数式の文法で見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">文脈自由文法と導出</h2>

            <p className="leading-relaxed">文法では、最終的に語を作る文字を終端記号、途中の段階を表す補助の記号を非終端記号と呼びます。書き換え規則は、左辺が非終端記号 1 つに限られるとき、「文脈によらず」適用できるので、文脈自由といいます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (文脈自由文法と、生成される言語)">
                <p><b>文脈自由文法（context-free grammar, CFG）</b>とは、4 つ組 <InlineMath math="G = (V, \Sigma, P, S)" /> のことである。ここで <InlineMath math="V" /> は<b>非終端記号（variable, nonterminal）</b>の有限集合、<InlineMath math="\Sigma" /> は<b>終端記号（terminal）</b>の有限集合（<InlineMath math="V \cap \Sigma = \varnothing" />）、<InlineMath math="S \in V" /> は<b>開始記号（start symbol）</b>、<InlineMath math="P" /> は<b>生成規則（production rule）</b>の有限集合で、その元は</p>
                <BlockMath math="A \to \alpha \qquad (A \in V,\ \alpha \in (V \cup \Sigma)^*)" />
                <p>の形である。<InlineMath math="\alpha, \beta \in (V \cup \Sigma)^*" /> に対し、規則 <InlineMath math="A \to \gamma" /> によって <InlineMath math="\alpha = uAv" /> を <InlineMath math="\beta = u\gamma v" /> に書き換えることを <InlineMath math="\alpha \Rightarrow \beta" /> と書き、<b>導出（derivation）</b>の 1 ステップという。<InlineMath math="\Rightarrow" /> の反射的推移的閉包（0 回以上の書き換え）を <InlineMath math="\Rightarrow^*" /> と書く。文法 <InlineMath math="G" /> が<b>生成する言語</b>は</p>
                <BlockMath math="L(G) = \{w \in \Sigma^* \mid S \Rightarrow^* w\}" />
                <p>である。ある文脈自由文法で生成できる言語を、<b>文脈自由言語（context-free language, CFL）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (a^n b^n を生成する文法)">
                <p><InlineMath math="G = (\{S\}, \{a, b\}, P, S)" />、<InlineMath math="P = \{S \to aSb,\ S \to \varepsilon\}" /> とする（<InlineMath math="S \to aSb \mid \varepsilon" /> とも書く）。語 <InlineMath math="aabb" /> は、次のように導出される。</p>
                <BlockMath math="S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb" />
                <p className="mt-2">規則 <InlineMath math="S \to aSb" /> を適用するたびに、左右に <InlineMath math="a" /> と <InlineMath math="b" /> が 1 つずつ増え、最後に <InlineMath math="S \to \varepsilon" /> で <InlineMath math="S" /> が消える。</p>
            </ContentBox>

            <p className="leading-relaxed">例のとおりに、<InlineMath math="a" /> と <InlineMath math="b" /> が同じ個数並ぶ語が得られそうです。このことを、導出の途中の形（文形）に注目して証明します。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (a^n b^n の文法の正しさ)">
                <p>Example 3.1-1 の文法 <InlineMath math="G" /> について、次が成り立つ。</p>
                <BlockMath math="L(G) = \{a^nb^n \mid n \ge 0\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> から導出できる文形は、すべて <InlineMath math="a^nSb^n" /> か <InlineMath math="a^nb^n" />（<InlineMath math="n \ge 0" />）の形であることを、導出のステップ数に関する帰納法で示す。0 ステップでは <InlineMath math="S = a^0Sb^0" /> である。<InlineMath math="a^nSb^n" /> に規則を適用すると、<InlineMath math="a^{n+1}Sb^{n+1}" /> か <InlineMath math="a^nb^n" /> になり、<InlineMath math="a^nb^n" /> には非終端記号がないので、書き換えられない。よって、終端記号だけの文形は <InlineMath math="a^nb^n" /> に限られ、<InlineMath math="L(G) \subseteq \{a^nb^n\}" /> である。</p>
                <p className="mt-2">逆に、<InlineMath math="S \Rightarrow^n a^nSb^n" /> （規則 <InlineMath math="S \to aSb" /> を <InlineMath math="n" /> 回）に <InlineMath math="S \to \varepsilon" /> を 1 回適用すれば <InlineMath math="a^nb^n" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この言語は、ポンプの補題（Example 2.2-2）により正規でないので、文脈自由言語は、正規言語より真に広い族であることがわかります。もう 1 つ、回文の例を挙げます。</p>

            <ContentBox type="example" title="Example 3.1-2 (回文の文法)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> 上で、文法 <InlineMath math="S \to aSa \mid bSb \mid a \mid b \mid \varepsilon" /> を考える。語 <InlineMath math="abbba" /> は、次のように導出できる。</p>
                <BlockMath math="S \Rightarrow aSa \Rightarrow abSba \Rightarrow abbba" />
                <p className="mt-2">最後のステップで規則 <InlineMath math="S \to b" /> を使った。左右から対称に文字を置いていき、真ん中を <InlineMath math="a, b, \varepsilon" /> のどれかで閉じる構造になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">この文法が、回文の言語をちょうど生成することを証明します。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (回文の文法の正しさ)">
                <p>Example 3.1-2 の文法 <InlineMath math="G" /> について、<InlineMath math="L(G) = \{w \in \{a, b\}^* \mid w = w^R\}" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\subseteq" />) <InlineMath math="S" /> から導出できる文形は、<InlineMath math="uSu^R" /> か、回文（<InlineMath math="u" /> は語）の形であることを、ステップ数に関する帰納法で示す。0 ステップでは <InlineMath math="u = \varepsilon" /> である。<InlineMath math="uSu^R" /> に規則を適用すると、<InlineMath math="(ua)S(ua)^R" />、<InlineMath math="(ub)S(ub)^R" />、<InlineMath math="uau^R" />、<InlineMath math="ubu^R" />、<InlineMath math="uu^R" /> のいずれかになり、最後の 3 つは回文である。したがって <InlineMath math="L(G)" /> の語は回文である。</p>
                <p className="mt-2">(<InlineMath math="\supseteq" />) 回文 <InlineMath math="w" /> の長さ <InlineMath math="|w|" /> に関する帰納法で、<InlineMath math="S \Rightarrow^* w" /> を示す。<InlineMath math="|w| \le 1" /> のときは、<InlineMath math="w = \varepsilon, a, b" /> のいずれかで、1 ステップで導出できる。<InlineMath math="|w| \ge 2" /> のとき、回文なので最初と最後の文字は等しく、それを <InlineMath math="c" /> として <InlineMath math="w = cw'c" /> と書ける。<InlineMath math="w'" /> も回文で <InlineMath math="|w'| < |w|" /> なので、<InlineMath math="S \Rightarrow^* w'" /> である。よって <InlineMath math="S \Rightarrow cSc \Rightarrow^* cw'c = w" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構文木</h2>

            <p className="leading-relaxed">導出は、書き換えの順番まで含んだ記録ですが、語の構造を知りたいときは、順番よりも「どの記号が、どの規則で何に展開されたか」が大切です。これを、木の形で表します。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (構文木)">
                <p>文法 <InlineMath math="G = (V, \Sigma, P, S)" /> と <InlineMath math="A \in V" /> に対し、<InlineMath math="A" /> を根とする<b>構文木（parse tree, derivation tree）</b>とは、各頂点に <InlineMath math="V \cup \Sigma \cup \{\varepsilon\}" /> の記号を 1 つずつ付けた、子の順序をもつ根付き木で、次をみたすものである。</p>
                <p>(1) 根のラベルは <InlineMath math="A" /> である。</p>
                <p>(2) 葉でない頂点のラベルは非終端記号 <InlineMath math="B" /> で、その子のラベルを左から並べたものを <InlineMath math="X_1, \ldots, X_k" /> とすると、<InlineMath math="B \to X_1 \cdots X_k" /> は <InlineMath math="P" /> の規則である（または、子が 1 つで、ラベルが <InlineMath math="\varepsilon" /> であり、<InlineMath math="B \to \varepsilon" /> が規則である）。</p>
                <p>葉のラベルを左から並べ、<InlineMath math="\varepsilon" /> を除いた語を、この木の<b>収穫（yield）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (aabb の構文木)">
                <p>Example 3.1-1 の文法で、語 <InlineMath math="aabb" /> の構文木は、根 <InlineMath math="S" /> が子 <InlineMath math="a, S, b" /> をもち、その <InlineMath math="S" /> がまた子 <InlineMath math="a, S, b" /> をもち、最も内側の <InlineMath math="S" /> が子 <InlineMath math="\varepsilon" /> をもつ木である。葉を左から並べると <InlineMath math="a, a, \varepsilon, b, b" /> で、<InlineMath math="\varepsilon" /> を除いた収穫は <InlineMath math="aabb" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>Example 3.1-3 の構文木。収穫は、葉を左から読んだ <InlineMath math="aabb" /> である。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">導出と構文木は、同じ内容を別の形で表したものです。次の定理がそれを保証します。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (導出と構文木)">
                <p>文法 <InlineMath math="G" />、非終端記号 <InlineMath math="A" />、語 <InlineMath math="w \in \Sigma^*" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="A \Rightarrow^* w" /> である。</p>
                <p>(2) <InlineMath math="A" /> を根とし、収穫が <InlineMath math="w" /> である構文木が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) ⇒ (1): 構文木の内部の頂点の個数に関する帰納法による。根 <InlineMath math="A" /> の子のラベルを <InlineMath math="X_1, \ldots, X_k" />、各子を根とする部分木の収穫を <InlineMath math="w_i" /> とする（<InlineMath math="w = w_1 \cdots w_k" />）。<InlineMath math="X_i" /> が終端記号なら <InlineMath math="w_i = X_i" /> であり、非終端記号なら、部分木は内部の頂点が少ないので、帰納法の仮定から <InlineMath math="X_i \Rightarrow^* w_i" /> である。したがって <InlineMath math="A \Rightarrow X_1 \cdots X_k \Rightarrow^* w_1 \cdots w_k = w" /> である。</p>
                <p className="mt-2">(1) ⇒ (2): 導出のステップ数 <InlineMath math="n" /> に関する帰納法による。ここでは、<InlineMath math="A" /> を終端記号を含む任意の記号 <InlineMath math="X" /> に置き換えた主張を示す（終端記号 <InlineMath math="X" /> からの導出は 0 ステップに限られ、葉 1 つの木が対応する）。<InlineMath math="n = 0" /> のとき <InlineMath math="X = w" /> は終端記号 1 つであり、葉 1 つの木が収穫 <InlineMath math="w" /> をもつ。<InlineMath math="n \ge 1" /> とし、最初のステップを <InlineMath math="A \Rightarrow X_1 \cdots X_k" /> とする。残りの導出 <InlineMath math="X_1 \cdots X_k \Rightarrow^* w" /> では、各 <InlineMath math="X_i" /> から生じる部分が独立に書き換えられるので、<InlineMath math="w = w_1 \cdots w_k" /> と分けられ、<InlineMath math="X_i \Rightarrow^* w_i" /> が <InlineMath math="n" /> より少ないステップで成り立つ。帰納法の仮定から、各 <InlineMath math="X_i" /> を根とする収穫 <InlineMath math="w_i" /> の木があり、これらを根 <InlineMath math="A" /> の下にこの順に並べれば、収穫 <InlineMath math="w" /> の構文木が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1 つの構文木には、導出の順番がいくつもありえます。順番を 1 つに決めるには、「いつも一番左の非終端記号を書き換える」という約束をします。</p>

            <ContentBox type="definition" title="Definition 3.1-3 (最左導出)">
                <p>導出 <InlineMath math="A \Rightarrow \alpha_1 \Rightarrow \cdots \Rightarrow w" /> の各ステップで、そのときの文形の最も左にある非終端記号を書き換えているとき、この導出を<b>最左導出（leftmost derivation）</b>という。最も右にある非終端記号を書き換える導出を<b>最右導出（rightmost derivation）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-4 (最左導出と最右導出)">
                <p>文法 <InlineMath math="S \to AB,\ A \to aA \mid a,\ B \to bB \mid b" /> で、語 <InlineMath math="aabb" /> の最左導出と最右導出は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} S &\Rightarrow AB \Rightarrow aAB \Rightarrow aaB \\ &\Rightarrow aabB \Rightarrow aabb, \end{aligned}" />
                <BlockMath math="\begin{aligned} S &\Rightarrow AB \Rightarrow AbB \Rightarrow Abb \\ &\Rightarrow aAbb \Rightarrow aabb \end{aligned}" />
                <p className="mt-2">2 つの導出は異なるが、どちらも同じ構文木に対応している。</p>
            </ContentBox>

            <p className="leading-relaxed">構文木ごとに、最左導出がちょうど 1 つ決まります。したがって、導出の順番の違いは、構文木の違いではありません。</p>

            <ContentBox type="proposition" title="Proposition 3.1-3 (構文木と最左導出の対応)">
                <p>文法 <InlineMath math="G" />、<InlineMath math="A \in V" />、<InlineMath math="w \in \Sigma^*" /> に対し、<InlineMath math="A" /> を根とし、収穫が <InlineMath math="w" /> である構文木の全体と、<InlineMath math="A" /> からの <InlineMath math="w" /> の最左導出の全体との間に、全単射がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>構文木の内部の頂点の個数に関する帰納法で、各構文木に最左導出をただ 1 つ対応させる。根 <InlineMath math="A" /> の子を <InlineMath math="X_1, \ldots, X_k" />、各子の部分木を <InlineMath math="T_1, \ldots, T_k" /> とする。まず <InlineMath math="A \Rightarrow X_1 \cdots X_k" /> とし、次に <InlineMath math="T_1" /> の最左導出（<InlineMath math="X_1" /> が終端記号なら何もしない）で <InlineMath math="X_1" /> をすべて終端記号に直し、続いて <InlineMath math="T_2" />、…、<InlineMath math="T_k" /> の最左導出を順に行う。左の部分に非終端記号がある間は、右の部分を書き換えないので、これは最左導出であり、<InlineMath math="T_i" /> の最左導出はただ 1 つなので、対応は一意に定まる。</p>
                <p className="mt-2">逆に、最左導出 <InlineMath math="A \Rightarrow X_1 \cdots X_k \Rightarrow^* w" /> が与えられたとき、最左であることから、<InlineMath math="X_1" /> に由来する部分が先に最後まで書き換えられ、次に <InlineMath math="X_2" /> と続く。したがって導出は、<InlineMath math="X_i \Rightarrow^* w_i" /> の最左導出の列に一意に分解される。帰納法の仮定から、それぞれに構文木が一意に決まり、これらを根 <InlineMath math="A" /> の下に並べれば、元の木になる。2 つの対応は互いに逆であり、全単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曖昧性</h2>

            <p className="leading-relaxed">同じ語に、構文木が 2 つ以上あると、語の構造が一通りに定まりません。プログラミング言語では、同じ式が複数の意味に読めてしまうので、困ったことになります。</p>

            <ContentBox type="definition" title="Definition 3.1-4 (曖昧な文法)">
                <p>文法 <InlineMath math="G" /> が<b>曖昧（ambiguous）</b>であるとは、<InlineMath math="L(G)" /> のある語が、2 つ以上の異なる構文木をもつことである。曖昧でない文法を、<b>曖昧でない（unambiguous）</b>文法という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-5 (曖昧な数式の文法)">
                <p>文法 <InlineMath math="E \to E + E \mid E * E \mid a" /> を考える。語 <InlineMath math="a + a * a" /> には、2 通りの構文木がある。1 つは、根で <InlineMath math="E \to E + E" /> を使い、右の <InlineMath math="E" /> を <InlineMath math="E * E" /> に展開する木で、<InlineMath math="a + (a * a)" /> と読む。もう 1 つは、根で <InlineMath math="E \to E * E" /> を使い、左の <InlineMath math="E" /> を <InlineMath math="E + E" /> に展開する木で、<InlineMath math="(a + a) * a" /> と読む。<InlineMath math="a = 2" /> とすると、前者の値は <InlineMath math="2 + 4 = 6" />、後者の値は <InlineMath math="4 * 2 = 8" /> で異なるので、構造が定まらないことは実害をもつ。</p>
            </ContentBox>

            <Figure label="Figure 3.1-2" caption={<>Example 3.1-5 の、<InlineMath math="a + a * a" /> の 2 つの構文木。左は <InlineMath math="a + (a * a)" />、右は <InlineMath math="(a + a) * a" /> と読む。</>}>
                <Fig3_1_2 />
            </Figure>

            <p className="leading-relaxed">Proposition 3.1-3 から、曖昧性は、導出の順番に影響されない形で、最左導出の個数で言い換えられます。</p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (曖昧性と最左導出)">
                <p>文法 <InlineMath math="G" /> が曖昧でないことと、<InlineMath math="L(G)" /> のどの語も、最左導出をちょうど 1 つもつことは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-1 により、<InlineMath math="w \in L(G)" /> は構文木をもつので、Proposition 3.1-3 により、語 <InlineMath math="w" /> の構文木の個数と最左導出の個数は等しい。したがって、すべての語の構文木がちょうど 1 つであることと、最左導出がちょうど 1 つであることは、同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">曖昧性は、文法の性質であって、言語の性質ではありません。同じ言語に、曖昧でない文法が書けることがよくあります。数式では、加法と乗法の優先順位を、非終端記号の階層に組み込めば、曖昧性がなくなります。</p>

            <ContentBox type="example" title="Example 3.1-6 (曖昧でない数式の文法)">
                <p>文法 <InlineMath math="E \to E + T \mid T,\ T \to T * F \mid F,\ F \to a" /> は、Example 3.1-5 と同じ言語を生成する。語 <InlineMath math="a + a * a" /> の最左導出は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} E &\Rightarrow E + T \Rightarrow T + T \Rightarrow F + T \\ &\Rightarrow a + T \Rightarrow a + T * F \Rightarrow a + F * F \\ &\Rightarrow a + a * F \Rightarrow a + a * a \end{aligned}" />
                <p className="mt-2">非終端記号 <InlineMath math="T" /> から導出できる語に <InlineMath math="+" /> は現れないので、<InlineMath math="E" /> が <InlineMath math="+" /> を含む語を導出するときは、最初に <InlineMath math="E \to E + T" /> を使う必要がある。また、<InlineMath math="T" /> は <InlineMath math="*" /> でしか分かれないので、乗法が加法より先に（内側で）結合する。この語の最左導出は、上の 1 つに限られる。</p>
            </ContentBox>

            <p className="leading-relaxed">曖昧性についての補足を、述べておきます。</p>

            <ContentBox type="remark" title="本質的に曖昧な言語">
                <p>Example 3.1-6 のように、曖昧な文法を、同じ言語を生成する曖昧でない文法に書き換えられることがよくあります。しかし、書き換えられない文脈自由言語も存在します。たとえば、<InlineMath math="\{a^ib^jc^k \mid i = j \text{ または } j = k\}" /> は、どの文法で生成しても、ある語が複数の構文木をもつことが知られています（ここでは証明を省略します）。このような言語を、本質的に曖昧であるといいます。また、与えられた文法が曖昧かどうかを判定するアルゴリズムは存在しないことも、知られています（第 4 章の計算不能性の議論の応用です）。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、文法を、規則の形をそろえた標準形（チョムスキー標準形）に直す方法を調べます。標準形があると、証明やアルゴリズムが簡単になります。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>文脈自由文法は <InlineMath math="(V, \Sigma, P, S)" /> で与えられ、開始記号から規則による書き換え（導出）を行って語を生成する。<InlineMath math="\{a^nb^n\}" /> や回文の言語は、文脈自由言語である。</li>
                    <li>導出は構文木で表され、<InlineMath math="A \Rightarrow^* w" /> と、収穫が <InlineMath math="w" /> の構文木の存在は同値である（Theorem 3.1-1）。構文木と最左導出は 1 対 1 に対応する。</li>
                    <li>同じ語が複数の構文木をもつ文法を曖昧という。優先順位を非終端記号の階層に組み込むと、曖昧性を除ける場合がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
