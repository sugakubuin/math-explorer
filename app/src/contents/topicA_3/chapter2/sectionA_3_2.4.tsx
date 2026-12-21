import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function ClosurePropertiesAndDecisionProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">正規言語を 1 つ扱うだけでなく、複数の正規言語から新しい言語を作ったとき、それがまた正規言語になるかどうかは、重要な問いです。答えが「はい」なら、小さな部品の機械を組み合わせて大きな機械を作れるので、複雑な言語も系統的に扱えます。一方、「いいえ」の演算があれば、その演算で言語の正規性が壊れる仕組みを知ることになります。</p>

            <p className="leading-relaxed">この節では、まず和集合、共通部分、補集合、差集合、連接、クリーネ閉包、反転で正規言語が閉じていること（Theorem 2.4-1）を、機械の構成で示します。次に、文字を語に置き換える準同型（Definition 1.1-4）による像と逆像でも閉じていることを示します。最後に、機械が与えられたときに、言語が空か、有限か、2 つの言語が等しいかといった問題を、有限の手続きで判定できることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規言語の閉包性</h2>

            <p className="leading-relaxed">補集合は、DFA の受理状態と非受理状態を入れかえるだけで作れます。これは、DFA の遷移関数が全域関数（どの状態でも、どの文字でも次の状態がある）であることを使っています。共通部分と和集合は、2 つの DFA を同時に動かす「積オートマトン」を使います。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (正規言語の閉包性)">
                <p><InlineMath math="L_1, L_2" /> が <InlineMath math="\Sigma" /> 上の正規言語ならば、次の言語もすべて正規言語である。</p>
                <p>(1) 和集合 <InlineMath math="L_1 \cup L_2" />、共通部分 <InlineMath math="L_1 \cap L_2" />、補集合 <InlineMath math="\overline{L_1}" />、差集合 <InlineMath math="L_1 \setminus L_2" /></p>
                <p>(2) 連接 <InlineMath math="L_1L_2" />、クリーネ閉包 <InlineMath math="L_1^*" /></p>
                <p>(3) 反転 <InlineMath math="L_1^R" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L_i = L(M_i)" />、<InlineMath math="M_i = (Q_i, \Sigma, \delta_i, q_i, F_i)" />（<InlineMath math="i = 1, 2" />）とする。</p>
                <p className="mt-2">補集合。<InlineMath math="M_1" /> の受理状態の集合を <InlineMath math="Q_1 \setminus F_1" /> に取り換えた DFA は、<InlineMath math="\hat\delta_1(q_1, w) \notin F_1" /> となる語、すなわち <InlineMath math="\overline{L_1}" /> の語を受理する。</p>
                <p className="mt-2">共通部分と和集合。積 DFA <InlineMath math="M = (Q_1 \times Q_2, \Sigma, \delta, (q_1, q_2), F)" /> を、次のように作る。</p>
                <BlockMath math="\delta((p, q), a) = (\delta_1(p, a), \delta_2(q, a))" />
                <p>このとき、帰納法により <InlineMath math="\hat\delta((p, q), w) = (\hat\delta_1(p, w), \hat\delta_2(q, w))" /> が成り立つ。受理状態を <InlineMath math="F = F_1 \times F_2" /> とすると <InlineMath math="L(M) = L_1 \cap L_2" /> となり、<InlineMath math="F = (F_1 \times Q_2) \cup (Q_1 \times F_2)" /> とすると <InlineMath math="L(M) = L_1 \cup L_2" /> となる。差集合は <InlineMath math="L_1 \setminus L_2 = L_1 \cap \overline{L_2}" /> である。</p>
                <p className="mt-2">連接とクリーネ閉包。Theorem 2.1-1 により、<InlineMath math="L_i = L(r_i)" /> となる正規表現がある。<InlineMath math="r_1r_2" /> と <InlineMath math="r_1^*" /> は正規表現なので、<InlineMath math="L_1L_2 = L(r_1r_2)" /> と <InlineMath math="L_1^* = L(r_1^*)" /> は正規言語である。</p>
                <p className="mt-2">反転。<InlineMath math="M_1" /> のすべての遷移の向きを逆にし、新しい状態 <InlineMath math="s" /> から、各受理状態 <InlineMath math="f \in F_1" /> へ <InlineMath math="\varepsilon" /> 遷移をひき、<InlineMath math="s" /> を初期状態、<InlineMath math="q_1" /> を唯一の受理状態とする <InlineMath math="\varepsilon" />-NFA <InlineMath math="N" /> を作る。<InlineMath math="N" /> が語 <InlineMath math="w" /> を受理することは、ある <InlineMath math="f \in F_1" /> から <InlineMath math="w" /> を読んで <InlineMath math="q_1" /> に着く経路があることと同値であり、これは <InlineMath math="M_1" /> で <InlineMath math="q_1" /> から <InlineMath math="w^R" /> を読んで <InlineMath math="f" /> に着くことと同値である。したがって <InlineMath math="L(N) = L_1^R" /> であり、Corollary 1.4-1 により、これは正規言語である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積 DFA の構成を、具体的な 2 つの DFA で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-1 (積オートマトン)">
                <p><InlineMath math="\Sigma = \{0, 1\}" /> とする。<InlineMath math="M_1" /> を Example 1.2-1 の DFA（1 の個数が奇数、状態 <InlineMath math="e, o" />）、<InlineMath math="M_2" /> を、0 の個数が偶数であることを判定する DFA（状態 <InlineMath math="E, O" />）とする。積 DFA の状態は <InlineMath math="(e, E)" />、<InlineMath math="(e, O)" />、<InlineMath math="(o, E)" />、<InlineMath math="(o, O)" /> の 4 つで、0 を読むと第 2 成分、1 を読むと第 1 成分が入れ替わる。受理状態は <InlineMath math="F_1 \times F_2 = \{(o, E)\}" /> である。</p>
                <p className="mt-2">語 <InlineMath math="10011" /> を読むと、<InlineMath math="(e, E) \xrightarrow{1} (o, E) \xrightarrow{0} (o, O) \xrightarrow{0} (o, E) \xrightarrow{1} (e, E) \xrightarrow{1} (o, E)" /> となり、受理される。実際、1 が 3 個（奇数）、0 が 2 個（偶数）である。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>Example 2.4-1 の積 DFA。矢印の 0 は第 2 成分を、1 は第 1 成分を入れ替える。受理状態は <InlineMath math="(o, E)" /> だけである。</>}>
                <Fig2_4_1 />
            </Figure>

            <ContentBox type="example" title="Example 2.4-2 (閉包性による非正規性の証明)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> 上の言語 <InlineMath math="L = \{w \mid w \text{ に含まれる } a \text{ と } b \text{ の個数が等しい}\}" /> は、正規でない。もし正規なら、正規言語 <InlineMath math="L(a^*b^*)" /> との共通部分も、Theorem 2.4-1 により正規である。ところが</p>
                <BlockMath math="L \cap L(a^*b^*) = \{a^nb^n \mid n \ge 0\}" />
                <p>であり、これは Example 2.2-2（文字を 0, 1 から <InlineMath math="a, b" /> に変えたもの）により、正規でない。これは矛盾である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準同型と逆準同型</h2>

            <p className="leading-relaxed">§1.1 で、語のモノイド <InlineMath math="\Sigma^*" /> からの準同型は、各文字の行き先だけで決まることを見ました（Proposition 1.1-2）。この準同型を使うと、言語を別のアルファベットの言語に移したり、引き戻したりできます。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (準同型による像と逆像)">
                <p><InlineMath math="h : \Sigma^* \to \Gamma^*" /> をモノイド準同型とする（各文字 <InlineMath math="a" /> の像 <InlineMath math="h(a) \in \Gamma^*" /> で決まる）。言語 <InlineMath math="L \subseteq \Sigma^*" /> と <InlineMath math="L' \subseteq \Gamma^*" /> に対し、次の言語を定める。</p>
                <BlockMath math="h(L) = \{h(w) \mid w \in L\}" />
                <BlockMath math="h^{-1}(L') = \{w \in \Sigma^* \mid h(w) \in L'\}" />
                <p><InlineMath math="h(L)" /> を <InlineMath math="L" /> の<b>像（image）</b>、<InlineMath math="h^{-1}(L')" /> を <InlineMath math="L'" /> の<b>逆像（inverse image）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (準同型の像と逆像)">
                <p><InlineMath math="\Sigma = \{a, b\}" />、<InlineMath math="\Gamma = \{0, 1\}" /> とし、<InlineMath math="h(a) = 01" />、<InlineMath math="h(b) = 1" /> とする。<InlineMath math="h(ab) = 011" /> であり、<InlineMath math="L = L((ab)^*)" /> の像は <InlineMath math="h(L) = L((011)^*)" /> である。逆像については、<InlineMath math="h(w) = 01" /> となる語は <InlineMath math="a" /> に限られるので <InlineMath math="h^{-1}(\{01\}) = \{a\}" /> であり、同様に <InlineMath math="h^{-1}(\{011\}) = \{ab\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">像は、正規表現の中の文字を、その像の語に書き換えれば得られます。逆像は、DFA の 1 文字の遷移を、像の語を読んだときの遷移に取り換えれば得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (準同型に対する閉包性)">
                <p><InlineMath math="h : \Sigma^* \to \Gamma^*" /> を準同型とする。</p>
                <p>(1) <InlineMath math="L \subseteq \Sigma^*" /> が正規言語ならば、<InlineMath math="h(L)" /> は正規言語である。</p>
                <p>(2) <InlineMath math="L' \subseteq \Gamma^*" /> が正規言語ならば、<InlineMath math="h^{-1}(L')" /> は正規言語である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 2.1-1 により <InlineMath math="L = L(r)" /> となる正規表現 <InlineMath math="r" /> をとる。<InlineMath math="r" /> の中の各文字 <InlineMath math="a" /> を、語 <InlineMath math="h(a)" /> を並べた正規表現（<InlineMath math="h(a) = \varepsilon" /> なら <InlineMath math="\varepsilon" />）に置き換えた式を <InlineMath math="h(r)" /> とする。<InlineMath math="h" /> が準同型なので、<InlineMath math="h(A \cup B) = h(A) \cup h(B)" />、<InlineMath math="h(AB) = h(A)h(B)" />、<InlineMath math="h(A^*) = h(A)^*" /> が成り立つ。したがって <InlineMath math="r" /> の構造に関する帰納法で <InlineMath math="L(h(r)) = h(L(r))" /> が示され、<InlineMath math="h(L)" /> は正規言語である。</p>
                <p className="mt-2">(2) <InlineMath math="L' = L(M')" />、<InlineMath math="M' = (Q, \Gamma, \delta', q_0, F)" /> とし、DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> を、次で定める。</p>
                <BlockMath math="\delta(q, a) = \hat\delta'(q, h(a))" />
                <p>語 <InlineMath math="w" /> に関する帰納法で <InlineMath math="\hat\delta(q, w) = \hat\delta'(q, h(w))" /> が成り立つ。実際、<InlineMath math="w = ua" /> のとき、Proposition 1.2-1 により、<InlineMath math="\hat\delta(q, ua) = \delta(\hat\delta(q, u), a) = \hat\delta'(\hat\delta'(q, h(u)), h(a)) = \hat\delta'(q, h(u)h(a)) = \hat\delta'(q, h(ua))" /> である。したがって <InlineMath math="w \in L(M)" /> は <InlineMath math="h(w) \in L'" /> と同値であり、<InlineMath math="L(M) = h^{-1}(L')" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆像の DFA の作り方を、Example 2.4-3 の準同型で実際に行います。</p>

            <ContentBox type="example" title="Example 2.4-4 (逆像の DFA)">
                <p><InlineMath math="\Gamma = \{0, 1\}" /> 上の <InlineMath math="L'" /> を、Example 1.2-1 の DFA が受理する「1 の個数が奇数」の言語とし、Example 2.4-3 の <InlineMath math="h" /> を使う。<InlineMath math="\delta(e, a) = \hat\delta'(e, 01) = o" />、<InlineMath math="\delta(e, b) = \hat\delta'(e, 1) = o" />、<InlineMath math="\delta(o, a) = \delta(o, b) = e" /> となり、どちらの文字を読んでも状態が入れ替わる。したがって <InlineMath math="h^{-1}(L')" /> は、長さが奇数の語の言語であり、<InlineMath math="h(a)" /> も <InlineMath math="h(b)" /> も、ちょうど 1 個の 1 をもつことと整合している。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">決定問題</h2>

            <p className="leading-relaxed">機械が有限の情報で与えられるので、その言語に関する問いに、有限の手続き（アルゴリズム）で答えられるかどうかを考えられます。答えが「はい」か「いいえ」の問いを決定問題といい、アルゴリズムがあれば、決定可能であるといいます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (正規言語の決定問題)">
                <p>DFA <InlineMath math="M, M_1, M_2" /> と語 <InlineMath math="w" /> が与えられたとき、次の問いを考える。</p>
                <p>(1) <b>所属問題（membership）</b>：<InlineMath math="w \in L(M)" /> か。</p>
                <p>(2) <b>空性問題（emptiness）</b>：<InlineMath math="L(M) = \varnothing" /> か。</p>
                <p>(3) <b>有限性問題（finiteness）</b>：<InlineMath math="L(M)" /> は有限か。</p>
                <p>(4) <b>全域性問題（universality）</b>：<InlineMath math="L(M) = \Sigma^*" /> か。</p>
                <p>(5) <b>等価性問題（equivalence）</b>：<InlineMath math="L(M_1) = L(M_2)" /> か。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-5 (Example 1.2-1 の DFA への問い)">
                <p>Example 1.2-1 の DFA を <InlineMath math="M" /> とする。所属問題 <InlineMath math="01101 \in L(M)" /> の答えは「はい」である（Example 1.2-2）。空性問題の答えは「いいえ」である（<InlineMath math="1" /> が受理される）。全域性問題の答えも「いいえ」である（<InlineMath math="0" /> は受理されない）。有限性問題の答えも「いいえ」であり、<InlineMath math="1, 100, 1000, \ldots" /> のように、受理される語が無限にある。</p>
            </ContentBox>

            <p className="leading-relaxed">決定のために必要な長さの上限を、状態数から押さえます。ポンプの補題（Theorem 2.2-1）で、語を短くしたり、長くしたりできることを使います。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (受理される語の長さの評価)">
                <p><InlineMath math="M" /> を <InlineMath math="n" /> 状態の DFA とする。</p>
                <p>(1) <InlineMath math="L(M) \neq \varnothing" /> であることと、長さ <InlineMath math="n" /> 未満の受理される語が存在することは、同値である。</p>
                <p>(2) <InlineMath math="L(M)" /> が無限であることと、長さが <InlineMath math="n" /> 以上 <InlineMath math="2n" /> 未満の受理される語が存在することは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 「長さ <InlineMath math="n" /> 未満の語がある」ならば空でないのは明らかである。逆に <InlineMath math="L(M) \neq \varnothing" /> とし、最も短い受理される語 <InlineMath math="w" /> をとる。<InlineMath math="|w| \ge n" /> なら、Theorem 2.2-1（<InlineMath math="p = n" />）により、<InlineMath math="w = xyz" /> で <InlineMath math="|y| \ge 1" /> かつ <InlineMath math="xz \in L(M)" /> となるが、<InlineMath math="xz" /> は <InlineMath math="w" /> より短く、最短性に反する。よって <InlineMath math="|w| < n" /> である。</p>
                <p className="mt-2">(2) 長さが <InlineMath math="n" /> 以上の語 <InlineMath math="w \in L(M)" /> があれば、Theorem 2.2-1 の <InlineMath math="y" /> をくり返した語 <InlineMath math="xy^iz" /> がすべて受理され、それらの長さは互いに異なるので、<InlineMath math="L(M)" /> は無限である。逆に <InlineMath math="L(M)" /> が無限なら、長さ <InlineMath math="n" /> 以上の受理される語があるので、そのうち最短の語 <InlineMath math="w" /> をとる。<InlineMath math="|w| \ge 2n" /> なら、<InlineMath math="w = xyz" />（<InlineMath math="|y| \ge 1" />、<InlineMath math="|xy| \le n" />）に対し、<InlineMath math="xz \in L(M)" /> であり、<InlineMath math="|xz| = |w| - |y| \ge 2n - n = n" /> だが <InlineMath math="|xz| < |w|" /> なので、最短性に反する。よって <InlineMath math="n \le |w| < 2n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この評価を使うと、決定問題の決定可能性が示せます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-3 (正規言語の決定問題の決定可能性)">
                <p>DFA が与えられたとき、Definition 2.4-2 の所属問題、空性問題、有限性問題、全域性問題、等価性問題は、すべて決定可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>所属問題は、<InlineMath math="w" /> を左から読んで <InlineMath math="\hat\delta(q_0, w)" /> を計算し、<InlineMath math="F" /> に属するかを見ればよい。</p>
                <p className="mt-2">空性問題は、Lemma 2.4-1 (1) により、長さ <InlineMath math="n" /> 未満の有限個の語に対し、所属問題を解けばよい。有限性問題は、Lemma 2.4-1 (2) により、長さが <InlineMath math="n" /> 以上 <InlineMath math="2n" /> 未満の有限個の語を調べればよい。</p>
                <p className="mt-2">全域性問題は、<InlineMath math="L(M) = \Sigma^*" /> が <InlineMath math="\overline{L(M)} = \varnothing" /> と同値である。補集合の DFA は、受理状態を取り換えて作れる（Theorem 2.4-1）ので、空性問題に帰着される。等価性問題は、<InlineMath math="L(M_1) = L(M_2)" /> が <InlineMath math="(L(M_1) \setminus L(M_2)) \cup (L(M_2) \setminus L(M_1)) = \varnothing" /> と同値である。Theorem 2.4-1 の構成で、この言語を受理する DFA が作れるので、これも空性問題に帰着される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実際に、2 つの DFA の等価性を判定してみます。</p>

            <ContentBox type="example" title="Example 2.4-6 (等価性の判定)">
                <p><InlineMath math="M_1" /> を「1 の個数が奇数」（Example 1.2-1、2 状態）、<InlineMath math="M_2" /> を「1 で終わる」（Example 2.3-2 の最小 DFA、2 状態）とする。差集合 <InlineMath math="L(M_1) \setminus L(M_2)" /> を受理する積 DFA は 4 状態なので、長さ 4 未満の語を調べればよい。語 <InlineMath math="10" /> は、1 が 1 個（奇数）なので <InlineMath math="L(M_1)" /> に属し、0 で終わるので <InlineMath math="L(M_2)" /> に属さない。したがって差集合は空でなく、<InlineMath math="L(M_1) \neq L(M_2)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">入力の形式についての注意を、補足します。</p>

            <ContentBox type="remark" title="入力が NFA や正規表現のとき">
                <p>決定問題の入力が NFA や正規表現のときも、まず DFA に直してから上の方法を使えば、同じ問題が決定可能です。ただし、部分集合構成で状態数が指数的に増える（Theorem 1.3-2）ので、手続きの計算量は大きくなりえます。実際、NFA や正規表現どうしの等価性問題は、計算量の理論で難しい問題として知られています。この節の主張は、あくまで「有限の手続きで答えが出る」という決定可能性です。</p>
            </ContentBox>

            <p className="leading-relaxed">第 2 章はここまでです。正規言語は、DFA、NFA、正規表現、ミヒル・ネローデの同値類という複数の側から特徴づけられ、多くの演算で閉じていて、問題も決定可能という、扱いやすい言語の族であることがわかりました。第 3 章では、機械が「記憶」をもたない制約を外し、スタックを使う、より強い模型を調べます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規言語は、和集合、共通部分、補集合、差集合、連接、クリーネ閉包、反転で閉じている（Theorem 2.4-1）。閉包性は、非正規性の証明にも使える。</li>
                    <li>準同型による像と逆像でも、正規言語は閉じている（Theorem 2.4-2）。</li>
                    <li>DFA が与えられたとき、所属、空性、有限性、全域性、等価性は、すべて決定可能である（Theorem 2.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
