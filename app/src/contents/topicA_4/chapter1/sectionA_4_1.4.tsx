import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function CookLevinTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、有界停止問題 BH が NP 完全であることを示しました。しかし、BH は、非決定性機械そのものを入力とする人工的な問題で、この結果から、「現実に現れる問題が難しい」とは言えません。この節の主役は、論理式の充足可能性問題 SAT です。「与えられた論理式を真にする変数の値の組があるか」という、機械に関係のない、自然な問題が、NP 完全であることを証明します。これが、1971 年にクック（Cook）が、少し遅れてレヴィン（Levin）が、独立に証明した結果です。</p>

            <p className="leading-relaxed">証明の方針は、次のとおりです。NP の任意の言語 <InlineMath math="A" /> と、それを決定する非決定性機械 <InlineMath math="N" /> をとる。入力 <InlineMath math="w" /> ごとに、「<InlineMath math="N" /> が <InlineMath math="w" /> を受理する計算がある」ことと同値な論理式 <InlineMath math="\varphi_w" /> を、多項式時間で作る。そのために、機械の計算の経過を、記号を並べた表（タブロー）に書き、表が正しい計算を表すための条件を、論理式で書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">SAT と NP への所属</h2>

            <p className="leading-relaxed">論理式の基本的な言葉は、数理論理学で学んだものを使います。命題変数、リテラル（変数またはその否定）、論理和 <InlineMath math="\lor" /> と論理積 <InlineMath math="\land" /> です。ここでは、特に、連言標準形の論理式だけを扱います。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (充足可能性問題 SAT)">
                <p><b>節（clause）</b>とは、リテラルを論理和 <InlineMath math="\lor" /> で結んだものである。節を論理積 <InlineMath math="\land" /> で結んだ論理式を、<b>連言標準形（conjunctive normal form, CNF）</b>という。変数への 0（偽）と 1（真）の割り当てで、論理式を真にするものがあるとき、その論理式は<b>充足可能（satisfiable）</b>であるという。<b>充足可能性問題（satisfiability problem, SAT）</b>は、充足可能な連言標準形の論理式を、適当な符号化で語にしたものの全体である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (充足可能な式と充足不可能な式)">
                <p><InlineMath math="\varphi_1 = (x_1 \lor \lnot x_2) \land (\lnot x_1 \lor x_3) \land (x_2 \lor x_3)" /> は、割り当て <InlineMath math="(x_1, x_2, x_3) = (1, 1, 1)" /> で、3 つの節がそれぞれ <InlineMath math="x_1" />、<InlineMath math="x_3" />、<InlineMath math="x_2" /> により真になるので、充足可能である。</p>
                <p className="mt-2"><InlineMath math="\varphi_2 = x_1 \land (\lnot x_1 \lor x_2) \land \lnot x_2" /> は、4 通りの割り当てをすべて調べると、<InlineMath math="(0,0)" /> と <InlineMath math="(0,1)" /> は第 1 の節が偽、<InlineMath math="(1,0)" /> は第 2 の節が偽、<InlineMath math="(1,1)" /> は第 3 の節が偽になる。よって充足不可能で、<InlineMath math="\varphi_2 \notin \mathrm{SAT}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">SAT が NP に属することは、検証者の定義から、すぐに分かります。証明書は、充足する割り当て自身です。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (SAT は NP に属する)">
                <p><InlineMath math="\mathrm{SAT} \in \mathrm{NP}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さ <InlineMath math="n" /> の連言標準形の論理式 <InlineMath math="\varphi" /> に対し、証明書を、<InlineMath math="\varphi" /> に現れる変数への割り当て（長さ <InlineMath math="O(n)" /> の 0 と 1 の列）とする。検証者は、各節について、割り当てを代入して、真になるリテラルがあるかを調べる。各リテラルの値の参照は <InlineMath math="O(n)" /> ステップなので、全体で <InlineMath math="O(n^2)" /> ステップである。すべての節が真ならば受理する。<InlineMath math="\varphi" /> が充足可能であることと、受理される証明書があることは同値なので、これは多項式時間の検証者である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算の表（タブロー）</h2>

            <p className="leading-relaxed">本題は、NP 困難性です。<InlineMath math="A \in \mathrm{NP}" /> を任意にとります。Theorem 1.2-1 により、<InlineMath math="A" /> は、多項式時間の非決定性の決定機械で決定できます。Theorem 1.1-1 の模倣は、非決定性機械にもそのまま使えるので、その機械は 1 テープとしてよいです。こうして、1 テープの非決定性機械 <InlineMath math="N = (Q, \Sigma, \Gamma, \delta, q_0, q_{\mathrm{acc}}, q_{\mathrm{rej}}, \sqcup)" /> と、多項式 <InlineMath math="p(n) \ge n" /> で、「<InlineMath math="N" /> のどの計算も、長さ <InlineMath math="n" /> の入力で <InlineMath math="p(n)" /> ステップ以内に停止する」ものが得られます。遷移関数は、A-3 オートマトン理論 の Definition 4.1-1 と Definition 4.1-3 のとおり、<InlineMath math="\delta(q, a) \subseteq Q \times \Gamma \times \{L, R\}" /> です。</p>

            <p className="leading-relaxed">入力 <InlineMath math="w" />（<InlineMath math="|w| = n" />）に対する <InlineMath math="N" /> の計算を、表に書きます。ヘッドは、最初に左端にあり、1 ステップに 1 マスしか動かないので、<InlineMath math="p(n)" /> ステップのあいだに、左端から <InlineMath math="p(n) + 1" /> 番目のマスより先には、到達しません。そこで、<InlineMath math="m = p(n) + 1" /> として、マス <InlineMath math="1, \ldots, m" /> だけを、記録します。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (計算の表)">
                <p><InlineMath math="N" /> の入力 <InlineMath math="w" /> に対する<b>計算の表（タブロー、tableau）</b>とは、<InlineMath math="p(n) + 1" /> 行、<InlineMath math="m" /> 列の表で、各マス <InlineMath math="(t, i)" />（<InlineMath math="0 \le t \le p(n)" />、<InlineMath math="1 \le i \le m" />）に、次の 2 つが書かれたものをいう。1 つは、<InlineMath math="\Gamma" /> の記号 <InlineMath math="a" /> で、時刻 <InlineMath math="t" /> のテープのマス <InlineMath math="i" /> の内容を表す。もう 1 つは、<InlineMath math="Q" /> の状態 <InlineMath math="s" /> か、記号 <InlineMath math="\cdot" /> で、時刻 <InlineMath math="t" /> にヘッドがマス <InlineMath math="i" /> にあれば、そのときの状態を、なければ <InlineMath math="\cdot" /> を書く。第 <InlineMath math="t" /> 行が、時刻 <InlineMath math="t" /> のコンフィギュレーションを表す。<InlineMath math="N" /> が <InlineMath math="q_{\mathrm{acc}}" /> に着いたあとは、同じ行をくり返して書くことにする。<InlineMath math="q_{\mathrm{acc}}" /> が書かれたマスのある表を、<b>受理の表</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (小さな機械の計算の表)">
                <p>Example 1.3-4 の機械 <InlineMath math="N" />（<InlineMath math="\delta(q_0, 0) = (q_0, 0, R)" />、<InlineMath math="\delta(q_0, \sqcup) = (q_{\mathrm{acc}}, \sqcup, R)" />）を、入力 <InlineMath math="w = 00" /> に対して動かす。<InlineMath math="n = 2" /> であり、<InlineMath math="N" /> は <InlineMath math="n + 1 = 3" /> ステップで停止するので、<InlineMath math="p(n) = n + 1 = 3" />、<InlineMath math="m = 4" /> ととれる。計算の表は、次のとおりである（マスの上の記号が状態）。</p>
                <BlockMath math="\begin{array}{c|cccc} t \backslash i & 1 & 2 & 3 & 4 \\ \hline 0 & \overset{q_0}{0} & 0 & \sqcup & \sqcup \\ 1 & 0 & \overset{q_0}{0} & \sqcup & \sqcup \\ 2 & 0 & 0 & \overset{q_0}{\sqcup} & \sqcup \\ 3 & 0 & 0 & \sqcup & \overset{q_{\mathrm{acc}}}{\sqcup} \end{array}" />
                <p className="mt-2">第 3 行に <InlineMath math="q_{\mathrm{acc}}" /> があるので、受理の表である。各行に、状態の書かれたマスがちょうど 1 つあり、状態の書かれていないマスの記号は、次の行でも変わらないことが、見て取れる。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>Example 1.4-2 の計算の表。行が時刻、列がテープのマスで、色のついたマスがヘッドの位置（状態つき）を表す。ヘッドのないマスは、次の行で変化しない。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">計算の表が、本当に <InlineMath math="N" /> の計算を表すための条件を、局所的な形で書き出します。表のどの部分も、すぐ上の行の、ヘッドの近くの内容だけで決まる、というのが要点です。この条件が、論理式の節に、1 つずつ対応します。</p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (計算の表による特徴づけ)">
                <p><InlineMath math="N" /> が <InlineMath math="w" /> を <InlineMath math="p(n)" /> ステップ以内に受理する計算をもつことと、次の (T1)〜(T6) をみたす、各マスの内容の割り当て（<InlineMath math="p(n) + 1" /> 行 <InlineMath math="m" /> 列の表）が存在することは、同値である。</p>
                <p>(T1) 各行に、状態が書かれたマスが、ちょうど 1 つある。</p>
                <p>(T2) 第 0 行は、初期のコンフィギュレーション <InlineMath math="q_0 w" /> を表す。すなわち、マス 1 に <InlineMath math="q_0" /> があり、マス <InlineMath math="i \le n" /> の記号は <InlineMath math="w" /> の <InlineMath math="i" /> 番目の文字、マス <InlineMath math="i > n" /> の記号は <InlineMath math="\sqcup" /> である。</p>
                <p>(T3) 状態の書かれていないマス <InlineMath math="(t, i)" /> の記号は、<InlineMath math="t < p(n)" /> ならば、マス <InlineMath math="(t+1, i)" /> でも同じである。</p>
                <p>(T4) <InlineMath math="t < p(n)" /> で、マス <InlineMath math="(t, i)" /> に記号 <InlineMath math="a" /> と状態 <InlineMath math="q \ne q_{\mathrm{acc}}" /> があるとき、ある <InlineMath math="(p, b, d) \in \delta(q, a)" /> が存在して、マス <InlineMath math="(t+1, i)" /> の記号が <InlineMath math="b" /> であり、状態 <InlineMath math="p" /> が、マス <InlineMath math="i'" /> の第 <InlineMath math="t+1" /> 行に書かれている。ここで、<InlineMath math="d = R" /> ならば <InlineMath math="i' = i + 1" />、<InlineMath math="d = L" /> ならば <InlineMath math="i' = \max(i - 1, 1)" /> である。</p>
                <p>(T5) <InlineMath math="t < p(n)" /> で、マス <InlineMath math="(t, i)" /> に状態 <InlineMath math="q_{\mathrm{acc}}" /> があれば、マス <InlineMath math="(t+1, i)" /> も、同じ記号と同じ状態をもつ。</p>
                <p>(T6) 最終行（<InlineMath math="t = p(n)" />）の状態は <InlineMath math="q_{\mathrm{acc}}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇒) <InlineMath math="N" /> の受理する計算を <InlineMath math="c_0 \vdash c_1 \vdash \cdots \vdash c_s" />（<InlineMath math="s \le p(n)" />、<InlineMath math="c_s" /> が <InlineMath math="q_{\mathrm{acc}}" /> を含む）とする。<InlineMath math="t > s" /> では <InlineMath math="c_t = c_s" /> とおき、第 <InlineMath math="t" /> 行に <InlineMath math="c_t" /> を書く。ヘッドは、時刻 <InlineMath math="t" /> に、マス <InlineMath math="t + 1" /> より右には行かないので、すべて表に収まる。(T1)、(T2) は、コンフィギュレーションの定義と初期コンフィギュレーションから、(T3)、(T4) は、1 ステップで、ヘッドの位置の記号だけが書き換わることと、遷移 <InlineMath math="\delta" /> の定義から、(T5) は <InlineMath math="c_t = c_s" /> のくり返しから、(T6) は <InlineMath math="c_{p(n)} = c_s" /> から従う。</p>
                <p className="mt-2">(⇐) 条件をみたす表があるとする。(T1) により、各行は 1 つのコンフィギュレーション <InlineMath math="c_t" /> を定める。(T2) により、<InlineMath math="c_0" /> は初期のコンフィギュレーションである。<InlineMath math="c_t" /> の状態が <InlineMath math="q_{\mathrm{acc}}" /> でないとき、(T3) により、ヘッドのないマスの記号は変わらず、(T4) により、ヘッドの位置のマスの記号の書き換え、状態の変更、ヘッドの移動が、<InlineMath math="\delta" /> の許す遷移になっているので、<InlineMath math="c_t \vdash c_{t+1}" /> である。<InlineMath math="c_t" /> の状態が <InlineMath math="q_{\mathrm{acc}}" /> のときは、(T5) により、以後、<InlineMath math="c_{t+1}" /> も同じである。(T6) により、<InlineMath math="c_{p(n)}" /> は <InlineMath math="q_{\mathrm{acc}}" /> を含むので、最初に <InlineMath math="q_{\mathrm{acc}}" /> を含む <InlineMath math="c_s" /> までの列 <InlineMath math="c_0 \vdash \cdots \vdash c_s" /> は、<InlineMath math="N" /> の受理する計算である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クック＝レヴィンの定理</h2>

            <p className="leading-relaxed">条件 (T1)〜(T6) を、論理式に書き換えれば、証明は完成します。表のマス 1 つ 1 つに、「この記号が書かれている」という変数を用意し、条件を、変数の関係として書きます。それぞれの条件が、節の数が定数の局所的な形をしているので、全体の論理式の大きさは、表の大きさに比例します。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (クック＝レヴィンの定理)">
                <p>SAT は NP 完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>SAT <InlineMath math="\in" /> NP は Proposition 1.4-1 である。NP 困難性を示す。<InlineMath math="A \in \mathrm{NP}" /> とし、<InlineMath math="N" />、<InlineMath math="p" />、<InlineMath math="m = p(n) + 1" /> を前の準備のとおりとする。入力 <InlineMath math="w" />（<InlineMath math="|w| = n" />）に対し、次の変数をもつ論理式 <InlineMath math="\varphi_w" /> を作る。</p>
                <p>・<InlineMath math="y_{t,i,a}" />（<InlineMath math="a \in \Gamma" />）: マス <InlineMath math="(t, i)" /> の記号が <InlineMath math="a" /> であること。</p>
                <p>・<InlineMath math="z_{t,i,q}" />（<InlineMath math="q \in Q" />）: マス <InlineMath math="(t, i)" /> に状態 <InlineMath math="q" /> が書かれていること。</p>
                <p className="mt-2">変数の個数は <InlineMath math="(p(n)+1)\, m\, (|\Gamma| + |Q|) = O(p(n)^2)" /> である。<InlineMath math="\varphi_w" /> は、次の節をすべて論理積で結んだ式である（<InlineMath math="\bigvee" /> は、書かれた範囲の変数すべての論理和）。</p>
                <p>(C1) 各 <InlineMath math="(t, i)" /> に、記号がちょうど 1 つ書かれている。節 <InlineMath math="\displaystyle \bigvee_a y_{t,i,a}" /> と、異なる <InlineMath math="a, a'" /> に対する <InlineMath math="(\lnot y_{t,i,a} \lor \lnot y_{t,i,a'})" />。</p>
                <p>(C2) 各 <InlineMath math="t" /> に、状態の書かれたマスがちょうど 1 つある。節 <InlineMath math="\displaystyle \bigvee_{i,q} z_{t,i,q}" /> と、異なる <InlineMath math="(i, q), (i', q')" /> に対する <InlineMath math="(\lnot z_{t,i,q} \lor \lnot z_{t,i',q'})" />。</p>
                <p>(C3) 初期条件。<InlineMath math="z_{0,1,q_0}" />、<InlineMath math="y_{0,i,w_i}" />（<InlineMath math="i \le n" />）、<InlineMath math="y_{0,i,\sqcup}" />（<InlineMath math="i > n" />）の各 1 文字の節。</p>
                <p>(C4) 不変。<InlineMath math="t < p(n)" />、各 <InlineMath math="i, a" /> に対し、次の節。これは、「<InlineMath math="(t, i)" /> に記号 <InlineMath math="a" /> があり、状態がなければ、<InlineMath math="(t+1, i)" /> も <InlineMath math="a" />」を表す。</p>
                <BlockMath math="\lnot y_{t,i,a} \lor y_{t+1,i,a} \lor \bigvee_{q \in Q} z_{t,i,q}" />
                <p>(C5) 遷移。<InlineMath math="t < p(n)" />、各 <InlineMath math="i" />、<InlineMath math="q \ne q_{\mathrm{acc}}" />、<InlineMath math="a \in \Gamma" /> に対し、<InlineMath math="\delta(q, a) = \{(p_1, b_1, d_1), \ldots, (p_r, b_r, d_r)\}" /> とし、<InlineMath math="d_j" /> に応じた移動先を <InlineMath math="i_j" /> として、次の条件を節にする。</p>
                <BlockMath math="\begin{aligned} (z_{t,i,q} \land y_{t,i,a}) \to \bigvee_{j=1}^{r} \big( &y_{t+1,i,b_j} \\ &\land z_{t+1,i_j,p_j} \big) \end{aligned}" />
                <p>右辺の各項は 2 リテラルの論理積であり、これを節の形に直すには、各項からリテラルを 1 つずつ選ぶ <InlineMath math="2^r" /> 通りの選び方ごとに、<InlineMath math="(\lnot z_{t,i,q} \lor \lnot y_{t,i,a} \lor \ell_1 \lor \cdots \lor \ell_r)" /> を作ればよい。<InlineMath math="r = 0" /> のときは、節 <InlineMath math="(\lnot z_{t,i,q} \lor \lnot y_{t,i,a})" /> になる。<InlineMath math="r" /> は <InlineMath math="N" /> だけで決まる定数なので、節の個数は <InlineMath math="O(1)" /> である。</p>
                <p>(C6) 受理の保持。<InlineMath math="t < p(n)" />、各 <InlineMath math="i, a" /> に対し、<InlineMath math="(z_{t,i,q_{\mathrm{acc}}} \land y_{t,i,a}) \to y_{t+1,i,a}" /> と <InlineMath math="(z_{t,i,q_{\mathrm{acc}}} \land y_{t,i,a}) \to z_{t+1,i,q_{\mathrm{acc}}}" /> を節にしたもの。</p>
                <p>(C7) 受理。節 <InlineMath math="\displaystyle \bigvee_{i} z_{p(n),i,q_{\mathrm{acc}}}" />。</p>
                <p className="mt-2">(C1)、(C2) の割り当ては、各マスの記号と、各行の状態の位置と値を、ただ 1 通りに定める。したがって、(C1)、(C2) をみたす割り当てと、(T1) をみたす、各マスの内容の割り当ては、1 対 1 に対応する。この対応のもとで、(C3) は (T2)、(C4) は (T3)、(C5) は (T4)、(C6) は (T5)、(C7) は (T6) とそれぞれ同値である。よって、<InlineMath math="\varphi_w" /> が充足可能であることは、(T1)〜(T6) をみたす表があることと同値で、Lemma 1.4-1 により、<InlineMath math="w \in A" /> と同値である。</p>
                <p className="mt-2">最後に、<InlineMath math="w \mapsto \varphi_w" /> は、多項式時間で計算できる。節の個数は、(C1) が <InlineMath math="O(p(n)^2)" />、(C2) が <InlineMath math="O(p(n) \cdot p(n)^2)" />、(C3)〜(C7) が <InlineMath math="O(p(n)^2)" /> で、各節の長さは <InlineMath math="O(p(n))" /> であり、各節は、<InlineMath math="N" /> と <InlineMath math="w" /> から機械的に書き下せる。したがって <InlineMath math="A \le_p \mathrm{SAT}" /> であり、SAT は NP 困難である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明で作った論理式は、多項式時間で作れますが、大きさは <InlineMath math="p(n)" /> の 3 乗にも及びます。具体的な数値で、大きさを見積もってみます。</p>

            <ContentBox type="example" title="Example 1.4-3 (論理式の大きさの見積もり)">
                <p>多項式 <InlineMath math="p(n) = n^2" />、入力の長さ <InlineMath math="n = 100" /> とし、<InlineMath math="|\Gamma| + |Q| = 10" />、<InlineMath math="|Q| = 5" /> とする。表は、<InlineMath math="p(n) + 1 = 10001" /> 行、<InlineMath math="m = 10001" /> 列で、約 <InlineMath math="10^8" /> マスである。変数の個数は、約 <InlineMath math="10^8 \times 10 = 10^9" /> である。(C4) の節は、<InlineMath math="p(n) \cdot m \cdot |\Gamma| \approx 10^8 \times 5" /> 個、すなわち約 <InlineMath math="5 \times 10^8" /> 個である。(C2) の、異なる 2 つの状態の位置の組を禁じる節は、1 行あたり <InlineMath math="\binom{5 m}{2} \approx 1.25 \times 10^9" /> 個で、全体で約 <InlineMath math="10^{13}" /> 個にもなる。</p>
                <p className="mt-2">このように、実用的には巨大な論理式だが、<InlineMath math="n" /> の多項式（約 <InlineMath math="n^6" />）で抑えられているので、理論上は、多項式時間の還元として、十分である。</p>
            </ContentBox>

            <p className="leading-relaxed">クック＝レヴィンの定理から、P と NP の関係が、SAT の 1 つの問題に帰着されます。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (SAT と P = NP)">
                <p><InlineMath math="\mathrm{SAT} \in P" /> であることと、<InlineMath math="P = \mathrm{NP}" /> であることは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇒) SAT は NP 完全（Theorem 1.4-1）で、<InlineMath math="P" /> に属するので、Theorem 1.3-1 (1) により <InlineMath math="P = \mathrm{NP}" /> である。(⇐) <InlineMath math="P = \mathrm{NP}" /> ならば、Proposition 1.4-1 により <InlineMath math="\mathrm{SAT} \in \mathrm{NP} = P" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、<InlineMath math="P" /> と NP の問題が、1 つの具体的な問題「論理式を真にする割り当てがあるか」に集約されました。</p>

            <ContentBox type="remark" title="クックとレヴィンとカープ">
                <p>クックは 1971 年に、「定理の証明手続きの複雑さ」という論文で、この定理を、命題論理の恒真式の判定問題（SAT と補集合の関係にある）について示しました。ほぼ同じ時期に、旧ソ連のレヴィンが、「万能探索問題」という形で、独立に同じ結果を得ています。これが、「クック＝レヴィンの定理」という名前の由来です。</p>
                <p className="mt-2">翌 1972 年に、カープ（Karp）は、SAT から、さまざまな組合せ問題（クリーク、頂点被覆、ハミルトン閉路、部分和問題など）への多項式時間還元を作り、21 個の問題が NP 完全であることを示しました。次の章では、その流れを引き継いで、代表的な NP 完全問題を、1 つずつ調べます。SAT は、理論の道具であるだけでなく、現実の問題を解くソルバーとしても使われていて、数百万個の変数の式が解ける場合も多いことが知られています。ただし、最悪の場合の計算時間の保証は、ありません。</p>
            </ContentBox>

            <p className="leading-relaxed">NP 完全性の証明の道具が揃いました。次の章では、SAT を出発点に、還元の技法を学びます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>SAT は、連言標準形の論理式の充足可能性問題である。割り当てを証明書にして NP に属する（Proposition 1.4-1）。</li>
                    <li>非決定性機械の計算は、記号とヘッドの位置を記録する表で表され、局所的な条件 (T1)〜(T6) をみたす表が、受理する計算と対応する（Lemma 1.4-1）。</li>
                    <li>この条件を連言標準形に書き換えて、NP の任意の言語を SAT に多項式時間還元できる。したがって SAT は NP 完全である（Theorem 1.4-1）。</li>
                    <li>SAT <InlineMath math="\in P" /> と <InlineMath math="P = \mathrm{NP}" /> は同値である（Corollary 1.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
