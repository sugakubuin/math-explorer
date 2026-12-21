import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function InteractiveProofsAndIPEqualsPSPACE() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">NP の定義は、証明書を 1 回だけ渡して、多項式時間で検証する、という形でした。証明書を渡すだけでなく、検証する側が質問をして、答えを聞き、また質問する、という対話を許したら、証明できる命題の範囲は、どう変わるでしょうか。検証する側が乱数を使えるなら、範囲は NP より広がります。</p>

            <p className="leading-relaxed">この節では、検証者と証明者の対話で言語を判定するクラス IP を定めます。グラフの非同型という、NP に属するかどうか分かっていない問題が、IP に属することを示します。さらに、論理式を多項式に変えて調べる算術化の方法で、IP が PSPACE と一致するという、驚くべき結果を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対話証明系</h2>

            <p className="leading-relaxed">対話に参加するのは、検証者と証明者の 2 人です。検証者は、乱数を使える多項式時間の機械で、計算力に限りがあります。証明者は、計算力に限りがなく、検証者に「入力は言語に属する」と信じさせようとします。ただし、証明者は嘘をつくかもしれないので、検証者は、乱数を使って、嘘を見破らなければなりません。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (対話証明系、完全性、健全性、クラス IP)">
                <p><b>検証者</b> <InlineMath math="V" /> は、乱数列 <InlineMath math="r \in \{0, 1\}^{p(n)}" /> を持つ多項式時間の機械である（乱数列は、証明者には見えない）。<b>証明者</b> <InlineMath math="P" /> は、計算力に限りのない関数である。入力 <InlineMath math="x" />（<InlineMath math="n = |x|" />）について、<InlineMath math="V" /> と <InlineMath math="P" /> が、多項式回のメッセージ（長さも多項式）を交互に送り合い、最後に <InlineMath math="V" /> が受理か拒否かを決める。<InlineMath math="V" /> のメッセージは、<InlineMath math="x, r" /> と、それまでに受け取ったメッセージで決まる。</p>
                <p>言語 <InlineMath math="L" /> が <b>IP</b> に属するとは、検証者 <InlineMath math="V" /> があって、次の 2 つが成り立つことをいう。</p>
                <BlockMath math="\begin{aligned} \text{(完全性)}\quad &x \in L \Rightarrow \exists P:\ \Pr[V \text{ が受理}] \ge 2/3 \\ \text{(健全性)}\quad &x \notin L \Rightarrow \forall P^*:\ \Pr[V \text{ が受理}] \le 1/3 \end{aligned}" />
                <p>確率は、<InlineMath math="V" /> の乱数列 <InlineMath math="r" /> についてとる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (グラフ非同型問題のプロトコルを、小さなグラフで実行する)">
                <p>2 つのグラフ <InlineMath math="G_0, G_1" /> が、頂点の並べ替えで重ね合わせられるとき、<b>同型</b>であるという。<b>グラフ非同型問題 GNI</b> は、与えられた <InlineMath math="(G_0, G_1)" /> が同型でないかを判定する問題である（同型かどうかの判定は、Example 2.4-3 で扱った）。次のプロトコルを使う。</p>
                <ol className="list-decimal list-inside space-y-1 mt-1">
                    <li>検証者は、<InlineMath math="b \in \{0, 1\}" /> と、頂点の置換 <InlineMath math="\pi" /> を、一様に選び、<InlineMath math="H = \pi(G_b)" /> を証明者に送る。</li>
                    <li>証明者は、<InlineMath math="H" /> が <InlineMath math="G_0" /> と <InlineMath math="G_1" /> のどちらと同型かを答え、<InlineMath math="b'" /> を送る。</li>
                    <li>検証者は、<InlineMath math="b' = b" /> のとき受理し、そうでなければ拒否する。</li>
                </ol>
                <p className="mt-2"><InlineMath math="G_0" /> を、辺 <InlineMath math="\{1,2\}, \{2,3\}" /> の道、<InlineMath math="G_1" /> を、辺 <InlineMath math="\{1,2\}, \{2,3\}, \{1,3\}" /> の三角形とする（辺の本数が 2 と 3 で異なるので、同型でない）。検証者が <InlineMath math="b = 0" />、置換 <InlineMath math="\pi: 1 \mapsto 3,\ 2 \mapsto 1,\ 3 \mapsto 2" /> を選ぶと、<InlineMath math="H" /> の辺は <InlineMath math="\{3, 1\}, \{1, 2\}" /> の 2 本である。証明者は、辺が 2 本の <InlineMath math="H" /> が <InlineMath math="G_0" /> と同型だと分かるので、<InlineMath math="b' = 0" /> を返し、検証者は受理する。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>Example 6.2-1 の対話。検証者は <InlineMath math="b = 0" /> と置換 <InlineMath math="\pi" /> を選び、<InlineMath math="H = \pi(G_0)" /> を送る。証明者は、辺の本数から <InlineMath math="H" /> が <InlineMath math="G_0" /> と同型だと見抜き、<InlineMath math="b' = 0" /> を返す。</>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">対話を許すことで、計算の範囲がどう変わるかを、既知のクラスとの関係から調べます。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (IP と NP、BPP、PSPACE の関係)">
                <BlockMath math="\mathrm{NP} \subseteq \mathrm{IP}, \qquad \mathrm{BPP} \subseteq \mathrm{IP}, \qquad \mathrm{IP} \subseteq \mathrm{PSPACE}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\mathrm{NP} \subseteq \mathrm{IP}" />) <InlineMath math="L \in \mathrm{NP}" /> とする。証明者が証明書を送り、検証者が多項式時間で確かめて、受理か拒否かを決める。<InlineMath math="x \in L" /> なら、正しい証明書で確率 1 で受理し、<InlineMath math="x \notin L" /> なら、どんな証明書でも確率 0 で受理する。</p>
                <p className="mt-2">(<InlineMath math="\mathrm{BPP} \subseteq \mathrm{IP}" />) 検証者は、証明者を無視して、BPP の機械を実行する。</p>
                <p className="mt-2">(<InlineMath math="\mathrm{IP} \subseteq \mathrm{PSPACE}" />) <InlineMath math="L \in \mathrm{IP}" /> の検証者を <InlineMath math="V" /> とする。履歴 <InlineMath math="h" />（それまでのメッセージの列）に対して、<InlineMath math="V" /> の乱数列 <InlineMath math="r" /> のうち、<InlineMath math="V" /> が <InlineMath math="h" /> のとおりにメッセージを送る <InlineMath math="r" /> の集合を <InlineMath math="R(h)" /> とする。証明者が最善の戦略をとるとき、<InlineMath math="R(h)" /> の乱数列のうち、最終的に受理されるものの個数を <InlineMath math="N(h)" /> とする。<InlineMath math="N(h)" /> は、次の再帰で求められる。</p>
                <ul className="list-disc list-inside space-y-1 mt-1">
                    <li>対話が終わっているとき、<InlineMath math="N(h) = |\{r \in R(h) \mid V \text{ が受理}\}|" /> である。</li>
                    <li>次が証明者の番のとき、<InlineMath math="\displaystyle N(h) = \max_{a} N(h \cdot a)" /> である（<InlineMath math="a" /> は証明者のメッセージ）。</li>
                    <li>次が検証者の番のとき、<InlineMath math="R(h)" /> の各 <InlineMath math="r" /> は、ちょうど 1 つのメッセージ <InlineMath math="m" /> を定めるので、<InlineMath math="\displaystyle N(h) = \sum_{m} N(h \cdot m)" /> である。</li>
                </ul>
                <p className="mt-2">履歴の長さは多項式で、各メッセージの長さも多項式なので、深さ優先で再帰を計算すれば、多項式空間で足りる（<InlineMath math="R(h)" /> は、乱数列を全部試して判定する）。最後に、<InlineMath math="N(\text{空}) \ge (2/3)\,2^{p(n)}" /> なら <InlineMath math="x \in L" /> と答える。完全性と健全性により、これは <InlineMath math="L" /> の判定になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">では、対話によって、本当に NP を超える問題が証明できるのでしょうか。次の定理が、その最初の例です。GNI は、NP に属するかどうか、現在も分かっていません。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (GNI は IP に属する)">
                <p>グラフ非同型問題 GNI は、IP に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 6.2-1 のプロトコルを、2 回続けて行い、2 回とも <InlineMath math="b' = b" /> のときに受理する検証者を考える（各回の乱数は独立）。</p>
                <p className="mt-2">(<InlineMath math="G_0 \not\cong G_1" /> の場合) <InlineMath math="H = \pi(G_b)" /> は、<InlineMath math="G_b" /> とだけ同型である。計算力に限りのない証明者は、<InlineMath math="H" /> と同型なのが <InlineMath math="G_0, G_1" /> のどちらかを判定でき、<InlineMath math="b' = b" /> を返せる。したがって、確率 1 で受理される。</p>
                <p className="mt-2">(<InlineMath math="G_0 \cong G_1" /> の場合) <InlineMath math="G_1 = \sigma(G_0)" /> となる置換 <InlineMath math="\sigma" /> がある。<InlineMath math="b = 0" /> のとき、<InlineMath math="H = \pi(G_0)" /> で、<InlineMath math="b = 1" /> のとき、<InlineMath math="H = \pi\sigma(G_0)" /> である。<InlineMath math="\pi" /> が一様ならば、<InlineMath math="\pi\sigma" /> も一様なので、<InlineMath math="H" /> は、どちらの <InlineMath math="b" /> の場合も、<InlineMath math="G_0" /> と同型なグラフ全体の上で、同じ分布をもつ（<InlineMath math="G_0" /> と同型な各グラフ <InlineMath math="H" /> に対して、<InlineMath math="\pi(G_0) = H" /> となる <InlineMath math="\pi" /> の個数は、<InlineMath math="G_0" /> の自己同型の個数に等しい）。よって <InlineMath math="H" /> は <InlineMath math="b" /> の情報をもたず、証明者がどんな戦略をとっても、<InlineMath math="b' = b" /> となる確率は、1 回につき高々 <InlineMath math="1/2" /> である。各回の乱数は独立なので、2 回とも当たる確率は高々 <InlineMath math="1/4 \le 1/3" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同型なグラフの組で、証明者が当てずっぽうしかできないことを、具体的に見てみます。</p>

            <ContentBox type="example" title="Example 6.2-2 (同型なグラフの組で、証明者の勝つ確率が 1/2 であること)">
                <p><InlineMath math="G_0" /> を、辺 <InlineMath math="\{1,2\}, \{2,3\}" /> の道（中心は頂点 2）、<InlineMath math="G_1" /> を、辺 <InlineMath math="\{1,2\}, \{1,3\}" /> の道（中心は頂点 1）とする。2 つは同型である（<InlineMath math="1 \leftrightarrow 2" /> の入れ替え）。<InlineMath math="H = \pi(G_b)" /> は、3 頂点の道で、その中心は、<InlineMath math="b = 0" /> のとき <InlineMath math="\pi(2)" />、<InlineMath math="b = 1" /> のとき <InlineMath math="\pi(1)" /> である。<InlineMath math="\pi" /> は 6 通りの置換から一様に選ばれるので、どちらの場合も、中心は 1, 2, 3 を、2 通りずつ（確率 <InlineMath math="1/3" /> ずつ）とる。</p>
                <p className="mt-2">つまり、<InlineMath math="H" /> の分布は、<InlineMath math="b" /> によらない。たとえば、<InlineMath math="H" /> の中心が 3 であったとき、<InlineMath math="b = 0" />（<InlineMath math="\pi(2) = 3" />）の置換も、<InlineMath math="b = 1" />（<InlineMath math="\pi(1) = 3" />）の置換も、2 通りずつあって、証明者には区別がつかない。どちらを答えても、当たる確率は <InlineMath math="1/2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">算術化と IP = PSPACE</h2>

            <p className="leading-relaxed">Proposition 6.2-1 により、IP は PSPACE に含まれます。逆の包含を示すには、PSPACE 完全な問題 TQBF（Theorem 3.3-1）が IP に属することを示せば十分です。そのために、論理式を、有限体上の多項式に置き換えます。多項式は、0 と 1 以外の値でも調べられるので、嘘を、広い範囲に広げて見破ることができます。以下、体 <InlineMath math="\mathbb{F}_q" /> は、素数 <InlineMath math="q" /> に対する、<InlineMath math="q" /> を法とする整数の体です。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (論理式の算術化、線形化の作用素)">
                <p>多項式 <InlineMath math="f" /> の変数 <InlineMath math="x" /> に、定数 <InlineMath math="c" /> を代入した多項式を <InlineMath math="f|_{x=c}" /> と書く。変数 <InlineMath math="x_1, \ldots, x_n" /> の論理式 <InlineMath math="\varphi" />（<InlineMath math="\neg, \wedge, \vee" /> でできている）の<b>算術化</b> <InlineMath math="A(\varphi)" /> を、次のように帰納的に定める。</p>
                <BlockMath math="\begin{aligned} A(x_i) &= x_i, \qquad A(\neg\psi) = 1 - A(\psi) \\ A(\psi \wedge \chi) &= A(\psi)\,A(\chi) \\ A(\psi \vee \chi) &= 1 - (1 - A(\psi))(1 - A(\chi)) \end{aligned}" />
                <p>多項式 <InlineMath math="f" /> に対する、3 つの作用素を、次で定める。</p>
                <BlockMath math="\begin{aligned} (\forall x\, f) &= f|_{x=0} \cdot f|_{x=1} \\ (\exists x\, f) &= 1 - (1 - f|_{x=0})(1 - f|_{x=1}) \\ (L_x f) &= x \cdot f|_{x=1} + (1 - x) \cdot f|_{x=0} \end{aligned}" />
                <p><InlineMath math="L_x" /> を、<b>線形化の作用素</b>という。<InlineMath math="L_x f" /> は <InlineMath math="x" /> について 1 次以下で、<InlineMath math="x \in \{0, 1\}" /> のとき <InlineMath math="f" /> と同じ値をとる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (小さな論理式の算術化と、0 と 1 での値の確認)">
                <p><InlineMath math="\varphi = (x_1 \vee x_2) \wedge \neg x_1" /> とする。算術化は、次のようになる。</p>
                <BlockMath math="A(\varphi) = \bigl(1 - (1 - x_1)(1 - x_2)\bigr)(1 - x_1)" />
                <p className="mt-2">0 と 1 での値を確かめる。<InlineMath math="(x_1, x_2) = (0, 0)" /> では <InlineMath math="(1 - 1)\cdot 1 = 0" /> で、<InlineMath math="\varphi" /> は偽である。<InlineMath math="(0, 1)" /> では <InlineMath math="(1 - 1 \cdot 0)\cdot 1 = 1" /> で、<InlineMath math="\varphi" /> は真である。<InlineMath math="(1, 0)" /> と <InlineMath math="(1, 1)" /> では、<InlineMath math="1 - x_1 = 0" /> なので 0 で、<InlineMath math="\varphi" /> は偽である。真偽が、1 と 0 に、正しく対応している。</p>
                <p className="mt-2">線形化の例として、<InlineMath math="f = x_1^2" />（<InlineMath math="x_1 \wedge x_1" /> の算術化）に <InlineMath math="L_{x_1}" /> を施すと、<InlineMath math="L_{x_1} f = x_1 \cdot 1 + (1 - x_1) \cdot 0 = x_1" /> となり、次数が 2 から 1 に下がる。0 と 1 での値は、変わらない。</p>
            </ContentBox>

            <p className="leading-relaxed">算術化した論理式の値を、対話で確かめる基本の道具が、総和検査プロトコルです。多項式 <InlineMath math="p" /> の、0 と 1 の組すべてでの値の和を、証明者が主張するとき、検証者が、<InlineMath math="p" /> を 1 回だけ評価して、その主張を確かめる方法です。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (総和検査プロトコル)">
                <p><InlineMath math="p(x_1, \ldots, x_m)" /> を、<InlineMath math="\mathbb{F}_q" /> 上の多項式で、各変数について次数が <InlineMath math="d" /> 以下のものとし、検証者は <InlineMath math="p" /> を、任意の点で多項式時間に評価できるとする。証明者が、次の和の値を <InlineMath math="v" /> であると主張する。</p>
                <BlockMath math="\sum_{b_1, \ldots, b_m \in \{0, 1\}} p(b_1, \ldots, b_m) = v" />
                <p>次のプロトコルは、主張が正しければ確率 1 で受理し、主張が誤りなら、どんな証明者に対しても、確率 <InlineMath math="1 - md/q" /> 以上で拒否する。第 <InlineMath math="i" /> ラウンドは、次のとおりである（<InlineMath math="v_0 = v" /> とおく）。</p>
                <ol className="list-decimal list-inside space-y-1 mt-1">
                    <li>証明者は、1 変数の多項式 <InlineMath math="g_i(z)" />（次数 <InlineMath math="d" /> 以下）を送る。正直な証明者は、<InlineMath math="\displaystyle g_i(z) = \sum_{b_{i+1}, \ldots, b_m} p(r_1, \ldots, r_{i-1}, z, b_{i+1}, \ldots, b_m)" /> を送る。</li>
                    <li>検証者は、<InlineMath math="g_i(0) + g_i(1) = v_{i-1}" /> を確かめ、成り立たなければ拒否する。</li>
                    <li>検証者は、<InlineMath math="r_i \in \mathbb{F}_q" /> を一様に選び、<InlineMath math="v_i = g_i(r_i)" /> とおく。</li>
                </ol>
                <p className="mt-1">最後に、検証者は <InlineMath math="p(r_1, \ldots, r_m) = v_m" /> を確かめ、成り立てば受理する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(完全性) 正直な証明者の <InlineMath math="g_i" /> は、<InlineMath math="g_i(0) + g_i(1) = g_{i-1}(r_{i-1}) = v_{i-1}" /> をみたす。最後のラウンドでは、<InlineMath math="g_m(z) = p(r_1, \ldots, r_{m-1}, z)" /> なので、<InlineMath math="g_m(r_m) = p(r_1, \ldots, r_m)" /> で、確かめは通る。</p>
                <p className="mt-2">(健全性) 主張が誤りだとする。第 1 ラウンドで、正しい <InlineMath math="g_1^*" />（正直な証明者が送るもの）に対して、<InlineMath math="g_1 = g_1^*" /> なら、<InlineMath math="g_1(0) + g_1(1) = g_1^*(0) + g_1^*(1) = s" />（<InlineMath math="s" /> は、和の本当の値）で、<InlineMath math="s \ne v_0" /> なので、第 2 の確かめで見つかり、拒否される。したがって、受理されるとき、<InlineMath math="g_1 \ne g_1^*" /> である。体上の次数 <InlineMath math="d" /> 以下の多項式は、恒等的に 0 でなければ、根を高々 <InlineMath math="d" /> 個しかもたないので、<InlineMath math="g_1 - g_1^*" /> の根は高々 <InlineMath math="d" /> 個で、確率 <InlineMath math="1 - d/q" /> 以上で、<InlineMath math="g_1(r_1) \ne g_1^*(r_1)" /> となる。このとき、新しい主張「<InlineMath math="g_1^*(r_1)" /> の和が、<InlineMath math="v_1" /> である」は、再び誤りである。これをくり返すと、<InlineMath math="m" /> ラウンドのうち、どこかで運悪く根にあたる確率は、高々 <InlineMath math="md/q" /> である。そうでなければ、最後の主張 <InlineMath math="p(r_1, \ldots, r_m) = v_m" /> が誤りとなり、検証者の直接の評価で拒否される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">小さな体の上で、このプロトコルを実際に動かしてみます。</p>

            <ContentBox type="example" title="Example 6.2-4 (F_7 上で、小さな多項式の総和検査を実行する)">
                <p><InlineMath math="q = 7" />、<InlineMath math="p(x_1, x_2) = x_1 x_2 + 2 x_2 + 1" /> とする。0 と 1 の 4 組での値は、<InlineMath math="p(0,0) = 1" />、<InlineMath math="p(0,1) = 3" />、<InlineMath math="p(1,0) = 1" />、<InlineMath math="p(1,1) = 4" /> で、和は <InlineMath math="9 \equiv 2 \pmod 7" /> である。主張 <InlineMath math="v = 2" /> は正しい。</p>
                <p className="mt-2">正直な証明者は、<InlineMath math="g_1(z) = p(z, 0) + p(z, 1) = z + 4" /> を送る。<InlineMath math="g_1(0) + g_1(1) = 4 + 5 = 9 \equiv 2" /> で通る。検証者が <InlineMath math="r_1 = 3" /> を選ぶと、<InlineMath math="v_1 = g_1(3) = 7 \equiv 0" /> である。第 2 ラウンドで、<InlineMath math="g_2(z) = p(3, z) = 5z + 1" /> を送り、<InlineMath math="g_2(0) + g_2(1) = 1 + 6 = 7 \equiv 0 = v_1" /> で通る。<InlineMath math="r_2 = 2" /> のとき、<InlineMath math="g_2(2) = 11 \equiv 4" /> で、検証者が評価した <InlineMath math="p(3, 2) = 6 + 4 + 1 = 11 \equiv 4" /> と一致し、受理する。</p>
                <p className="mt-2">誤った主張 <InlineMath math="v = 3" /> をする証明者を考える。<InlineMath math="g_1'(z) = z + 1" />（<InlineMath math="g_1'(0) + g_1'(1) = 3" /> で通る）を送ると、<InlineMath math="r_1 = 3" /> のとき <InlineMath math="v_1 = 4" /> である。第 2 ラウンドで、<InlineMath math="g_2'(0) + g_2'(1) = 4" /> をみたす <InlineMath math="g_2'(z) = 2" /> を送れる。しかし、最後の確かめ <InlineMath math="g_2'(r_2) = 2" /> と <InlineMath math="p(3, r_2) = 5 r_2 + 1" /> が一致するのは、<InlineMath math="r_2 = 3" /> のときだけである。検証者が誤りを見逃す確率は <InlineMath math="1/7" /> で、Lemma 6.2-1 の上界 <InlineMath math="md/q = 2/7" /> を超えない。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、体 <InlineMath math="\mathbb{F}_q" /> の素数 <InlineMath math="q" /> を、どう選ぶかが問題になります。検証者は、<InlineMath math="q" /> を、ある多項式より大きくしたいのですが、そのような素数を、検証者が自分で探すのは、簡単ではありません。次の補題は、そのような素数が、多項式個のビットで書けることを保証します。検証者は、証明者に素数を渡してもらい、素数であることは、Proposition 2.4-3 の証明書で確かめます。</p>

            <ContentBox type="lemma" title="Lemma 6.2-2 (大きな素数の存在)">
                <p>任意の整数 <InlineMath math="M \ge 2" /> に対して、<InlineMath math="M" /> より大きく、<InlineMath math="M! + 1" /> 以下の素数 <InlineMath math="q" /> が存在する。その 2 進の桁数は、<InlineMath math="O(M \log M)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M! + 1 \ge 3" /> なので、2-7 整数論I の Theorem 3.2-2（算術の基本定理）により、素因数 <InlineMath math="q" /> をもつ。<InlineMath math="q \le M" /> とすると、<InlineMath math="q" /> は <InlineMath math="M!" /> を割り切り、<InlineMath math="M! + 1" /> も割り切るので、<InlineMath math="q" /> は差の 1 を割り切る。これは矛盾なので、<InlineMath math="q > M" /> である。また <InlineMath math="q \le M! + 1 \le M^M + 1" /> なので、桁数は <InlineMath math="\log_2(M^M + 1) + 1 = O(M \log M)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">準備が整いました。TQBF の論理式を算術化し、線形化の作用素で次数を抑えながら、総和検査と同じ方法で、1 つずつ作用素を確かめていきます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (IP = PSPACE)">
                <BlockMath math="\mathrm{IP} = \mathrm{PSPACE}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>包含 <InlineMath math="\mathrm{IP} \subseteq \mathrm{PSPACE}" /> は、Proposition 6.2-1 である。逆に、TQBF は PSPACE 完全（Theorem 3.3-1）で、IP は、多項式時間の還元で閉じている（入力を還元してから、検証者を動かせばよい）ので、TQBF <InlineMath math="\in \mathrm{IP}" /> を示せば十分である。</p>
                <p className="mt-2"><b>式の準備。</b> <InlineMath math="\psi = Q_1 x_1 \cdots Q_n x_n\, \varphi" />（<InlineMath math="Q_i \in \{\forall, \exists\}" />、<InlineMath math="\varphi" /> は量化記号のない論理式）とし、<InlineMath math="d = \max(|\varphi|, 2)" /> とおく。<InlineMath math="A(\varphi)" /> の各変数についての次数は、<InlineMath math="d" /> 以下である。次の式 <InlineMath math="E" /> を考える（作用素は右から順に施す）。</p>
                <BlockMath math="E = Q_1 x_1\, L_{x_1}\, Q_2 x_2\, L_{x_1} L_{x_2} \cdots Q_n x_n\, L_{x_1} \cdots L_{x_n}\, A(\varphi)" />
                <p className="mt-2">作用素の個数は <InlineMath math="N = n + n(n+1)/2" /> で、多項式である。0 と 1 での値は、<InlineMath math="Q_i" /> が、論理の量化記号と同じ働きをし、<InlineMath math="L_x" /> は値を変えないので、<InlineMath math="E" />（自由変数なし）の値は、<InlineMath math="\psi" /> が真なら 1、偽なら 0 である。各 <InlineMath math="Q_k x_k" /> の直前には、<InlineMath math="x_1, \ldots, x_k" /> のすべての線形化があるので、<InlineMath math="Q_k" /> が施される多項式は、これらの変数について 1 次以下である。<InlineMath math="Q_k" /> を施すと、残りの変数の次数は 2 以下になるが、次の <InlineMath math="L" /> でまた 1 以下に戻る。したがって、以下に現れる 1 変数の多項式の次数は、すべて <InlineMath math="d" /> 以下である。</p>
                <p className="mt-2"><b>プロトコル。</b> 証明者は、素数 <InlineMath math="q > 3Nd" /> と、その素数であることの証明書（Proposition 2.4-3）を送る（Lemma 6.2-2 により、<InlineMath math="M = 3Nd" /> に対して、多項式のビット数の <InlineMath math="q" /> がある）。検証者は、<InlineMath math="q > 3Nd" /> と証明書を確かめる。以降は <InlineMath math="\mathbb{F}_q" /> 上で計算する。検証者は、主張「<InlineMath math="E = 1" />」から始め、作用素を、外側から 1 つずつ確かめる。確かめの途中の状態は、「いま残っている式 <InlineMath math="E'" /> と、自由変数への代入 <InlineMath math="\bar a" /> について、<InlineMath math="E'(\bar a) = v" />」という主張である。外側の作用素ごとに、次を行う。</p>
                <ul className="list-disc list-inside space-y-1 mt-1">
                    <li><InlineMath math="Q x" /> のとき、証明者は、内側の式 <InlineMath math="E''" /> の、<InlineMath math="x = z" /> での多項式 <InlineMath math="g(z) = E''(\bar a, z)" /> を送る。検証者は、<InlineMath math="\forall" /> なら <InlineMath math="g(0)g(1) = v" /> を、<InlineMath math="\exists" /> なら <InlineMath math="1 - (1 - g(0))(1 - g(1)) = v" /> を確かめる。</li>
                    <li><InlineMath math="L_{x}" /> のとき、証明者は、内側の式 <InlineMath math="E''" /> の、<InlineMath math="x = z" /> での多項式 <InlineMath math="g(z)" /> を送る。検証者は、<InlineMath math="a_x\, g(1) + (1 - a_x)\, g(0) = v" /> を確かめる。</li>
                </ul>
                <p className="mt-1">どちらの場合も、検証者は <InlineMath math="r \in \mathbb{F}_q" /> を一様に選び、<InlineMath math="x" /> への代入を <InlineMath math="r" /> に更新して、新しい主張「<InlineMath math="E''(\bar a, r) = g(r)" />」に進む。すべての作用素が終わったら、検証者は、自分で <InlineMath math="A(\varphi)" /> を、現在の代入で評価して、主張の値と比べる。</p>
                <p className="mt-2"><b>完全性。</b> <InlineMath math="\psi" /> が真なら、<InlineMath math="E = 1" /> で、正直な証明者は、各ステップで正しい多項式を送る。すべての確かめが通り、確率 1 で受理される。</p>
                <p className="mt-2"><b>健全性。</b> <InlineMath math="\psi" /> が偽なら、最初の主張「<InlineMath math="E = 1" />」は誤りである。あるステップで、主張が誤りで、確かめが通ったとする。正しい多項式を <InlineMath math="g^*" /> とすると、<InlineMath math="g = g^*" /> なら、確かめの式は、<InlineMath math="g^*" /> から計算した主張の値の式と同じなので、主張が誤りのとき通らない。したがって <InlineMath math="g \ne g^*" /> で、次数が <InlineMath math="d" /> 以下の多項式 <InlineMath math="g - g^*" /> の根は高々 <InlineMath math="d" /> 個であり、確率 <InlineMath math="1 - d/q" /> 以上で <InlineMath math="g(r) \ne g^*(r)" />、すなわち新しい主張も誤りである（Lemma 6.2-1 の証明と同じ議論である）。<InlineMath math="N" /> 個のステップのどこかで、運悪く根にあたる確率は、高々 <InlineMath math="Nd/q < 1/3" /> である。そうでなければ、誤りの主張が最後まで残り、検証者が <InlineMath math="A(\varphi)" /> を評価して、拒否する。</p>
                <p className="mt-2">検証者の計算は多項式時間で、ラウンド数 <InlineMath math="N" /> も多項式なので、TQBF <InlineMath math="\in \mathrm{IP}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明の方法について、補足をまとめます。</p>

            <ContentBox type="remark" title="非相対化の証明であること">
                <p>Theorem 6.2-2 の証明は、論理式の中身を調べて、多項式に置き換える、という使い方をしています。機械をオラクルとして使うだけの議論は、§4.3 で見たように、相対化します（オラクルを加えても成り立ちます）。これに対して、算術化は、計算の内部構造を使うので、相対化しません。実際、あるオラクル <InlineMath math="A" /> に対しては、<InlineMath math="\mathrm{coNP}^A \not\subseteq \mathrm{IP}^A" /> となることが知られています（フォートナウ＝シプサー）。</p>
                <p className="mt-2">IP = PSPACE は、1990 年に、直前に得られた <InlineMath math="\mathrm{coNP} \subseteq \mathrm{IP}" /> とともに、計算量理論に衝撃を与えました。相対化しない技法が存在することが示されたからです。ただし、算術化も、P と NP の問題を解くには、十分ではないことが、後に別の障壁（代数化の障壁）として示されています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、証明の、ほんの一部だけを読んで検証する、という別の対話の形を調べます。IP と同じく、証明の検証に乱数を使いますが、その性質は大きく違います。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>IP は、乱数をもつ多項式時間の検証者と、計算力に限りのない証明者の対話で判定できる言語のクラスで、<InlineMath math="\mathrm{NP} \cup \mathrm{BPP} \subseteq \mathrm{IP} \subseteq \mathrm{PSPACE}" /> である（Definition 6.2-1、Proposition 6.2-1）。</li>
                    <li>グラフ非同型問題 GNI は、検証者がランダムに置換したグラフを送り、元のグラフを当てさせることで、IP に属する（Theorem 6.2-1）。</li>
                    <li>論理式を多項式に算術化し、線形化の作用素で次数を抑え、総和検査の方法で作用素を 1 つずつ確かめると、TQBF が IP に属し、<InlineMath math="\mathrm{IP} = \mathrm{PSPACE}" /> となる（Lemma 6.2-1、Theorem 6.2-2）。この証明は、相対化しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
