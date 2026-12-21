import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1, Fig1_3_2 } from '../figures/Figures';

export default function NondeterministicFiniteAutomata() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">決定性有限オートマトンでは、現在の状態と読んだ文字から、次の状態がただ 1 つに決まりました。この制約をゆるめて、次の状態の候補が複数あってもよい、あるいは 1 つもなくてもよいとした機械を、非決定性有限オートマトン（NFA）といいます。語を受理するかどうかは、「候補をうまく選べば、受理状態にたどり着ける経路がある」ことで定めます。</p>

            <p className="leading-relaxed">この節では、まず NFA を定義し、「末尾から 2 番目の文字が 1 である」語の言語を例に、その動作を確かめます。次に、NFA が受理する言語は、どれも DFA でも受理できること（部分集合構成）を証明します。したがって、NFA は DFA より多くの言語を受理するわけではなく、受理する言語の族は正規言語のままです。その一方で、NFA に書き換えると状態数が大きく減る場合があり、DFA にすると状態数が指数的に増えうることも示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非決定性有限オートマトン</h2>

            <p className="leading-relaxed">DFA の遷移関数は、状態を 1 つ返す関数でした。NFA では、状態の集合を返す関数にします。空集合を返してよいことにすると、「ここでは先に進めない」という状況も表せます。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (非決定性有限オートマトン)">
                <p><b>非決定性有限オートマトン（nondeterministic finite automaton, NFA）</b>とは、5 つ組 <InlineMath math="N = (Q, \Sigma, \delta, q_0, F)" /> であって、<InlineMath math="Q, \Sigma, q_0, F" /> が DFA と同じ意味をもち、遷移関数が</p>
                <BlockMath math="\delta : Q \times \Sigma \to \mathcal{P}(Q)" />
                <p>であるもののことである。ここで <InlineMath math="\mathcal{P}(Q)" /> は <InlineMath math="Q" /> の冪集合（べきしゅうごう）を表す。<InlineMath math="\delta" /> を、状態の集合 <InlineMath math="S" /> と語に対する関数 <InlineMath math="\hat\delta : \mathcal{P}(Q) \times \Sigma^* \to \mathcal{P}(Q)" /> に、次のように拡張する。</p>
                <BlockMath math="\hat\delta(S, \varepsilon) = S, \qquad \hat\delta(S, wa) = \bigcup_{p \in \hat\delta(S, w)} \delta(p, a)" />
                <p><InlineMath math="N" /> が語 <InlineMath math="w" /> を<b>受理する</b>とは、<InlineMath math="\hat\delta(\{q_0\}, w) \cap F \neq \varnothing" /> が成り立つことであり、受理する語全体を <InlineMath math="L(N)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (末尾から 2 番目の文字が 1 である語)">
                <p><InlineMath math="\Sigma = \{0, 1\}" /> 上で、言語 <InlineMath math="L = \{w \mid w \text{ の末尾から 2 番目の文字が } 1\}" /> を受理する NFA を作る。状態を <InlineMath math="Q = \{q_0, q_1, q_2\}" /> とし、<InlineMath math="F = \{q_2\}" /> とする。遷移関数は次のとおりである。</p>
                <BlockMath math="\begin{array}{c|cc} \delta & 0 & 1 \\ \hline q_0 & \{q_0\} & \{q_0, q_1\} \\ q_1 & \{q_2\} & \{q_2\} \\ q_2 & \varnothing & \varnothing \end{array}" />
                <p className="mt-2"><InlineMath math="q_0" /> で 1 を読んだとき、「この 1 が末尾から 2 番目の文字だ」と推測して <InlineMath math="q_1" /> へ移る選択ができる。推測が正しければ、あと 1 文字だけ読んで <InlineMath math="q_2" /> に着く。<InlineMath math="q_2" /> からは先へ進めないので、もう 1 文字読むと、その経路は消える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (状態の集合の追跡)">
                <p>Example 1.3-1 の NFA で、語 <InlineMath math="1011" /> を読む。拡張した遷移関数の値は、読んだ文字ごとに次のように変わる。</p>
                <BlockMath math="\{q_0\} \xrightarrow{1} \{q_0, q_1\} \xrightarrow{0} \{q_0, q_2\} \xrightarrow{1} \{q_0, q_1\} \xrightarrow{1} \{q_0, q_1, q_2\}" />
                <p className="mt-2">最後の集合は <InlineMath math="q_2" /> を含むので、<InlineMath math="1011" /> は受理される（末尾から 2 番目の文字は 1）。語 <InlineMath math="0101" /> を読むと <InlineMath math="\{q_0\} \to \{q_0\} \to \{q_0, q_1\} \to \{q_0, q_2\} \to \{q_0, q_1\}" /> となり、<InlineMath math="q_2" /> を含まないので受理されない（末尾から 2 番目の文字は 0）。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>Example 1.3-1 の NFA。<InlineMath math="q_0" /> から 1 で 2 つの状態へ矢印が出ており、<InlineMath math="q_2" /> からは矢印が出ない。</>}>
                <Fig1_3_1 />
            </Figure>

            <p className="leading-relaxed">NFA は「推測」ができるぶん強そうに見えますが、実際には、受理する言語は DFA と変わりません。次節以降でも使う基本の定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分集合構成</h2>

            <p className="leading-relaxed">NFA の動作は、各時点でいる状態の集合の変化として追えます。この集合を 1 つの状態と見なせば、集合の変化は、決定的な動きになります。この考え方で、NFA から同じ言語を受理する DFA が作れます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (部分集合構成)">
                <p>NFA <InlineMath math="N = (Q, \Sigma, \delta, q_0, F)" /> に対し、DFA <InlineMath math="D = (\mathcal{P}(Q), \Sigma, \delta_D, \{q_0\}, F_D)" /> を次で定める。</p>
                <BlockMath math="\delta_D(S, a) = \bigcup_{q \in S} \delta(q, a), \qquad F_D = \{S \subseteq Q \mid S \cap F \neq \varnothing\}" />
                <p>このとき <InlineMath math="L(D) = L(N)" /> である。したがって、NFA で受理できる言語は正規言語である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての語 <InlineMath math="w" /> に対して</p>
                <BlockMath math="\hat\delta_D(\{q_0\}, w) = \hat\delta(\{q_0\}, w)" />
                <p>が成り立つことを、<InlineMath math="|w|" /> に関する帰納法で示す。右辺は NFA の拡張遷移関数、左辺は DFA <InlineMath math="D" /> の拡張遷移関数である。<InlineMath math="w = \varepsilon" /> のとき、両辺は <InlineMath math="\{q_0\}" /> である。<InlineMath math="w = ua" /> のとき、帰納法の仮定から <InlineMath math="S = \hat\delta_D(\{q_0\}, u) = \hat\delta(\{q_0\}, u)" /> であり、</p>
                <BlockMath math="\hat\delta_D(\{q_0\}, ua) = \delta_D(S, a) = \bigcup_{q \in S} \delta(q, a) = \hat\delta(\{q_0\}, ua)" />
                <p>となる。したがって <InlineMath math="w \in L(D)" /> は <InlineMath math="\hat\delta(\{q_0\}, w) \in F_D" />、すなわち <InlineMath math="\hat\delta(\{q_0\}, w) \cap F \neq \varnothing" /> と同値であり、これは <InlineMath math="w \in L(N)" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明で作った DFA は、状態の集合が <InlineMath math="\mathcal{P}(Q)" /> 全体なので、状態数が <InlineMath math="2^{|Q|}" /> になります。しかし、実際には、初期状態から到達できる状態だけを残せば十分で、多くの場合それは大きく減ります。</p>

            <ContentBox type="example" title="Example 1.3-3 (到達可能な状態だけを作る)">
                <p>Example 1.3-1 の NFA に部分集合構成を行う。初期状態 <InlineMath math="A = \{q_0\}" /> から、到達できる状態を順に求める。</p>
                <BlockMath math="\begin{aligned} A = \{q_0\}: \quad & 0 \to A, \ 1 \to B = \{q_0, q_1\} \\ B = \{q_0, q_1\}: \quad & 0 \to C = \{q_0, q_2\}, \ 1 \to D = \{q_0, q_1, q_2\} \\ C = \{q_0, q_2\}: \quad & 0 \to A, \ 1 \to B \\ D = \{q_0, q_1, q_2\}: \quad & 0 \to C, \ 1 \to D \end{aligned}" />
                <p className="mt-2">到達可能な状態は <InlineMath math="A, B, C, D" /> の 4 つで、冪集合の 8 個の元の半分である。受理状態は <InlineMath math="q_2" /> を含む <InlineMath math="C" /> と <InlineMath math="D" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.3-2" caption={<>Example 1.3-3 の DFA。各状態は、NFA で同時にいる状態の集合を表す。</>}>
                <Fig1_3_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">状態数の違い</h2>

            <p className="leading-relaxed">Theorem 1.3-1 は、NFA と DFA が受理できる言語の族が等しいことを保証します。しかし、機械の大きさ（状態数）まで同じとは限りません。次の定理は、NFA の状態数が <InlineMath math="n + 1" /> のとき、同じ言語を受理する DFA が、指数的に多くの状態を必要とする場合があることを示します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (状態数の指数的な差)">
                <p><InlineMath math="n \ge 1" /> とし、<InlineMath math="\Sigma = \{0, 1\}" /> 上の言語を次で定める。</p>
                <BlockMath math="L_n = \{w \mid |w| \ge n,\ w \text{ の末尾から } n \text{ 番目の文字が } 1\}" />
                <p>このとき、<InlineMath math="L_n" /> を受理する状態数 <InlineMath math="n + 1" /> の NFA が存在するが、<InlineMath math="L_n" /> を受理する DFA は、少なくとも <InlineMath math="2^n" /> 個の状態をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>NFA を作る。状態を <InlineMath math="q_0, q_1, \ldots, q_n" /> とし、<InlineMath math="F = \{q_n\}" /> とする。遷移は <InlineMath math="\delta(q_0, 0) = \{q_0\}" />、<InlineMath math="\delta(q_0, 1) = \{q_0, q_1\}" />、<InlineMath math="1 \le i < n" /> で <InlineMath math="\delta(q_i, a) = \{q_{i+1}\}" />（<InlineMath math="a \in \{0, 1\}" />）、<InlineMath math="\delta(q_n, a) = \varnothing" /> とする。受理される経路は、<InlineMath math="q_0" /> にとどまったあと、ある 1 を読んで <InlineMath math="q_1" /> に移り、その後ちょうど <InlineMath math="n - 1" /> 文字を読んで <InlineMath math="q_n" /> に着く経路である。すなわち、選んだ 1 から後ろの文字がちょうど <InlineMath math="n - 1" /> 個のとき、語は受理される。これは、末尾から <InlineMath math="n" /> 番目が 1 であることにほかならない。</p>
                <p className="mt-2">次に、状態数が <InlineMath math="2^n" /> 未満の DFA <InlineMath math="M" /> が <InlineMath math="L_n" /> を受理すると仮定して、矛盾を導く。長さ <InlineMath math="n" /> の語は <InlineMath math="2^n" /> 個あるので、鳩の巣原理より、異なる 2 語 <InlineMath math="u, v" /> で <InlineMath math="\hat\delta(q_0, u) = \hat\delta(q_0, v)" /> となるものがある。<InlineMath math="u" /> と <InlineMath math="v" /> は、ある位置 <InlineMath math="i" />（<InlineMath math="1 \le i \le n" />）で異なる。<InlineMath math="u" /> と <InlineMath math="v" /> を入れかえて、<InlineMath math="u" /> の <InlineMath math="i" /> 番目の文字が 1、<InlineMath math="v" /> の <InlineMath math="i" /> 番目の文字が 0 としてよい。<InlineMath math="z = 0^{i-1}" /> を後ろに付けた語 <InlineMath math="uz" />、<InlineMath math="vz" /> の長さは <InlineMath math="n + i - 1" /> で、末尾から <InlineMath math="n" /> 番目の文字は、先頭から <InlineMath math="i" /> 番目の文字である。したがって <InlineMath math="uz \in L_n" /> かつ <InlineMath math="vz \notin L_n" /> である。一方、Proposition 1.2-1 より</p>
                <BlockMath math="\hat\delta(q_0, uz) = \hat\delta(\hat\delta(q_0, u), z) = \hat\delta(q_0, vz)" />
                <p>であり、<InlineMath math="uz" /> と <InlineMath math="vz" /> は同じ状態に着く。これは一方だけが受理されることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明の議論を、<InlineMath math="n = 3" /> の場合に具体的に確かめます。</p>

            <ContentBox type="example" title="Example 1.3-4 (n = 3 の場合)">
                <p><InlineMath math="n = 3" /> のとき、<InlineMath math="L_3" /> は末尾から 3 番目の文字が 1 の語の言語で、NFA は 4 状態で受理できるが、DFA は 8 状態以上を必要とする。たとえば、長さ 3 の語 <InlineMath math="011" /> と <InlineMath math="001" /> は 2 番目の文字が異なる（<InlineMath math="i = 2" />）。後ろに <InlineMath math="z = 0" /> を付けると、<InlineMath math="0110 \in L_3" /> である（末尾から 3 番目は 1）のに対し、<InlineMath math="0010 \notin L_3" /> である（末尾から 3 番目は 0）。したがって、この 2 語を同じ状態に対応させることはできない。</p>
            </ContentBox>

            <p className="leading-relaxed">非決定性という言葉の意味について、補足しておきます。</p>

            <ContentBox type="remark" title="非決定性の意味と、使いどころ">
                <p>NFA の「非決定性」は、推測がうまくいく経路が 1 つでもあれば受理する、という数学的な約束であり、実際に確率で動く機械を指すわけではありません。NFA は、正規言語を記述する手段として、DFA より小さく、書きやすいことが多いです。実際に計算するときは、部分集合構成を、必要な状態だけ作りながら行います。この考え方は、第 5 章の正規表現のマッチングで再び現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、文字を読まずに状態を移す遷移（<InlineMath math="\varepsilon" /> 遷移）を許すオートマトンを導入します。これも受理する言語の族を広げないことを示し、DFA、NFA、<InlineMath math="\varepsilon" /> 遷移つき NFA の 3 つが同じ能力をもつことを確かめます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>NFA は遷移関数が状態の集合を返す機械であり、語を受理するのは、受理状態に着く経路が少なくとも 1 つあるときである。</li>
                    <li>部分集合構成により、どの NFA にも、同じ言語を受理する DFA が存在する（Theorem 1.3-1）。したがって NFA の受理する言語は正規言語である。</li>
                    <li>NFA から DFA への書き換えで、状態数は指数的に増えることがある（Theorem 1.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
