import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function EpsilonTransitions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">非決定性の機械には、もう 1 つ、便利な拡張があります。文字を 1 つも読まずに、状態を移す遷移を許すことです。これを <InlineMath math="\varepsilon" /> 遷移（イプシロン遷移）といいます。複数の機械をつなぎ合わせて、より大きな機械を組み立てるときに、「つなぎ目」を作るのに役立ちます。第 2 章で、正規表現から機械を作るときに、この遷移を使います。</p>

            <p className="leading-relaxed">この節では、<InlineMath math="\varepsilon" /> 遷移をもつ NFA（<InlineMath math="\varepsilon" />-NFA）を定義し、ある状態から <InlineMath math="\varepsilon" /> 遷移だけでたどり着ける状態の集合（<InlineMath math="\varepsilon" /> 閉包）を導入します。そのうえで、<InlineMath math="\varepsilon" /> 遷移を取り除いた NFA に書き換えられることを示し、DFA、NFA、<InlineMath math="\varepsilon" />-NFA の 3 種類が受理する言語の族は、すべて等しいことを結論します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\varepsilon" /> 遷移をもつ NFA</h2>

            <p className="leading-relaxed">遷移関数の定義域に、「文字を読まない」ことを表す記号 <InlineMath math="\varepsilon" /> を加えます。<InlineMath math="\varepsilon" /> はアルファベットの文字ではなく、空語を表す記号なので、混同しないようにします。</p>

            <ContentBox type="definition" title={<span>Definition 1.4-1 (<InlineMath math="\varepsilon" /> 遷移をもつ NFA)</span>}>
                <p><b><InlineMath math="\varepsilon" /> 遷移をもつ非決定性有限オートマトン（<InlineMath math="\varepsilon" />-NFA）</b>とは、5 つ組 <InlineMath math="N = (Q, \Sigma, \delta, q_0, F)" /> であって、<InlineMath math="Q, \Sigma, q_0, F" /> は NFA と同じ意味をもち、遷移関数が</p>
                <BlockMath math="\delta : Q \times (\Sigma \cup \{\varepsilon\}) \to \mathcal{P}(Q)" />
                <p>であるもののことである。<InlineMath math="p \in \delta(q, \varepsilon)" /> のとき、<InlineMath math="N" /> は、文字を読まずに <InlineMath math="q" /> から <InlineMath math="p" /> へ移ることができる。これを <b><InlineMath math="\varepsilon" /> 遷移</b>（<InlineMath math="\varepsilon" />-transition）という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-1 (a*b*c* を受理する <InlineMath math="\varepsilon" />-NFA)</span>}>
                <p><InlineMath math="\Sigma = \{a, b, c\}" /> とし、状態を <InlineMath math="p_0, p_1, p_2" />、初期状態を <InlineMath math="p_0" />、受理状態を <InlineMath math="F = \{p_2\}" /> とする。文字による遷移は <InlineMath math="\delta(p_0, a) = \{p_0\}" />、<InlineMath math="\delta(p_1, b) = \{p_1\}" />、<InlineMath math="\delta(p_2, c) = \{p_2\}" /> の 3 つで、<InlineMath math="\varepsilon" /> 遷移は <InlineMath math="\delta(p_0, \varepsilon) = \{p_1\}" />、<InlineMath math="\delta(p_1, \varepsilon) = \{p_2\}" /> の 2 つである。ほかの遷移は空集合である。</p>
                <p className="mt-2">この機械は、<InlineMath math="p_0" /> で <InlineMath math="a" /> を好きなだけ読み、<InlineMath math="\varepsilon" /> 遷移で <InlineMath math="p_1" /> へ進んで <InlineMath math="b" /> を読み、さらに <InlineMath math="p_2" /> へ進んで <InlineMath math="c" /> を読む。受理する言語は <InlineMath math="\{a^ib^jc^k \mid i, j, k \ge 0\}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>Example 1.4-1 の <InlineMath math="\varepsilon" />-NFA。点線の矢印は <InlineMath math="\varepsilon" /> 遷移を表す。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed"><InlineMath math="\varepsilon" /> 遷移があると、「状態にいる」という言い方に注意が必要です。ある状態にいるとき、<InlineMath math="\varepsilon" /> 遷移で行ける状態にも、同時にいると考えるからです。そこで、<InlineMath math="\varepsilon" /> 遷移だけで到達できる状態を、まとめて扱う道具を用意します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\varepsilon" /> 閉包</h2>

            <ContentBox type="definition" title={<span>Definition 1.4-2 (<InlineMath math="\varepsilon" /> 閉包と受理言語)</span>}>
                <p><InlineMath math="\varepsilon" />-NFA <InlineMath math="N" /> の状態 <InlineMath math="q" /> に対し、<InlineMath math="q" /> から <InlineMath math="\varepsilon" /> 遷移を 0 回以上たどって到達できる状態全体を <InlineMath math="\mathrm{ECL}(q)" /> と書き、<InlineMath math="q" /> の <b><InlineMath math="\varepsilon" /> 閉包（<InlineMath math="\varepsilon" />-closure）</b>という。状態の集合 <InlineMath math="S" /> に対しては、次のように定める。</p>
                <BlockMath math="\mathrm{ECL}(S) = \bigcup_{q \in S} \mathrm{ECL}(q)" />
                <p>遷移関数を、状態の集合と語に対する関数 <InlineMath math="\hat\delta" /> に、次のように拡張する。</p>
                <BlockMath math="\begin{aligned} \hat\delta(S, \varepsilon) &= \mathrm{ECL}(S), \\ \hat\delta(S, wa) &= \mathrm{ECL}\Bigl(\bigcup_{p \in \hat\delta(S, w)} \delta(p, a)\Bigr) \end{aligned}" />
                <p><InlineMath math="N" /> が語 <InlineMath math="w" /> を<b>受理する</b>とは、<InlineMath math="\hat\delta(\{q_0\}, w) \cap F \neq \varnothing" /> が成り立つことであり、受理する語全体を <InlineMath math="L(N)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-2 (<InlineMath math="\varepsilon" /> 閉包と語の追跡)</span>}>
                <p>Example 1.4-1 の <InlineMath math="\varepsilon" />-NFA では、<InlineMath math="\mathrm{ECL}(p_0) = \{p_0, p_1, p_2\}" />、<InlineMath math="\mathrm{ECL}(p_1) = \{p_1, p_2\}" />、<InlineMath math="\mathrm{ECL}(p_2) = \{p_2\}" /> である。語 <InlineMath math="ac" /> を読むと、状態の集合は次のように変わる。</p>
                <BlockMath math="\{p_0, p_1, p_2\} \xrightarrow{a} \{p_0, p_1, p_2\} \xrightarrow{c} \{p_2\}" />
                <p className="mt-2">最後の集合が <InlineMath math="p_2 \in F" /> を含むので、<InlineMath math="ac" /> は受理される。一方、語 <InlineMath math="ba" /> では <InlineMath math="\{p_0, p_1, p_2\} \xrightarrow{b} \{p_1, p_2\} \xrightarrow{a} \varnothing" /> となり、受理されない。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\varepsilon" /> 閉包は、「<InlineMath math="\varepsilon" /> 遷移の矢印で行ける状態」の集まりなので、次の性質をもちます。これらは、次の定理の証明で使います。</p>

            <ContentBox type="lemma" title={<span>Lemma 1.4-1 (<InlineMath math="\varepsilon" /> 閉包の性質)</span>}>
                <p>状態の集合 <InlineMath math="S, T" /> に対し、次が成り立つ。</p>
                <p>(1) <InlineMath math="S \subseteq \mathrm{ECL}(S)" /> である。</p>
                <p>(2) <InlineMath math="\mathrm{ECL}(\mathrm{ECL}(S)) = \mathrm{ECL}(S)" /> である。</p>
                <p>(3) <InlineMath math="\mathrm{ECL}(S \cup T) = \mathrm{ECL}(S) \cup \mathrm{ECL}(T)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\varepsilon" /> 遷移を 0 回たどることを許しているので、<InlineMath math="q \in \mathrm{ECL}(q)" /> である。</p>
                <p className="mt-2">(2) (1) より <InlineMath math="\mathrm{ECL}(S) \subseteq \mathrm{ECL}(\mathrm{ECL}(S))" /> である。逆に、<InlineMath math="\mathrm{ECL}(S)" /> の状態 <InlineMath math="p" /> から <InlineMath math="\varepsilon" /> 遷移を何回かたどって <InlineMath math="r" /> に着くとする。<InlineMath math="p" /> は、<InlineMath math="S" /> のある状態から <InlineMath math="\varepsilon" /> 遷移を何回かたどって着ける状態なので、あわせて <InlineMath math="r \in \mathrm{ECL}(S)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathrm{ECL}" /> は、各状態の <InlineMath math="\varepsilon" /> 閉包の和集合として定めたので、和集合に関して分配する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\varepsilon" /> 遷移の除去と 3 つの模型の同値性</h2>

            <p className="leading-relaxed"><InlineMath math="\varepsilon" /> 閉包を使うと、「文字を 1 つ読む」ことを、「<InlineMath math="\varepsilon" /> 遷移で行ける所まで行ったあとに文字を読み、また <InlineMath math="\varepsilon" /> 遷移で行ける所まで行く」ことにまとめられます。この見方で、<InlineMath math="\varepsilon" /> 遷移を取り除けます。</p>

            <ContentBox type="theorem" title={<span>Theorem 1.4-1 (<InlineMath math="\varepsilon" /> 遷移の除去)</span>}>
                <p><InlineMath math="\varepsilon" />-NFA <InlineMath math="N = (Q, \Sigma, \delta, q_0, F)" /> に対し、NFA <InlineMath math="N' = (Q, \Sigma, \delta', q_0, F')" /> を次で定める。</p>
                <BlockMath math="\delta'(q, a) = \mathrm{ECL}\Bigl(\bigcup_{p \in \mathrm{ECL}(q)} \delta(p, a)\Bigr)" />
                <BlockMath math="F' = \{q \in Q \mid \mathrm{ECL}(q) \cap F \neq \varnothing\}" />
                <p>このとき <InlineMath math="L(N') = L(N)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>空でない語 <InlineMath math="w" /> に対し、<InlineMath math="N'" /> の拡張遷移関数 <InlineMath math="\hat\delta'(\{q_0\}, w)" /> と、<InlineMath math="N" /> の <InlineMath math="\hat\delta(\{q_0\}, w)" /> が等しいことを、<InlineMath math="|w|" /> に関する帰納法で示す。<InlineMath math="w = a" /> のとき、<InlineMath math="\displaystyle \hat\delta(\{q_0\}, a) = \mathrm{ECL}\bigl(\bigcup_{p \in \mathrm{ECL}(q_0)} \delta(p, a)\bigr) = \delta'(q_0, a)" /> である。</p>
                <p className="mt-2"><InlineMath math="w = ua" />（<InlineMath math="u \neq \varepsilon" />）のとき、<InlineMath math="S = \hat\delta(\{q_0\}, u) = \hat\delta'(\{q_0\}, u)" /> とおく。<InlineMath math="S" /> は <InlineMath math="\varepsilon" /> 閉包の形をしているので、Lemma 1.4-1 (2) より <InlineMath math="\mathrm{ECL}(S) = S" /> である。したがって次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \hat\delta'(\{q_0\}, ua) &= \bigcup_{p \in S} \delta'(p, a) \\ &= \mathrm{ECL}\Bigl(\bigcup_{r \in \mathrm{ECL}(S)} \delta(r, a)\Bigr) \\ &= \mathrm{ECL}\Bigl(\bigcup_{r \in S} \delta(r, a)\Bigr) = \hat\delta(\{q_0\}, ua) \end{aligned}" />
                <p>ここで 2 つ目の等号は、Lemma 1.4-1 (3) による。</p>
                <p className="mt-2">受理の同値性を示す。空でない語 <InlineMath math="w" /> について、<InlineMath math="S = \hat\delta'(\{q_0\}, w)" /> は <InlineMath math="\varepsilon" /> 閉包の形をしているので、<InlineMath math="S \cap F' \neq \varnothing" /> と <InlineMath math="S \cap F \neq \varnothing" /> は同値である。実際、<InlineMath math="q \in S \cap F'" /> なら <InlineMath math="\mathrm{ECL}(q) \subseteq S" /> であり、<InlineMath math="\mathrm{ECL}(q)" /> が <InlineMath math="F" /> の状態を含むので、<InlineMath math="S \cap F \neq \varnothing" /> である。逆は <InlineMath math="F \subseteq F'" /> による。空語については、<InlineMath math="\varepsilon \in L(N)" /> は <InlineMath math="\mathrm{ECL}(q_0) \cap F \neq \varnothing" />、すなわち <InlineMath math="q_0 \in F'" /> と同値であり、これは <InlineMath math="\varepsilon \in L(N')" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この除去を、Example 1.4-1 の機械で具体的に実行してみます。</p>

            <ContentBox type="example" title={<span>Example 1.4-3 (a*b*c* の <InlineMath math="\varepsilon" /> 遷移の除去)</span>}>
                <p>Example 1.4-1 の <InlineMath math="\varepsilon" />-NFA に Theorem 1.4-1 を適用する。<InlineMath math="\varepsilon" /> 閉包は Example 1.4-2 のとおりなので、各遷移は次のように求まる。</p>
                <BlockMath math="\begin{array}{c|ccc} \delta' & a & b & c \\ \hline p_0 & \{p_0, p_1, p_2\} & \{p_1, p_2\} & \{p_2\} \\ p_1 & \varnothing & \{p_1, p_2\} & \{p_2\} \\ p_2 & \varnothing & \varnothing & \{p_2\} \end{array}" />
                <p className="mt-2">受理状態は、<InlineMath math="\mathrm{ECL}(q)" /> が <InlineMath math="p_2" /> を含む <InlineMath math="q" /> の全体、すなわち <InlineMath math="F' = \{p_0, p_1, p_2\}" /> である。空語 <InlineMath math="\varepsilon" /> は、<InlineMath math="p_0 \in F'" /> により受理される。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、<InlineMath math="\varepsilon" /> 遷移がついても、受理できる言語は広がらないことがわかりました。DFA は NFA の特別な場合であり、NFA は <InlineMath math="\varepsilon" /> 遷移をもたない <InlineMath math="\varepsilon" />-NFA の特別な場合なので、3 つの模型の間の関係が、1 周の矢印でつながります。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (3 つの模型の同値性)">
                <p>言語 <InlineMath math="L" /> について、次の 3 つは同値である。</p>
                <p>(1) <InlineMath math="L" /> を受理する DFA が存在する。</p>
                <p>(2) <InlineMath math="L" /> を受理する NFA が存在する。</p>
                <p>(3) <InlineMath math="L" /> を受理する <InlineMath math="\varepsilon" />-NFA が存在する。</p>
                <p>特に、これらはすべて <InlineMath math="L" /> が正規言語であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇒ (2): DFA <InlineMath math="(Q, \Sigma, \delta, q_0, F)" /> に対し、<InlineMath math="\delta'(q, a) = \{\delta(q, a)\}" /> とした NFA は、同じ言語を受理する。</p>
                <p className="mt-2">(2) ⇒ (3): NFA の遷移関数を、<InlineMath math="\delta(q, \varepsilon) = \varnothing" /> と補えば、<InlineMath math="\varepsilon" />-NFA になる。このとき <InlineMath math="\varepsilon" /> 閉包は <InlineMath math="\mathrm{ECL}(q) = \{q\}" /> であり、受理する言語は変わらない。</p>
                <p className="mt-2">(3) ⇒ (1): Theorem 1.4-1 により <InlineMath math="\varepsilon" />-NFA を NFA に直し、Theorem 1.3-1 により DFA に直せば、同じ言語を受理する DFA が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">3 つの変換を続けて行う例を挙げます。</p>

            <ContentBox type="example" title={<span>Example 1.4-4 (<InlineMath math="\varepsilon" />-NFA から DFA までの 2 段階)</span>}>
                <p>Example 1.4-3 の NFA に、部分集合構成を行う。初期状態 <InlineMath math="\{p_0\}" /> から出発して到達できる状態を調べると、次の 5 つになる。</p>
                <BlockMath math="\{p_0\}, \quad \{p_0, p_1, p_2\}, \quad \{p_1, p_2\}, \quad \{p_2\}, \quad \varnothing" />
                <p className="mt-2">受理状態は、<InlineMath math="p_0, p_1, p_2" /> のいずれかを含む上の 4 つで、<InlineMath math="\varnothing" /> は行き止まりの状態である。たとえば <InlineMath math="\{p_0\}" /> から、<InlineMath math="a" /> で <InlineMath math="\{p_0, p_1, p_2\}" />、<InlineMath math="b" /> で <InlineMath math="\{p_1, p_2\}" />、<InlineMath math="c" /> で <InlineMath math="\{p_2\}" /> へ移る。<InlineMath math="\{p_0\}" /> と <InlineMath math="\{p_0, p_1, p_2\}" /> は、どの語に対しても同じように振る舞うので、1 つにまとめられる。このような簡約は §2.3 で扱う。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の構成の意義を、補足しておきます。</p>

            <ContentBox type="remark" title={<span><InlineMath math="\varepsilon" /> 遷移は、機械を組み立てる道具</span>}>
                <p><InlineMath math="\varepsilon" /> 遷移は、機械の能力を高めるものではなく、記述を楽にするための道具です。2 つの機械を並べて「どちらかを受理」にする、あるいは 1 つ目の受理状態から 2 つ目の初期状態へ <InlineMath math="\varepsilon" /> 遷移でつなぎ「続けて受理」にする、といった組み立てが、状態を作り直さずにできます。第 2 章では、この組み立てで、正規表現から機械を作ります。</p>
            </ContentBox>

            <p className="leading-relaxed">第 1 章はここまでです。機械の側から見た正規言語の定義が整いました。第 2 章では、これと同じ言語を、別の側（表現と代数）から特徴づけます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\varepsilon" />-NFA は、文字を読まずに移る <InlineMath math="\varepsilon" /> 遷移を許す NFA であり、<InlineMath math="\mathrm{ECL}(q)" /> は <InlineMath math="\varepsilon" /> 遷移だけで到達できる状態の集合である。</li>
                    <li><InlineMath math="\varepsilon" /> 閉包を使って、受理する言語を変えずに <InlineMath math="\varepsilon" /> 遷移を取り除ける（Theorem 1.4-1）。</li>
                    <li>DFA、NFA、<InlineMath math="\varepsilon" />-NFA は、どれも受理する言語の族が等しく、正規言語である（Corollary 1.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
