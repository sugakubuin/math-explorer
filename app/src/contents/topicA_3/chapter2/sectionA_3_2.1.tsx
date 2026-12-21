import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1, Fig2_1_2 } from '../figures/Figures';

export default function RegularExpressionsAndKleeneTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 1 章では、正規言語を、有限個の状態をもつ機械が受理する言語として定義しました。この節では、同じ言語を、まったく別の側から特徴づけます。和集合、連接、クリーネ閉包の 3 つの演算だけで文字から組み立てた式、すなわち正規表現です。検索や字句解析で使われる、お馴染みの記法の数学的な基礎にあたります。</p>

            <p className="leading-relaxed">この節の目標は、クリーネの定理（Theorem 2.1-1）、すなわち、「正規表現で書ける言語」と「有限オートマトンが受理する言語」が一致することの証明です。正規表現から機械を作る方向では、前節の <InlineMath math="\varepsilon" /> 遷移を使って、小さな機械を組み合わせます。機械から正規表現を作る方向では、経路の途中で通ってよい状態を 1 つずつ増やしながら、受理する語を式で表していきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規表現</h2>

            <p className="leading-relaxed">正規表現は、言語を表す式です。式そのもの（記号の並び）と、その式が表す言語は別のものなので、区別して定義します。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (正規表現)">
                <p>アルファベット <InlineMath math="\Sigma" /> 上の<b>正規表現（regular expression）</b>を、次の規則で帰納的に定める。</p>
                <p>(1) <InlineMath math="\varnothing" />、<InlineMath math="\varepsilon" />、および各文字 <InlineMath math="a \in \Sigma" /> は正規表現である。</p>
                <p>(2) <InlineMath math="r, s" /> が正規表現ならば、<InlineMath math="(r \mid s)" />、<InlineMath math="(rs)" />、<InlineMath math="(r^*)" /> も正規表現である。</p>
                <p>正規表現 <InlineMath math="r" /> が表す言語 <InlineMath math="L(r)" /> を、次で定める。</p>
                <BlockMath math="\begin{aligned} L(\varnothing) &= \varnothing, \\ L(\varepsilon) &= \{\varepsilon\}, \\ L(a) &= \{a\}, \\ L(r \mid s) &= L(r) \cup L(s), \\ L(rs) &= L(r)L(s), \\ L(r^*) &= L(r)^* \end{aligned}" />
                <p>括弧は、結合の強さを <InlineMath math="{}^*" />、連接、<InlineMath math="\mid" /> の順（左ほど強い）と約束して、適宜省略する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (正規表現と表す言語)">
                <p><InlineMath math="\Sigma = \{0, 1\}" /> とする。<InlineMath math="(0 \mid 1)^*1" /> は、0 と 1 を任意に並べた語のあとに 1 を 1 つ置いた形なので、1 で終わる語全体の言語を表す。<InlineMath math="0^*10^*" /> は、0 を何個か、1 を 1 つ、また 0 を何個か並べた形なので、1 をちょうど 1 個含む語全体の言語を表す。</p>
                <p className="mt-2">一方 <InlineMath math="(00)^*" /> は、0 を偶数個並べた語（空語を含む）を表す。<InlineMath math="\varnothing^*" /> は <InlineMath math="\varnothing^* = \{\varepsilon\}" /> なので、空語だけの言語を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">異なる式が、同じ言語を表すことがよくあります。そのため、2 つの式が表す言語が等しいとき <InlineMath math="r \equiv s" /> と書いて、式を言語の等式の形で変形します。変形に使う基本的な等式を、言語の演算の性質（Proposition 1.1-3）から導きます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (正規表現の等式)">
                <p>任意の正規表現 <InlineMath math="r, s, t" /> に対し、次が成り立つ。</p>
                <p>(1) <InlineMath math="r \mid s \equiv s \mid r" />、<InlineMath math="(r \mid s) \mid t \equiv r \mid (s \mid t)" />、<InlineMath math="r \mid r \equiv r" /> である。</p>
                <p>(2) <InlineMath math="(rs)t \equiv r(st)" />、<InlineMath math="r\varepsilon \equiv \varepsilon r \equiv r" />、<InlineMath math="r\varnothing \equiv \varnothing r \equiv \varnothing" />、<InlineMath math="r \mid \varnothing \equiv r" /> である。</p>
                <p>(3) <InlineMath math="r(s \mid t) \equiv rs \mid rt" /> と <InlineMath math="(r \mid s)t \equiv rt \mid st" /> が成り立つ。</p>
                <p>(4) <InlineMath math="r^* \equiv \varepsilon \mid rr^*" />、<InlineMath math="r^*r^* \equiv r^*" />、<InlineMath math="(r^*)^* \equiv r^*" /> が成り立つ。</p>
                <p>(5) <InlineMath math="(r \mid s)^* \equiv (r^*s^*)^*" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は、和集合が可換、結合的で、<InlineMath math="A \cup A = A" /> であることによる。(2) の最初の 3 つの等式は、Proposition 1.1-3 (1) と、<InlineMath math="A\varnothing = \varnothing A = \varnothing" />（空集合との連接は空集合）による。4 つ目は <InlineMath math="A \cup \varnothing = A" /> による。(3) は Proposition 1.1-3 (2) による。(4) は、Proposition 1.1-3 (3)(4) による。</p>
                <p className="mt-2">(5) <InlineMath math="A = L(r)" />、<InlineMath math="B = L(s)" /> とおく。<InlineMath math="A^*B^* \subseteq (A \cup B)^*" /> なので、<InlineMath math="(A^*B^*)^* \subseteq ((A \cup B)^*)^* = (A \cup B)^*" /> である。逆に、<InlineMath math="A \subseteq A^*B^*" /> かつ <InlineMath math="B \subseteq A^*B^*" /> なので、<InlineMath math="A \cup B \subseteq A^*B^*" /> であり、<InlineMath math="(A \cup B)^* \subseteq (A^*B^*)^*" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これらの等式を使うと、式を簡単にできます。</p>

            <ContentBox type="example" title="Example 2.1-2 (式の簡約)">
                <p>(1) <InlineMath math="(\varepsilon \mid a)a^*" /> は、Proposition 2.1-1 (3)(2)(4) により、次のように簡約される。</p>
                <BlockMath math="(\varepsilon \mid a)a^* \equiv a^* \mid aa^* \equiv a^*" />
                <p>最後の等式は、<InlineMath math="aa^*" /> が <InlineMath math="a^*" /> の部分言語であることによる。</p>
                <p className="mt-2">(2) <InlineMath math="(0 \mid 1)^* \equiv (0^*1^*)^*" /> は、Proposition 2.1-1 (5) の特別な場合である。左辺は 0 と 1 を任意に並べた語全体で、右辺は、0 のブロックと 1 のブロックを交互に並べても、同じ言語になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規表現から機械へ</h2>

            <p className="leading-relaxed">正規表現の各演算に対応する機械の組み立て方を示します。式の構造に沿って、小さな <InlineMath math="\varepsilon" />-NFA を、<InlineMath math="\varepsilon" /> 遷移でつなぎ合わせます。各部品の機械は、初期状態に入る遷移がなく、受理状態から出る遷移もない形にそろえておくと、つなぎ目がきれいになります。</p>

            <ContentBox type="proposition" title={<span>Proposition 2.1-2 (正規表現から <InlineMath math="\varepsilon" />-NFA への変換)</span>}>
                <p>正規表現 <InlineMath math="r" /> に対し、<InlineMath math="r" /> に現れる <InlineMath math="\varnothing" />、<InlineMath math="\varepsilon" />、文字、演算（<InlineMath math="\mid" />、連接、<InlineMath math="{}^*" />）の出現数の合計を <InlineMath math="|r|" /> と書く。このとき、<InlineMath math="L(N) = L(r)" /> をみたす <InlineMath math="\varepsilon" />-NFA <InlineMath math="N" /> で、次の条件をみたすものが存在する。</p>
                <p>(1) 受理状態はただ 1 つで、そこから出る遷移はない。</p>
                <p>(2) 初期状態に入る遷移はない。</p>
                <p>(3) 状態数は高々 <InlineMath math="2|r|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r" /> の構造に関する帰納法で、<InlineMath math="N" /> を作る。<InlineMath math="N" /> の初期状態を <InlineMath math="s" />、受理状態を <InlineMath math="f" /> と書く。</p>
                <p className="mt-2"><InlineMath math="r = \varnothing" /> のときは、<InlineMath math="s" /> と <InlineMath math="f" /> の 2 状態で、遷移を 1 つももたない機械とする。<InlineMath math="r = \varepsilon" /> のときは、<InlineMath math="s" /> から <InlineMath math="f" /> への <InlineMath math="\varepsilon" /> 遷移だけをもつ機械とする。<InlineMath math="r = a" /> のときは、<InlineMath math="s" /> から <InlineMath math="f" /> への、文字 <InlineMath math="a" /> による遷移だけをもつ機械とする。いずれも状態数は <InlineMath math="2 = 2|r|" /> である。</p>
                <p className="mt-2"><InlineMath math="r = r_1 \mid r_2" /> のとき、<InlineMath math="r_1, r_2" /> の機械 <InlineMath math="N_1, N_2" />（初期状態 <InlineMath math="s_1, s_2" />、受理状態 <InlineMath math="f_1, f_2" />）に、新しい状態 <InlineMath math="s, f" /> を加え、<InlineMath math="s" /> から <InlineMath math="s_1, s_2" /> へ、<InlineMath math="f_1, f_2" /> から <InlineMath math="f" /> へ、それぞれ <InlineMath math="\varepsilon" /> 遷移をひく。受理される語は、<InlineMath math="N_1" /> を通る語と <InlineMath math="N_2" /> を通る語であり、<InlineMath math="L(r_1) \cup L(r_2)" /> となる。状態数は、帰納法の仮定から <InlineMath math="2|r_1| + 2|r_2| + 2 = 2|r|" /> 以下である。</p>
                <p className="mt-2"><InlineMath math="r = r_1r_2" /> のとき、<InlineMath math="f_1" /> から <InlineMath math="s_2" /> へ <InlineMath math="\varepsilon" /> 遷移をひき、初期状態を <InlineMath math="s_1" />、受理状態を <InlineMath math="f_2" /> とする。語は、<InlineMath math="N_1" /> で <InlineMath math="L(r_1)" /> の語を読んだあと、<InlineMath math="N_2" /> で <InlineMath math="L(r_2)" /> の語を読む形に限られ、受理される言語は <InlineMath math="L(r_1)L(r_2)" /> である。状態数は <InlineMath math="2|r_1| + 2|r_2| \le 2|r|" /> である。</p>
                <p className="mt-2"><InlineMath math="r = r_1^*" /> のとき、新しい状態 <InlineMath math="s, f" /> を加え、<InlineMath math="s" /> から <InlineMath math="s_1" /> と <InlineMath math="f" /> へ、<InlineMath math="f_1" /> から <InlineMath math="s_1" /> と <InlineMath math="f" /> へ、それぞれ <InlineMath math="\varepsilon" /> 遷移をひく。<InlineMath math="s \to f" /> で空語を、<InlineMath math="f_1 \to s_1" /> で <InlineMath math="N_1" /> を何度でもくり返すことを表し、受理される言語は <InlineMath math="L(r_1)^*" /> である。状態数は <InlineMath math="2|r_1| + 2 = 2|r|" /> 以下である。いずれの場合も、(1) と (2) は、構成の仕方から成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>Proposition 2.1-2 の 3 つの構成。左から順に、和集合、連接、クリーネ閉包。各長方形は、部分式の機械（左に初期状態、右に受理状態）を表し、点線は <InlineMath math="\varepsilon" /> 遷移を表す。</>}>
                <Fig2_1_1 />
            </Figure>

            <ContentBox type="example" title="Example 2.1-3 ((a | b)* の機械)">
                <p><InlineMath math="r = (a \mid b)^*" /> では <InlineMath math="|r| = 4" />（<InlineMath math="a" />、<InlineMath math="b" />、<InlineMath math="\mid" />、<InlineMath math="{}^*" />）である。<InlineMath math="a" /> と <InlineMath math="b" /> の機械は 2 状態ずつなので、和集合で <InlineMath math="2 + 2 + 2 = 6" /> 状態、クリーネ閉包で <InlineMath math="6 + 2 = 8" /> 状態となり、<InlineMath math="2|r| = 8" /> に等しい。空語は、初期状態から受理状態への <InlineMath math="\varepsilon" /> 遷移を通って受理される。語 <InlineMath math="ab" /> は、<InlineMath math="a" /> の部品を通り、ループバックして <InlineMath math="b" /> の部品を通り、受理状態へ出ることで受理される。</p>
            </ContentBox>

            <Figure label="Figure 2.1-2" caption={<>Example 2.1-3 の <InlineMath math="\varepsilon" />-NFA（8 状態）。中央の 2 本の枝が <InlineMath math="a" /> と <InlineMath math="b" /> の部品で、下側の点線が、くり返しのループバックを表す。</>}>
                <Fig2_1_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">機械から正規表現へ、クリーネの定理</h2>

            <p className="leading-relaxed">逆向きは、DFA の動きを経路として見ます。DFA の状態を <InlineMath math="1, \ldots, n" /> と番号づけして、状態 <InlineMath math="i" /> から状態 <InlineMath math="j" /> へ移る語のうち、途中で通る状態の番号が <InlineMath math="k" /> 以下に限られるものを考えます。<InlineMath math="k" /> を 0 から <InlineMath math="n" /> まで増やしていくと、経路の自由度が段階的に増えて、最後にはすべての経路になります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-3 (経路の漸化式)">
                <p>DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> の状態を <InlineMath math="Q = \{1, 2, \ldots, n\}" /> と番号づけする。<InlineMath math="0 \le k \le n" /> と状態 <InlineMath math="i, j" /> に対し、<InlineMath math="R^{(k)}_{ij}" /> を、<InlineMath math="i" /> から出発して <InlineMath math="j" /> に着く語のうち、途中（出発点と到着点を除く）に通る状態がすべて <InlineMath math="k" /> 以下であるものの集合とする。このとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} R^{(0)}_{ij} &= \{a \in \Sigma \mid \delta(i, a) = j\} \quad (i \neq j), \\ R^{(0)}_{ii} &= \{\varepsilon\} \cup \{a \in \Sigma \mid \delta(i, a) = i\}, \\ R^{(k)}_{ij} &= R^{(k-1)}_{ij} \\ &\quad \cup R^{(k-1)}_{ik} \bigl(R^{(k-1)}_{kk}\bigr)^* R^{(k-1)}_{kj} \end{aligned}" />
                <p>ここで、3 つ目は <InlineMath math="1 \le k \le n" /> に対する式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R^{(0)}_{ij}" /> は、途中の状態をもたない経路、すなわち 1 文字で <InlineMath math="i" /> から <InlineMath math="j" /> に移る語と、<InlineMath math="i = j" /> のときの空語である。</p>
                <p className="mt-2"><InlineMath math="k \ge 1" /> とし、<InlineMath math="w \in R^{(k)}_{ij}" /> の経路を考える。途中で状態 <InlineMath math="k" /> を通らなければ、<InlineMath math="w \in R^{(k-1)}_{ij}" /> である。通る場合は、状態 <InlineMath math="k" /> を通る回数を <InlineMath math="m \ge 1" /> として、経路をその位置で <InlineMath math="m + 1" /> 個に分ける。最初の部分は <InlineMath math="i" /> から <InlineMath math="k" /> へ、最後の部分は <InlineMath math="k" /> から <InlineMath math="j" /> へ、その間の <InlineMath math="m - 1" /> 個は <InlineMath math="k" /> から <InlineMath math="k" /> へ向かう経路で、それぞれ途中で <InlineMath math="k" /> を通らない。したがって、最初の部分の語は <InlineMath math="R^{(k-1)}_{ik}" />、間の部分の語は <InlineMath math="R^{(k-1)}_{kk}" />、最後の部分の語は <InlineMath math="R^{(k-1)}_{kj}" /> に属する。よって <InlineMath math="w \in R^{(k-1)}_{ik}(R^{(k-1)}_{kk})^*R^{(k-1)}_{kj}" /> である。逆向きは、この分割をたどれば、そのまま成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">漸化式を実際に回して、DFA から正規表現を取り出してみます。</p>

            <ContentBox type="example" title="Example 2.1-4 (1 の個数が奇数の語の正規表現)">
                <p>Example 1.2-1 の DFA で、<InlineMath math="e = 1" />、<InlineMath math="o = 2" /> とする。まず <InlineMath math="k = 0" /> では、<InlineMath math="R^{(0)}_{11} = \varepsilon \mid 0" />、<InlineMath math="R^{(0)}_{12} = 1" />、<InlineMath math="R^{(0)}_{21} = 1" />、<InlineMath math="R^{(0)}_{22} = \varepsilon \mid 0" /> である（式の表す言語を、式で書いている）。<InlineMath math="k = 1" /> では、<InlineMath math="(R^{(0)}_{11})^* = 0^*" /> を使って次を得る。</p>
                <BlockMath math="\begin{aligned} R^{(1)}_{12} &= 1 \mid (\varepsilon \mid 0)0^*1 \equiv 0^*1, \\ R^{(1)}_{22} &= (\varepsilon \mid 0) \mid 10^*1 \end{aligned}" />
                <p className="mt-2"><InlineMath math="k = 2" /> では、<InlineMath math="R^{(2)}_{12} = R^{(1)}_{12} \mid R^{(1)}_{12}(R^{(1)}_{22})^*R^{(1)}_{22} \equiv R^{(1)}_{12}(R^{(1)}_{22})^*" /> であり、<InlineMath math="(\varepsilon \mid 0 \mid 10^*1)^* \equiv (0 \mid 10^*1)^*" /> と合わせて、初期状態 1 から受理状態 2 に着く語は、次のとおりである。</p>
                <BlockMath math="L(M) = L\bigl(0^*1(0 \mid 10^*1)^*\bigr)" />
                <p className="mt-2">0 を読み飛ばしたあとの最初の 1 で奇数個目に入り、その後は「0」または「1 を挟んで 1 に戻る」形をくり返す。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、両方向の変換がそろいました。2 つの方向を合わせると、本節の主定理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (クリーネの定理)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> が正規言語であることと、ある正規表現 <InlineMath math="r" /> により <InlineMath math="L = L(r)" /> と表されることは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規表現から機械へ。<InlineMath math="L = L(r)" /> とする。Proposition 2.1-2 により <InlineMath math="L" /> を受理する <InlineMath math="\varepsilon" />-NFA があり、Corollary 1.4-1 により、それと同じ言語を受理する DFA がある。よって <InlineMath math="L" /> は正規言語である。</p>
                <p className="mt-2">機械から正規表現へ。<InlineMath math="L = L(M)" /> となる DFA <InlineMath math="M = (Q, \Sigma, \delta, 1, F)" /> をとる。Proposition 2.1-3 の <InlineMath math="R^{(k)}_{ij}" /> が、すべて正規表現で書けることを、<InlineMath math="k" /> に関する帰納法で示す。<InlineMath math="k = 0" /> のとき、<InlineMath math="R^{(0)}_{ij}" /> は有限個の文字（と空語）の和集合なので、正規表現で書ける（空集合は <InlineMath math="\varnothing" /> で書く）。<InlineMath math="k - 1" /> で書けると仮定すると、Proposition 2.1-3 の漸化式は、和集合、連接、クリーネ閉包だけを使うので、<InlineMath math="R^{(k)}_{ij}" /> も正規表現で書ける。</p>
                <p className="mt-2">受理される語は、初期状態 1 から、ある受理状態 <InlineMath math="f \in F" /> に着く語全体なので、途中に通る状態に制限はなく、次のように書ける。</p>
                <BlockMath math="\displaystyle L = \bigcup_{f \in F} R^{(n)}_{1f}" />
                <p>有限個の正規表現の和集合は正規表現で書け、<InlineMath math="F = \varnothing" /> のときは <InlineMath math="\varnothing" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の応用として、機械を介して、言語の正規表現を見つける例を挙げます。</p>

            <ContentBox type="example" title="Example 2.1-5 (00 を含まない語)">
                <p><InlineMath math="\Sigma = \{0, 1\}" /> 上で、部分語 <InlineMath math="00" /> を含まない語の言語 <InlineMath math="L" /> を考える。DFA を作る。状態 <InlineMath math="s_0" /> は「直前の文字が 0 でない（空語を含む）」、<InlineMath math="s_1" /> は「直前の文字が 0 である」、<InlineMath math="d" /> は「すでに <InlineMath math="00" /> が現れた」を表す。遷移は <InlineMath math="s_0 \xrightarrow{0} s_1" />、<InlineMath math="s_0 \xrightarrow{1} s_0" />、<InlineMath math="s_1 \xrightarrow{0} d" />、<InlineMath math="s_1 \xrightarrow{1} s_0" /> で、<InlineMath math="d" /> は行き止まりである。<InlineMath math="F = \{s_0, s_1\}" /> とすると、<InlineMath math="L(M) = L" /> となる。</p>
                <p className="mt-2"><InlineMath math="d" /> を通らない経路だけを考えればよい。<InlineMath math="s_0" /> から出て <InlineMath math="s_0" /> に戻る閉じた経路は、<InlineMath math="1" /> か <InlineMath math="01" /> の、どちらかである。最後に <InlineMath math="s_0" /> で終わるか（空語）、<InlineMath math="s_1" /> へ 0 を読んで終わるかなので、次の式を得る。</p>
                <BlockMath math="L = L\bigl((1 \mid 01)^*(\varepsilon \mid 0)\bigr)" />
            </ContentBox>

            <p className="leading-relaxed">本節の正規表現と、実際に使われる記法との関係について、補足しておきます。</p>

            <ContentBox type="remark" title="正規表現の拡張と、実際のツール">
                <p>実際の検索や置換のツールで使われる「正規表現」には、<InlineMath math="r^+" />（1 回以上）や <InlineMath math="r?" />（0 回か 1 回）、文字の範囲などの略記があります。これらは、本節の基本の 3 演算を使って書き換えられるので、受理する言語は変わりません。一方、後方参照のように、本節の定義を超える機能をもつものもあり、それが表す言語は正規言語とは限りません。この意味での正規表現の実装は、第 5 章で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、正規表現でも機械でも表せない言語があることを、ポンプの補題で示します。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規表現は、<InlineMath math="\varnothing" />、<InlineMath math="\varepsilon" />、文字から、和集合、連接、クリーネ閉包で組み立てた式であり、各式が言語 <InlineMath math="L(r)" /> を表す。</li>
                    <li>正規表現から <InlineMath math="\varepsilon" />-NFA を、構造に沿って作れる（Proposition 2.1-2）。DFA から正規表現は、経路の漸化式で作れる（Proposition 2.1-3）。</li>
                    <li>クリーネの定理（Theorem 2.1-1）：正規言語と、正規表現で表せる言語は一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
