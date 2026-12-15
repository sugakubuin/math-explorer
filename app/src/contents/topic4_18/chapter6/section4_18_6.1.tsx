import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41820 } from '../figures/Figures';

export default function LimitOfMaxima() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">堤防の高さを決めるときに重要なのは、水位の平均ではなく、何十年に一度の最大の水位です。保険会社にとっては最大の損害額が、部品の強度では最も弱い箇所が問題になります。このように、平均ではなく極端な値の振る舞いを調べる分野が極値理論です。</p>

            <p className="leading-relaxed">和については、中心化して適当な定数で割ると正規分布や安定分布が現れました。最大値についても、同じように正規化すると、意味のある極限が現れるでしょうか。この節では問題を定式化し、極限が正規化の選び方にほとんどよらないことを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大値の分布</h2>

            <p className="leading-relaxed"><InlineMath math="X_1, X_2, \ldots" /> を分布関数 <InlineMath math="F" /> の独立同分布列とし、<InlineMath math="M_n = \max(X_1, \ldots, X_n)" /> とします。独立性から、最大値の分布関数はすぐに書けます。</p>

            <BlockMath math="P(M_n \leq x) = F(x)^n" />

            <p className="leading-relaxed"><InlineMath math="x_F = \sup \{ x : F(x) < 1 \}" /> を分布の右端点といいます。<InlineMath math="x < x_F" /> では <InlineMath math="F(x)^n \to 0" /> なので、<InlineMath math="M_n" /> は <InlineMath math="x_F" /> に収束します。意味のある極限を得るには、位置と尺度を調整する必要があります。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (正規化した最大値の極限)">
                <p>定数 <InlineMath math="a_n > 0" />、<InlineMath math="b_n" /> と、1点に集中しない分布関数 <InlineMath math="G" /> があって、<InlineMath math="G" /> のすべての連続点 <InlineMath math="x" /> で次が成り立つとき、<InlineMath math="F" /> は <InlineMath math="G" /> の<b>最大値吸引域</b>（max-domain of attraction）に属するといい、<InlineMath math="F \in D(G)" /> と書く。</p>
                <BlockMath math="\lim_{n \to \infty} F(a_n x + b_n)^n = G(x)" />
                <p className="mt-2">このとき <InlineMath math="G" /> を<b>極値分布</b>（extreme value distribution）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (指数分布と一様分布)">
                <p><InlineMath math="F(x) = 1 - e^{-x}" /> では <InlineMath math="F(x + \log n)^n = (1 - e^{-x}/n)^n \to \exp(-e^{-x})" /> である。<InlineMath math="[0,1]" /> の一様分布では、<InlineMath math="x \leq 0" /> で <InlineMath math="F(1 + x/n)^n = (1 + x/n)^n \to e^x" /> である。位置と尺度の選び方が、分布によって異なる。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>指数分布の最大値の分布は右に移動し、ずらすと1つの極限の形に重なる。</>}>
                <Fig41820 />
            </Figure>

            <p className="leading-relaxed">極限を調べるには、<InlineMath math="n" /> 乗を裾の確率の条件に言い換えるのが便利です。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (裾の確率による判定)">
                <p><InlineMath math="0 \leq \tau \leq \infty" /> と実数列 <InlineMath math="u_n" /> について、次の2つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="n (1 - F(u_n)) \to \tau" />。</p>
                <p className="mt-2">(2) <InlineMath math="F(u_n)^n \to e^{-\tau}" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p_n = 1 - F(u_n)" /> とする。どちらの条件で <InlineMath math="\tau < \infty" /> の場合も <InlineMath math="p_n \to 0" /> である。このとき <InlineMath math="-n \log(1 - p_n) = n p_n (1 + o(1))" /> だから、同値である。<InlineMath math="\tau = \infty" /> の場合は、<InlineMath math="(1 - p_n)^n \leq e^{-n p_n}" /> と、<InlineMath math="n p_n" /> が有界な部分列では <InlineMath math="(1-p_n)^n" /> が <InlineMath math="0" /> に収束しないことから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">判定の定理は、極限が存在しないことを示すのにも使えます。</p>

            <ContentBox type="example" title="Example 6.1-2 (幾何分布には極限がない)">
                <p><InlineMath math="k = 0, 1, 2, \ldots" /> で <InlineMath math="P(X > k) = 2^{-k}" /> とする。<InlineMath math="n (1 - F(u_n))" /> が <InlineMath math="\tau \in (0, \infty)" /> に収束するには、整数 <InlineMath math="k_n" /> で <InlineMath math="\log_2 n - k_n \to \log_2 \tau" /> とならなければならない。<InlineMath math="\log_2 n" /> の小数部分は収束しないので不可能である。よって <InlineMath math="G" /> が <InlineMath math="(0,1)" /> の値をとる極限は作れない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">型収束定理</h2>

            <p className="leading-relaxed">正規化定数の選び方には自由度があります。定数を取り替えると、極限はどう変わるでしょうか。次の定理は、位置と尺度の違いしか生じないことを述べます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (型収束定理)">
                <p>分布関数 <InlineMath math="F_n" /> について、<InlineMath math="G" />、<InlineMath math="H" /> は1点に集中しない分布関数とする。<InlineMath math="F_n(a_n x + b_n) \to G(x)" />、<InlineMath math="F_n(\alpha_n x + \beta_n) \to H(x)" /> が連続点で成り立つならば、定数 <InlineMath math="A > 0" />、<InlineMath math="B" /> があって次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\frac{\alpha_n}{a_n} \to A, \qquad \frac{\beta_n - b_n}{a_n} \to B, \\ &H(x) = G(Ax + B) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_n" /> を分布関数 <InlineMath math="F_n(a_n x + b_n)" /> の変数とし、<InlineMath math="A_n = \alpha_n/a_n" />、<InlineMath math="B_n = (\beta_n - b_n)/a_n" /> とする。<InlineMath math="Y_n \xrightarrow{d} Y" />、<InlineMath math="W_n = (Y_n - B_n)/A_n \xrightarrow{d} W" /> である。独立な複製の差をとると <InlineMath math="Y_n - Y_n' = A_n (W_n - W_n')" /> となる。</p>
                <p className="mt-2">左辺は緊密で、<InlineMath math="W - W'" /> は <InlineMath math="0" /> に集中しないので、<InlineMath math="A_n" /> は有界である。役割を入れ替えると <InlineMath math="A_n" /> は <InlineMath math="0" /> から離れている。さらに <InlineMath math="B_n = Y_n - A_n W_n" /> より <InlineMath math="B_n" /> も有界である。</p>
                <p className="mt-2">部分列の極限を <InlineMath math="A" />、<InlineMath math="B" /> とすると、スルツキーの定理より <InlineMath math="W" /> は <InlineMath math="(Y - B)/A" /> と同じ分布をもつ。極限が一通りであることを示す。<InlineMath math="(Y-B)/A" /> と <InlineMath math="(Y-B')/A'" /> が同分布とし、<InlineMath math="c = A/A' \neq 1" />（<InlineMath math="c < 1" /> とする）ならば、<InlineMath math="\eta = -\log |\varphi_Y|^2" /> について <InlineMath math="\eta(ct) = \eta(t)" /> となる。反復すると <InlineMath math="\eta = 0" /> で、<InlineMath math="Y" /> は1点に集中し矛盾する。よって <InlineMath math="A = A'" /> で、定数だけずらして同分布なので <InlineMath math="B = B'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">型収束定理の主張を、具体的な正規化で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-3 (正規化の取り替え)">
                <p>指数分布で <InlineMath math="b_n = \log n" /> の代わりに <InlineMath math="\beta_n = \log(2n)" /> を使うと、<InlineMath math="B = \log 2" /> で、極限は <InlineMath math="\exp(-e^{-(x + \log 2)})" /> になる。これは元の極限を平行移動したものである。</p>
            </ContentBox>

            <p className="leading-relaxed">定理から生まれる分類の言葉を導入します。</p>

            <ContentBox type="remark" title="型という考え方">
                <p>2つの分布関数が <InlineMath math="H(x) = G(Ax + B)" /> の関係にあるとき、同じ型であるといいます。型収束定理により、最大値の極限の型は分布 <InlineMath math="F" /> だけで決まります。したがって、次に問うべきことは、どのような型が現れ得るかです。驚くことに、答えは3種類しかありません。</p>
            </ContentBox>

            <p className="leading-relaxed">最大値の理論は、和の理論と同じ順序で進みます。まず正規化を考え、次に極限が満たすべき性質を調べ、最後にどの分布がその極限に引き寄せられるかを調べます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最大値の分布関数は <InlineMath math="F^n" /> である。</li>
                    <li>正規化した極限は、裾の確率 <InlineMath math="n(1 - F(a_n x + b_n))" /> の極限で調べられる。</li>
                    <li>極限の型は、正規化定数の選び方によらない。</li>
                    <li>離散分布では、極限が存在しないことがある。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">次の節では、型収束定理を使って極限が満たす関数方程式を導き、すべての型を決定します。</p>
        </section>
    );
}
