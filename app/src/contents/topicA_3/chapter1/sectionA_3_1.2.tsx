import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1, Fig1_2_2, Fig1_2_3 } from '../figures/Figures';

export default function DeterministicFiniteAutomata() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">最も単純な計算の模型は、有限個の状態だけをもつ機械です。入力の語を左から 1 文字ずつ読み、そのたびに状態を移し、最後にいる状態が「受理」を表す状態かどうかで、語を判定します。記憶できるのは、現在の状態という有限の情報だけです。この制限された機械が、どのような言語を判定できるかを調べるのが、この章の目的です。</p>

            <p className="leading-relaxed">この節では、読む文字に対して次の状態がただ 1 つに決まる、決定性有限オートマトン（DFA）を定義します。定義には遷移関数の拡張が必要になるので、まず 1 文字ずつの遷移を語全体の遷移に延ばし、その基本的な性質を示します。続いて、DFA が受理する言語として、正規言語を定義します。具体例として、末尾に着目する言語と、2 進数の倍数判定を取り上げ、有限言語がすべて正規言語であることも確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">決定性有限オートマトン</h2>

            <p className="leading-relaxed">機械の構成要素は、状態の有限集合、入力のアルファベット、状態の移り方、開始する状態、受理する状態の集合の 5 つです。状態の移り方は、「現在の状態と読んだ文字から、次の状態を決める関数」として与えます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (決定性有限オートマトン)">
                <p><b>決定性有限オートマトン（deterministic finite automaton, DFA）</b>とは、次の 5 つ組</p>
                <BlockMath math="M = (Q, \Sigma, \delta, q_0, F)" />
                <p>のことである。ここで <InlineMath math="Q" /> は状態（state）の有限集合、<InlineMath math="\Sigma" /> はアルファベット、<InlineMath math="\delta : Q \times \Sigma \to Q" /> は<b>遷移関数（transition function）</b>、<InlineMath math="q_0 \in Q" /> は<b>初期状態（initial state）</b>、<InlineMath math="F \subseteq Q" /> は<b>受理状態（accepting state）</b>の集合である。<InlineMath math="F" /> の元を<b>終状態（final state）</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (1 の個数が奇数である語)">
                <p><InlineMath math="\Sigma = \{0, 1\}" /> とし、状態の集合を <InlineMath math="Q = \{e, o\}" /> とする。<InlineMath math="e" /> は「ここまで読んだ 1 の個数が偶数（even）」、<InlineMath math="o" /> は「奇数（odd）」を表す。<InlineMath math="q_0 = e" />、<InlineMath math="F = \{o\}" /> とし、遷移関数を次の表で定める。</p>
                <BlockMath math="\begin{array}{c|cc} \delta & 0 & 1 \\ \hline e & e & o \\ o & o & e \end{array}" />
                <p className="mt-2">0 を読んでも 1 の個数は変わらないので状態はそのままであり、1 を読むと偶奇が入れ替わる。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>Example 1.2-1 の DFA。初期状態 <InlineMath math="e" /> には入る矢印、受理状態 <InlineMath math="o" /> は二重の円で表す。</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">オートマトンは、このように状態を円、遷移を矢印にした図（状態遷移図）で表すと見やすくなります。初期状態には、どこからも来ない矢印を付け、受理状態は二重の円で描きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡張遷移関数と受理言語</h2>

            <p className="leading-relaxed">遷移関数 <InlineMath math="\delta" /> は、1 文字ずつの移り方しか定めていません。語を読み終えたあとにいる状態を調べるために、遷移関数を語全体に延ばします。語を左から 1 文字ずつ読んで、そのたびに <InlineMath math="\delta" /> を適用していく操作に対応します。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (拡張遷移関数と受理言語)">
                <p>DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> に対し、<InlineMath math="\delta" /> の<b>拡張</b> <InlineMath math="\hat\delta : Q \times \Sigma^* \to Q" /> を、語の長さに関する再帰で次のように定める。</p>
                <BlockMath math="\hat\delta(q, \varepsilon) = q, \qquad \hat\delta(q, wa) = \delta(\hat\delta(q, w), a)" />
                <p>ここで <InlineMath math="w \in \Sigma^*" />、<InlineMath math="a \in \Sigma" /> である。<InlineMath math="M" /> が<b>受理する語</b>とは <InlineMath math="\hat\delta(q_0, w) \in F" /> をみたす語 <InlineMath math="w" /> であり、受理する語全体</p>
                <BlockMath math="L(M) = \{w \in \Sigma^* \mid \hat\delta(q_0, w) \in F\}" />
                <p>を <InlineMath math="M" /> の<b>受理言語（language accepted by M）</b>、あるいは <InlineMath math="M" /> が<b>認識する言語</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (語 01101 の追跡)">
                <p>Example 1.2-1 の DFA で、語 <InlineMath math="01101" /> を読む。初期状態 <InlineMath math="e" /> から 1 文字ずつ読むと、状態は次のように移る。</p>
                <BlockMath math="e \xrightarrow{0} e \xrightarrow{1} o \xrightarrow{1} e \xrightarrow{0} e \xrightarrow{1} o" />
                <p className="mt-2">したがって <InlineMath math="\hat\delta(e, 01101) = o \in F" /> であり、<InlineMath math="01101 \in L(M)" /> である。実際、この語には 1 が 3 個あり奇数である。同様に <InlineMath math="\hat\delta(e, 0110) = e \notin F" /> なので、<InlineMath math="0110" /> は受理されない。</p>
            </ContentBox>

            <p className="leading-relaxed">語を前半と後半に分けて読んでも、最終的な状態は同じです。この性質は、DFA の動作を部分に分けて調べるときの基本の道具になります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (拡張遷移関数の連接則)">
                <p>DFA の状態 <InlineMath math="q" /> と語 <InlineMath math="u, v \in \Sigma^*" /> に対し、次が成り立つ。</p>
                <BlockMath math="\hat\delta(q, uv) = \hat\delta\bigl(\hat\delta(q, u), v\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v" /> の長さ <InlineMath math="|v|" /> に関する帰納法で示す。<InlineMath math="v = \varepsilon" /> のとき、両辺はともに <InlineMath math="\hat\delta(q, u)" /> である。<InlineMath math="|v| = n - 1" /> の語で成り立つと仮定し、<InlineMath math="v = v'a" />（<InlineMath math="|v'| = n - 1" />、<InlineMath math="a \in \Sigma" />）とする。<InlineMath math="\hat\delta" /> の定義と帰納法の仮定より、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \hat\delta(q, uv'a) &= \delta(\hat\delta(q, uv'), a) \\ &= \delta\bigl(\hat\delta(\hat\delta(q, u), v'), a\bigr) \\ &= \hat\delta\bigl(\hat\delta(q, u), v'a\bigr) \end{aligned}" />
                <p>よって <InlineMath math="|v| = n" /> でも成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この連接則を、Example 1.2-2 の DFA で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-3 (連接則の確認)">
                <p>Example 1.2-1 の DFA で、<InlineMath math="u = 011" />、<InlineMath math="v = 01" /> とする。<InlineMath math="\hat\delta(e, 011) = e" /> であり、<InlineMath math="\hat\delta(e, 01) = o" /> である。連接則から</p>
                <BlockMath math="\hat\delta(e, 01101) = \hat\delta(e, 01) = o" />
                <p>となり、Example 1.2-2 で 1 文字ずつ追跡して得た結果と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">以後、混乱のない範囲では、拡張した関数も単に <InlineMath math="\delta" /> と書くことがあります。次に、DFA で受理できる言語に名前を付けます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規言語</h2>

            <ContentBox type="definition" title="Definition 1.2-3 (正規言語)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> が、ある DFA <InlineMath math="M" /> により <InlineMath math="L = L(M)" /> と表されるとき、<InlineMath math="L" /> を<b>正規言語（regular language）</b>という。正規言語全体の集まりを <InlineMath math="\mathrm{REG}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (ab で終わる語)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> 上で、言語 <InlineMath math="L = \{w \mid w \text{ は } ab \text{ で終わる}\}" /> を考える。状態を <InlineMath math="q_0, q_1, q_2" /> の 3 つとし、次の意味をもたせる。</p>
                <p className="mt-2"><InlineMath math="q_1" /> は「最後の文字が <InlineMath math="a" />」、<InlineMath math="q_2" /> は「最後の 2 文字が <InlineMath math="ab" />」、<InlineMath math="q_0" /> は「そのどちらでもない（空語を含む）」を表す。遷移関数は次の表のとおりで、<InlineMath math="F = \{q_2\}" /> とする。</p>
                <BlockMath math="\begin{array}{c|cc} \delta & a & b \\ \hline q_0 & q_1 & q_0 \\ q_1 & q_1 & q_2 \\ q_2 & q_1 & q_0 \end{array}" />
                <p className="mt-2">読んだ語がどの状態になるかは、読んだ語の末尾だけで決まる。実際、<InlineMath math="a" /> を読めば末尾が <InlineMath math="a" /> なので常に <InlineMath math="q_1" /> へ移り、<InlineMath math="q_1" /> で <InlineMath math="b" /> を読めば末尾が <InlineMath math="ab" /> なので <InlineMath math="q_2" /> へ移る。それ以外の <InlineMath math="b" /> は <InlineMath math="q_0" /> へ移る。これを長さに関する帰納法で確かめると、<InlineMath math="L(M) = L" /> が示され、<InlineMath math="L" /> は正規言語である。</p>
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<>Example 1.2-4 の DFA。文字 <InlineMath math="a" /> を読むと常に <InlineMath math="q_1" /> へ、<InlineMath math="q_1" /> で <InlineMath math="b" /> を読むと <InlineMath math="q_2" /> へ移る。</>}>
                <Fig1_2_2 />
            </Figure>

            <p className="leading-relaxed">この例は、「語の末尾の一部だけを覚えておけば判定できる」言語です。一方、数値としての性質を判定する言語も、状態をうまく選ぶと有限の機械で扱えます。2 進数の倍数判定が典型例です。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (3 の倍数を表す 2 進表記)">
                <p><InlineMath math="\Sigma = \{0, 1\}" /> とし、語 <InlineMath math="w = b_1 \cdots b_n" /> を、最上位の桁から並べた 2 進表記とみなして、その表す数を <InlineMath math="\displaystyle [w] = \sum_{i=1}^{n} b_i 2^{n-i}" /> と書く（<InlineMath math="[\varepsilon] = 0" />）。このとき、次の言語は正規言語である。</p>
                <BlockMath math="L_3 = \{w \in \Sigma^* \mid [w] \equiv 0 \pmod 3\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>語に文字 <InlineMath math="b" /> を 1 つ付けると、末尾に桁が 1 つ増えるので <InlineMath math="[wb] = 2[w] + b" /> が成り立つ。そこで、<InlineMath math="Q = \{0, 1, 2\}" />、<InlineMath math="q_0 = 0" />、<InlineMath math="F = \{0\}" /> とし、遷移関数を次で定める。</p>
                <BlockMath math="\delta(r, b) = (2r + b) \bmod 3" />
                <p>このとき、すべての語 <InlineMath math="w" /> に対して <InlineMath math="\hat\delta(0, w) = [w] \bmod 3" /> が成り立つことを、<InlineMath math="|w|" /> に関する帰納法で示す。<InlineMath math="w = \varepsilon" /> では両辺とも <InlineMath math="0" /> である。<InlineMath math="w = ub" /> のとき、帰納法の仮定から <InlineMath math="\hat\delta(0, u) = [u] \bmod 3" /> であり、</p>
                <BlockMath math="\hat\delta(0, ub) = (2[u] + b) \bmod 3 = [ub] \bmod 3" />
                <p>となる。よって <InlineMath math="\hat\delta(0, w) \in F" /> は <InlineMath math="[w] \equiv 0 \pmod 3" /> と同値であり、<InlineMath math="L(M) = L_3" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.2-3" caption={<>Proposition 1.2-2 の DFA。状態 <InlineMath math="r" /> は、ここまで読んだ語が表す数を 3 で割った余りである。</>}>
                <Fig1_2_3 />
            </Figure>

            <ContentBox type="example" title="Example 1.2-5 (110 と 101 の判定)">
                <p>語 <InlineMath math="110" /> は 6 を表す。Proposition 1.2-2 の DFA で読むと、状態は <InlineMath math="0 \xrightarrow{1} 1 \xrightarrow{1} 0 \xrightarrow{0} 0" /> と移り、受理状態 <InlineMath math="0" /> で終わる。実際 <InlineMath math="6 = 3 \cdot 2" /> である。</p>
                <p className="mt-2">語 <InlineMath math="101" /> は 5 を表す。状態は <InlineMath math="0 \xrightarrow{1} 1 \xrightarrow{0} 2 \xrightarrow{1} 2" /> と移り、受理状態でない <InlineMath math="2" /> で終わる。実際 <InlineMath math="5 = 3 \cdot 1 + 2" /> であり、余りと一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">有限の機械は、無限の言語も扱えることがわかりました。一方、有限の言語は、語をすべて覚えておけばよいので、どれも正規言語です。次の命題は、有限言語から DFA を直接つくる方法を与えます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-3 (有限言語は正規言語)">
                <p>有限な言語 <InlineMath math="L \subseteq \Sigma^*" /> は、正規言語である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" /> を、<InlineMath math="L" /> の語の接頭辞全体の集合とする。<InlineMath math="L" /> が有限なので <InlineMath math="P" /> も有限である。<InlineMath math="Q = P \cup \{\bot\}" />（<InlineMath math="\bot" /> は新しい状態）、<InlineMath math="q_0 = \varepsilon" />、<InlineMath math="F = L" /> とし、遷移関数を次で定める。</p>
                <BlockMath math="\delta(u, a) = \begin{cases} ua & (ua \in P), \\ \bot & (ua \notin P), \end{cases} \qquad \delta(\bot, a) = \bot" />
                <p>語 <InlineMath math="w" /> を読むと、<InlineMath math="w \in P" /> のときは、状態 <InlineMath math="w" /> に着き、<InlineMath math="w \notin P" /> のときは、途中で状態 <InlineMath math="\bot" /> に落ちて戻らない。これは <InlineMath math="|w|" /> に関する帰納法で確かめられる。したがって <InlineMath math="\hat\delta(\varepsilon, w) \in F = L" /> となるのは <InlineMath math="w \in L" /> のときに限り、<InlineMath math="L(M) = L" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">接頭辞を状態とするこの構成を、小さな有限言語で具体的に書き下します。</p>

            <ContentBox type="example" title="Example 1.2-6 (有限言語 {ab, b} の DFA)">
                <p><InlineMath math="\Sigma = \{a, b\}" />、<InlineMath math="L = \{ab, b\}" /> とする。接頭辞全体は <InlineMath math="P = \{\varepsilon, a, ab, b\}" /> であり、状態は <InlineMath math="P" /> と行き止まりの <InlineMath math="\bot" /> の 5 つである。遷移は <InlineMath math="\delta(\varepsilon, a) = a" />、<InlineMath math="\delta(\varepsilon, b) = b" />、<InlineMath math="\delta(a, b) = ab" /> の 3 つで、ほかはすべて <InlineMath math="\bot" /> に移る。<InlineMath math="F = \{ab, b\}" /> なので、<InlineMath math="ab" /> と <InlineMath math="b" /> は受理され、<InlineMath math="a" />、<InlineMath math="bb" />、<InlineMath math="aab" /> などは受理されない。</p>
            </ContentBox>

            <p className="leading-relaxed">図を描くときの約束について、注意しておきます。</p>

            <ContentBox type="remark" title="DFA と行き止まりの状態">
                <p>遷移関数 <InlineMath math="\delta" /> は、すべての状態と文字の組に対して値が定まる全域関数です。そのため、受理に結びつかない入力に備えて、一度入ると出られない状態（行き止まりの状態、死状態 dead state）が必要になることがあります。状態遷移図では、行き止まりの状態への矢印を省略して描くことが多いですが、DFA の定義としては、省略した矢印も存在します。次の §1.3 で導入する非決定性のオートマトンでは、遷移がない場合を許すので、この省略が定義として許されます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、同じ文字を読んでも次の状態が複数ありうる、非決定性のオートマトンを導入します。見かけの能力は増えますが、正規言語はそれによって広がらないことを、部分集合構成で示します。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>DFA は <InlineMath math="(Q, \Sigma, \delta, q_0, F)" /> の 5 つ組であり、各状態は文字を読むと次の状態がただ 1 つに決まる。</li>
                    <li>遷移関数は <InlineMath math="\hat\delta(q, wa) = \delta(\hat\delta(q, w), a)" /> で語全体に拡張され、<InlineMath math="\hat\delta(q, uv) = \hat\delta(\hat\delta(q, u), v)" /> が成り立つ。</li>
                    <li>DFA が受理する言語を正規言語という。末尾の判定、2 進数の剰余の判定、有限言語は、いずれも正規言語である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
