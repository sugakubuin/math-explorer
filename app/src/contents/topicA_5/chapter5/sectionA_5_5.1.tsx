import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function MultipleAccessChannel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの通信は、送り手が 1 人、受け手が 1 人の場合でした。しかし、携帯電話の基地局に、多くの端末が同時に電波を送るように、実際の通信では、複数の送り手が、1 つの受け手に向けて送ることがよくあります。送り手どうしは、お互いのメッセージを知らず、符号を協力して決めることもできません。このとき、各送り手は、どれだけの率で送れるでしょうか。</p>

            <p className="leading-relaxed">この節では、送り手が 2 人の場合を調べます。答えは、1 つの数（容量）ではなく、達成できる率の組 <InlineMath math="(R_1, R_2)" /> の集まり、つまり平面上の領域になります。この領域を<b>容量領域</b>といい、相互情報量による、3 つの不等式で表されることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多元接続通信路と容量領域</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (多元接続通信路と容量領域)">
                <p>有限集合 <InlineMath math="\mathcal{X}_1, \mathcal{X}_2, \mathcal{Y}" /> と、遷移確率 <InlineMath math="p(y \mid x_1, x_2)" /> の組を、<b>離散無記憶の多元接続通信路</b>（multiple-access channel、<b>MAC</b>）という。2 人の送り手が <InlineMath math="x_1 \in \mathcal{X}_1" /> と <InlineMath math="x_2 \in \mathcal{X}_2" /> を同時に送り、受け手は <InlineMath math="y" /> を受け取る。</p>
                <p className="mt-2"><InlineMath math="(2^{nR_1}, 2^{nR_2}, n)" /> 符号は、次の組である。</p>
                <p>(1) 各送り手の符号化 <InlineMath math="w_1 \mapsto x_1^n(w_1)" />、<InlineMath math="w_2 \mapsto x_2^n(w_2)" />（それぞれ、自分のメッセージだけから決まる）。</p>
                <p>(2) 受け手の復号 <InlineMath math="y^n \mapsto (\hat{w}_1, \hat{w}_2)" />。</p>
                <p className="mt-2">メッセージ <InlineMath math="W_1, W_2" /> は独立で、それぞれ一様とし、誤り確率を <InlineMath math="P_e^{(n)} = P\bigl( (\hat{W}_1, \hat{W}_2) \ne (W_1, W_2) \bigr)" /> とする。<InlineMath math="P_e^{(n)} \to 0" /> となる符号の列があるとき、率の組 <InlineMath math="(R_1, R_2)" /> は<b>達成可能</b>であるといい、達成可能な組の集合の閉包を<b>容量領域</b>（capacity region）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (2 元加算通信路)">
                <p>入力が 0 または 1 で、出力が和 <InlineMath math="Y = X_1 + X_2 \in \{0, 1, 2\}" /> の通信路を、<b>2 元加算通信路</b>（binary adder channel）という。<InlineMath math="Y = 0" /> なら <InlineMath math="(X_1, X_2) = (0, 0)" />、<InlineMath math="Y = 2" /> なら <InlineMath math="(1, 1)" /> と、確実にわかる。しかし、<InlineMath math="Y = 1" /> のときは、<InlineMath math="(0, 1)" /> と <InlineMath math="(1, 0)" /> の区別がつかない。</p>
                <p className="mt-2">ただし、一方の入力が既知なら、もう一方は完全に復元できる。たとえば、<InlineMath math="X_2" /> がわかっていれば、<InlineMath math="X_1 = Y - X_2" /> である。この「既知かどうか」の違いが、次の容量領域の式に現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、多元接続通信路の容量領域を与えます。3 つの不等式のうち、最初の 2 つは、一方の送り手が、他方の入力が既知であるときに送れる率の上限を表します。3 つ目は、2 人の合計の率の上限で、2 人を 1 人の送り手とみなしたときの容量にあたります。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (多元接続通信路の容量領域)">
                <p>多元接続通信路の容量領域は、積の形の入力分布 <InlineMath math="p(x_1) p(x_2)" /> のそれぞれについて、次の 3 つの不等式を満たす組 <InlineMath math="(R_1, R_2)" /> の集合を作り、それらの和集合の凸包をとった集合の閉包である。</p>
                <BlockMath math="\begin{aligned} R_1 &\le I(X_1; Y \mid X_2) \\ R_2 &\le I(X_2; Y \mid X_1) \\ R_1 + R_2 &\le I(X_1, X_2; Y) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><b>逆</b>：達成可能な組 <InlineMath math="(R_1, R_2)" /> の符号をとる。ファノの不等式（Theorem 1.3-3）より、<InlineMath math="H(W_1, W_2 \mid Y^n) \le n\varepsilon_n" />（<InlineMath math="\varepsilon_n \to 0" />）である。<InlineMath math="W_1, W_2" /> が独立なので、次のように 1 人ぶんの情報量を評価できる。</p>
                <BlockMath math="\begin{aligned} nR_1 &= H(W_1 \mid W_2) = I(W_1; Y^n \mid W_2) + H(W_1 \mid Y^n, W_2) \\ &\le I(W_1; Y^n \mid W_2) + n\varepsilon_n \end{aligned}" />
                <p>ここで、<InlineMath math="W_2" /> を与えると <InlineMath math="X_2^n" /> が決まり、通信路に記憶がないので、<InlineMath math="\displaystyle I(W_1; Y^n \mid W_2) = H(Y^n \mid W_2) - H(Y^n \mid W_1, W_2) \le \sum_i \bigl( H(Y_i \mid X_{2i}) - H(Y_i \mid X_{1i}, X_{2i}) \bigr) = \sum_i I(X_{1i}; Y_i \mid X_{2i})" /> である。<InlineMath math="R_2" /> も同様である。合計については、<InlineMath math="\displaystyle n(R_1 + R_2) = H(W_1, W_2) \le I(W_1, W_2; Y^n) + n\varepsilon_n \le \sum_i I(X_{1i}, X_{2i}; Y_i) + n\varepsilon_n" /> である。</p>
                <p className="mt-2">最後に、時刻 <InlineMath math="Q" /> を <InlineMath math="\{1, \ldots, n\}" /> から一様に選ぶ<b>時間共有変数</b>を導入する。上の 3 つの和は、各時刻 <InlineMath math="i" /> の入力の分布（<InlineMath math="W_1, W_2" /> が独立なので、積の形）についての値の平均になり、各時刻の値で作る領域の平均として、凸包に含まれる。これで、容量領域が定理の集合に含まれることがわかる。</p>
                <p className="mt-2"><b>順</b>（細部は概略）：積分布 <InlineMath math="p(x_1) p(x_2)" /> を固定し、各送り手の符号語 <InlineMath math="x_1^n(w_1)" />、<InlineMath math="x_2^n(w_2)" /> を、それぞれ <InlineMath math="p(x_1)" />、<InlineMath math="p(x_2)" /> に従って独立に選ぶ。復号は、<InlineMath math="(x_1^n(w_1), x_2^n(w_2), y^n)" /> が結合典型になる組 <InlineMath math="(w_1, w_2)" /> がちょうど 1 つあれば、それを答えとする。誤りは、真の組が典型でない場合のほか、次の 3 つの場合で、それぞれ Theorem 3.3-1 (3) と同様の評価ができる。</p>
                <BlockMath math="\begin{aligned} \text{(a) } w_1 \text{ だけ誤り} &: 2^{nR_1} \cdot 2^{-n(I(X_1; Y \mid X_2) - 4\varepsilon)} \\ \text{(b) } w_2 \text{ だけ誤り} &: 2^{nR_2} \cdot 2^{-n(I(X_2; Y \mid X_1) - 4\varepsilon)} \\ \text{(c) 両方が誤り} &: 2^{n(R_1 + R_2)} \cdot 2^{-n(I(X_1, X_2; Y) - 3\varepsilon)} \end{aligned}" />
                <p>3 つの不等式が成り立てば、どれも 0 に収束する。凸包の点は、時間を分けて使うことで達成できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">容量領域の定理を、2 元加算通信路の例で見ます。</p>

            <ContentBox type="example" title="Example 5.1-2 (2 元加算通信路の容量領域)">
                <p>2 元加算通信路で、<InlineMath math="X_1, X_2" /> を独立で一様とする。<InlineMath math="I(X_1; Y \mid X_2) = H(Y \mid X_2) - H(Y \mid X_1, X_2) = H(X_1) = 1" />（<InlineMath math="X_2" /> を知れば <InlineMath math="Y" /> から <InlineMath math="X_1" /> がわかる）、同様に <InlineMath math="I(X_2; Y \mid X_1) = 1" /> である。また <InlineMath math="Y" /> の分布は <InlineMath math="(1/4,\, 1/2,\, 1/4)" /> なので、次が成り立つ。</p>
                <BlockMath math="I(X_1, X_2; Y) = H(Y) = \frac{1}{4} \cdot 2 + \frac{1}{2} \cdot 1 + \frac{1}{4} \cdot 2 = \frac{3}{2}" />
                <p>一様でない入力でも、<InlineMath math="I(X_1; Y \mid X_2) = H(X_1) \le 1" />、<InlineMath math="I(X_2; Y \mid X_1) \le 1" /> であり、<InlineMath math="H(Y)" /> は、<InlineMath math="X_1, X_2" /> のあらゆる確率の組（<InlineMath math="P(X_1 = 1) = a" />、<InlineMath math="P(X_2 = 1) = b" /> を動かす）で調べると、<InlineMath math="a = b = 1/2" /> のとき最大の <InlineMath math="3/2" /> になる（数値で確かめた）。したがって、一様な入力が 3 つの上限を同時に最大にし、容量領域は次の五角形になる。</p>
                <BlockMath math="R_1 \le 1, \qquad R_2 \le 1, \qquad R_1 + R_2 \le \frac{3}{2}" />
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>Example 5.1-2 の容量領域（五角形）。角の点 <InlineMath math="(1, 1/2)" /> と <InlineMath math="(1/2, 1)" /> は、片方を先に復号する方法で達成される。点線の正方形は、2 人が互いを知っているときの、各自の上限である。</>}>
                <Fig5_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">領域の形とガウス型</h2>

            <p className="leading-relaxed">Figure 5.1-1 の領域が五角形になるのは、偶然ではありません。固定した積分布について、3 つの不等式を表す領域は、いつでも、このような五角形か、その特別な場合になります。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (固定した入力分布での領域の形)">
                <p>積分布 <InlineMath math="p(x_1) p(x_2)" /> を固定し、<InlineMath math="I_1 = I(X_1; Y \mid X_2)" />、<InlineMath math="I_2 = I(X_2; Y \mid X_1)" />、<InlineMath math="I_{12} = I(X_1, X_2; Y)" /> とおく。このとき <InlineMath math="I_1 \le I_{12} \le I_1 + I_2" /> であり、<InlineMath math="R_1, R_2 \ge 0" /> と 3 つの不等式が定める領域は、次の 5 点を頂点とする五角形である。</p>
                <BlockMath math="\begin{aligned} &(0, 0), \quad (I_1, 0), \quad (I_1,\, I_{12} - I_1), \\ &(I_{12} - I_2,\, I_2), \quad (0, I_2) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律（Theorem 1.3-1）より、<InlineMath math="I_{12} = I(X_2; Y) + I(X_1; Y \mid X_2) = I(X_2; Y) + I_1" /> なので、<InlineMath math="I_{12} - I_1 = I(X_2; Y) \ge 0" /> である。また、<InlineMath math="X_1, X_2" /> が独立なので、連鎖律を 2 通りに使うと、<InlineMath math="I(X_2; Y \mid X_1) = I(X_2; X_1, Y) = I(X_2; Y) + I(X_2; X_1 \mid Y) \ge I(X_2; Y)" /> となり、<InlineMath math="I_2 \ge I_{12} - I_1" />、すなわち <InlineMath math="I_{12} \le I_1 + I_2" /> を得る。</p>
                <p className="mt-2">したがって、直線 <InlineMath math="R_1 = I_1" /> と合計の制約の線 <InlineMath math="R_1 + R_2 = I_{12}" /> の交点は <InlineMath math="(I_1, I_{12} - I_1)" /> で、その <InlineMath math="R_2" /> 座標は 0 以上 <InlineMath math="I_2" /> 以下である。同様に、直線 <InlineMath math="R_2 = I_2" /> との交点は <InlineMath math="(I_{12} - I_2, I_2)" /> で、<InlineMath math="R_1" /> 座標は 0 以上 <InlineMath math="I_1" /> 以下である。この 2 点が、<InlineMath math="R_1 + R_2 = I_{12}" /> の線分の両端で、座標軸上の 3 点と合わせて、五角形になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">五角形の頂点 <InlineMath math="(I_1, I_{12} - I_1)" /> は、「<InlineMath math="R_1" /> を最大にして、残りを <InlineMath math="R_2" /> に使う」点です。この点は、受け手が、2 人の信号を、1 人ずつ順に復号することで達成できます。</p>

            <ContentBox type="example" title="Example 5.1-3 (2 元加算通信路の角の点 (1, 1/2))">
                <p>Example 5.1-2 の一様な入力で、角の点 <InlineMath math="(R_1, R_2) = (1, 1/2)" /> を達成する。まず、送り手 1 の信号を雑音とみなして、送り手 2 の信号を復号する。<InlineMath math="X_2 \to Y" /> の通信路の相互情報量は、<InlineMath math="I(X_2; Y) = H(Y) - H(Y \mid X_2) = 1.5 - 1 = 0.5" /> なので、率 <InlineMath math="R_2 = 1/2" /> で誤りなく復号できる。次に、復元した <InlineMath math="X_2" /> を <InlineMath math="Y" /> から引くと、<InlineMath math="Y - X_2 = X_1" /> が雑音なしで得られるので、率 <InlineMath math="R_1 = 1" /> で復号できる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (ガウス型の多元接続通信路)">
                <p>出力が <InlineMath math="Y = X_1 + X_2 + Z" />（<InlineMath math="Z \sim N(0, N)" />）で、各送り手の電力制約が <InlineMath math="P_1, P_2" /> の通信路を考える。Theorem 3.4-1 と同様の計算により、容量領域は次で与えられる（離散の場合の証明の連続版）。</p>
                <BlockMath math="\begin{aligned} R_1 &\le \frac{1}{2} \log \left( 1 + \frac{P_1}{N} \right) \\ R_2 &\le \frac{1}{2} \log \left( 1 + \frac{P_2}{N} \right) \\ R_1 + R_2 &\le \frac{1}{2} \log \left( 1 + \frac{P_1 + P_2}{N} \right) \end{aligned}" />
                <p>たとえば <InlineMath math="P_1 = P_2 = 3" />、<InlineMath math="N = 1" /> なら、<InlineMath math="R_1, R_2 \le \frac{1}{2} \log 4 = 1" />、<InlineMath math="R_1 + R_2 \le \frac{1}{2} \log 7 \approx 1.404" /> である。角の点は <InlineMath math="(1,\, 0.404)" /> と <InlineMath math="(0.404,\, 1)" /> で、<InlineMath math="0.404 = \frac{1}{2} \log \frac{7}{4}" /> は、相手の信号を雑音とみなしたときの率 <InlineMath math="\frac{1}{2} \log \bigl( 1 + \frac{3}{3 + 1} \bigr)" /> に等しい。</p>
            </ContentBox>


            <p className="leading-relaxed">逐次干渉除去と時間共有について、補足します。</p>

            <ContentBox type="remark" title="逐次干渉除去と時間共有">
                <p>Example 5.1-3 の復号法は、先に、信号の強い（または率の低い）送り手を復号して、その影響を取り除き、次の送り手を復号するもので、<b>逐次干渉除去</b>（successive interference cancellation）といいます。五角形の 2 つの角の点は、復号の順序を入れ替えたもので、その間の辺の上の点は、2 つの方式を時間で切り替える<b>時間共有</b>で達成できます。したがって、領域全体が、逐次干渉除去と時間共有だけで達成できます。実際の無線通信の規格には、この考え方を使う方式（非直交多元接続）があります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、多元接続通信路の容量領域が、3 つの相互情報量の不等式で表されることを示しました。次の節では、通信ではなく圧縮の側で、2 つの情報源を別々に符号化する問題を扱います。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多元接続通信路の容量領域は、積分布ごとの 3 つの不等式 <InlineMath math="R_1 \le I(X_1; Y \mid X_2)" />、<InlineMath math="R_2 \le I(X_2; Y \mid X_1)" />、<InlineMath math="R_1 + R_2 \le I(X_1, X_2; Y)" /> の領域の和集合の凸包である（Theorem 5.1-1）。</li>
                    <li>固定した積分布での領域は五角形で、角の点は、片方を先に復号して取り除く方法で達成される（Proposition 5.1-1）。</li>
                    <li>2 元加算通信路は <InlineMath math="R_1, R_2 \le 1" />、<InlineMath math="R_1 + R_2 \le 3/2" /> の五角形（Example 5.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
