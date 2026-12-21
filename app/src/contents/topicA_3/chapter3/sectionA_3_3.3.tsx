import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function PushdownAutomata() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有限オートマトンには、「いくつ読んだか」を覚えておく手段がありませんでした。そこで、有限個の状態に加えて、スタック（後入れ先出しの記憶）を 1 つ備えた機械を考えます。スタックには、上にいくらでも記号を積めるので、「<InlineMath math="a" /> を読んだ個数だけ積んでおき、<InlineMath math="b" /> を読むたびに 1 つ下ろす」ことで、<InlineMath math="\{a^nb^n\}" /> のような言語が判定できます。この機械を、プッシュダウンオートマトンといいます。</p>

            <p className="leading-relaxed">この節では、プッシュダウンオートマトンを定義し、受理の仕方が 2 通り（受理状態に着く、スタックが空になる）あっても、受理できる言語の族は変わらないことを示します。続いて、文脈自由文法とこの機械が、受理する言語の族として一致すること、すなわち、文脈自由言語がプッシュダウンオートマトンで特徴づけられることを、両方向の変換で証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">プッシュダウンオートマトン</h2>

            <p className="leading-relaxed">機械は、入力の文字を 1 つ読むか、あるいは何も読まずに、スタックの一番上の記号を見て、状態を変え、一番上の記号を別の記号の列に置き換えます。非決定性を許すので、遷移関数は、可能な動作の有限集合を返します。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (プッシュダウンオートマトン)">
                <p><b>プッシュダウンオートマトン（pushdown automaton, PDA）</b>とは、7 つ組 <InlineMath math="P = (Q, \Sigma, \Gamma, \delta, q_0, Z_0, F)" /> のことである。ここで <InlineMath math="Q" /> は状態の有限集合、<InlineMath math="\Sigma" /> は入力アルファベット、<InlineMath math="\Gamma" /> は<b>スタック記号</b>の有限集合、<InlineMath math="q_0" /> は初期状態、<InlineMath math="Z_0 \in \Gamma" /> は<b>初期スタック記号</b>、<InlineMath math="F \subseteq Q" /> は受理状態の集合であり、遷移関数は</p>
                <BlockMath math="\delta : Q \times (\Sigma \cup \{\varepsilon\}) \times \Gamma \to \mathcal{P}_{\mathrm{fin}}(Q \times \Gamma^*)" />
                <p>である（右辺は有限部分集合の全体）。<b>瞬間記述（instantaneous description, ID）</b>は、組 <InlineMath math="(q, w, \gamma)" /> のことで、現在の状態 <InlineMath math="q" />、まだ読んでいない入力 <InlineMath math="w" />、スタックの内容 <InlineMath math="\gamma" />（左端が一番上）を表す。<InlineMath math="(p, \beta) \in \delta(q, a, X)" /> のとき、<InlineMath math="a \in \Sigma \cup \{\varepsilon\}" /> として、次の 1 ステップの動作を定める。</p>
                <BlockMath math="(q, aw, X\gamma) \vdash (p, w, \beta\gamma)" />
                <p><InlineMath math="\vdash" /> の反射的推移的閉包を <InlineMath math="\vdash^*" /> と書く。語の受理を、2 通りに定める。</p>
                <BlockMath math="L(P) = \{w \mid (q_0, w, Z_0) \vdash^* (q, \varepsilon, \gamma),\ q \in F\}" />
                <BlockMath math="N(P) = \{w \mid (q_0, w, Z_0) \vdash^* (q, \varepsilon, \varepsilon)\}" />
                <p><InlineMath math="L(P)" /> を<b>受理状態による受理</b>、<InlineMath math="N(P)" /> を<b>空スタックによる受理</b>の言語という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (a^n b^n を受理する PDA)">
                <p><InlineMath math="Q = \{q_0, q_1\}" />、<InlineMath math="\Gamma = \{Z, A\}" />、初期スタック記号を <InlineMath math="Z" /> とし、空スタックで受理する PDA を、次の遷移で定める。</p>
                <BlockMath math="\begin{aligned} \delta(q_0, a, Z) &= \{(q_0, AZ)\}, \\ \delta(q_0, a, A) &= \{(q_0, AA)\}, \\ \delta(q_0, b, A) &= \{(q_1, \varepsilon)\}, \\ \delta(q_1, b, A) &= \{(q_1, \varepsilon)\}, \\ \delta(q_0, \varepsilon, Z) &= \{(q_0, \varepsilon)\}, \\ \delta(q_1, \varepsilon, Z) &= \{(q_1, \varepsilon)\} \end{aligned}" />
                <p className="mt-2"><InlineMath math="a" /> を読むたびに <InlineMath math="A" /> を積み、<InlineMath math="b" /> を読むたびに <InlineMath math="A" /> を 1 つ下ろす。語 <InlineMath math="aabb" /> の動作は、次のとおりで、最後にスタックが空になる。</p>
                <BlockMath math="\begin{aligned} (q_0, aabb, Z) &\vdash (q_0, abb, AZ) \vdash (q_0, bb, AAZ) \\ &\vdash (q_1, b, AZ) \vdash (q_1, \varepsilon, Z) \vdash (q_1, \varepsilon, \varepsilon) \end{aligned}" />
                <p className="mt-2">語 <InlineMath math="aab" /> では、<InlineMath math="(q_1, \varepsilon, AZ)" /> で止まり、スタックが空にならないので受理されない。空語は、<InlineMath math="\delta(q_0, \varepsilon, Z)" /> により、<InlineMath math="Z" /> を下ろして受理される。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>Example 3.3-1 の PDA。矢印のラベル「読む文字, 一番上の記号 / 置き換える列」を表す。スタックが空になることで受理する。</>}>
                <Fig3_3_1 />
            </Figure>

            <ContentBox type="example" title="Example 3.3-2 (ww^R を受理する PDA)">
                <p><InlineMath math="\Sigma = \{a, b\}" />、<InlineMath math="Q = \{q_0, q_1\}" />、<InlineMath math="\Gamma = \{Z, a, b\}" /> とし、空スタックで受理する非決定性 PDA を、次の遷移で定める。ここで <InlineMath math="X" /> は <InlineMath math="\Gamma" /> の任意の記号を表す。</p>
                <BlockMath math="\begin{aligned} \delta(q_0, c, X) &= \{(q_0, cX)\} \quad (c \in \{a, b\}), \\ \delta(q_0, \varepsilon, X) &= \{(q_1, X)\}, \\ \delta(q_1, c, c) &= \{(q_1, \varepsilon)\}, \\ \delta(q_1, \varepsilon, Z) &= \{(q_1, \varepsilon)\} \end{aligned}" />
                <p className="mt-2">前半では読んだ文字を積み、「ここが真ん中だ」と推測して <InlineMath math="q_1" /> に移り、後半では、積んだ文字を、逆順に読んだ文字と照合して下ろす。語 <InlineMath math="abba" /> は、<InlineMath math="(q_0, abba, Z) \vdash (q_0, bba, aZ) \vdash (q_0, ba, baZ) \vdash (q_1, ba, baZ) \vdash (q_1, a, aZ) \vdash (q_1, \varepsilon, Z) \vdash (q_1, \varepsilon, \varepsilon)" /> により受理される。真ん中を推測する動作は、非決定性であり、読んだ文字だけでは決まらない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">文脈自由文法との対応</h2>

            <p className="leading-relaxed">受理の定義が 2 通りあるのは、便宜のためで、能力に差はありません。両方向の変換は、スタックの一番下に、目印の記号を置くことで作れます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (受理状態による受理と空スタックによる受理)">
                <p>言語 <InlineMath math="L" /> について、次の 2 つは同値である。</p>
                <p>(1) ある PDA <InlineMath math="P_1" /> で <InlineMath math="L = L(P_1)" /> である。</p>
                <p>(2) ある PDA <InlineMath math="P_2" /> で <InlineMath math="L = N(P_2)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) ⇒ (1): <InlineMath math="P_2 = (Q, \Sigma, \Gamma, \delta, q_0, Z_0, F)" /> から、新しい初期状態 <InlineMath math="p_0" />、新しい受理状態 <InlineMath math="p_f" />、新しいスタック記号 <InlineMath math="X_0" /> を加えた <InlineMath math="P_1" /> を作る。<InlineMath math="p_0" /> では、<InlineMath math="\varepsilon" /> を読んで <InlineMath math="X_0" /> の上に <InlineMath math="Z_0" /> を積み、<InlineMath math="q_0" /> に移る。<InlineMath math="Q" /> のどの状態でも、一番上が <InlineMath math="X_0" /> のとき、<InlineMath math="\varepsilon" /> を読んで <InlineMath math="p_f" /> に移る。<InlineMath math="P_2" /> がスタックを空にした瞬間、一番上は <InlineMath math="X_0" /> になるので、その直後に受理状態 <InlineMath math="p_f" /> に着く。逆に <InlineMath math="p_f" /> に着くのは、そのときだけである。</p>
                <p className="mt-2">(1) ⇒ (2): <InlineMath math="P_1" /> から、新しいスタック記号 <InlineMath math="X_0" />、新しい初期状態 <InlineMath math="p_0" />、新しい状態 <InlineMath math="r" /> を加えた <InlineMath math="P_2" /> を作る。<InlineMath math="p_0" /> で <InlineMath math="Z_0" /> を <InlineMath math="X_0" /> の上に積んで <InlineMath math="q_0" /> に移り、<InlineMath math="P_1" /> の動作をそのまま行う。<InlineMath math="P_1" /> の受理状態に着いたら、<InlineMath math="\varepsilon" /> を読んで <InlineMath math="r" /> に移り、<InlineMath math="r" /> では、<InlineMath math="\varepsilon" /> を読んで一番上の記号を下ろし続ける。<InlineMath math="X_0" /> が最下層にあるので、<InlineMath math="P_1" /> が受理に関係なく、勝手にスタックを空にしてしまうことはない。したがって <InlineMath math="N(P_2) = L(P_1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いよいよ、文脈自由文法との対応です。文法から機械を作る方向は、機械が「構文木を、左上から順に作りながら、入力と照合する」と考えると、直観的に理解できます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (文脈自由文法から PDA へ)">
                <p>文脈自由文法 <InlineMath math="G = (V, \Sigma, P, S)" /> に対し、<InlineMath math="N(M) = L(G)" /> となる PDA <InlineMath math="M" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>状態を 1 つ <InlineMath math="q" /> だけもち、スタック記号を <InlineMath math="\Gamma = V \cup \Sigma" />、初期スタック記号を <InlineMath math="S" /> とする PDA <InlineMath math="M" /> を、次の遷移で定める。</p>
                <BlockMath math="\delta(q, \varepsilon, A) = \{(q, \alpha) \mid A \to \alpha \in P\}, \qquad \delta(q, a, a) = \{(q, \varepsilon)\}" />
                <p>ここで <InlineMath math="A \in V" />、<InlineMath math="a \in \Sigma" /> である。非終端記号が一番上にあるときは、規則で置き換え、終端記号が一番上にあるときは、同じ文字を読んで下ろす。</p>
                <p className="mt-2">任意の <InlineMath math="\alpha \in (V \cup \Sigma)^*" /> と語 <InlineMath math="w" /> に対し、<InlineMath math="(q, w, \alpha) \vdash^* (q, \varepsilon, \varepsilon)" /> と <InlineMath math="\alpha \Rightarrow^* w" /> が同値であることを示す。(⇒) 動作の長さに関する帰納法による。<InlineMath math="\alpha = \varepsilon" /> のとき <InlineMath math="w = \varepsilon" /> である。<InlineMath math="\alpha = a\alpha'" /> のときは、最初に <InlineMath math="a" /> を読んで下ろすので、<InlineMath math="w = aw'" /> と書け、<InlineMath math="\alpha' \Rightarrow^* w'" /> が帰納法の仮定から成り立つ。<InlineMath math="\alpha = A\alpha'" /> のときは、最初に規則 <InlineMath math="A \to \gamma" /> を適用するので、<InlineMath math="(q, w, \gamma\alpha') \vdash^* (q, \varepsilon, \varepsilon)" /> であり、帰納法の仮定から <InlineMath math="\gamma\alpha' \Rightarrow^* w" /> であるから、<InlineMath math="A\alpha' \Rightarrow \gamma\alpha' \Rightarrow^* w" /> である。</p>
                <p className="mt-2">(⇐) 語に至る導出は、最左導出に直せる（Theorem 3.1-1 と Proposition 3.1-3）。最左導出のステップ数に関する帰納法により、同様に、<InlineMath math="\alpha = a\alpha'" /> では <InlineMath math="a" /> を読んで下ろし、<InlineMath math="\alpha = A\alpha'" /> では最初の規則 <InlineMath math="A \to \gamma" /> に対応する遷移を使えば、動作が得られる。<InlineMath math="\alpha = S" /> とすれば、<InlineMath math="w \in N(M)" /> と <InlineMath math="w \in L(G)" /> が同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な文法で、この変換の動作を確かめます。</p>

            <ContentBox type="example" title={<span>Example 3.3-3 (S → aSb | <InlineMath math="\varepsilon" /> から作る PDA)</span>}>
                <p>Example 3.1-1 の文法から作る PDA は、状態 <InlineMath math="q" />、スタック記号 <InlineMath math="\{S, a, b\}" /> をもち、次の遷移で動く。</p>
                <BlockMath math="\begin{aligned} \delta(q, \varepsilon, S) &= \{(q, aSb), (q, \varepsilon)\}, \\ \delta(q, a, a) &= \{(q, \varepsilon)\}, \quad \delta(q, b, b) = \{(q, \varepsilon)\} \end{aligned}" />
                <p className="mt-2">語 <InlineMath math="aabb" /> の動作は、次のとおりである。文法の導出 <InlineMath math="S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb" /> が、スタックの上で再現されている。</p>
                <BlockMath math="\begin{aligned} (q, aabb, S) &\vdash (q, aabb, aSb) \vdash (q, abb, Sb) \\ &\vdash (q, abb, aSbb) \vdash (q, bb, Sbb) \\ &\vdash (q, bb, bb) \vdash (q, b, b) \vdash (q, \varepsilon, \varepsilon) \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">逆の方向は、手間がかかります。機械の動作を、文法の規則に翻訳するために、「状態 <InlineMath math="p" /> から、スタックの一番上の記号 <InlineMath math="X" /> を下ろし、状態 <InlineMath math="q" /> に着く」ときに読む語、というまとまりを、1 つの非終端記号で表します。</p>

            <ContentBox type="theorem" title="Theorem 3.3-3 (PDA から文脈自由文法へ)">
                <p>PDA <InlineMath math="P = (Q, \Sigma, \Gamma, \delta, q_0, Z_0, F)" /> に対し、<InlineMath math="L(G) = N(P)" /> となる文脈自由文法 <InlineMath math="G" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非終端記号として、開始記号 <InlineMath math="S" /> と、<InlineMath math="p, q \in Q" />、<InlineMath math="X \in \Gamma" /> に対する記号 <InlineMath math="[pXq]" /> を用意する。<InlineMath math="[pXq]" /> は「状態 <InlineMath math="p" /> から、<InlineMath math="X" /> を下ろして状態 <InlineMath math="q" /> に着くまでに読む語」を生成するものとする。規則は次のとおりである。</p>
                <p className="mt-2">(a) すべての <InlineMath math="p \in Q" /> に対して <InlineMath math="S \to [q_0Z_0p]" /> を加える。(b) <InlineMath math="(r, Y_1 \cdots Y_k) \in \delta(p, a, X)" />（<InlineMath math="a \in \Sigma \cup \{\varepsilon\}" />、<InlineMath math="k \ge 0" />）と、すべての <InlineMath math="r_1, \ldots, r_k \in Q" /> に対して、次の規則を加える。</p>
                <BlockMath math="[pXr_k] \to a\,[rY_1r_1][r_1Y_2r_2] \cdots [r_{k-1}Y_kr_k]" />
                <p>ここで <InlineMath math="k = 0" /> のときは、<InlineMath math="[pXr] \to a" />（<InlineMath math="r" /> は遷移先の状態）とする。</p>
                <p className="mt-2">主張：すべての <InlineMath math="p, q, X, w" /> に対し、<InlineMath math="[pXq] \Rightarrow^* w" /> と <InlineMath math="(p, w, X) \vdash^* (q, \varepsilon, \varepsilon)" /> は同値である。(⇐) 動作のステップ数に関する帰納法による。最初のステップが <InlineMath math="(r, Y_1 \cdots Y_k) \in \delta(p, a, X)" /> による動作とすると、<InlineMath math="w = aw_1 \cdots w_k" /> と分けられ、各 <InlineMath math="Y_i" /> は、状態 <InlineMath math="r_{i-1}" /> から <InlineMath math="r_i" /> へ（<InlineMath math="r_0 = r" />）、語 <InlineMath math="w_i" /> を読んで、より少ないステップで下ろされる。帰納法の仮定から <InlineMath math="[r_{i-1}Y_ir_i] \Rightarrow^* w_i" /> なので、対応する規則 (b) と合わせて <InlineMath math="[pXq] \Rightarrow^* w" /> を得る。(⇒) 導出のステップ数に関する帰納法で、同様に、最初に使われた規則から、動作の分割が得られる。</p>
                <p className="mt-2">主張で <InlineMath math="X = Z_0" />、<InlineMath math="p = q_0" /> とすると、規則 (a) により、<InlineMath math="S \Rightarrow^* w" /> は、ある <InlineMath math="q" /> に対して <InlineMath math="(q_0, w, Z_0) \vdash^* (q, \varepsilon, \varepsilon)" /> が成り立つことと同値である。すなわち <InlineMath math="L(G) = N(P)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な PDA で、この変換を実行します。</p>

            <ContentBox type="example" title="Example 3.3-4 (PDA から文法を作る)">
                <p>Example 3.3-3 の PDA（状態は <InlineMath math="q" /> の 1 つだけ）に Theorem 3.3-3 を適用する。非終端記号は <InlineMath math="S'" /> と <InlineMath math="[qSq], [qaq], [qbq]" /> である。遷移 <InlineMath math="(q, aSb) \in \delta(q, \varepsilon, S)" /> から <InlineMath math="[qSq] \to [qaq][qSq][qbq]" /> が、<InlineMath math="(q, \varepsilon) \in \delta(q, \varepsilon, S)" /> から <InlineMath math="[qSq] \to \varepsilon" /> が、<InlineMath math="\delta(q, a, a)" /> から <InlineMath math="[qaq] \to a" /> が、<InlineMath math="\delta(q, b, b)" /> から <InlineMath math="[qbq] \to b" /> が得られる。さらに <InlineMath math="S' \to [qSq]" /> である。</p>
                <p className="mt-2"><InlineMath math="T = [qSq]" />、<InlineMath math="A = [qaq]" />、<InlineMath math="B = [qbq]" /> と名前を付け直すと、<InlineMath math="T \to ATB \mid \varepsilon,\ A \to a,\ B \to b" /> であり、Example 3.1-1 と同じ言語 <InlineMath math="\{a^nb^n\}" /> を生成する。</p>
            </ContentBox>

            <p className="leading-relaxed">非決定性の役割について、補足します。</p>

            <ContentBox type="remark" title="決定性 PDA と、非決定性の必要性">
                <p>PDA では、DFA と NFA の場合（Theorem 1.3-1）と違い、非決定性を取り除けません。Example 3.3-2 の <InlineMath math="\{ww^R\}" /> は、どの位置が真ん中かを、先読みなしでは決められないので、非決定性が必要です。決定的に動く PDA で受理できる言語を、決定性文脈自由言語といい、第 5 章で扱う構文解析（LL 法、LR 法）の対象になりますが、この族は、文脈自由言語の真の部分集合です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、PDA が受理できない言語、すなわち、文脈自由でない言語があることを、ポンプの補題で示します。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PDA は、有限オートマトンにスタックを加えた機械で、受理状態による受理と空スタックによる受理の 2 通りの定義は、同じ言語の族を与える（Theorem 3.3-1）。</li>
                    <li>文脈自由文法から、1 状態の PDA が作れる（Theorem 3.3-2）。逆に PDA から、<InlineMath math="[pXq]" /> を非終端記号とする文法が作れる（Theorem 3.3-3）。したがって、文脈自由言語は、PDA が受理する言語と一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
