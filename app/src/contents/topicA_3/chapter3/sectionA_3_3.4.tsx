import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function PumpingLemmaAndClosureOfCFL() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">スタックを備えたプッシュダウンオートマトンは、有限オートマトンより強力ですが、スタックは 1 本だけで、しかも一番上の記号しか見られません。そのため、「<InlineMath math="a" /> と <InlineMath math="b" /> と <InlineMath math="c" /> を同じ個数ずつ並べる」のような、3 つ以上の数を同時に合わせる言語は、扱えません。この限界を、正規言語のポンプの補題（Theorem 2.2-1）の文脈自由版で、厳密に示します。</p>

            <p className="leading-relaxed">この節では、チョムスキー標準形の構文木が二分木であること（Lemma 3.4-1）から、文脈自由言語のポンプの補題（Theorem 3.4-1）を導き、文脈自由でない言語の例を示します。続いて、和集合、連接、クリーネ閉包、反転での閉包性を示し、共通部分と補集合では閉じないことと、正規言語との共通部分では閉じることを確かめます。これらを組み合わせて、さらに文脈自由でない言語を見つけます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">文脈自由言語のポンプの補題</h2>

            <p className="leading-relaxed">長い語の構文木は、深くなります。深い木では、ある根から葉への道の上に、同じ非終端記号が 2 度現れ、その間の部分を、くり返すことも、省くこともできます。まず、木の深さと語の長さの関係を押さえます。木の高さは、根から葉までの最長の道の辺の数とします。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (二分木の葉の個数)">
                <p>チョムスキー標準形の文法の構文木で、根の高さが <InlineMath math="h" />、収穫が空でない語 <InlineMath math="w" /> のとき、次が成り立つ。</p>
                <BlockMath math="|w| \le 2^{h-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h" /> に関する帰納法による。<InlineMath math="h = 1" /> のとき、木は根 <InlineMath math="A" /> と、その子の終端記号 1 つ（規則 <InlineMath math="A \to a" />）なので <InlineMath math="|w| = 1 = 2^0" /> である。<InlineMath math="h \ge 2" /> のとき、根では規則 <InlineMath math="A \to BC" /> が使われ、2 つの部分木の高さは <InlineMath math="h - 1" /> 以下なので、帰納法の仮定から、収穫の長さはそれぞれ <InlineMath math="2^{h-2}" /> 以下である。したがって <InlineMath math="|w| \le 2^{h-2} + 2^{h-2} = 2^{h-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、ポンプの補題を証明します。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (文脈自由言語のポンプの補題)">
                <p><InlineMath math="L" /> が文脈自由言語ならば、次をみたす整数 <InlineMath math="p \ge 1" /> が存在する。<InlineMath math="|z| \ge p" /> をみたす任意の <InlineMath math="z \in L" /> は、次の条件をみたす分解 <InlineMath math="z = uvwxy" /> をもつ。</p>
                <p>(1) <InlineMath math="|vx| \ge 1" /> である。</p>
                <p>(2) <InlineMath math="|vwx| \le p" /> である。</p>
                <p>(3) すべての <InlineMath math="i \ge 0" /> に対して、次が成り立つ。</p>
                <BlockMath math="uv^iwx^iy \in L" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L \setminus \{\varepsilon\}" /> を生成するチョムスキー標準形の文法 <InlineMath math="G" />（Theorem 3.2-1）をとる。非終端記号の個数を <InlineMath math="m" /> とし、<InlineMath math="p = 2^m" /> とおく。<InlineMath math="|z| \ge p" /> である <InlineMath math="z \in L" /> の構文木の高さを <InlineMath math="h" /> とすると、Lemma 3.4-1 から <InlineMath math="2^{h-1} \ge |z| \ge 2^m" /> なので <InlineMath math="h \ge m + 1" /> である。</p>
                <p className="mt-2">根から葉への最長の道をとる。道上の葉以外の頂点は非終端記号で、葉に近い側の <InlineMath math="m + 1" /> 個をとると、非終端記号は <InlineMath math="m" /> 種類しかないので、そのうち 2 つの頂点 <InlineMath math="n_1" />（上）と <InlineMath math="n_2" />（下）に、同じ記号 <InlineMath math="A" /> が付いている。<InlineMath math="n_1" /> を根とする部分木の高さは <InlineMath math="m + 1" /> 以下なので、Lemma 3.4-1 から、その収穫の長さは <InlineMath math="2^m = p" /> 以下である。</p>
                <p className="mt-2"><InlineMath math="n_1" /> の収穫を <InlineMath math="vwx" />、<InlineMath math="n_2" /> の収穫を <InlineMath math="w" /> とし、<InlineMath math="z = uvwxy" /> とおく。(2) は上で示した。<InlineMath math="n_1" /> では規則 <InlineMath math="A \to BC" /> が使われ、<InlineMath math="n_2" /> は一方の子の部分木の中にある。もう一方の子の収穫は、チョムスキー標準形では空でなく、<InlineMath math="v" /> か <InlineMath math="x" /> に含まれるので、(1) が成り立つ。(3) については、<InlineMath math="n_2" /> の部分木を <InlineMath math="n_1" /> の部分木で置き換える操作をくり返すと <InlineMath math="uv^iwx^iy" />（<InlineMath math="i \ge 1" />）の木が得られ、<InlineMath math="n_1" /> の部分木を <InlineMath math="n_2" /> の部分木で置き換えると <InlineMath math="i = 0" /> の木が得られる。これらはいずれも <InlineMath math="G" /> の構文木なので、(3) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>ポンプの補題の分解。同じ非終端記号 <InlineMath math="A" /> が道の上に 2 度現れ、上の <InlineMath math="A" /> の収穫が <InlineMath math="vwx" />、下の <InlineMath math="A" /> の収穫が <InlineMath math="w" /> である。</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">正規言語のポンプの補題は、語の 1 か所をくり返しましたが、この補題では、離れた 2 か所 <InlineMath math="v, x" /> を同時にくり返します。この違いが、2 種類の言語を区別します。</p>

            <ContentBox type="example" title="Example 3.4-1 (a^n b^n c^n は文脈自由でない)">
                <p><InlineMath math="L = \{a^nb^nc^n \mid n \ge 0\}" /> が文脈自由でないことを示す。文脈自由と仮定し、<InlineMath math="p" /> を補題の整数とし、<InlineMath math="z = a^pb^pc^p" /> を選ぶ。<InlineMath math="|vwx| \le p" /> なので、<InlineMath math="vwx" /> は、<InlineMath math="a" /> と <InlineMath math="c" /> の両方を含めない。したがって、<InlineMath math="vx" /> に現れる文字の種類は、高々 2 種類で、少なくとも 1 文字は含まれる。<InlineMath math="i = 0" /> とすると、<InlineMath math="uwy" /> では、<InlineMath math="vx" /> に現れる文字の個数が減り、現れない文字（1 種類以上）の個数は <InlineMath math="p" /> のままなので、3 種類の文字の個数は等しくならない。よって <InlineMath math="uwy \notin L" /> となり、補題に反する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (a^i b^j c^k, i < j < k)">
                <p><InlineMath math="L = \{a^ib^jc^k \mid i < j < k\}" /> が文脈自由でないことを示す。<InlineMath math="z = a^pb^{p+1}c^{p+2}" /> を選び、<InlineMath math="z = uvwxy" /> を補題の分解とする。</p>
                <p className="mt-2">(1) <InlineMath math="vx" /> が <InlineMath math="a" /> を含む場合。<InlineMath math="a" /> の塊と <InlineMath math="c" /> の塊は <InlineMath math="p + 1" /> 文字以上離れているので、<InlineMath math="vwx" /> は <InlineMath math="c" /> を含まない。<InlineMath math="i = 2" /> とすると、<InlineMath math="a" /> が <InlineMath math="s \ge 1" /> 個、<InlineMath math="b" /> が <InlineMath math="t" /> 個増え、<InlineMath math="c" /> の個数は <InlineMath math="p + 2" /> のままである。<InlineMath math="t \ge 1" /> なら、<InlineMath math="b" /> の個数 <InlineMath math="p + 1 + t" /> が <InlineMath math="c" /> の個数以上になって、<InlineMath math="j < k" /> が崩れる。<InlineMath math="t = 0" /> なら、<InlineMath math="a" /> の個数 <InlineMath math="p + s" /> が <InlineMath math="b" /> の個数 <InlineMath math="p + 1" /> 以上になって、<InlineMath math="i < j" /> が崩れる。</p>
                <p className="mt-2">(2) <InlineMath math="vx" /> が <InlineMath math="a" /> を含まない場合。<InlineMath math="b" /> か <InlineMath math="c" /> を含む。<InlineMath math="i = 0" /> とすると、<InlineMath math="b" /> が <InlineMath math="t" /> 個、<InlineMath math="c" /> が <InlineMath math="r" /> 個減る（<InlineMath math="t + r \ge 1" />）。<InlineMath math="t \ge 1" /> なら <InlineMath math="b" /> の個数 <InlineMath math="p + 1 - t" /> が <InlineMath math="a" /> の個数 <InlineMath math="p" /> 以下になり、<InlineMath math="i < j" /> が崩れる。<InlineMath math="t = 0" /> なら <InlineMath math="r \ge 1" /> で、<InlineMath math="c" /> の個数 <InlineMath math="p + 2 - r" /> が <InlineMath math="b" /> の個数 <InlineMath math="p + 1" /> 以下になり、<InlineMath math="j < k" /> が崩れる。いずれの場合も、ポンプした語は <InlineMath math="L" /> に属さず、補題に反する。</p>
            </ContentBox>

            <p className="leading-relaxed">ポンプの補題の使い方について、補足します。</p>

            <ContentBox type="remark" title="ポンプの補題の強化版">
                <p>ポンプの補題を使うときは、くり返す部分 <InlineMath math="v, x" /> の位置を、補題が決めるので、上のように場合分けが必要になることがあります。語の中の「印をつけた位置」を指定して、くり返しがその位置を含むようにできる、オグデンの補題という強化版があり、場合分けを減らせます。本書では扱いません。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">文脈自由言語の閉包性</h2>

            <p className="leading-relaxed">正規言語は、多くの演算で閉じていました（Theorem 2.4-1）。文脈自由言語では、文法を組み合わせることで、和集合、連接、クリーネ閉包、反転では閉じることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (文脈自由言語の閉包性)">
                <p><InlineMath math="L_1, L_2" /> が文脈自由言語ならば、和集合 <InlineMath math="L_1 \cup L_2" />、連接 <InlineMath math="L_1L_2" />、クリーネ閉包 <InlineMath math="L_1^*" />、反転 <InlineMath math="L_1^R" /> も文脈自由言語である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L_i = L(G_i)" />、<InlineMath math="G_i = (V_i, \Sigma, P_i, S_i)" /> とし、非終端記号は共通でないとする。新しい開始記号 <InlineMath math="S" /> を用意して、次のように文法を作る。</p>
                <p className="mt-2">和集合：規則 <InlineMath math="S \to S_1 \mid S_2" /> を、<InlineMath math="P_1 \cup P_2" /> に加える。<InlineMath math="S" /> からは <InlineMath math="S_1" /> か <InlineMath math="S_2" /> に進み、その後は、一方の文法だけが使われるので、生成される言語は <InlineMath math="L_1 \cup L_2" /> である。</p>
                <p className="mt-2">連接：規則 <InlineMath math="S \to S_1S_2" /> を加える。<InlineMath math="S_1" /> と <InlineMath math="S_2" /> から、独立に語が導出されるので、<InlineMath math="L_1L_2" /> が生成される。</p>
                <p className="mt-2">クリーネ閉包：<InlineMath math="P_1" /> に規則 <InlineMath math="S \to S_1S \mid \varepsilon" /> を加える。<InlineMath math="S \Rightarrow^* (S_1)^n" /> と導出して <InlineMath math="n" /> 個の語を並べるので、<InlineMath math="L_1^*" /> が生成される。</p>
                <p className="mt-2">反転：各規則 <InlineMath math="A \to \alpha" /> の右辺を、<InlineMath math="\alpha^R" /> に取り換える。構文木の、各頂点の子の順序を逆にしたものが対応するので、収穫は反転した語になり、<InlineMath math="L_1^R" /> が生成される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">閉包性を使って、具体的な言語を構成します。</p>

            <ContentBox type="example" title="Example 3.4-3 (和集合による言語の構成)">
                <p><InlineMath math="L_1 = \{a^nb^nc^m \mid n, m \ge 0\}" /> は、文法 <InlineMath math="S_1 \to XC,\ X \to aXb \mid \varepsilon,\ C \to cC \mid \varepsilon" /> で生成される。<InlineMath math="L_2 = \{a^mb^nc^n \mid n, m \ge 0\}" /> は、文法 <InlineMath math="S_2 \to AY,\ A \to aA \mid \varepsilon,\ Y \to bYc \mid \varepsilon" /> で生成される。Theorem 3.4-2 により、和集合 <InlineMath math="L_1 \cup L_2" />（<InlineMath math="a" /> と <InlineMath math="b" /> が同数、または、<InlineMath math="b" /> と <InlineMath math="c" /> が同数の語）は、規則 <InlineMath math="S \to S_1 \mid S_2" /> を加えた文法で生成される文脈自由言語である。</p>
            </ContentBox>

            <p className="leading-relaxed">一方、共通部分と補集合では、閉じません。Example 3.4-3 の 2 つの言語が、その反例になります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (共通部分と補集合)">
                <p>文脈自由言語は、共通部分と補集合では閉じない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 3.4-3 の <InlineMath math="L_1, L_2" /> は文脈自由であるが、共通部分は <InlineMath math="L_1 \cap L_2 = \{a^nb^nc^n \mid n \ge 0\}" /> であり、Example 3.4-1 により文脈自由でない。したがって、共通部分では閉じない。</p>
                <p className="mt-2">補集合で閉じるとすると、<InlineMath math="L_1 \cap L_2 = \overline{\overline{L_1} \cup \overline{L_2}}" /> なので、Theorem 3.4-2（和集合）と合わせて、<InlineMath math="L_1 \cap L_2" /> も文脈自由になり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共通部分で閉じなくても、一方が正規言語であれば、共通部分は文脈自由のままです。PDA と DFA を、同時に動かせるからです。</p>

            <ContentBox type="theorem" title="Theorem 3.4-3 (正規言語との共通部分)">
                <p><InlineMath math="L" /> が文脈自由言語、<InlineMath math="R" /> が正規言語ならば、<InlineMath math="L \cap R" /> は文脈自由言語である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-1 により、<InlineMath math="L = L(P)" />、<InlineMath math="P = (Q, \Sigma, \Gamma, \delta, q_0, Z_0, F)" /> と書ける。<InlineMath math="R = L(A)" />、<InlineMath math="A = (S, \Sigma, \delta_A, s_0, F_A)" /> を DFA とする。積 PDA <InlineMath math="P'" /> を、状態を <InlineMath math="Q \times S" />、初期状態を <InlineMath math="(q_0, s_0)" />、受理状態を <InlineMath math="F \times F_A" /> として、<InlineMath math="(p, \beta) \in \delta(q, a, X)" /> に対し、次の遷移を加えて作る。</p>
                <BlockMath math="((p, \delta_A(s, a)), \beta) \in \delta'((q, s), a, X)" />
                <p>ここで <InlineMath math="a \in \Sigma" /> である。<InlineMath math="a = \varepsilon" /> のときは、DFA は動かず、<InlineMath math="((p, s), \beta) \in \delta'((q, s), \varepsilon, X)" /> とする。動作のステップ数に関する帰納法で、<InlineMath math="((q_0, s_0), w, Z_0) \vdash^* ((q, s), \varepsilon, \gamma)" /> は、<InlineMath math="(q_0, w, Z_0) \vdash^* (q, \varepsilon, \gamma)" /> かつ <InlineMath math="\hat\delta_A(s_0, w) = s" /> と同値であることがわかる。したがって <InlineMath math="L(P') = L \cap R" /> であり、Theorem 3.3-1 と Theorem 3.3-3 により、<InlineMath math="L \cap R" /> は文脈自由言語である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を使うと、Example 2.4-2 と同じ方法で、文脈自由でない言語を、新しく見つけられます。</p>

            <ContentBox type="example" title="Example 3.4-4 (3 種類の文字が同数である語)">
                <p><InlineMath math="\Sigma = \{a, b, c\}" /> 上で、<InlineMath math="a, b, c" /> の個数が等しい語の言語 <InlineMath math="L_3 = \{w \mid |w|_a = |w|_b = |w|_c\}" /> とする。もし <InlineMath math="L_3" /> が文脈自由なら、正規言語 <InlineMath math="L(a^*b^*c^*)" /> との共通部分 <InlineMath math="\{a^nb^nc^n \mid n \ge 0\}" /> も、Theorem 3.4-3 により文脈自由になるが、これは Example 3.4-1 に反する。したがって <InlineMath math="L_3" /> は文脈自由でない。</p>
            </ContentBox>

            <p className="leading-relaxed">第 3 章は、ここまでです。文脈自由言語は、文法、PDA の 2 つの側から特徴づけられました。有限オートマトンより真に強いが、3 つの数を同時に合わせることはできません。第 4 章では、さらに強力な機械である、チューリング機械を調べます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>文脈自由言語のポンプの補題：十分に長い語は <InlineMath math="z = uvwxy" />（<InlineMath math="|vx| \ge 1" />、<InlineMath math="|vwx| \le p" />）と分解でき、<InlineMath math="v, x" /> を同時に <InlineMath math="i" /> 回くり返しても言語に属する。これで <InlineMath math="\{a^nb^nc^n\}" /> などが文脈自由でないことを示せる。</li>
                    <li>文脈自由言語は、和集合、連接、クリーネ閉包、反転で閉じ、共通部分と補集合では閉じないが、正規言語との共通部分では閉じる（Theorem 3.4-2、Proposition 3.4-1、Theorem 3.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
