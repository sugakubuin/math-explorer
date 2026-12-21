import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1 } from '../figures/Figures';

export default function SlepianWolfCoding() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、複数の送り手が、1 つの通信路に向けて送る問題を扱いました。この節では、圧縮の側で、複数の情報源が関わる問題を扱います。たとえば、2 つの離れた場所に置かれた温度センサーは、よく似た値を測定します。2 つの測定値は互いに相関しているので、まとめて圧縮すれば、別々に圧縮するより、短く表せるはずです。しかし、センサーどうしは通信できず、各センサーは、自分の値だけを見て符号化しなければなりません。</p>

            <p className="leading-relaxed">この節で示すスレピアン＝ウルフの定理は、驚くべきことに、別々に符号化しても、まとめて符号化するのと同じ、合計の率で圧縮できることを述べます。そのために必要なのは、受け手が、両方の符号語を使って、まとめて復号することだけです。証明には、<b>ランダムビンニング</b>（ランダムな箱分け）という、通信路符号化とは別の、ランダム符号化の技法を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分散圧縮の問題</h2>

            <ContentBox type="definition" title="Definition 5.2-1 (分散圧縮)">
                <p>独立同分布の組 <InlineMath math="(X_i, Y_i) \sim p(x, y)" />（有限集合に値をとる）について、<b>分散圧縮</b>（distributed source coding）の <InlineMath math="(2^{nR_1}, 2^{nR_2}, n)" /> 符号は、次の組である。</p>
                <p>(1) 符号器 1：<InlineMath math="f_1 : \mathcal{X}^n \to \{1, \ldots, 2^{nR_1}\}" />（<InlineMath math="X^n" /> だけを見る）。</p>
                <p>(2) 符号器 2：<InlineMath math="f_2 : \mathcal{Y}^n \to \{1, \ldots, 2^{nR_2}\}" />（<InlineMath math="Y^n" /> だけを見る）。</p>
                <p>(3) 復号器：<InlineMath math="g : \{1, \ldots, 2^{nR_1}\} \times \{1, \ldots, 2^{nR_2}\} \to \mathcal{X}^n \times \mathcal{Y}^n" />（2 つの符号語をまとめて受け取る）。</p>
                <p className="mt-2">誤り確率を <InlineMath math="P_e^{(n)} = P\bigl( g(f_1(X^n), f_2(Y^n)) \ne (X^n, Y^n) \bigr)" /> とする。<InlineMath math="P_e^{(n)} \to 0" /> となる符号の列があるとき、率の組 <InlineMath math="(R_1, R_2)" /> は<b>達成可能</b>であるといい、達成可能な組の集合の閉包を<b>達成可能領域</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (相関のある 2 つのビット列)">
                <p><InlineMath math="X" /> を、確率 <InlineMath math="1/2" /> ずつで 0 か 1 をとるビットとし、<InlineMath math="Y = X \oplus N" />（<InlineMath math="N \sim \mathrm{Bernoulli}(0.1)" /> は <InlineMath math="X" /> と独立）とする。<InlineMath math="Y" /> も、0 と 1 が等確率で出て、2 つのビット列は、約 10 パーセントの位置だけが食い違っている。</p>
                <p className="mt-2">各列を、別々に、相関を無視して圧縮すると、<InlineMath math="H(X) = H(Y) = 1" /> ビットずつが必要で、合計は <InlineMath math="(R_1, R_2) = (1, 1)" />、すなわち 2 ビットである。一方、2 つをまとめて圧縮すれば、<InlineMath math="H(X, Y) = H(X) + H(N) = 1 + h(0.1) \approx 1.469" /> ビットで済む（Theorem 2.2-1）。スレピアン＝ウルフの定理は、別々に符号化しても、合計がこの 1.469 ビットに達することを示す。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スレピアン＝ウルフの定理</h2>

            <ContentBox type="theorem" title="Theorem 5.2-1 (スレピアン＝ウルフの定理)">
                <p>独立同分布の組 <InlineMath math="(X_i, Y_i) \sim p(x, y)" /> の分散圧縮の達成可能領域は、次の 3 つの不等式で与えられる。</p>
                <BlockMath math="\begin{aligned} R_1 &\ge H(X \mid Y) \\ R_2 &\ge H(Y \mid X) \\ R_1 + R_2 &\ge H(X, Y) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>逆</b>：達成可能な組の符号をとり、<InlineMath math="J_1 = f_1(X^n)" />、<InlineMath math="J_2 = f_2(Y^n)" /> とおく。ファノの不等式（Theorem 1.3-3）により、<InlineMath math="H(X^n, Y^n \mid J_1, J_2) \le n\varepsilon_n" />（<InlineMath math="\varepsilon_n \to 0" />）である。</p>
                <p>合計の率については、<InlineMath math="n(R_1 + R_2) \ge H(J_1, J_2) \ge I\bigl( (X^n, Y^n); (J_1, J_2) \bigr) = H(X^n, Y^n) - H(X^n, Y^n \mid J_1, J_2) \ge nH(X, Y) - n\varepsilon_n" /> である。</p>
                <p className="mt-2"><InlineMath math="R_1" /> については、<InlineMath math="J_2" /> が <InlineMath math="Y^n" /> の関数であることから、次のとおりである。</p>
                <BlockMath math="\begin{aligned} nR_1 &\ge H(J_1) \ge H(J_1 \mid Y^n) \ge I(X^n; J_1 \mid Y^n) \\ &= H(X^n \mid Y^n) - H(X^n \mid J_1, Y^n) \\ &\ge nH(X \mid Y) - H(X^n, Y^n \mid J_1, J_2) \ge nH(X \mid Y) - n\varepsilon_n \end{aligned}" />
                <p><InlineMath math="R_2" /> も同様である。</p>
                <p className="mt-2"><b>順</b>：3 つの不等式が、すべて等号なしで成り立つ組 <InlineMath math="(R_1, R_2)" /> を考え、<InlineMath math="\varepsilon > 0" /> を小さくとる。<InlineMath math="X^n" /> の各系列 <InlineMath math="x^n" /> を、<InlineMath math="\{1, \ldots, 2^{nR_1}\}" /> の中から、一様かつ独立に選んだ<b>箱</b>（ビン）の番号 <InlineMath math="b_1(x^n)" /> に入れる。<InlineMath math="Y^n" /> も同様に、<InlineMath math="\{1, \ldots, 2^{nR_2}\}" /> の箱 <InlineMath math="b_2(y^n)" /> に入れる。符号語は、箱の番号である。復号器は、<InlineMath math="b_1(x^n) = j_1" />、<InlineMath math="b_2(y^n) = j_2" /> となる、結合典型な組（Definition 3.3-1）<InlineMath math="(x^n, y^n)" /> がちょうど 1 つあればそれを答え、そうでなければ誤りとする。</p>
                <p className="mt-2">準備として、<InlineMath math="y^n" /> を 1 つ固定したとき、<InlineMath math="(x^n, y^n)" /> が結合典型になる <InlineMath math="x^n" /> の個数を数える。そのような組では <InlineMath math="p(x^n, y^n) \ge 2^{-n(H(X, Y) + \varepsilon)}" /> で、和は <InlineMath math="\displaystyle \sum_{x^n} p(x^n, y^n) = p(y^n) \le 2^{-n(H(Y) - \varepsilon)}" /> なので、個数は次で押さえられる。</p>
                <BlockMath math="\begin{aligned} \#\{x^n : (x^n, y^n) \in A_\varepsilon^{(n)}\} \\ &\le \frac{2^{-n(H(Y) - \varepsilon)}}{2^{-n(H(X, Y) + \varepsilon)}} \\ &= 2^{n(H(X \mid Y) + 2\varepsilon)} \end{aligned}" />
                <p>真の組を <InlineMath math="(X^n, Y^n)" /> として、誤りが起こる場合を、4 つに分ける。</p>
                <p>(i) <InlineMath math="(X^n, Y^n) \notin A_\varepsilon^{(n)}" />：Theorem 3.3-1 (1) より、確率は 0 に収束する。</p>
                <p>(ii) <InlineMath math="\tilde{x}^n \ne X^n" /> で、<InlineMath math="b_1(\tilde{x}^n) = b_1(X^n)" /> かつ <InlineMath math="(\tilde{x}^n, Y^n) \in A" />：候補は <InlineMath math="2^{n(H(X \mid Y) + 2\varepsilon)}" /> 個以下で、各候補が <InlineMath math="X^n" /> と同じ箱に入る確率は <InlineMath math="2^{-nR_1}" /> なので、確率は <InlineMath math="2^{n(H(X \mid Y) + 2\varepsilon - R_1)}" /> 以下である。</p>
                <p>(iii) 同様に、<InlineMath math="Y^n" /> だけが誤る場合の確率は <InlineMath math="2^{n(H(Y \mid X) + 2\varepsilon - R_2)}" /> 以下である。</p>
                <p>(iv) <InlineMath math="\tilde{x}^n \ne X^n" /> かつ <InlineMath math="\tilde{y}^n \ne Y^n" /> で、両方の箱が一致し、<InlineMath math="(\tilde{x}^n, \tilde{y}^n) \in A" />：候補は <InlineMath math="|A| \le 2^{n(H(X, Y) + \varepsilon)}" /> 個以下で、各候補の箱が両方一致する確率は <InlineMath math="2^{-n(R_1 + R_2)}" /> なので、確率は <InlineMath math="2^{n(H(X, Y) + \varepsilon - R_1 - R_2)}" /> 以下である。</p>
                <p className="mt-2">仮定の 3 つの不等式が厳密に成り立つので、<InlineMath math="\varepsilon" /> を十分小さくとれば、(ii)〜(iv) の指数は負になり、<InlineMath math="n \to \infty" /> で 0 に収束する。したがって、箱分けの選び方について平均した誤り確率が 0 に収束し、誤り確率が 2 倍以下の箱分けが少なくとも 1 つ存在する。厳密な不等号が成り立つ組が、領域の内部を埋めるので、境界も含めた領域が達成可能である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">スレピアン＝ウルフの定理の角の点を、簡単な符号の例で見ます。</p>

            <ContentBox type="example" title="Example 5.2-2 (角の点と簡単な符号)">
                <p>Example 5.2-1 の情報源では、<InlineMath math="H(X \mid Y) = H(Y \mid X) = h(0.1) \approx 0.469" />、<InlineMath math="H(X, Y) \approx 1.469" /> で、達成可能領域は <InlineMath math="R_1 \ge 0.469" />、<InlineMath math="R_2 \ge 0.469" />、<InlineMath math="R_1 + R_2 \ge 1.469" /> である。角の点は <InlineMath math="(R_1, R_2) = (1,\, 0.469)" /> と <InlineMath math="(0.469,\, 1)" /> で、一方は <InlineMath math="X" /> をそのまま、もう一方は、<InlineMath math="X" /> との違いだけの情報量（0.469 ビット）に圧縮して送る。</p>
                <p className="mt-2">この角の点に近づく簡単な符号を、長さ <InlineMath math="n = 3" /> で作る。<InlineMath math="X^3" /> は 3 ビットそのまま送る（<InlineMath math="R_1 = 1" />）。<InlineMath math="Y^3" /> は、繰り返し符号 <InlineMath math="\{000, 111\}" /> の検査（隣り合うビットの排他的論理和）<InlineMath math="s(y) = (y_1 \oplus y_2,\, y_2 \oplus y_3)" /> の 2 ビットだけを送る（<InlineMath math="R_2 = 2/3 \approx 0.667" />）。復号器は、<InlineMath math="s(Y^3) \oplus s(X^3) = s(N^3)" /> を計算し、これが、<InlineMath math="N^3" /> の重みが 0 または 1 のとき一意に <InlineMath math="N^3" /> を指す（<InlineMath math="s(000) = 00,\ s(100) = 10,\ s(010) = 11,\ s(001) = 01" />）ことから、<InlineMath math="Y^3 = X^3 \oplus N^3" /> を復元する。誤るのは <InlineMath math="N^3" /> の重みが 2 以上のときで、確率は <InlineMath math="3 \cdot 0.1^2 \cdot 0.9 + 0.1^3 = 0.028" /> である。長さを大きくして、符号を工夫すると、<InlineMath math="R_2" /> が 0.469 まで近づく。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>Example 5.2-2 の達成可能領域（灰色）。2 つの角の点 <InlineMath math="(1, 0.469)" />、<InlineMath math="(0.469, 1)" /> を結ぶ線分上の点で、合計の率が 1.469 になる。点 <InlineMath math="(1, 1)" /> は、相関を使わずに別々に圧縮した場合である。</>}>
                <Fig5_2_1 />
            </Figure>

            <ContentBox type="remark" title="補助情報つきの圧縮と分散ビデオ符号化">
                <p>Theorem 5.2-1 の角の点 <InlineMath math="(H(X \mid Y),\, H(Y))" /> は、<InlineMath math="Y" /> を受け手がすでに知っているとき、符号器 1 が、<InlineMath math="Y" /> を知らなくても、<InlineMath math="X" /> を <InlineMath math="H(X \mid Y)" /> ビットまで圧縮できることを意味します。このように、受け手だけが知っている情報（<b>補助情報</b>）を使う圧縮を、<b>復号器補助情報つきの圧縮</b>といいます。誤りを少し許す場合に拡張したものが、ワイナー＝ジヴ（Wyner–Ziv）の理論です。これを使った<b>分散ビデオ符号化</b>では、動画の各フレームを、前のフレームを補助情報として、符号器が前のフレームを参照せずに符号化します。符号器の計算量を小さくして、計算の負担を復号器に移すことができます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、相関のある 2 つの情報源を、別々に符号化しても、まとめて符号化するのと同じ合計の率に達することを示しました。次の節では、1 人の送り手が 2 人の受け手に送る放送通信路と、2 組の送受信者が混信する干渉通信路を調べます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分散圧縮では、各符号器は自分の系列だけを見るが、復号器は両方の符号語を使って復号する（Definition 5.2-1）。</li>
                    <li>達成可能領域は <InlineMath math="R_1 \ge H(X \mid Y)" />、<InlineMath math="R_2 \ge H(Y \mid X)" />、<InlineMath math="R_1 + R_2 \ge H(X, Y)" />。順はランダムビンニング、逆はファノの不等式（Theorem 5.2-1）。</li>
                    <li><InlineMath math="Y = X \oplus N" />（<InlineMath math="N \sim \mathrm{Bernoulli}(0.1)" />）では、合計を 2 ビットから 1.469 ビットに減らせる（Example 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
