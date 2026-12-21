import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function DiscreteMemorylessChannel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 2 章では、情報源の出力を、できるだけ短い 0 と 1 の列に直す方法を調べました。この章では、反対向きの問題を扱います。電話線や無線、記憶媒体のように、送った記号がときどき別の記号に変わってしまう<b>通信路</b>（channel）を通して、メッセージを正しく伝えるには、どれだけの速さで送ればよいか、という問題です。</p>

            <p className="leading-relaxed">この節では、その舞台となる、確率的な通信路と符号の定義を与えます。まず、入力に対して出力が確率的に決まる離散無記憶通信路を定め、最も簡単な 2 つの例を調べます。次に、メッセージを符号語に直して送る通信路符号と、その誤り確率を定め、反復符号を例にして、速さ（率）と誤り確率のあいだに、トレードオフがあることを見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">通信路の定義と例</h2>

            <p className="leading-relaxed">通信路は、入力を 1 つ受け取って、出力を 1 つ返す装置です。ただし、出力は入力だけで決まるのではなく、雑音のために確率的にばらつきます。そのばらつき方を表すのが、遷移確率（せんいかくりつ）です。また、1 回ごとの雑音が、過去の入力や出力によらないとき、通信路は記憶をもたない、といいます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (離散無記憶通信路)">
                <p>有限集合 <InlineMath math="\mathcal{X}" />（入力の集合）、有限集合 <InlineMath math="\mathcal{Y}" />（出力の集合）と、各 <InlineMath math="x \in \mathcal{X}" /> に対する <InlineMath math="\mathcal{Y}" /> 上の確率質量関数 <InlineMath math="p(y \mid x)" /> の組を、<b>離散無記憶通信路</b>（discrete memoryless channel、<b>DMC</b>）といい、<InlineMath math="p(y \mid x)" /> を<b>遷移確率</b>（transition probability）という。</p>
                <p className="mt-2">この通信路を <InlineMath math="n" /> 回使うとき、入力の列 <InlineMath math="x^n = (x_1, \ldots, x_n)" /> に対する出力の列 <InlineMath math="y^n" /> の確率は、次の積で与えられる。</p>
                <BlockMath math="p(y^n \mid x^n) = \prod_{i=1}^{n} p(y_i \mid x_i)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (2 元対称通信路、2 元消失通信路、雑音のあるタイプライター)">
                <p>(1) <b>2 元対称通信路</b>（binary symmetric channel、<b>BSC</b>）<InlineMath math="\mathrm{BSC}(p)" />：<InlineMath math="\mathcal{X} = \mathcal{Y} = \{0, 1\}" /> で、各ビットが確率 <InlineMath math="p" /> で反転する。</p>
                <BlockMath math="p(y \mid x) = \begin{cases} 1 - p & (y = x) \\ p & (y \ne x) \end{cases}" />
                <p>(2) <b>2 元消失通信路</b>（binary erasure channel、<b>BEC</b>）<InlineMath math="\mathrm{BEC}(\alpha)" />：<InlineMath math="\mathcal{X} = \{0, 1\}" />、<InlineMath math="\mathcal{Y} = \{0, \mathrm{e}, 1\}" /> で、各ビットが確率 <InlineMath math="\alpha" /> で消失記号 <InlineMath math="\mathrm{e}" /> になり、確率 <InlineMath math="1 - \alpha" /> で正しく届く。反転することはない。</p>
                <p className="mt-2">(3) <b>雑音のあるタイプライター</b>：入力も出力も 26 文字で、入力 <InlineMath math="x" /> に対し、出力は確率 <InlineMath math="1/2" /> で <InlineMath math="x" /> 自身、確率 <InlineMath math="1/2" /> で、アルファベット順で <InlineMath math="x" /> の次の文字（Z の次は A）になる。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>Example 3.1-1 の <InlineMath math="\mathrm{BSC}(p)" /> と <InlineMath math="\mathrm{BEC}(\alpha)" /> の遷移図。矢印に遷移確率を添えた。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">BSC と BEC は、どちらも 2 値の入力をもち、雑音が対称的ですが、性質は大きく違います。BEC は、どのビットが壊れたかを受け手が知っているのに対し、BSC は、どのビットが反転したかを受け手が知りません。この違いが、次の節で、容量の大きさの違いとして現れます。</p>

            <p className="leading-relaxed">通信路を縦に 2 つつなぐと、全体も 1 つの通信路になります。1 つ目の出力を、そのまま 2 つ目の入力とする接続を、<b>縦続接続</b>（じゅうぞくせつぞく、cascade）といいます。BSC どうしを縦続接続すると、また BSC になります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (BSC の縦続接続)">
                <p><InlineMath math="\mathrm{BSC}(p)" /> の出力を、そのまま <InlineMath math="\mathrm{BSC}(q)" /> に入力して得られる通信路は、誤り率が次の値の BSC である。</p>
                <BlockMath math="p * q = p(1 - q) + (1 - p)q" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>入力を <InlineMath math="X" />、1 つ目の出力を <InlineMath math="Y" />、2 つ目の出力を <InlineMath math="Z" /> とする。<InlineMath math="N_1, N_2" /> を、互いに独立で、それぞれ確率 <InlineMath math="p, q" /> で 1 になる 2 値の確率変数とすると、<InlineMath math="Y = X \oplus N_1" />、<InlineMath math="Z = Y \oplus N_2 = X \oplus (N_1 \oplus N_2)" /> と書ける。ここで <InlineMath math="\oplus" /> は 2 を法とする和（排他的論理和）である。</p>
                <p className="mt-2"><InlineMath math="N_1 \oplus N_2 = 1" /> となるのは、<InlineMath math="N_1, N_2" /> の一方だけが 1 のときなので、その確率は <InlineMath math="p(1 - q) + (1 - p)q" /> である。また、<InlineMath math="N_1 \oplus N_2" /> は <InlineMath math="X" /> と独立である。したがって、<InlineMath math="Z" /> は、<InlineMath math="X" /> の各ビットを確率 <InlineMath math="p * q" /> で反転したものであり、<InlineMath math="\mathrm{BSC}(p * q)" /> の出力である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">縦続接続の誤り率を、例で計算します。</p>

            <ContentBox type="example" title="Example 3.1-2 (誤り率 0.1 の BSC を 2 回通す)">
                <p><InlineMath math="p = q = 0.1" /> とすると、次のとおり、誤り率は 0.18 になる。</p>
                <BlockMath math="p * q = 0.1 \times 0.9 + 0.9 \times 0.1 = 0.18" />
                <p>2 回通すと、誤り率はほぼ 2 倍に増える。このとき <InlineMath math="X \to Y \to Z" /> はマルコフ連鎖で、Theorem 1.3-2 のとおり、<InlineMath math="I(X; Z) \le I(X; Y)" /> である。入力が一様なとき、<InlineMath math="I(X; Y) \approx 0.531" /> ビット、<InlineMath math="I(X; Z) = 1 - h(0.18) \approx 0.320" /> ビットで、Figure 1.3-1 の値と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">通信路符号と誤り確率</h2>

            <p className="leading-relaxed">雑音のある通信路で、メッセージを確実に伝えるには、送る列に冗長性をもたせる必要があります。メッセージを、通信路の入力の列（符号語）に写す規則を<b>符号化</b>、受け取った出力の列から、メッセージを推定する規則を<b>復号</b>といいます。この 2 つの組が、通信路符号です。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (通信路符号)">
                <p>通信路 <InlineMath math="(\mathcal{X}, p(y \mid x), \mathcal{Y})" /> の <InlineMath math="(M, n)" /> <b>符号</b>とは、次の 2 つの組をいう。</p>
                <p>(1) <b>符号化</b>：メッセージの集合 <InlineMath math="\{1, \ldots, M\}" /> から <InlineMath math="\mathcal{X}^n" /> への写像 <InlineMath math="w \mapsto x^n(w)" />。像 <InlineMath math="x^n(w)" /> を<b>符号語</b>という。</p>
                <p>(2) <b>復号</b>：<InlineMath math="\mathcal{Y}^n" /> から <InlineMath math="\{1, \ldots, M\}" /> への写像 <InlineMath math="g" />。</p>
                <p className="mt-2">符号の<b>率</b>（rate）を <InlineMath math="R = (\log M)/n" /> ビット／使用と定める。メッセージ <InlineMath math="w" /> を送ったときの誤り確率、最大誤り確率、平均誤り確率を、次で定める。</p>
                <BlockMath math="\begin{aligned} \lambda_w &= P\bigl(g(Y^n) \ne w \mid X^n = x^n(w)\bigr) \\ \lambda^{(n)} &= \max_{w} \lambda_w \\ P_e^{(n)} &= \frac{1}{M} \sum_{w=1}^{M} \lambda_w \end{aligned}" />
                <p>率 <InlineMath math="R" /> が<b>達成可能</b>であるとは、<InlineMath math="\lceil 2^{nR} \rceil" /> 個のメッセージをもつ <InlineMath math="(\lceil 2^{nR} \rceil, n)" /> 符号の列で、<InlineMath math="\lambda^{(n)} \to 0" /> となるものが存在することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (反復符号)">
                <p><InlineMath math="\mathrm{BSC}(0.1)" /> で、<InlineMath math="M = 2" />、<InlineMath math="n = 3" /> の符号を考える。メッセージ 1、2 に、符号語 <InlineMath math="000" />、<InlineMath math="111" /> を割り当て、復号は受信語の多数決とする（<b>反復符号</b>、repetition code）。率は <InlineMath math="R = (\log 2)/3 = 1/3" /> である。</p>
                <p className="mt-2">誤るのは、3 ビット中 2 ビット以上が反転するときなので、誤り確率は、どちらのメッセージでも次になる。</p>
                <BlockMath math="\lambda_w = 3 \times 0.1^2 \times 0.9 + 0.1^3 = 0.027 + 0.001 = 0.028" />
                <p>反転を許す通信路の誤り率 0.1 が、率を <InlineMath math="1/3" /> に下げることで、約 0.028 に減った。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 3.1-3 の多数決は、受信語に最も近い符号語を選ぶ、という規則です。次の命題は、メッセージが一様に選ばれるとき、これが平均誤り確率を最小にする復号であることを示します。「尤度（ゆうど）」は、観測された結果が起こる確率のことで、ここでは <InlineMath math="p(y^n \mid x^n(w))" /> を指します。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (最大事後確率復号)">
                <p>メッセージ <InlineMath math="W" /> が <InlineMath math="\{1, \ldots, M\}" /> 上で一様に選ばれるとき、平均誤り確率 <InlineMath math="P_e^{(n)}" /> を最小にする復号は、尤度を最大にするメッセージを選ぶ規則である。</p>
                <BlockMath math="g(y^n) = \operatorname*{arg\,max}_{w} \, p\bigl(y^n \mid x^n(w)\bigr)" />
                <p>特に <InlineMath math="\mathrm{BSC}(p)" />（<InlineMath math="p < 1/2" />）では、受信語に最もハミング距離の近い符号語を選ぶ規則になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正しく復号できる確率は、受信語 <InlineMath math="y^n" /> ごとに分けて、次のように書ける。</p>
                <BlockMath math="1 - P_e^{(n)} = \sum_{y^n} \frac{1}{M}\, p\bigl(y^n \mid x^n(g(y^n))\bigr)" />
                <p>各 <InlineMath math="y^n" /> について、<InlineMath math="g(y^n)" /> は自由に選べるので、<InlineMath math="p(y^n \mid x^n(w))" /> を最大にする <InlineMath math="w" /> を選ぶとき、和の各項が最大になる。よって、正しく復号できる確率が最大、すなわち誤り確率が最小になる。</p>
                <p className="mt-2"><InlineMath math="\mathrm{BSC}(p)" /> では、<InlineMath math="y^n" /> と <InlineMath math="x^n(w)" /> が <InlineMath math="d" /> 個所で異なるとき、<InlineMath math="p(y^n \mid x^n(w)) = (1 - p)^{n - d} p^{d} = (1 - p)^n \bigl( p/(1 - p) \bigr)^d" /> である。<InlineMath math="p < 1/2" /> なら <InlineMath math="p/(1 - p) < 1" /> なので、これは <InlineMath math="d" /> について減少する。したがって、尤度の最大化は、ハミング距離 <InlineMath math="d" /> の最小化と同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">最大事後確率復号を、反復符号の例で見ます。</p>

            <ContentBox type="example" title="Example 3.1-4 (長さ 5 の反復符号の復号)">
                <p><InlineMath math="\mathrm{BSC}(0.1)" /> で、符号語 <InlineMath math="00000" />、<InlineMath math="11111" /> の反復符号（<InlineMath math="n = 5" />）を使い、受信語 <InlineMath math="00110" /> を得たとする。ハミング距離は、<InlineMath math="00000" /> まで 2、<InlineMath math="11111" /> まで 3 である。Proposition 3.1-2 により、距離が小さい <InlineMath math="00000" /> に対応するメッセージと判定する。</p>
                <p className="mt-2">この符号が誤るのは、5 ビット中 3 ビット以上が反転するときなので、誤り確率は次になる。</p>
                <BlockMath math="\lambda_w = 10 \cdot 0.1^3 \cdot 0.9^2 + 5 \cdot 0.1^4 \cdot 0.9 + 0.1^5 \approx 0.0086" />
                <p>率 <InlineMath math="1/5" /> で、誤り確率は約 0.0086 まで下がる。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 3.1-3 と Example 3.1-4 から、反復符号は、<InlineMath math="n" /> を増やすと誤り確率を 0 に近づけられるが、そのたびに率が <InlineMath math="1/n" /> に落ちることがわかります。率を正の値に保ったまま、誤り確率を 0 にできるかどうかが、通信路符号化定理の問いです。</p>

            <ContentBox type="remark" title="平均誤り確率と最大誤り確率">
                <p>Definition 3.1-2 の 2 つの誤り確率には、<InlineMath math="P_e^{(n)} \le \lambda^{(n)}" /> という関係があります。達成可能な率の定義には、強い方の最大誤り確率を使いました。一方、ランダムな符号の解析（§3.3）では、平均誤り確率の方が計算しやすくなります。両者の橋渡しをするのが、Lemma 3.3-1 です。平均誤り確率が小さい符号から、符号語の半分を捨てれば、最大誤り確率も小さい符号が得られ、そのとき率は <InlineMath math="1/n" /> しか減りません。したがって、達成可能な率は、どちらの誤り確率で定めても変わりません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、離散無記憶通信路と、通信路符号の定義を与えました。反復符号の例では、誤り確率を下げるには率を下げる必要があるように見えますが、これが本質的な制約ではないことが、この章の主題になります。次の節では、率の上限となる通信路容量を、相互情報量を使って定めます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>離散無記憶通信路は、遷移確率 <InlineMath math="p(y \mid x)" /> で定まり、<InlineMath math="n" /> 回の使用では確率が積になる（Definition 3.1-1）。</li>
                    <li>BSC を縦続接続すると、誤り率 <InlineMath math="p * q" /> の BSC になる（Proposition 3.1-1）。</li>
                    <li>通信路符号は符号化と復号の組で、率は <InlineMath math="(\log M)/n" />。メッセージが一様なら、誤り確率を最小にする復号は尤度最大の規則である（Definition 3.1-2、Proposition 3.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
