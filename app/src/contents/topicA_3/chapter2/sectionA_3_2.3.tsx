import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1 } from '../figures/Figures';

export default function MinimizationAndMyhillNerode() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">同じ言語を受理する DFA は、無数にあります。不要な状態をいくらでも付け加えられるからです。では、無駄のない DFA、つまり状態数が最小の DFA は、どのようなものでしょうか。この節では、「どの語を読んだあとにどんな続きが受理されるか」という言語の側の情報だけから、最小の DFA が定まり、しかもそれが本質的にただ 1 つであることを示します。</p>

            <p className="leading-relaxed">まず、DFA の中で、読んだあとの振る舞いが同じ状態を見分ける関係を定め、同じ振る舞いの状態を 1 つにまとめる操作（最小化）と、そのための分割の細分アルゴリズムを説明します。次に、同じ見分けを言語の側で行うミヒル・ネローデ同値を定義し、ミヒル・ネローデの定理（Theorem 2.3-1）で、正規言語であることを同値類の個数が有限であることとして特徴づけます。最後に、最小の DFA が同型を除いて一意であることを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">状態の同値性と DFA の最小化</h2>

            <p className="leading-relaxed">2 つの状態が「同じように振る舞う」とは、どんな語を読んでも、受理か否かが同じになることです。逆に、ある語で受理と非受理が分かれるなら、その 2 状態は見分けられます。到達できない状態も、受理に影響しないので、取り除いてよい対象です。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (区別可能性と到達可能性)">
                <p>DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> の状態 <InlineMath math="p, q" /> が<b>区別可能（distinguishable）</b>であるとは、ある語 <InlineMath math="w \in \Sigma^*" /> が存在して、<InlineMath math="\hat\delta(p, w)" /> と <InlineMath math="\hat\delta(q, w)" /> のちょうど一方が <InlineMath math="F" /> に属することである。区別可能でないとき、<InlineMath math="p" /> と <InlineMath math="q" /> は<b>同値（equivalent）</b>であるといい、<InlineMath math="p \sim q" /> と書く。状態 <InlineMath math="q" /> が<b>到達可能（reachable）</b>であるとは、ある語 <InlineMath math="w" /> に対して <InlineMath math="\hat\delta(q_0, w) = q" /> となることである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (5 状態の DFA)">
                <p><InlineMath math="\Sigma = \{0, 1\}" /> 上で、状態 <InlineMath math="A, B, C, D, E" />、初期状態 <InlineMath math="A" />、受理状態 <InlineMath math="F = \{C, D\}" /> とし、遷移を次の表で定める。</p>
                <BlockMath math="\begin{array}{c|cc} \delta & 0 & 1 \\ \hline A & B & C \\ B & A & D \\ C & B & D \\ D & A & C \\ E & C & A \end{array}" />
                <p className="mt-2"><InlineMath math="E" /> には、どの状態からも矢印が入らないので到達できない。ほかの 4 状態では、受理状態 <InlineMath math="C, D" /> に入るのは 1 を読んだときだけ、非受理状態 <InlineMath math="A, B" /> に入るのは 0 を読んだときだけなので、この DFA は「1 で終わる語」を受理する。</p>
            </ContentBox>

            <p className="leading-relaxed">到達できない状態を取り除き、同値な状態を 1 つにまとめると、同じ言語を受理する、より小さな DFA が得られます。同値な状態は、次に何を読んでも同値な状態に移るので、まとめても矛盾が生じません。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (商 DFA)">
                <p>DFA <InlineMath math="M" /> の到達可能な状態の集合を <InlineMath math="Q_r" /> とする。<InlineMath math="\sim" /> は <InlineMath math="Q_r" /> 上の同値関係であり、<InlineMath math="p \sim q" /> ならば、すべての <InlineMath math="a \in \Sigma" /> に対して <InlineMath math="\delta(p, a) \sim \delta(q, a)" /> であり、<InlineMath math="p \in F \Leftrightarrow q \in F" /> である。したがって、同値類 <InlineMath math="[q]" /> を状態とする DFA</p>
                <BlockMath math="\begin{aligned} M' &= (Q_r/{\sim}, \Sigma, \delta', [q_0], F'), \\ \delta'([q], a) &= [\delta(q, a)] \end{aligned}" />
                <p>が定まる。ここで <InlineMath math="F' = \{[q] \mid q \in F \cap Q_r\}" /> である。このとき <InlineMath math="L(M') = L(M)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>到達可能な状態から 1 文字読んだ先は、また到達可能なので、<InlineMath math="\delta" /> は <InlineMath math="Q_r" /> 上で閉じている。<InlineMath math="\sim" /> が同値関係であることは、定義から明らかである（反射的、対称的で、推移的）。</p>
                <p className="mt-2"><InlineMath math="p \sim q" /> とし、<InlineMath math="a \in \Sigma" /> とする。任意の語 <InlineMath math="w" /> に対して、Proposition 1.2-1 から <InlineMath math="\hat\delta(\delta(p, a), w) = \hat\delta(p, aw)" /> であり、<InlineMath math="q" /> についても同様である。<InlineMath math="p \sim q" /> なので、<InlineMath math="\hat\delta(p, aw)" /> と <InlineMath math="\hat\delta(q, aw)" /> は、同時に <InlineMath math="F" /> に属するか、同時に属さない。よって <InlineMath math="\delta(p, a) \sim \delta(q, a)" /> である。語 <InlineMath math="w = \varepsilon" /> を考えると、<InlineMath math="p \in F \Leftrightarrow q \in F" /> も得られる。したがって <InlineMath math="\delta'" /> と <InlineMath math="F'" /> は代表元の取り方によらず定まる。</p>
                <p className="mt-2">語 <InlineMath math="w" /> に関する帰納法で、<InlineMath math="\hat\delta'([q_0], w) = [\hat\delta(q_0, w)]" /> が示される。したがって <InlineMath math="w \in L(M')" /> は <InlineMath math="[\hat\delta(q_0, w)] \in F'" /> と同値であり、これは <InlineMath math="\hat\delta(q_0, w) \in F" /> と同値である（<InlineMath math="F" /> が同値類の和集合であるため）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同値な状態の組を実際に見つけるには、すべての語を調べる必要はありません。受理か否かで分け、次にその分け方が 1 文字読んだ先でも保たれるかどうかを調べて、分割を細かくしていく操作を、変化がなくなるまでくり返せばよいのです。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (分割の細分アルゴリズム)">
                <p>状態の集合 <InlineMath math="Q" /> 上の関係 <InlineMath math="\sim_k" /> を、次で帰納的に定める。</p>
                <BlockMath math="p \sim_0 q \iff (p \in F \Leftrightarrow q \in F)" />
                <BlockMath math="p \sim_{k+1} q \iff p \sim_k q \ \text{かつ}\ \forall a\ \ \delta(p, a) \sim_k \delta(q, a)" />
                <p>このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="p \sim_k q" /> は、長さ <InlineMath math="k" /> 以下のどの語でも、<InlineMath math="p" /> と <InlineMath math="q" /> が区別されないことと同値である。</p>
                <p>(2) <InlineMath math="\sim_{k+1}" /> と <InlineMath math="\sim_k" /> が等しくなったら、それ以降は変化せず、<InlineMath math="\sim_k" /> は <InlineMath math="\sim" /> に等しい。</p>
                <p>(3) 等しくなるのは、高々 <InlineMath math="|Q|" /> 回目までに起こる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="k" /> に関する帰納法による。<InlineMath math="k = 0" /> は定義そのものである（長さ 0 の語は <InlineMath math="\varepsilon" /> だけ）。長さ <InlineMath math="k + 1" /> 以下の語 <InlineMath math="w" /> は、<InlineMath math="w = \varepsilon" /> か、<InlineMath math="w = aw'" />（<InlineMath math="|w'| \le k" />）の形で、後者では <InlineMath math="\hat\delta(p, w) = \hat\delta(\delta(p, a), w')" /> である。これと帰納法の仮定から、<InlineMath math="p \sim_{k+1} q" /> の定義に一致する。</p>
                <p className="mt-2">(2) <InlineMath math="\sim_{k+1} = \sim_k" /> ならば、<InlineMath math="\sim_{k+2}" /> は <InlineMath math="\sim_{k+1}" /> から、<InlineMath math="\sim_{k+1}" /> が <InlineMath math="\sim_k" /> から作られるのと同じ規則で作られるので、<InlineMath math="\sim_{k+2} = \sim_{k+1}" /> である。以降同様である。<InlineMath math="p \sim q" /> は、すべての <InlineMath math="k" /> について <InlineMath math="p \sim_k q" /> であることと同値なので、<InlineMath math="\sim = \sim_k" /> となる。</p>
                <p className="mt-2">(3) <InlineMath math="\sim_{k+1}" /> は <InlineMath math="\sim_k" /> の細分なので、同値類の個数は単調に増える。個数は <InlineMath math="|Q|" /> 以下なので、等しくならないまま増えられるのは高々 <InlineMath math="|Q|" /> 回である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この細分を、Example 2.3-1 の DFA で実際に行います。</p>

            <ContentBox type="example" title="Example 2.3-2 (Example 2.3-1 の最小化)">
                <p>到達可能な状態は <InlineMath math="A, B, C, D" /> である。<InlineMath math="\sim_0" /> は、受理か否かで分けるので、<InlineMath math="\{A, B\}" /> と <InlineMath math="\{C, D\}" /> になる。<InlineMath math="\sim_1" /> を調べる。各状態から 0 と 1 で移る先の同値類は、<InlineMath math="A" /> が（<InlineMath math="\{A,B\}" />, <InlineMath math="\{C,D\}" />）、<InlineMath math="B" /> が（<InlineMath math="\{A,B\}" />, <InlineMath math="\{C,D\}" />）、<InlineMath math="C" /> が（<InlineMath math="\{A,B\}" />, <InlineMath math="\{C,D\}" />）、<InlineMath math="D" /> が（<InlineMath math="\{A,B\}" />, <InlineMath math="\{C,D\}" />）で、どの状態も同じである。よって <InlineMath math="\sim_1 = \sim_0" /> であり、分割はこれ以上変わらない。</p>
                <p className="mt-2">したがって <InlineMath math="A \sim B" />、<InlineMath math="C \sim D" /> であり、最小化した DFA は、状態 <InlineMath math="P = \{A, B\}" /> と <InlineMath math="Q' = \{C, D\}" /> の 2 状態で、<InlineMath math="P" /> から 0 で <InlineMath math="P" />、1 で <InlineMath math="Q'" /> に移り、<InlineMath math="Q'" /> からも 0 で <InlineMath math="P" />、1 で <InlineMath math="Q'" /> に移る。<InlineMath math="Q'" /> が受理状態である。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>Example 2.3-1 の DFA（左、5 状態）と、最小化した DFA（右、2 状態）。<InlineMath math="E" /> は到達できず、<InlineMath math="\{A, B\}" /> と <InlineMath math="\{C, D\}" /> がそれぞれ 1 状態にまとまる。</>}>
                <Fig2_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミヒル・ネローデの定理</h2>

            <p className="leading-relaxed">状態の同値性は、DFA の内部の話でした。同じことを、DFA を使わずに、言語だけの言葉で述べます。2 つの語 <InlineMath math="u, v" /> が、「どんな続きを付けても、受理か否かが同じ」とき、同じ状態に対応させてよいはずです。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (ミヒル・ネローデ同値)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> に対し、<InlineMath math="\Sigma^*" /> 上の関係 <InlineMath math="\approx_L" /> を、次で定め、<b>ミヒル・ネローデ同値（Myhill–Nerode equivalence）</b>という。</p>
                <BlockMath math="u \approx_L v \iff \forall z \in \Sigma^*\ \ (uz \in L \Leftrightarrow vz \in L)" />
                <p>同値類の個数（有限でもよい）を、<InlineMath math="\approx_L" /> の<b>指数（index）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (01 で終わる語)">
                <p><InlineMath math="\Sigma = \{0, 1\}" />、<InlineMath math="L = \{w \mid w \text{ は } 01 \text{ で終わる}\}" /> とする。語を、次の 3 つに分ける。</p>
                <p className="mt-2"><InlineMath math="C_0" />：空語と、0 で終わらず <InlineMath math="01" /> でも終わらない語（<InlineMath math="\varepsilon, 1, 11, 101, \ldots" />）。<InlineMath math="C_1" />：0 で終わる語（<InlineMath math="0, 10, 00, \ldots" />）。<InlineMath math="C_2" />：<InlineMath math="01" /> で終わる語（<InlineMath math="01, 101, \ldots" />）。<InlineMath math="C_0" /> と <InlineMath math="C_2" /> の区別は <InlineMath math="z = \varepsilon" /> で、<InlineMath math="C_0" /> と <InlineMath math="C_1" /> の区別は <InlineMath math="z = 1" />（<InlineMath math="C_1" /> の語に 1 を付けると <InlineMath math="01" /> で終わる）で、<InlineMath math="C_1" /> と <InlineMath math="C_2" /> の区別は <InlineMath math="z = \varepsilon" /> でできる。一方、同じ集合の語は、どんな <InlineMath math="z" /> に対しても同じ結果になる。したがって <InlineMath math="\approx_L" /> の指数は 3 である。</p>
            </ContentBox>

            <p className="leading-relaxed">この関係は、語の後ろに文字を付け足す操作と整合しています。この整合性（右合同性）が、同値類を状態にして DFA を作るための鍵になります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-3 (右合同性)">
                <p>言語 <InlineMath math="L" /> に対し、<InlineMath math="\approx_L" /> は同値関係であり、次が成り立つ。</p>
                <p>(1) <InlineMath math="u \approx_L v" /> ならば、任意の語 <InlineMath math="w" /> に対して <InlineMath math="uw \approx_L vw" /> である。</p>
                <p>(2) <InlineMath math="u \approx_L v" /> ならば、<InlineMath math="u \in L \Leftrightarrow v \in L" /> である。すなわち、<InlineMath math="L" /> は <InlineMath math="\approx_L" /> の同値類の和集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射的、対称的、推移的であることは、定義が「すべての <InlineMath math="z" /> について同値」であることから明らかである。</p>
                <p className="mt-2">(1) 任意の <InlineMath math="z" /> に対し、<InlineMath math="(uw)z = u(wz)" /> であり、<InlineMath math="u \approx_L v" /> の定義に、語 <InlineMath math="wz" /> を代入すると、<InlineMath math="uwz \in L \Leftrightarrow vwz \in L" /> を得る。</p>
                <p className="mt-2">(2) 定義に <InlineMath math="z = \varepsilon" /> を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いよいよ、正規言語の特徴づけです。DFA が言語を受理するなら、状態が同値類を区別する役割を担うので、同値類の個数は、状態数以下になります。逆に、同値類が有限個なら、それを状態にして DFA を作れます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (ミヒル・ネローデの定理)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="L" /> は正規言語である。</p>
                <p>(2) <InlineMath math="\approx_L" /> の指数は有限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇒ (2): <InlineMath math="L = L(M)" /> となる DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> をとり、語 <InlineMath math="u" /> に、状態 <InlineMath math="q_u = \hat\delta(q_0, u)" /> を対応させる。<InlineMath math="q_u = q_v" /> ならば、Proposition 1.2-1 より、任意の <InlineMath math="z" /> に対して <InlineMath math="\hat\delta(q_0, uz) = \hat\delta(q_u, z) = \hat\delta(q_v, z) = \hat\delta(q_0, vz)" /> であり、<InlineMath math="uz \in L \Leftrightarrow vz \in L" /> である。すなわち <InlineMath math="u \approx_L v" /> である。よって <InlineMath math="\approx_L" /> の指数は、高々 <InlineMath math="|Q|" /> である。</p>
                <p className="mt-2">(2) ⇒ (1): 同値類 <InlineMath math="[u]" /> を状態とし、<InlineMath math="\delta_L([u], a) = [ua]" />、初期状態を <InlineMath math="[\varepsilon]" />、受理状態の集合を <InlineMath math="F_L = \{[u] \mid u \in L\}" /> とする DFA <InlineMath math="M_L" /> を作る。Proposition 2.3-3 (1) により、<InlineMath math="\delta_L" /> は代表元によらず定まり、(2) により <InlineMath math="F_L" /> も代表元によらず定まる。語 <InlineMath math="w" /> に関する帰納法で <InlineMath math="\hat\delta_L([\varepsilon], w) = [w]" /> が示されるので、<InlineMath math="w" /> が受理されることは <InlineMath math="[w] \in F_L" />、すなわち <InlineMath math="w \in L" /> と同値である。よって <InlineMath math="L(M_L) = L" /> であり、<InlineMath math="L" /> は正規言語である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、ポンプの補題より強い判定法を与えます。正規でないことを示すには、同値類が無限個あること、つまり、互いに区別できる語を無限個見つければ十分です。</p>

            <ContentBox type="example" title="Example 2.3-4 (0^n 1^n の同値類は無限個)">
                <p><InlineMath math="L = \{0^n1^n \mid n \ge 0\}" /> とする。<InlineMath math="i \neq j" /> のとき、<InlineMath math="z = 1^i" /> を付けると、<InlineMath math="0^i1^i \in L" /> であるのに対し <InlineMath math="0^j1^i \notin L" /> である。したがって <InlineMath math="0^0, 0^1, 0^2, \ldots" /> はどの 2 つも <InlineMath math="\approx_L" /> で同値でなく、同値類は無限個ある。Theorem 2.3-1 により、<InlineMath math="L" /> は正規でない。Example 2.2-2 と同じ結論が、ポンプの補題を使わずに得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最小 DFA の一意性</h2>

            <p className="leading-relaxed">Theorem 2.3-1 の証明で作った <InlineMath math="M_L" /> は、状態数が <InlineMath math="\approx_L" /> の指数に等しい DFA です。この <InlineMath math="M_L" /> が、状態数の最小値を達成し、しかも最小の DFA は、状態の名前を除けば、これ以外にないことを示します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (最小 DFA の一意性)">
                <p><InlineMath math="L" /> を正規言語とし、<InlineMath math="k" /> を <InlineMath math="\approx_L" /> の指数とする。</p>
                <p>(1) <InlineMath math="L" /> を受理する DFA は、すべて <InlineMath math="k" /> 個以上の状態をもつ。</p>
                <p>(2) Theorem 2.3-1 の DFA <InlineMath math="M_L" /> は、ちょうど <InlineMath math="k" /> 個の状態をもつ。</p>
                <p>(3) <InlineMath math="L" /> を受理する DFA で、状態数が <InlineMath math="k" /> のものは、状態の名前を付け替える違いを除いて <InlineMath math="M_L" /> に一致する。すなわち、全単射 <InlineMath math="\varphi : Q \to Q_L" /> で、初期状態、遷移、受理状態を保つものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 2.3-1 の証明 (1) ⇒ (2) より、DFA の状態数は <InlineMath math="\approx_L" /> の指数以上である。(2) は <InlineMath math="M_L" /> の作り方から明らかである。</p>
                <p className="mt-2">(3) <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> を、<InlineMath math="|Q| = k" /> で <InlineMath math="L" /> を受理する DFA とする。到達できない状態があれば、取り除いてより少ない状態数の DFA を作れて、(1) に反するので、すべての状態は到達可能である。状態 <InlineMath math="q" /> に対し、<InlineMath math="\hat\delta(q_0, u) = q" /> となる語 <InlineMath math="u" /> をとり、<InlineMath math="\varphi(q) = [u]" /> と定める。Theorem 2.3-1 の証明のとおり、<InlineMath math="q_u = q_v" /> ならば <InlineMath math="u \approx_L v" /> なので、<InlineMath math="\varphi" /> は <InlineMath math="u" /> の選び方によらない。どの同値類 <InlineMath math="[u]" /> も <InlineMath math="\varphi(q_u)" /> として現れるので、<InlineMath math="\varphi" /> は全射であり、<InlineMath math="|Q| = k" /> なので全単射である。</p>
                <p className="mt-2">保存性を確かめる。<InlineMath math="\varphi(q_0) = [\varepsilon]" /> である。<InlineMath math="\hat\delta(q_0, u) = q" /> のとき、<InlineMath math="\hat\delta(q_0, ua) = \delta(q, a)" /> なので、<InlineMath math="\varphi(\delta(q, a)) = [ua] = \delta_L([u], a) = \delta_L(\varphi(q), a)" /> である。また、<InlineMath math="q \in F" /> は <InlineMath math="u \in L" /> と同値であり、これは <InlineMath math="[u] \in F_L" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最小 DFA を、同値類から実際に作ってみます。</p>

            <ContentBox type="example" title="Example 2.3-5 (ab を含む語の最小 DFA)">
                <p><InlineMath math="\Sigma = \{a, b\}" />、<InlineMath math="L = \{w \mid w \text{ は } ab \text{ を部分語にもつ}\}" /> とする。語を、次の 3 つに分ける。<InlineMath math="N_0" />：<InlineMath math="ab" /> を含まず、<InlineMath math="a" /> で終わらない語（<InlineMath math="\varepsilon, b, bb, \ldots" />）。<InlineMath math="N_1" />：<InlineMath math="ab" /> を含まず、<InlineMath math="a" /> で終わる語（<InlineMath math="a, ba, aa, \ldots" />）。<InlineMath math="N_2" />：<InlineMath math="ab" /> を含む語。</p>
                <p className="mt-2"><InlineMath math="N_2" /> は <InlineMath math="z = \varepsilon" /> で、<InlineMath math="N_0" /> と <InlineMath math="N_1" /> は <InlineMath math="z = b" />（<InlineMath math="N_1" /> の語に <InlineMath math="b" /> を付けると <InlineMath math="ab" /> が現れる）で互いに区別されるので、指数は 3 である。最小の DFA は 3 状態で、<InlineMath math="N_0 \xrightarrow{a} N_1" />、<InlineMath math="N_0 \xrightarrow{b} N_0" />、<InlineMath math="N_1 \xrightarrow{a} N_1" />、<InlineMath math="N_1 \xrightarrow{b} N_2" />、<InlineMath math="N_2" /> は <InlineMath math="a, b" /> のどちらでも自分自身に移り、受理状態は <InlineMath math="N_2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最小 DFA の一意性は、2 つの正規言語が等しいかどうかの判定にも使えます。それぞれの最小 DFA を作って、同型かどうかを調べればよいからです。</p>

            <ContentBox type="remark" title="最小化の計算量と NFA の場合">
                <p>Proposition 2.3-2 の細分アルゴリズムは、素朴に実装すると、状態数の 2 乗に比例する時間がかかります。ホップクロフトのアルゴリズムを使うと、状態数 <InlineMath math="n" /> と文字数 <InlineMath math="|\Sigma|" /> に対して、<InlineMath math="O(|\Sigma|\, n \log n)" /> の時間で最小化できます。一方、NFA では、状態数が最小の NFA は一意に決まらず、それを見つける問題は計算が非常に難しいことが知られています。DFA の最小化が綺麗にできることは、決定性の大きな利点です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、正規言語に対する演算（和集合、共通部分、補集合、連接、反転、準同型）で、正規言語が閉じていることと、言語に関する問題の判定可能性を調べます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>DFA の 2 つの状態は、どんな語を読んでも受理か否かが一致するとき同値であり、到達できない状態を除いて同値な状態をまとめると、商 DFA ができる。同値な状態は、分割の細分で求められる。</li>
                    <li>ミヒル・ネローデの定理：言語が正規であることは、<InlineMath math="\approx_L" /> の指数が有限であることと同値である。</li>
                    <li>最小の DFA は、状態数が <InlineMath math="\approx_L" /> の指数に等しく、状態の名前を除いて一意に定まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
