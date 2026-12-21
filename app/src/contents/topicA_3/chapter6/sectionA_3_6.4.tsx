import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function MonadicSecondOrderLogicAndBET() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでは、言語を、オートマトン、正規表現、文法など、「語を作る、あるいは判定する仕組み」で表してきました。もう 1 つの表し方は、論理式です。語を、位置が並んだ構造とみなし、「ある位置に <InlineMath math="a" /> がある」「どの <InlineMath math="a" /> の後にも <InlineMath math="b" /> がある」のような性質を、論理式で書きます。この節では、位置の集合を量化できる論理である単項二階論理（MSO）を使うと、ちょうど正規言語が表せることを示します。</p>

            <p className="leading-relaxed">この結果は、ビュッヒ、エルゴット、トラフテンブロートの 3 人が、独立に示した定理で、オートマトンの理論と論理の理論を結びつけます。まず、MSO の式と、その意味を定義します。次に、定理を証明し、その応用として、MSO の式の充足可能性が決定できることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">語上の単項二階論理</h2>

            <p className="leading-relaxed">長さ <InlineMath math="n" /> の語 <InlineMath math="w = w_1\cdots w_n" /> を、位置の集合 <InlineMath math="\{1, \ldots, n\}" /> に、順序 <InlineMath math="<" /> と、各文字 <InlineMath math="a \in \Sigma" /> に対する「位置 <InlineMath math="i" /> の文字が <InlineMath math="a" /> である」という関係 <InlineMath math="P_a" /> を与えた構造とみなします。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (単項二階論理 MSO)">
                <p><InlineMath math="\Sigma" /> 上の<b>単項二階論理（monadic second-order logic、MSO）</b>の式は、<b>位置変数</b> <InlineMath math="x, y, z, \ldots" /> と<b>集合変数</b> <InlineMath math="X, Y, Z, \ldots" /> を使い、次の原子式から、否定 <InlineMath math="\lnot" />、連言 <InlineMath math="\land" />、量化 <InlineMath math="\exists x" />、<InlineMath math="\exists X" /> で作られる。</p>
                <p>原子式は、<InlineMath math="x < y" />、<InlineMath math="P_a(x)" />（<InlineMath math="a \in \Sigma" />）、<InlineMath math="x \in X" /> である。</p>
                <p className="mt-2">位置変数は、語の位置を、集合変数は、位置の集合を動く。語 <InlineMath math="w" /> が自由変数をもたない式（<b>文</b>）<InlineMath math="\varphi" /> をみたすことを <InlineMath math="w \models \varphi" /> と書き、文 <InlineMath math="\varphi" /> が定める言語を、次のように定める。</p>
                <BlockMath math="L(\varphi) = \{w \in \Sigma^* \mid w \models \varphi\}" />
                <p className="mt-2">なお、<InlineMath math="\lor" />、<InlineMath math="\to" />、<InlineMath math="\forall" />、<InlineMath math="x = y" /> などは、これらの略記として使う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (ab を部分語にもつ語)">
                <p>位置 <InlineMath math="y" /> が <InlineMath math="x" /> の直後であることを、<InlineMath math="x < y" /> と「間に位置がない」ことで、次のように書く。</p>
                <BlockMath math="\mathrm{succ}(x, y) \equiv x < y \land \lnot\exists z\,(x < z \land z < y)" />
                <p className="mt-2">これを使うと、文 <InlineMath math="\exists x\,\exists y\,(\mathrm{succ}(x, y) \land P_a(x) \land P_b(y))" /> が定める言語は、<InlineMath math="ab" /> を部分語にもつ語の全体 <InlineMath math="\Sigma^*ab\,\Sigma^*" /> である。たとえば <InlineMath math="w = baba" /> は、位置 2 と 3 の文字が <InlineMath math="a, b" /> と並ぶ（<InlineMath math="w_2 = a" />、<InlineMath math="w_3 = b" />）ので、この文をみたす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-2 (集合変数による偶数長の表現)">
                <p><InlineMath math="\Sigma = \{a\}" /> 上の言語 <InlineMath math="(aa)^*" /> は、集合変数を使って、次のように定められる。位置の集合 <InlineMath math="X" /> を、「先頭から 1 つおきの位置の集合」として、次の 3 つを、すべて要求する。先頭の位置は <InlineMath math="X" /> に属する。連続する 2 つの位置の一方だけが <InlineMath math="X" /> に属する。末尾の位置は <InlineMath math="X" /> に属さない。式は、<InlineMath math="\mathrm{first}(x) \equiv \lnot\exists y\,(y < x)" />、<InlineMath math="\mathrm{last}(x) \equiv \lnot\exists y\,(x < y)" /> を使って、次のように書ける。</p>
                <BlockMath math="\begin{aligned} \exists X\,\bigl(&\forall x\,(\mathrm{first}(x) \to x \in X) \\ \land\ &\forall x\,\forall y\,(\mathrm{succ}(x, y) \to (x \in X \leftrightarrow y \notin X)) \\ \land\ &\forall x\,(\mathrm{last}(x) \to x \notin X)\bigr) \end{aligned}" />
                <p className="mt-2">長さが偶数なら、<InlineMath math="X" /> を奇数番目の位置の集合にとればよい。逆に、<InlineMath math="X" /> の条件をみたせば、位置は、<InlineMath math="X" /> に属する、属さない、が交互に並び、末尾が <InlineMath math="X" /> に属さないので、長さは偶数である。空語は、位置がないので、この式をみたす。この言語は、Example 6.2-3 により、星なしでない。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>語 <InlineMath math="aaaa" /> を、位置 1, 2, 3, 4 の構造とみなした図。Example 6.4-2 の集合 <InlineMath math="X = \{1, 3\}" /> に属する位置を、青く塗った丸で示す。位置は <InlineMath math="X" /> に属する、属さない、が交互に並ぶ。</>}>
                <Fig6_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ビュッヒ・エルゴット・トラフテンブロートの定理</h2>

            <p className="leading-relaxed">MSO の式で定義できる言語は、正規言語と一致します。向きは 2 つあり、どちらも、構成的に示せます。DFA から式を作る向きは、状態を表す集合変数を使います。式から DFA を作る向きは、式の作り方に関する帰納法を使い、自由変数の情報を、文字に付け加えることで処理します。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (Büchi–Elgot–Trakhtenbrot の定理)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> について、次の 2 つは同値である。</p>
                <p>(1) <InlineMath math="L" /> は正規言語である。</p>
                <p>(2) ある MSO の文 <InlineMath math="\varphi" /> が存在して、<InlineMath math="L = L(\varphi)" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇒ (2): <InlineMath math="L" /> を、状態集合 <InlineMath math="Q = \{q_0, \ldots, q_{m-1}\}" />、初期状態 <InlineMath math="q_0" />、受理状態の集合 <InlineMath math="F" /> の DFA <InlineMath math="A" /> が受理するとする。集合変数 <InlineMath math="X_0, \ldots, X_{m-1}" /> を用意し、<InlineMath math="X_i" /> は「読み終えた直後に、<InlineMath math="A" /> が状態 <InlineMath math="q_i" /> にいる位置」の集合を表すとする。次の式 <InlineMath math="\psi" /> を、定める。</p>
                <BlockMath math="\begin{aligned} \psi \equiv\ &\forall x\,\bigvee_{i}\Bigl(x \in X_i \land \bigwedge_{j \ne i} x \notin X_j\Bigr) \\ \land\ &\forall x\,\Bigl(\mathrm{first}(x) \to \bigvee_{a}\bigl(P_a(x) \land x \in X_{\delta(0, a)}\bigr)\Bigr) \\ \land\ &\forall x\,\forall y\,\Bigl(\mathrm{succ}(x, y) \to \\ &\quad \bigvee_{i, a}\bigl(x \in X_i \land P_a(y) \land y \in X_{\delta(i, a)}\bigr)\Bigr) \\ \land\ &\forall x\,\Bigl(\mathrm{last}(x) \to \bigvee_{q_i \in F} x \in X_i\Bigr) \end{aligned}" />
                <p className="mt-2">ここで <InlineMath math="\delta(i, a)" /> は、<InlineMath math="\delta(q_i, a)" /> の添字を表す。1 行目は、各位置が、ちょうど 1 つの <InlineMath math="X_i" /> に属すること、2 行目と 3 行目は、集合が <InlineMath math="A" /> の遷移に従うこと、4 行目は、最後の状態が受理状態であることを要求する。文 <InlineMath math="\varphi \equiv \exists X_0 \cdots \exists X_{m-1}\,\psi" /> は、<InlineMath math="A" /> の計算が存在して受理することと同値なので、空でない語について <InlineMath math="L(\varphi) = L \setminus \{\varepsilon\}" /> である。空語は、<InlineMath math="q_0 \in F" /> のときだけ <InlineMath math="L" /> に属し、このときは、<InlineMath math="\varphi" /> に、「位置が存在しない」という文 <InlineMath math="\lnot\exists x\,(x < x \lor \lnot (x < x))" /> を、選言でつなげばよい。</p>
                <p className="mt-2">(2) ⇒ (1): すべての変数を集合変数として扱う。位置変数 <InlineMath math="x" /> は、ちょうど 1 点だけの集合を表す集合変数とみなす。式 <InlineMath math="\varphi" /> の自由変数を <InlineMath math="V_1, \ldots, V_k" /> とし、アルファベット <InlineMath math="\Sigma_k = \Sigma \times \{0, 1\}^k" /> を考える。<InlineMath math="\Sigma_k" /> 上の語は、<InlineMath math="w \in \Sigma^*" /> と、各 <InlineMath math="V_j" /> の割り当て（位置 <InlineMath math="i" /> の第 <InlineMath math="j" /> 成分が 1 であることと、<InlineMath math="i \in V_j" /> を対応させる）の組と、みなせる。位置変数に対応する成分は、1 がちょうど 1 つだけ現れる、という条件をつける。この符号化が正しい語の全体は、正規言語である。<InlineMath math="\varphi" /> をみたす符号化された語の全体を <InlineMath math="L_\varphi \subseteq \Sigma_k^*" /> とし、<InlineMath math="L_\varphi" /> が正規であることを、<InlineMath math="\varphi" /> の構成に関する帰納法で示す。</p>
                <p className="mt-2">原子式 <InlineMath math="x < y" />、<InlineMath math="P_a(x)" />、<InlineMath math="x \in X" /> の <InlineMath math="L_\varphi" /> は、1 の位置の関係を調べるだけで、小さな DFA が受理する。<InlineMath math="\lnot\varphi" /> の言語は、<InlineMath math="L_\varphi" /> の補集合と、正しい符号化の全体との共通部分、<InlineMath math="\varphi \land \psi" /> の言語は、共通部分で、どちらも正規言語の閉包性（Theorem 2.4-1）により、正規である。<InlineMath math="\exists X\,\varphi" /> の言語は、<InlineMath math="L_\varphi" /> から、<InlineMath math="X" /> の成分を、取り去る準同型による像である。NFA の各遷移から、その成分を取り去れば、像を受理する NFA ができるので、像も正規である（Theorem 2.4-2）。最後に、<InlineMath math="\varphi" /> が文のとき、<InlineMath math="\Sigma_0 = \Sigma" /> なので、<InlineMath math="L(\varphi) = L_\varphi" /> は、正規言語である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の証明は、そのまま、アルゴリズムになっています。式から、オートマトンを実際に作ることができます。次の例で、DFA から式を作る方向を、具体的に見ます。</p>

            <ContentBox type="example" title="Example 6.4-3 (DFA から MSO の文への変換)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> 上で、<InlineMath math="a" /> で終わる語の言語 <InlineMath math="\Sigma^*a" /> を受理する、2 状態の DFA を考える。<InlineMath math="q_0" /> は初期状態で、<InlineMath math="a" /> を読むと <InlineMath math="q_1" /> に、<InlineMath math="b" /> を読むと <InlineMath math="q_0" /> に移る。<InlineMath math="q_1" /> でも、遷移は同じで、受理状態は <InlineMath math="q_1" /> である。Theorem 6.4-1 の構成では、文 <InlineMath math="\exists X_0\,\exists X_1\,\psi" /> の <InlineMath math="\psi" /> は、次の要求をまとめたものになる。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>各位置は <InlineMath math="X_0" /> と <InlineMath math="X_1" /> のどちらか 1 つだけに属する。</li>
                    <li>各位置 <InlineMath math="x" /> について、<InlineMath math="P_a(x)" /> ならば <InlineMath math="x \in X_1" />、<InlineMath math="P_b(x)" /> ならば <InlineMath math="x \in X_0" /> である（遷移が文字だけで決まる）。</li>
                    <li>最後の位置は <InlineMath math="X_1" /> に属する。</li>
                </ul>
                <p className="mt-2">この要求をみたす <InlineMath math="X_0, X_1" /> は、<InlineMath math="w" /> の最後の文字が <InlineMath math="a" /> のときに限って存在する。たとえば <InlineMath math="w = ba" /> では、<InlineMath math="X_0 = \{1\}" />、<InlineMath math="X_1 = \{2\}" /> が、これらの要求をみたす。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の応用として、式の性質に関する問題が、決定できることがわかります。論理式の充足可能性は、一般には、決定できない場合が多いのですが、語の MSO については、DFA の空判定に帰着されます。</p>

            <ContentBox type="corollary" title="Corollary 6.4-1 (MSO の充足可能性の決定可能性)">
                <p>MSO の文 <InlineMath math="\varphi" /> が与えられたとき、<InlineMath math="\varphi" /> をみたす語が存在するかどうかを、判定するアルゴリズムが存在する。同様に、2 つの文 <InlineMath math="\varphi, \psi" /> が、同値かどうかも、判定できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.4-1 の証明の (2) ⇒ (1) の構成で、<InlineMath math="\varphi" /> から、<InlineMath math="L(\varphi)" /> を受理する NFA を、実際に作れる。この NFA の言語が空かどうかは、初期状態から受理状態への到達可能性を調べればよく、有限の時間で判定できる（Theorem 2.4-3）。したがって、<InlineMath math="\varphi" /> が充足可能かどうかを判定できる。同値性については、<InlineMath math="(\varphi \land \lnot\psi) \lor (\lnot\varphi \land \psi)" /> が、充足不可能であることと、<InlineMath math="\varphi" /> と <InlineMath math="\psi" /> が同値であることが同値なので、同様に判定できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定に必要な計算量は、式の量化子の交代が深くなるほど、爆発的に大きくなることが知られています。理論的には決定可能でも、実用上は、式が小さい場合にだけ、使える方法です。</p>

            <ContentBox type="example" title="Example 6.4-4 (充足不可能な文の判定)">
                <p>文 <InlineMath math="\varphi \equiv \exists x\,P_a(x) \land \forall x\,\lnot P_a(x)" /> を考える。前半は <InlineMath math="a" /> が現れることを、後半は <InlineMath math="a" /> が現れないことを要求するので、どんな語もみたさず、<InlineMath math="L(\varphi) = \varnothing" /> である。Corollary 6.4-1 の方法では、<InlineMath math="\varphi" /> から作った NFA の受理状態が、初期状態から到達できないことを、確かめればよい。前半の言語は <InlineMath math="\Sigma^*a\Sigma^*" />、後半の言語は <InlineMath math="(\Sigma \setminus \{a\})^*" /> を受理する DFA で、共通部分の積のオートマトンは、受理状態に到達できない。</p>
            </ContentBox>

            <p className="leading-relaxed">MSO の「集合を量化する」力を、位置だけを量化する一階論理にまで、弱めると、表せる言語は、真に小さくなります。この対応を、§6.2 とあわせてまとめておきます。</p>

            <ContentBox type="remark" title="一階論理と星なし言語、無限語への拡張">
                <p>位置だけを量化する一階論理（集合変数を使わない式）で定義できる言語は、ちょうど星なし言語です（マクノートン・パパートの定理）。Example 6.4-2 の <InlineMath math="(aa)^*" /> が、MSO では書けるのに一階論理では書けない（星なしでない、Example 6.2-3）ことは、この対応の一例です。</p>
                <p className="mt-2">もう 1 つの重要な拡張は、無限語への拡張です。§6.3 のビュッヒ・オートマトンが受理する言語は、無限語上の MSO で定義できる言語と一致します。これが、ビュッヒの定理の、もともとの形です。この対応によって、システムの無限の振る舞いに関する性質を、論理式で書き、自動的に検証する、モデル検査の理論的な基盤ができあがります。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、オートマトン理論の章は、終わりです。最後に、この節の内容を、まとめます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>語を、順序と文字の関係をもつ位置の構造とみなして、集合変数を量化できる論理を、単項二階論理（MSO）という。</li>
                    <li>Büchi–Elgot–Trakhtenbrot の定理：言語が正規であることと、MSO の文で定義できることは同値である。DFA から式へは、状態を表す集合変数で、式から DFA へは、式に関する帰納法と、補集合、共通部分、射影で構成する。</li>
                    <li>MSO の文の充足可能性と同値性は、DFA の空判定に帰着されて、決定できる。</li>
                    <li>位置だけを量化する一階論理は、星なし言語を定義する。無限語では、ビュッヒ・オートマトンが MSO に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
