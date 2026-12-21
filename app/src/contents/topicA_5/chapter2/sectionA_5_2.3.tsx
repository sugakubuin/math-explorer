import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1 } from '../figures/Figures';

export default function HuffmanCodeAndKraftInequality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、語頭符号の期待符号長が、エントロピー以上であることを示しました。それでは、エントロピーにどこまで近づけるでしょうか。符号語の長さを、勝手に決められるわけではありません。長い符号語を作ると、短い符号語に使える枝が減るからです。この節では、まず、符号語の長さの組が、語頭符号を与えるための、ちょうどの条件を求めます。これがクラフトの不等式です。</p>

            <p className="leading-relaxed">次に、その条件を使って、期待符号長がエントロピーに 1 ビット以内まで迫る符号を作ります。最後に、ハフマンの算法で、期待符号長が最小になる符号（最適符号）を、具体的に構成します。ハフマン符号は、ファイルの圧縮の標準的な部品として、今も実用に使われています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クラフトの不等式</h2>

            <p className="leading-relaxed">Lemma 2.2-1 は、語頭符号の符号語の長さが <InlineMath math="\sum 2^{-\ell_i} \le 1" /> を満たすことを述べていました（必要性）。実は、これは語頭符号が存在するための十分条件でもあります。さらに、語頭符号に限らず、符号語の列から元の列が一意に復元できる符号（<b>一意復号可能な符号</b>、uniquely decodable code）でも、同じ不等式が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (クラフト＝マクミランの不等式)">
                <p>正の整数 <InlineMath math="\ell_1, \ldots, \ell_m" /> について、次の (1)、(2) は同値である。</p>
                <p>(1) 符号語の長さが <InlineMath math="\ell_1, \ldots, \ell_m" /> である、0 と 1 の語頭符号が存在する。</p>
                <p>(2) 次の不等式が成り立つ。</p>
                <BlockMath math="\sum_{i=1}^m 2^{-\ell_i} \le 1" />
                <p>さらに、符号語の長さが <InlineMath math="\ell_1, \ldots, \ell_m" /> である任意の一意復号可能な符号も、(2) を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇒ (2) は Lemma 2.2-1 である。</p>
                <p className="mt-2">(2) ⇒ (1) を示す。一般性を失わず <InlineMath math="\ell_1 \le \ell_2 \le \cdots \le \ell_m" /> とする。<InlineMath math="\displaystyle c_i = \sum_{j < i} 2^{-\ell_j}" />（<InlineMath math="c_1 = 0" />）とおく。<InlineMath math="j < i" /> で <InlineMath math="\ell_j \le \ell_i" /> だから、<InlineMath math="c_i" /> は <InlineMath math="2^{-\ell_i}" /> の整数倍であり、2 進小数として <InlineMath math="\ell_i" /> 桁で書ける。その <InlineMath math="\ell_i" /> 桁を符号語 <InlineMath math="w_i" /> とする。</p>
                <p className="mt-2">Lemma 2.2-1 の証明の区間 <InlineMath math="I(w_i) = [c_i, c_i + 2^{-\ell_i}) = [c_i, c_{i+1})" /> は、互いに交わらず、(2) より <InlineMath math="[0, 1)" /> に含まれる。区間が交わらなければ、一方の符号語が他方の語頭になることはない。したがって、<InlineMath math="w_1, \ldots, w_m" /> は、長さ <InlineMath math="\ell_i" /> の語頭符号である。</p>
                <p className="mt-2">一意復号可能な符号については、<InlineMath math="\displaystyle K = \sum_i 2^{-\ell_i}" /> とおいて、<InlineMath math="K^k" /> を展開する。</p>
                <BlockMath math="K^k = \sum_{(i_1, \ldots, i_k)} 2^{-(\ell_{i_1} + \cdots + \ell_{i_k})}" />
                <p>ここで、<InlineMath math="\ell_{\max}" /> を最大の長さとすると、和の指数 <InlineMath math="s = \ell_{i_1} + \cdots + \ell_{i_k}" /> は <InlineMath math="k" /> 以上 <InlineMath math="k \ell_{\max}" /> 以下の整数である。符号語を <InlineMath math="k" /> 個つなげた長さ <InlineMath math="s" /> の列の個数は、一意復号可能性から、長さ <InlineMath math="s" /> の 0 と 1 の列の総数 <InlineMath math="2^s" /> 以下である。よって、</p>
                <BlockMath math="K^k \le \sum_{s = k}^{k \ell_{\max}} 2^s \cdot 2^{-s} \le k \ell_{\max}" />
                <p>であり、<InlineMath math="K \le (k \ell_{\max})^{1/k}" /> がすべての <InlineMath math="k" /> で成り立つ。<InlineMath math="k \to \infty" /> のとき右辺は 1 に収束するので、<InlineMath math="K \le 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">クラフトの不等式を、例で確かめます。</p>

            <ContentBox type="example" title="Example 2.3-1 (クラフトの不等式の確認)">
                <p>(1) 長さ <InlineMath math="1, 2, 3, 3" /> では、<InlineMath math="2^{-1} + 2^{-2} + 2^{-3} + 2^{-3} = 1" /> である。証明の構成では、<InlineMath math="c_i = 0,\, 1/2,\, 3/4,\, 7/8" /> となり、符号語は <InlineMath math="0,\, 10,\, 110,\, 111" /> になる。</p>
                <p className="mt-2">(2) 長さ <InlineMath math="1, 1, 2" /> では、<InlineMath math="2^{-1} + 2^{-1} + 2^{-2} = 5/4 > 1" /> なので、このような長さの語頭符号は存在しない。実際、長さ 1 の符号語 0 と 1 を使うと、長さ 2 の符号語は、0 か 1 で始まり、語頭符号にならない。</p>
            </ContentBox>

            <p className="leading-relaxed">クラフトの不等式を使えば、符号語の長さを、確率から決めて、語頭符号を作れます。確率 <InlineMath math="p(x)" /> の記号に、<InlineMath math="-\log p(x)" /> 以上の最小の整数の長さを割り当てるのがシャノン符号です。長さが確率の対数にほぼ等しいので、Theorem 2.2-2 の下界に 1 ビット以内まで近づきます。</p>

            <ContentBox type="corollary" title="Corollary 2.3-1 (シャノン符号)">
                <p>確率質量関数 <InlineMath math="p" /> に対して、長さ <InlineMath math="\ell(x) = \lceil -\log p(x) \rceil" /> の語頭符号（<b>シャノン符号</b>、Shannon code）が存在し、その期待符号長は次を満たす。</p>
                <BlockMath math="H(X) \le L < H(X) + 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\ell(x) \ge -\log p(x)" /> より <InlineMath math="2^{-\ell(x)} \le p(x)" /> なので、<InlineMath math="\displaystyle \sum_x 2^{-\ell(x)} \le \sum_x p(x) = 1" /> である。Theorem 2.3-1 より、この長さの語頭符号がある。下界は Theorem 2.2-2 による。上界は、<InlineMath math="\ell(x) < -\log p(x) + 1" /> の両辺に <InlineMath math="p(x)" /> をかけて足すと、<InlineMath math="L < H(X) + 1" /> となることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">シャノン符号を、具体的な確率で計算します。</p>

            <ContentBox type="example" title="Example 2.3-2 (シャノン符号の計算)">
                <p>確率が <InlineMath math="0.4,\, 0.3,\, 0.2,\, 0.1" /> のとき、<InlineMath math="-\log p" /> は <InlineMath math="1.32,\, 1.74,\, 2.32,\, 3.32" /> なので、符号語の長さは <InlineMath math="2, 2, 3, 4" /> となる。期待符号長は、次のとおりである。</p>
                <BlockMath math="L = 0.8 + 0.6 + 0.6 + 0.4 = 2.4" />
                <p>これは <InlineMath math="H \approx 1.846" /> に 1 ビット以内ではあるが、Example 2.2-4 の長さ <InlineMath math="1, 2, 3, 3" /> の符号（<InlineMath math="L = 1.9" />）より長い。クラフトの和は <InlineMath math="1/4 + 1/4 + 1/8 + 1/16 = 11/16 < 1" /> で、符号木に余りが出ている。</p>
            </ContentBox>

            <p className="leading-relaxed">Corollary 2.3-1 の誤差 1 ビットは、1 記号あたりでは大きな無駄です。そこで、記号を <InlineMath math="n" /> 個ずつまとめて、1 つの記号として符号化します。誤差の 1 ビットは、<InlineMath math="n" /> 記号で割られるので、1 記号あたり <InlineMath math="1/n" /> ビットになります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (ブロック化)">
                <p>独立同分布の情報源 <InlineMath math="X_1, X_2, \ldots" /> の、長さ <InlineMath math="n" /> の系列 <InlineMath math="X^n" /> にシャノン符号を使い、その期待符号長を <InlineMath math="L_n" /> とすると、次が成り立つ。</p>
                <BlockMath math="H(X) \le \frac{L_n}{n} < H(X) + \frac{1}{n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X_1, \ldots, X_n" /> は独立なので、連鎖律（Theorem 1.1-1）から <InlineMath math="\displaystyle H(X^n) = \sum_i H(X_i) = n H(X)" /> である。Corollary 2.3-1 を <InlineMath math="X^n" /> に使うと、<InlineMath math="n H(X) \le L_n < n H(X) + 1" /> を得る。両辺を <InlineMath math="n" /> で割ればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">ブロック化の効果を、具体例で見ます。</p>

            <ContentBox type="example" title="Example 2.3-3 (確率 1/4 の情報源を 2 個ずつ符号化する)">
                <p>Example 2.1-1 の情報源で、2 個ずつの組 <InlineMath math="00, 01, 10, 11" /> の確率は <InlineMath math="9/16,\, 3/16,\, 3/16,\, 1/16" /> である。シャノン符号の長さは <InlineMath math="1, 3, 3, 4" /> で、次のとおりである。</p>
                <BlockMath math="L_2 = \frac{9 \cdot 1 + 3 \cdot 3 \cdot 2 + 1 \cdot 4}{16} = \frac{31}{16}" />
                <p>1 記号あたり <InlineMath math="L_2 / 2 \approx 0.969" /> ビットであり、1 個ずつ符号化したとき（長さ 1、2 で <InlineMath math="L = 1.25" />）より短く、<InlineMath math="H(X) \approx 0.811" /> に近づいている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハフマン符号</h2>

            <p className="leading-relaxed">シャノン符号は、期待符号長が <InlineMath math="H + 1" /> 未満であることは保証しますが、最短とは限りません。Example 2.3-2 のように、符号木に余りが出るからです。確率の分布が与えられたとき、期待符号長が最小の語頭符号を、直接構成する方法があります。ハフマンが 1952 年に発見した、次の算法です。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (最適符号とハフマンの算法)">
                <p>確率質量関数 <InlineMath math="p" /> に対して、期待符号長が最小の語頭符号を、<b>最適符号（optimal code）</b>という。</p>
                <p>記号が <InlineMath math="m" /> 個の分布に対する<b>ハフマンの算法（Huffman's algorithm）</b>は、次のように語頭符号を作る。</p>
                <p>(1) <InlineMath math="m = 2" /> のとき、2 つの記号に 0 と 1 を割り当てる。</p>
                <p>(2) <InlineMath math="m \ge 3" /> のとき、確率が最小の 2 つの記号を併合して、確率がその和の 1 つの記号にし、<InlineMath math="m - 1" /> 個の記号の分布にこの算法を適用する。併合した記号の符号語 <InlineMath math="w" /> を、<InlineMath math="w0" /> と <InlineMath math="w1" /> に分けて、もとの 2 つの記号の符号語とする。</p>
                <p>この算法で得られる符号を<b>ハフマン符号（Huffman code）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 (確率 0.4, 0.3, 0.2, 0.1 のハフマン符号)">
                <p>確率が <InlineMath math="0.4,\, 0.3,\, 0.2,\, 0.1" /> の記号 <InlineMath math="a, b, c, d" /> に、算法を適用する。まず、最小の 2 つ <InlineMath math="c, d" />（<InlineMath math="0.2 + 0.1 = 0.3" />）を併合する。次の分布 <InlineMath math="(0.4, 0.3, 0.3)" /> で、最小の 2 つ <InlineMath math="b" /> と併合記号 <InlineMath math="cd" /> を併合して <InlineMath math="0.6" /> にする。最後の分布 <InlineMath math="(0.6, 0.4)" /> に 0 と 1 を割り当て、<InlineMath math="0.6 \to 1" />、<InlineMath math="a \to 0" /> とする。</p>
                <p className="mt-2">逆にたどって、<InlineMath math="b \to 10" />、<InlineMath math="cd \to 11" />、さらに <InlineMath math="c \to 110" />、<InlineMath math="d \to 111" /> を得る。符号語の長さは <InlineMath math="1, 2, 3, 3" /> で、期待符号長は <InlineMath math="L = 1.9" /> である。これは Example 2.3-2 のシャノン符号の <InlineMath math="2.4" /> より短い。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>Example 2.3-4 のハフマン符号の構成。確率の小さい 2 つを順に併合し、木の枝に 0 と 1 を付ける。</>}>
                <Fig2_3_1 />
            </Figure>

            <p className="leading-relaxed">ハフマン符号が最適であることの証明には、最適符号がもつ、次の 2 つの性質を使います。確率の小さい記号ほど長い符号語をもつこと、そして、最も長い符号語は、ちょうど 2 つあって、それらは最後の 1 ビットだけが異なること、です。</p>

            <ContentBox type="lemma" title="Lemma 2.3-1 (最適符号の形)">
                <p>確率が <InlineMath math="p_1 \ge p_2 \ge \cdots \ge p_m" /> の記号に対して、次を満たす最適な語頭符号が存在する。</p>
                <p>(1) 符号語の長さは <InlineMath math="\ell_1 \le \ell_2 \le \cdots \le \ell_m" /> である。</p>
                <p>(2) 記号 <InlineMath math="m - 1" /> と <InlineMath math="m" /> の符号語は、最後の 1 ビットだけが異なる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> を最適な語頭符号とする。<InlineMath math="p_i > p_j" /> かつ <InlineMath math="\ell_i > \ell_j" /> なら、2 つの符号語を入れ替えると、期待符号長は <InlineMath math="(p_i - p_j)(\ell_j - \ell_i) < 0" /> だけ変わり、減ってしまう。<InlineMath math="C" /> は最適なので、<InlineMath math="p_i > p_j" /> ならば <InlineMath math="\ell_i \le \ell_j" /> である。確率が等しい記号の符号語は入れ替えても期待符号長が変わらないので、(1) を満たすように並べ替えられる。</p>
                <p className="mt-2">最長の符号語 <InlineMath math="w = ub" />（<InlineMath math="b" /> は最後の 1 ビット）を考える。<InlineMath math="u\bar{b}" />（<InlineMath math="\bar{b}" /> は <InlineMath math="b" /> でない方のビット）が符号語でないとする。<InlineMath math="w" /> は最長なので、<InlineMath math="u \bar{b}" /> を語頭にもつ符号語はなく、<InlineMath math="u" /> を語頭にもつ符号語は <InlineMath math="w" /> だけである。そこで、<InlineMath math="w" /> を <InlineMath math="u" /> に置き換えても、語頭符号であり、期待符号長が減るので、最適性に反する。よって <InlineMath math="u\bar{b}" /> も符号語であり、最長の符号語は、兄弟（最後の 1 ビットだけが異なる符号語）をもつ。</p>
                <p className="mt-2">最長の符号語 <InlineMath math="w" /> とその兄弟 <InlineMath math="w'" /> の 2 つがあるので、(1) より、記号 <InlineMath math="m - 1" /> と <InlineMath math="m" /> の符号語の長さは、どちらも最大である。長さが等しい記号どうしで符号語を入れ替えても、期待符号長は変わらないので、<InlineMath math="w" /> と <InlineMath math="w'" /> を、記号 <InlineMath math="m - 1" /> と <InlineMath math="m" /> の符号語にできる。これで (1) と (2) を満たす最適符号を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 2.3-1 は、確率が最小の 2 つの記号を併合するという、ハフマンの算法の最初の一手が、最適符号の中にあることを保証します。これと帰納法で、算法全体の最適性を示します。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (ハフマン符号の最適性)">
                <p>ハフマン符号は、最適な語頭符号である。すなわち、任意の語頭符号 <InlineMath math="D" /> の期待符号長は、ハフマン符号 <InlineMath math="C" /> の期待符号長 <InlineMath math="L(C)" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>記号の個数 <InlineMath math="m" /> についての帰納法で示す。<InlineMath math="m = 2" /> のときは、どの語頭符号の符号語の長さも 1 以上で、<InlineMath math="C" /> の長さは両方 1 なので、最適である。</p>
                <p className="mt-2"><InlineMath math="m \ge 3" /> とする。確率を <InlineMath math="p_1 \ge \cdots \ge p_m" /> とし、記号 <InlineMath math="m - 1" /> と <InlineMath math="m" /> を併合した <InlineMath math="m - 1" /> 個の記号の分布を <InlineMath math="p'" /> とする。併合した記号の確率は <InlineMath math="q = p_{m-1} + p_m" /> である。ハフマン符号 <InlineMath math="C" /> は、<InlineMath math="p'" /> のハフマン符号 <InlineMath math="C'" /> から作られ、併合した記号の符号語の長さを <InlineMath math="\ell'" /> とすると、<InlineMath math="C" /> では記号 <InlineMath math="m - 1" /> と <InlineMath math="m" /> の長さがどちらも <InlineMath math="\ell' + 1" /> であり、他の長さは同じである。したがって、次が成り立つ。</p>
                <BlockMath math="L(C) = L(C') + q" />
                <p>Lemma 2.3-1 により、<InlineMath math="p" /> の最適符号 <InlineMath math="D" /> で、記号 <InlineMath math="m - 1" /> と <InlineMath math="m" /> の符号語が、最後の 1 ビットだけが異なるものがある。この 2 つの符号語を、共通の語頭に置き換えて併合すると、<InlineMath math="p'" /> の語頭符号 <InlineMath math="D'" /> が得られ、同様に次が成り立つ。</p>
                <BlockMath math="L(D) = L(D') + q" />
                <p>帰納法の仮定より、<InlineMath math="C'" /> は <InlineMath math="p'" /> の最適符号なので、<InlineMath math="L(C') \le L(D')" /> である。したがって、<InlineMath math="L(C) = L(C') + q \le L(D') + q = L(D)" /> であり、<InlineMath math="D" /> が最適であることから、<InlineMath math="C" /> も最適である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">同じ確率が並ぶ場合にハフマン符号がどうなるかを、例で見ます。</p>

            <ContentBox type="example" title="Example 2.3-5 (同じ確率が並ぶ場合)">
                <p>確率が <InlineMath math="0.4,\, 0.2,\, 0.2,\, 0.1,\, 0.1" /> の記号 <InlineMath math="a, b, c, d, e" /> に算法を適用する。まず <InlineMath math="d, e" /> を併合して <InlineMath math="de" />（<InlineMath math="0.2" />）とし、次に <InlineMath math="b, c" /> を併合して <InlineMath math="bc" />（<InlineMath math="0.4" />）とする。残りは <InlineMath math="a\,(0.4)" />、<InlineMath math="bc\,(0.4)" />、<InlineMath math="de\,(0.2)" /> で、最小の <InlineMath math="de" /> と併合する相手に、<InlineMath math="a" /> と <InlineMath math="bc" /> のどちらも選べる。</p>
                <p className="mt-2">(1) <InlineMath math="de" /> と <InlineMath math="a" /> を併合すると、符号語の長さは <InlineMath math="a, b, c, d, e" /> の順に <InlineMath math="2, 2, 2, 3, 3" /> になる。</p>
                <p className="mt-2">(2) <InlineMath math="de" /> と <InlineMath math="bc" /> を併合すると、長さは順に <InlineMath math="1, 3, 3, 3, 3" /> になる。</p>
                <p className="mt-2">期待符号長は、(1) が <InlineMath math="0.8 + 0.4 + 0.4 + 0.3 + 0.3 = 2.2" />、(2) が <InlineMath math="0.4 + 0.6 + 0.6 + 0.3 + 0.3 = 2.2" /> で等しく、Theorem 2.3-2 のとおり、どちらも最小である。エントロピーは <InlineMath math="H \approx 2.122" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最適符号が複数あること、ハフマン符号が一意に決まらないことは、Example 2.3-5 のとおりです。もう 1 つ注意が必要なのは、ハフマン符号でも、期待符号長が <InlineMath math="H(X) + 1" /> に近くなりうることです。</p>

            <ContentBox type="remark" title="ハフマン符号の限界と算術符号への動機">
                <p>確率が <InlineMath math="(0.99, 0.01)" /> の 2 値の情報源では、<InlineMath math="H \approx 0.081" /> ビットですが、記号ごとの符号語は少なくとも 1 ビットなので、ハフマン符号の期待符号長は 1 ビットで、エントロピーの 12 倍以上です。Proposition 2.3-1 のように、記号をまとめれば誤差は減りますが、まとめる個数 <InlineMath math="n" /> とともに、符号表の大きさが <InlineMath math="|\mathcal{X}|^n" /> のように指数的に増えます。次の節の算術符号は、符号表を作らずに、系列全体を 1 つの符号語に直接対応させることで、この問題を避けます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、クラフトの不等式によって、符号語の長さの条件が完全にわかり、シャノン符号とハフマン符号が構成できることを見ました。次の節では、符号表を使わない算術符号と、情報源の分布を知らなくても使える普遍符号を扱います。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>長さ <InlineMath math="\ell_i" /> の語頭符号が存在するための必要十分条件は <InlineMath math="\sum 2^{-\ell_i} \le 1" /> で、一意復号可能な符号も同じ不等式を満たす（Theorem 2.3-1）。</li>
                    <li>シャノン符号は <InlineMath math="H \le L < H + 1" /> を満たし、ブロック化すれば 1 記号あたり <InlineMath math="H + 1/n" /> 未満になる（Corollary 2.3-1、Proposition 2.3-1）。</li>
                    <li>ハフマンの算法は、確率が最小の 2 つを併合する操作の繰り返しで、最適符号を与える（Theorem 2.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
