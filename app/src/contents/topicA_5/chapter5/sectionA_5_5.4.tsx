import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_4_1, Fig5_4_2 } from '../figures/Figures';

export default function NetworkCoding() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">インターネットのような通信網は、多数の中継点を、通信線でつないだ網（ネットワーク）です。従来は、中継点の仕事は、受け取ったデータを、そのまま次へ転送することだ、と考えられていました。しかし、2000 年に、中継点が受け取った複数のデータを、混ぜて（符号化して）から送ると、転送だけでは達成できない速さで、複数の受け手に同じ情報を送れることが示されました。これが<b>ネットワーク符号化</b>です。</p>

            <p className="leading-relaxed">この節では、まず、1 組の送り手と受け手の間の、ネットワークでの通信の限界を与える、最大フロー最小カット定理を示します。次に、1 人の送り手が、複数の受け手に同じ情報を送る場合には、その限界を、中継点で情報を混ぜることで、はじめて達成できることを、有名なバタフライ・ネットワークの例で見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フローとカット</h2>

            <ContentBox type="definition" title="Definition 5.4-1 (フローとカット)">
                <p>有限の有向グラフ <InlineMath math="G = (V, E)" />、各辺 <InlineMath math="e \in E" /> の容量 <InlineMath math="c(e) \ge 0" />、始点（送り手）<InlineMath math="s" />、終点（受け手）<InlineMath math="t" /> の組を、<b>容量つきネットワーク</b>という。</p>
                <p className="mt-2">(1) <b>フロー</b>（flow）とは、各辺に実数 <InlineMath math="f(e)" /> を割り当てる関数で、<InlineMath math="0 \le f(e) \le c(e)" /> を満たし、<InlineMath math="s, t" /> 以外のすべての頂点 <InlineMath math="v" /> で、流入量と流出量が等しい（保存則）ものをいう。<InlineMath math="s" /> からの純流出量 <InlineMath math="\displaystyle |f| = \sum_{e \text{ が } s \text{ から出る}} f(e) - \sum_{e \text{ が } s \text{ に入る}} f(e)" /> を、フローの<b>値</b>という。</p>
                <p className="mt-2">(2) <b>カット</b>（cut）とは、頂点の集合の分割 <InlineMath math="(S, V \setminus S)" /> で、<InlineMath math="s \in S" />、<InlineMath math="t \notin S" /> を満たすものをいう。<InlineMath math="S" /> から <InlineMath math="V \setminus S" /> へ向かう辺の容量の和を、カットの<b>容量</b>といい、<InlineMath math="c(S)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (5 頂点のネットワーク)">
                <p>頂点 <InlineMath math="s, a, b, c, t" /> と、次の 6 本の辺（括弧内は容量）をもつネットワークを考える。</p>
                <BlockMath math="\begin{aligned} s \to a\,(2), \quad s \to b\,(2), \quad a \to c\,(1), \\ a \to t\,(1), \quad b \to c\,(2), \quad c \to t\,(2) \end{aligned}" />
                <p>フロー <InlineMath math="f" /> を、<InlineMath math="s \to a" /> に 2、<InlineMath math="s \to b" /> に 1、<InlineMath math="a \to c" /> に 1、<InlineMath math="a \to t" /> に 1、<InlineMath math="b \to c" /> に 1、<InlineMath math="c \to t" /> に 2 とすると、各頂点で保存則が成り立ち、値は <InlineMath math="|f| = 2 + 1 = 3" /> である。一方、カット <InlineMath math="S = \{s, a, b, c\}" /> の容量は、<InlineMath math="S" /> から出る辺 <InlineMath math="a \to t" /> と <InlineMath math="c \to t" /> の容量の和 <InlineMath math="1 + 2 = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 5.4-1 では、フローの値とカットの容量が、ちょうど 3 で一致しました。これは偶然ではありません。まず、フローの値が、どのカットの容量も超えないことを示します。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (弱双対性)">
                <p>任意のフロー <InlineMath math="f" /> と、任意のカット <InlineMath math="(S, V \setminus S)" /> について、次が成り立つ。</p>
                <BlockMath math="|f| \le c(S)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> の頂点 <InlineMath math="v" /> のそれぞれについて、「流出量 − 流入量」を足し合わせる。<InlineMath math="v \ne s" /> では保存則より 0、<InlineMath math="v = s" /> では <InlineMath math="|f|" /> なので、和は <InlineMath math="|f|" /> である。一方、<InlineMath math="S" /> の内部の辺は、流出と流入として 1 回ずつ現れて打ち消し合うので、和は、<InlineMath math="S" /> から出る辺のフローの和から、<InlineMath math="S" /> に入る辺のフローの和を引いたものになる。</p>
                <BlockMath math="\begin{aligned} |f| &= \sum_{e:\, S \to V \setminus S} f(e) - \sum_{e:\, V \setminus S \to S} f(e) \\ &\le \sum_{e:\, S \to V \setminus S} c(e) = c(S) \end{aligned}" />
                <p>不等号は、<InlineMath math="f(e) \le c(e)" /> と、<InlineMath math="f(e) \ge 0" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆向きの主張、すなわち、最大のフローの値が、最小のカットの容量にちょうど等しいことが、次の定理です。証明は、フローを増やせる道（増加路）を探し続けるという、算法の形をとります。ここで、フローを増やせる道とは、まだ容量に余裕のある辺を順方向に、すでにフローが流れている辺を逆方向に使って、<InlineMath math="s" /> から <InlineMath math="t" /> へ至る道のことです。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (最大フロー最小カット定理)">
                <p>すべての辺の容量が整数であるネットワークで、最大のフローの値は、最小のカットの容量に等しい。さらに、最大のフローとして、すべての辺のフローが整数であるものがとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>フロー <InlineMath math="f" />（整数値）に対して、<b>残余ネットワーク</b>を、各辺 <InlineMath math="e = (u \to v)" /> について、順方向に容量 <InlineMath math="c(e) - f(e)" />、逆方向 <InlineMath math="(v \to u)" /> に容量 <InlineMath math="f(e)" /> の辺をもつものとして作る。残余ネットワークで、正の容量の辺だけをたどって <InlineMath math="s" /> から <InlineMath math="t" /> に至る道を、<b>増加路</b>という。</p>
                <p className="mt-2">増加路があれば、その道の辺の残余容量の最小値 <InlineMath math="\delta \ge 1" />（整数）だけ、順方向の辺のフローを増やし、逆方向の辺のフローを減らすと、保存則と容量の条件を保ったまま、フローの値が <InlineMath math="\delta" /> だけ増える。<InlineMath math="f = 0" /> から出発して、これを繰り返す。値は整数ずつ増え、Proposition 5.4-1 により、有限の上界（任意のカットの容量）をもつので、有限回で、増加路がなくなる。そのときのフローは整数値である。</p>
                <p className="mt-2">増加路がなくなったとき、残余ネットワークで <InlineMath math="s" /> から到達できる頂点の集合を <InlineMath math="S" /> とする。<InlineMath math="t \notin S" /> なので、<InlineMath math="(S, V \setminus S)" /> はカットである。<InlineMath math="S" /> から出る辺 <InlineMath math="e" /> では、順方向の残余容量が 0 でなければ、その先の頂点にも到達できてしまうので、<InlineMath math="f(e) = c(e)" /> である。<InlineMath math="S" /> に入る辺 <InlineMath math="e = (u \to v)" />（<InlineMath math="u \in V \setminus S" />、<InlineMath math="v \in S" />）では、残余ネットワークに、逆方向の辺 <InlineMath math="v \to u" />（残余容量 <InlineMath math="f(e)" />）がある。<InlineMath math="f(e) > 0" /> なら、<InlineMath math="v" /> から <InlineMath math="u" /> にも到達でき、<InlineMath math="u \in S" /> となって矛盾するので、<InlineMath math="f(e) = 0" /> である。したがって、Proposition 5.4-1 の証明の等式で、<InlineMath math="|f| = c(S)" /> を得る。Proposition 5.4-1 より、<InlineMath math="f" /> は最大のフローで、<InlineMath math="(S, V \setminus S)" /> は最小のカットである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">最大フロー最小カット定理の証明で使った増加路の方法を、例で見ます。</p>

            <ContentBox type="example" title="Example 5.4-2 (増加路による最大フローの計算)">
                <p>Example 5.4-1 のネットワークで、<InlineMath math="f = 0" /> から出発する。</p>
                <p>(1) 増加路 <InlineMath math="s \to a \to t" />（残余容量の最小値 1）：値は 1 になる。</p>
                <p>(2) 増加路 <InlineMath math="s \to a \to c \to t" />（<InlineMath math="s \to a" /> の残余 1、<InlineMath math="a \to c" /> の残余 1、<InlineMath math="c \to t" /> の残余 2 の最小値 1）：値は 2 になる。</p>
                <p>(3) 増加路 <InlineMath math="s \to b \to c \to t" />（<InlineMath math="s \to b" /> の残余 2、<InlineMath math="b \to c" /> の残余 2、<InlineMath math="c \to t" /> の残余 1 の最小値 1）：値は 3 になる。</p>
                <p className="mt-2">この時点の残余ネットワークで、<InlineMath math="s" /> から到達できるのは、<InlineMath math="s \to b" />（残余 1）、<InlineMath math="b \to c" />（残余 1）、<InlineMath math="c \to a" />（<InlineMath math="a \to c" /> の逆向き、残余 1）を経た <InlineMath math="\{s, a, b, c\}" /> で、<InlineMath math="t" /> へは行けない。この <InlineMath math="S" /> のカットの容量が 3 で、最大フロー 3 と一致する。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>Example 5.4-2 で得られる最大フロー。辺の数は「フロー／容量」を表す。点線は、最小のカット <InlineMath math="S = \{s, a, b, c\}" /> で、容量は <InlineMath math="1 + 2 = 3" /> である。</>}>
                <Fig5_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネットワーク符号化</h2>

            <p className="leading-relaxed">最大フロー最小カット定理は、1 組の送り手と受け手の間なら、ネットワークの通信の限界を与えます。それでは、1 人の送り手が、複数の受け手に、<b>同じ</b>情報を送るとき（放送、マルチキャスト）はどうでしょうか。各受け手への最大フローの最小値が、上限になることは、すぐわかります。問題は、それが達成できるかどうかです。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (ネットワーク符号化)">
                <p>巡回のない（有向閉路をもたない）ネットワークで、送り手 <InlineMath math="s" /> が、メッセージ <InlineMath math="W" /> を、複数の受け手 <InlineMath math="t_1, \ldots, t_m" /> に、<InlineMath math="n" /> 回の使用で送る。各辺 <InlineMath math="e" /> は、1 回の使用で、容量 <InlineMath math="c(e)" /> ビットを運び、各頂点は、受け取った記号の、任意の関数を、出ていく辺に送れる。このように、中継点が受け取った記号を混ぜる符号化を<b>ネットワーク符号化</b>（network coding）という。中継点が、受け取った記号を、複写して送るだけの方式を、<b>ルーティング</b>（routing、転送）という。</p>
            </ContentBox>

            <p className="leading-relaxed">ネットワーク符号化の威力を見るために、バタフライ・ネットワークを調べます。この網は、辺の容量がすべて 1（1 回の使用で 1 ビットを運ぶ）で、頂点は、送り手 <InlineMath math="s" />、中継点 <InlineMath math="u_1, u_2, w, x" />、受け手 <InlineMath math="t_1, t_2" /> からなり、辺は、<InlineMath math="s \to u_1" />、<InlineMath math="s \to u_2" />、<InlineMath math="u_1 \to t_1" />、<InlineMath math="u_2 \to t_2" />、<InlineMath math="u_1 \to w" />、<InlineMath math="u_2 \to w" />、<InlineMath math="w \to x" />、<InlineMath math="x \to t_1" />、<InlineMath math="x \to t_2" /> です。送り手は、2 つのビット <InlineMath math="a, b" /> を、両方の受け手に届けたいとします。</p>

            <ContentBox type="example" title={<span>Example 5.4-3 (バタフライ・ネットワークで <InlineMath math="a \oplus b" /> を中継する)</span>}>
                <p>送り手が、<InlineMath math="s \to u_1" /> に <InlineMath math="a" />、<InlineMath math="s \to u_2" /> に <InlineMath math="b" /> を送る。中継点 <InlineMath math="u_1" /> は、<InlineMath math="a" /> を、<InlineMath math="t_1" /> と <InlineMath math="w" /> に複写して送り、<InlineMath math="u_2" /> は、<InlineMath math="b" /> を、<InlineMath math="t_2" /> と <InlineMath math="w" /> に複写して送る。中継点 <InlineMath math="w" /> は、<InlineMath math="a" /> と <InlineMath math="b" /> の排他的論理和 <InlineMath math="a \oplus b" /> を、<InlineMath math="x" /> に送り、<InlineMath math="x" /> は、これを <InlineMath math="t_1" /> と <InlineMath math="t_2" /> に複写して送る。</p>
                <p className="mt-2">受け手 <InlineMath math="t_1" /> は <InlineMath math="a" /> と <InlineMath math="a \oplus b" /> を受け取り、<InlineMath math="a \oplus (a \oplus b) = b" /> より、<InlineMath math="b" /> を復元する。受け手 <InlineMath math="t_2" /> は <InlineMath math="b" /> と <InlineMath math="a \oplus b" /> から <InlineMath math="a" /> を復元する。こうして、両方の受け手が、1 回の使用で 2 ビット <InlineMath math="a, b" /> を受け取る。</p>
            </ContentBox>

            <Figure label="Figure 5.4-2" caption={<>Example 5.4-3 のバタフライ・ネットワーク。辺の上の記号は、その辺が運ぶビットである。中継点 <InlineMath math="w" /> で <InlineMath math="a \oplus b" /> を作る。</>}>
                <Fig5_4_2 />
            </Figure>

            <p className="leading-relaxed">この例の通信は、ルーティングだけでは実現できません。次の命題は、各使用で 1 つのビットを複写して送るルーティングでは、2 人の受け手に、2 ビットずつを届けることができないことを示します。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (バタフライ・ネットワークでのルーティングの限界)">
                <p>バタフライ・ネットワークの各辺が、1 回の使用で 1 ビットを運ぶとする。中継点が、受け取ったビットを、複写して送るだけ（ルーティング）の方式では、独立な 2 ビット <InlineMath math="a, b" /> を、1 回の使用で、2 人の受け手の両方に届けることはできない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両方の受け手が、2 ビットを受け取るには、<InlineMath math="s" /> から出る 2 本の辺が、<InlineMath math="a" /> と <InlineMath math="b" /> を 1 つずつ運ぶ必要がある（同じビットを運ぶと、一方が失われる）。<InlineMath math="s \to u_1" /> が運ぶビットを <InlineMath math="p" />、<InlineMath math="s \to u_2" /> が運ぶビットを <InlineMath math="q" /> とすると、<InlineMath math="\{p, q\} = \{a, b\}" /> である。</p>
                <p className="mt-2">ルーティングでは、<InlineMath math="u_1 \to t_1" /> は <InlineMath math="p" />、<InlineMath math="u_2 \to t_2" /> は <InlineMath math="q" /> を運び、中継点 <InlineMath math="w" /> は、<InlineMath math="p" /> か <InlineMath math="q" /> の一方だけを、辺 <InlineMath math="w \to x" /> に複写して送る。これが <InlineMath math="z" /> で、<InlineMath math="x" /> は、<InlineMath math="z" /> を <InlineMath math="t_1, t_2" /> に複写して送る。受け手 <InlineMath math="t_1" /> が受け取るのは <InlineMath math="(p, z)" /> で、<InlineMath math="(a, b)" /> を復元するには、<InlineMath math="z = q" /> が必要である。受け手 <InlineMath math="t_2" /> が受け取るのは <InlineMath math="(q, z)" /> で、<InlineMath math="z = p" /> が必要である。<InlineMath math="p \ne q" />（異なる情報のビット）なので、<InlineMath math="z = p" /> と <InlineMath math="z = q" /> は同時には成り立たない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">では、ネットワーク符号化を使えば、どこまで送れるのでしょうか。まず、どんな方式でも超えられない上界を示します。それは、各受け手について、送り手と受け手を分けるカットの容量です。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (カット集合上界)">
                <p>巡回のないネットワークで、送り手 <InlineMath math="s" /> が、<InlineMath math="n" /> 回の使用で、一様なメッセージ <InlineMath math="W \in \{1, \ldots, 2^{nR}\}" /> を、受け手 <InlineMath math="t" /> に送り、誤り確率が 0 に収束するとき、<InlineMath math="s" /> と <InlineMath math="t" /> を分けるすべてのカット <InlineMath math="(S, V \setminus S)" /> について、次が成り立つ。</p>
                <BlockMath math="R \le c(S)" />
                <p>特に、<InlineMath math="R" /> は、<InlineMath math="s" /> から <InlineMath math="t" /> への最大フローの値以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z" /> を、<InlineMath math="S" /> から <InlineMath math="V \setminus S" /> へ向かうすべての辺が運ぶ記号の組とする。ネットワークが巡回をもたないので、頂点を、辺の向きに沿って順に並べられる。<InlineMath math="V \setminus S" /> の頂点が受け取る記号は、<InlineMath math="Z" /> と、<InlineMath math="V \setminus S" /> の内部の頂点から来た記号だけなので、順に調べると、<InlineMath math="V \setminus S" /> のすべての頂点が持つ記号は、<InlineMath math="Z" /> の関数になる。したがって、受け手 <InlineMath math="t \in V \setminus S" /> の復号結果 <InlineMath math="\hat{W}" /> も、<InlineMath math="Z" /> の関数である。</p>
                <p className="mt-2"><InlineMath math="Z" /> の取りうる値の個数は、各辺の記号の個数の積で、<InlineMath math="2^{n \sum c(e)} = 2^{n c(S)}" /> 以下なので、<InlineMath math="H(Z) \le n c(S)" /> である。ファノの不等式（Theorem 1.3-3）とデータ処理不等式（Theorem 1.3-2）により、次のとおりである。</p>
                <BlockMath math="\begin{aligned} nR &= H(W) = I(W; \hat{W}) + H(W \mid \hat{W}) \\ &\le I(W; Z) + n\varepsilon_n \\ &\le H(Z) + n\varepsilon_n \le n c(S) + n\varepsilon_n \end{aligned}" />
                <p><InlineMath math="n \to \infty" /> で <InlineMath math="R \le c(S)" /> を得る。Theorem 5.4-1 により、最小のカットの容量は最大フローの値に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.4-2 により、複数の受け手がいるとき、メッセージの率は、各受け手への最大フローの値の最小値 <InlineMath math="\displaystyle \min_k \mathrm{maxflow}(s, t_k)" /> 以下です。次の定理は、この上界が、ネットワーク符号化で、実際に達成できることを述べます。ルーティングだけでは、一般には達成できません（Proposition 5.4-2）。</p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (ネットワーク符号化定理)">
                <p>巡回のないネットワークで、送り手 <InlineMath math="s" /> が、受け手 <InlineMath math="t_1, \ldots, t_m" /> に同じメッセージを放送するとする。辺の容量はすべて整数とし、<InlineMath math="\displaystyle R = \min_{k} \mathrm{maxflow}(s, t_k)" /> とおく。このとき、率 <InlineMath math="R" /> は、ネットワーク符号化で達成できる。さらに、各辺の記号を、十分大きな有限体の元とした、線形の符号化で達成できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>メッセージを、有限体 <InlineMath math="\mathbb{F}_q" /> の <InlineMath math="R" /> 個の元 <InlineMath math="(m_1, \ldots, m_R)" /> とする。各辺が運ぶ記号は、その辺の始点に入る辺の記号の、<InlineMath math="\mathbb{F}_q" /> 上の線形結合とし、係数を未定の変数として扱う。このとき、各辺の記号は、メッセージの線形結合で、各受け手 <InlineMath math="t_k" /> が、入ってくる辺から受け取る記号は、<InlineMath math="R \times R" /> の行列 <InlineMath math="M_k" /> と <InlineMath math="(m_1, \ldots, m_R)^{\top}" /> の積である。<InlineMath math="\det M_k \ne 0" /> なら、受け手 <InlineMath math="t_k" /> は、メッセージを復元できる。</p>
                <p className="mt-2"><InlineMath math="\det M_k" /> は、係数の多項式である。最大フローの値が <InlineMath math="\ge R" /> なので、Theorem 5.4-1 により、<InlineMath math="s" /> から <InlineMath math="t_k" /> に、辺を共有しない <InlineMath math="R" /> 本の道がとれる。各道に沿って、記号を複写するように係数を定める（道の上にない辺の係数を 0 とする）と、<InlineMath math="M_k" /> は、メッセージの並べ替えの行列になり、<InlineMath math="\det M_k = \pm 1 \ne 0" /> である。したがって、<InlineMath math="\det M_k" /> は、多項式として 0 ではない。よって、積 <InlineMath math="\displaystyle \prod_k \det M_k" /> も、0 でない多項式である。</p>
                <p className="mt-2">この多項式の次数は、係数の個数に比例する有限の数 <InlineMath math="d" /> である。<InlineMath math="q" /> が大きいとき、係数を <InlineMath math="\mathbb{F}_q" /> から一様ランダムに選ぶと、0 でない多項式の値が 0 になる確率は <InlineMath math="d/q" /> 以下であることが知られている（シュワルツ＝ジッペルの補題）。<InlineMath math="q > d" /> なら、積が 0 でない値をとる係数の選び方があり、そのとき、すべての受け手が同時にメッセージを復元できる。（この証明は、多項式の性質の細部を省いた概略である。）</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">ネットワーク符号化定理の条件を、バタフライ・ネットワークで確かめます。</p>

            <ContentBox type="example" title="Example 5.4-4 (バタフライ・ネットワークの最小カット)">
                <p>バタフライ・ネットワークで、<InlineMath math="s" /> から <InlineMath math="t_1" /> への最大フローは 2 である（道 <InlineMath math="s \to u_1 \to t_1" /> と <InlineMath math="s \to u_2 \to w \to x \to t_1" />）。<InlineMath math="t_2" /> も同様で、最小カットは 2 である。したがって、Theorem 5.4-3 により、率 <InlineMath math="R = 2" />（<InlineMath math="a, b" /> の 2 ビット）が達成できる。Example 5.4-3 の <InlineMath math="a \oplus b" /> を中継する符号が、これを実現し、有限体は <InlineMath math="\mathbb{F}_2" /> で足りる。ルーティングのみでは、Proposition 5.4-2 のとおり、2 ビットは届けられない。</p>
            </ContentBox>


            <p className="leading-relaxed">ネットワーク符号化の応用について、補足します。</p>

            <ContentBox type="remark" title="ネットワーク符号化の応用">
                <p>ネットワーク符号化は、有線のネットワークだけでなく、無線ネットワークでも使われます。たとえば、基地局を中継として、2 人の利用者 A、B が互いにメッセージ <InlineMath math="a, b" /> を交換する場合、従来は、A → 中継、B → 中継、中継 → A、中継 → B の 4 回の送信が必要です。ネットワーク符号化では、中継が <InlineMath math="a \oplus b" /> を 1 回だけ放送すれば、A は自分の <InlineMath math="a" /> を使って <InlineMath math="b" /> を、B は <InlineMath math="b" /> を使って <InlineMath math="a" /> を復元でき、3 回で済みます。また、データを複数の記憶装置に分けて保管する分散ストレージでも、壊れた装置のデータを、他の装置のデータの線形結合から修復する、再生符号という方式で、ネットワーク符号化の考え方が使われています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ネットワークでの 1 対 1 の通信の限界が、最大フロー最小カット定理で与えられ、1 対多の放送では、中継点で情報を混ぜることで、その限界が達成できることを見ました。次の章では、情報理論を、統計学の問題、特に確率分布の推定や、推定の限界を調べる問題に結びつけます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フローの値は、どのカットの容量以下で（弱双対性）、整数容量のネットワークでは、最大フローと最小カットが一致する。証明は増加路による（Proposition 5.4-1、Theorem 5.4-1）。</li>
                    <li>バタフライ・ネットワークでは、中継点で <InlineMath math="a \oplus b" /> を作ると、2 人の受け手に 2 ビットずつ届くが、複写だけでは届かない（Example 5.4-3、Proposition 5.4-2）。</li>
                    <li>放送の率は、各受け手への最小カットの最小値以下で、その値は線形符号化で達成できる（Theorem 5.4-2、Theorem 5.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
