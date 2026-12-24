import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BochnerFormulaRigidity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">閉じたリーマン多様体の間の調和写像を、曲率の符号から調べる方法として、ボホナーの手法があります。前に、1 次微分形式 <InlineMath math="du" /> に対するヴァイツェンベック公式から、リヒネロヴィッツの不等式を導きました（Theorem 2.4-2）。同じ考え方を、写像 <InlineMath math="f: M \to N" /> の微分 <InlineMath math="df" /> に適用すると、エネルギー密度 <InlineMath math="e(f) = \frac12|df|^2" /> のラプラシアンが、定義域 <InlineMath math="M" /> のリッチ曲率と、目標 <InlineMath math="N" /> の断面曲率で書ける、ボホナーの公式（イールズ＝サンプソンの公式）が得られます。</p>

            <p className="leading-relaxed">この節では、まずこの公式を証明します。次に、<InlineMath math="M" /> のリッチ曲率が非負で、<InlineMath math="N" /> の断面曲率が非正のとき、調和写像が全測地的になることを導き、特別な場合として、調和関数に対する結果や、トーラスから双曲曲面への写像の分類を述べます。以下、<InlineMath math="M" /> は閉じた <InlineMath math="m" /> 次元リーマン多様体、<InlineMath math="N" /> は <InlineMath math="n" /> 次元リーマン多様体、<InlineMath math="R" /> の符号は <InlineMath math="R(X, Y)Z = \nabla_X\nabla_YZ - \nabla_Y\nabla_XZ - \nabla_{[X, Y]}Z" />、リッチテンソルは <InlineMath math="\displaystyle \mathrm{Ric}(Y, Z) = \sum_ig(R(e_i, Y)Z, e_i)" /> で、<InlineMath math="K" /> は断面曲率です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボホナーの公式</h2>

            <p className="leading-relaxed"><InlineMath math="e(f)" /> のラプラシアンを計算します。公式の右辺には、<InlineMath math="|\nabla df|^2 \ge 0" /> のほかに、<InlineMath math="M" /> のリッチ曲率の項、<InlineMath math="N" /> の曲率の項、テンション場の項が現れます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (ボホナーの公式)">
                <p><InlineMath math="f: M \to N" /> に対し、<InlineMath math="e(f)" /> のラプラシアンは、<InlineMath math="M" /> の正規直交基底 <InlineMath math="\{e_a\}" /> について、次を満たす。</p>
                <BlockMath math="\begin{aligned}\Delta e(f) = &|\nabla df|^2 + \sum_a\bigl\langle\nabla^f_{e_a}\tau(f), df(e_a)\bigr\rangle \\ &+ \sum_a\bigl\langle df\bigl(\mathrm{Ric}^M(e_a)\bigr), df(e_a)\bigr\rangle \\ &- \sum_{a, b}\bigl\langle R^N\bigl(df(e_a), df(e_b)\bigr)df(e_b), df(e_a)\bigr\rangle\end{aligned}" />
                <p>ここで、<InlineMath math="\mathrm{Ric}^M(e_a)" /> は <InlineMath math="\langle\mathrm{Ric}^M(e_a), e_b\rangle = \mathrm{Ric}^M(e_a, e_b)" /> で定まるベクトルである。最後の項は、<InlineMath math="\displaystyle \sum_{a, b}K^N\bigl(df(e_a), df(e_b)\bigr)\,|df(e_a) \wedge df(e_b)|^2" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="x" /> で、<InlineMath math="\nabla^Me_a = 0" /> となるフレームをとる。このとき、<InlineMath math="\nabla^f_{e_a}(df(e_b)) = (\nabla df)(e_a, e_b)" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\Delta e(f) &= \sum_{a, b}e_a\bigl(\langle(\nabla df)(e_a, e_b), df(e_b)\rangle\bigr) \\ &= |\nabla df|^2 + \sum_{a, b}\bigl\langle\nabla^f_{e_a}(\nabla df)(e_a, e_b), df(e_b)\bigr\rangle\end{aligned}" />
                <p>第二基本形式の対称性（Proposition 4.1-1）により、<InlineMath math="(\nabla_{e_a}\nabla df)(e_a, e_b) = (\nabla_{e_a}\nabla df)(e_b, e_a)" /> である。<InlineMath math="\nabla df" /> の共変微分の可換性（リッチの恒等式）から、<InlineMath math="(\nabla_{e_a}\nabla df)(e_b, e_a) - (\nabla_{e_b}\nabla df)(e_a, e_a) = R^{f^*TN}(e_a, e_b)\,df(e_a) - df\bigl(R^M(e_a, e_b)e_a\bigr)" /> である。ここで、<InlineMath math="R^{f^*TN}(X, Y)V = R^N(df(X), df(Y))V" /> である。<InlineMath math="a" /> について足すと、<InlineMath math="\displaystyle \sum_a(\nabla_{e_b}\nabla df)(e_a, e_a) = \nabla^f_{e_b}\tau(f)" /> で、<InlineMath math="\displaystyle \sum_aR^M(e_a, e_b)e_a = -\mathrm{Ric}^M(e_b)" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned}\sum_a(\nabla_{e_a}\nabla df)(e_a, e_b) = &\nabla^f_{e_b}\tau(f) + df\bigl(\mathrm{Ric}^M(e_b)\bigr) \\ &+ \sum_aR^N\bigl(df(e_a), df(e_b)\bigr)df(e_a)\end{aligned}" />
                <p>これを上の式に代入し、<InlineMath math="df(e_b)" /> との内積をとって <InlineMath math="b" /> について足すと、<InlineMath math="\langle R^N(X, Y)X, Y\rangle = -\langle R^N(X, Y)Y, X\rangle" /> から、主張を得る。最後の等式は、断面曲率の定義（4-7 微分幾何II の Definition 4.2-1）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の恒等写像で、公式の各項を確かめましょう。</p>

            <ContentBox type="example" title="Example 4.2-1 (球面の恒等写像)">
                <p><InlineMath math="M = N = S^n" />（単位球面）の恒等写像では、<InlineMath math="df = \mathrm{id}" />、<InlineMath math="e = n/2" />（定数）なので、左辺 <InlineMath math="\Delta e = 0" /> である。右辺の各項は、<InlineMath math="\nabla df = 0" />、<InlineMath math="\tau = 0" /> で、リッチ曲率の項は、<InlineMath math="\mathrm{Ric} = (n-1)g" /> より <InlineMath math="\displaystyle\sum_a\mathrm{Ric}(e_a, e_a) = n(n-1)" /> である。曲率の項は、<InlineMath math="a \ne b" /> のすべての対で <InlineMath math="K = 1" />、<InlineMath math="|e_a \wedge e_b|^2 = 1" /> なので、<InlineMath math="\displaystyle\sum_{a \ne b}1 = n(n-1)" /> で、右辺は <InlineMath math="0 + 0 + n(n-1) - n(n-1) = 0" /> となり、左辺と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">目標が実数 <InlineMath math="\mathbb{R}" /> のとき、公式は、関数のボホナーの公式になります。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (関数のボホナーの公式)">
                <p><InlineMath math="u \in C^\infty(M)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\Delta\Bigl(\frac{1}{2}|\nabla u|^2\Bigr) = |\mathrm{Hess}\,u|^2 + \langle\nabla u, \nabla\Delta u\rangle + \mathrm{Ric}(\nabla u, \nabla u)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N = \mathbb{R}" /> は平坦なので、曲率の項は <InlineMath math="0" /> で、<InlineMath math="\tau(u) = \Delta u" />、<InlineMath math="\nabla df = \mathrm{Hess}\,u" /> である。Theorem 4.2-1 で、<InlineMath math="\displaystyle \sum_a\langle\nabla_{e_a}\Delta u, e_au\rangle = \langle\nabla\Delta u, \nabla u\rangle" /> を使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単位球面 <InlineMath math="S^2" /> の高さ関数 <InlineMath math="z" /> で、公式の両辺を計算して比べます。</p>

            <ContentBox type="example" title={<span>Example 4.2-2 (<InlineMath math="S^2" /> の高さ関数)</span>}>
                <p><InlineMath math="S^2" /> の高さ関数 <InlineMath math="u = z" /> は、<InlineMath math="\Delta z = -2z" />、<InlineMath math="|\nabla z|^2 = 1 - z^2" />、<InlineMath math="\mathrm{Hess}\,z = -z\,g" /> である。左辺は、<InlineMath math="\Delta(z^2) = 2z\Delta z + 2|\nabla z|^2 = -4z^2 + 2(1 - z^2) = 2 - 6z^2" /> から、<InlineMath math="\Delta\bigl(\tfrac12(1 - z^2)\bigr) = -\tfrac12(2 - 6z^2) = 3z^2 - 1" /> である。右辺は、<InlineMath math="|\mathrm{Hess}\,z|^2 = 2z^2" />、<InlineMath math="\langle\nabla z, \nabla\Delta z\rangle = -2|\nabla z|^2 = -2(1 - z^2)" />、<InlineMath math="\mathrm{Ric}(\nabla z, \nabla z) = 1 - z^2" /> なので、<InlineMath math="2z^2 - 2(1 - z^2) + (1 - z^2) = 3z^2 - 1" /> で、左辺と一致する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">調和写像の剛性</h2>

            <p className="leading-relaxed">ボホナーの公式を、閉じた多様体 <InlineMath math="M" /> 上で積分すると、左辺は発散定理により <InlineMath math="0" /> になります。調和写像では、右辺のテンション場の項も <InlineMath math="0" /> なので、残りの項の和が <InlineMath math="0" /> になります。曲率の符号の条件から、各項が非負になるとき、すべて <InlineMath math="0" /> でなければなりません。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (イールズ＝サンプソンの剛性定理)">
                <p><InlineMath math="M" /> を閉じたリーマン多様体、<InlineMath math="N" /> を断面曲率が <InlineMath math="K^N \le 0" /> のリーマン多様体とし、<InlineMath math="M" /> のリッチ曲率が <InlineMath math="\mathrm{Ric}^M \ge 0" /> を満たすとする。<InlineMath math="f: M \to N" /> が調和写像ならば、次が成り立つ。</p>
                <p>(1) <InlineMath math="\nabla df = 0" />（<InlineMath math="f" /> は全測地的）で、<InlineMath math="e(f)" /> は定数である。</p>
                <p>(2) <InlineMath math="\mathrm{Ric}^M(\cdot, \cdot)" /> が、ある点で正定値なら、<InlineMath math="f" /> は定数写像である。</p>
                <p>(3) さらに <InlineMath math="K^N < 0" /> なら、<InlineMath math="f" /> の階数は、各点で高々 <InlineMath math="1" /> で、<InlineMath math="f" /> が定数でないとき、像は閉じた測地線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.2-1 を <InlineMath math="M" /> 上で積分する。<InlineMath math="\tau = 0" /> と、発散定理により <InlineMath math="\displaystyle\int_M\Delta e = 0" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned}0 = &\int_M|\nabla df|^2 + \int_M\sum_a\bigl\langle df\bigl(\mathrm{Ric}^M(e_a)\bigr), df(e_a)\bigr\rangle \\ &- \int_M\sum_{a, b}K^N|df(e_a) \wedge df(e_b)|^2\end{aligned}" />
                <p>ここで、2 つ目の被積分関数は、<InlineMath math="\displaystyle \sum_{a, b}\mathrm{Ric}^M(e_a, e_b)\langle df(e_a), df(e_b)\rangle" /> で、半正定値な <InlineMath math="\mathrm{Ric}^M" /> と、<InlineMath math="f^*h" />（半正定値）の内積なので、非負である。3 つ目は、<InlineMath math="K^N \le 0" /> より、<InlineMath math="-\sum K^N|\cdot|^2 \ge 0" /> である。3 つの項がすべて非負で、和が <InlineMath math="0" /> なので、各項が <InlineMath math="0" /> である。したがって、<InlineMath math="\nabla df = 0" /> で、<InlineMath math="e(f)" /> の勾配 <InlineMath math="\nabla e = \langle\nabla df, df\rangle = 0" /> から、<InlineMath math="e" /> は定数である。これが (1) である。</p>
                <p>(2) 2 つ目の項が <InlineMath math="0" /> で、被積分関数は非負なので、各点で <InlineMath math="\displaystyle\sum_a\bigl\langle df(\mathrm{Ric}^M(e_a)), df(e_a)\bigr\rangle = 0" /> である。ある点 <InlineMath math="p" /> で <InlineMath math="\mathrm{Ric}^M > 0" />（正定値）なら、半正定値な <InlineMath math="f^*h" /> との内積が <InlineMath math="0" /> なので <InlineMath math="f^*h = 0" />、つまり <InlineMath math="p" /> で <InlineMath math="df = 0" /> である。<InlineMath math="e" /> は定数なので、至る所で <InlineMath math="df = 0" /> で、<InlineMath math="f" /> は定数である。</p>
                <p>(3) 3 つ目の項が <InlineMath math="0" /> で、<InlineMath math="K^N < 0" /> なら、すべての <InlineMath math="a, b" /> で <InlineMath math="df(e_a) \wedge df(e_b) = 0" /> である。したがって、<InlineMath math="df" /> の像は、各点で高々 <InlineMath math="1" /> 次元で、<InlineMath math="\nabla df = 0" /> により、像は全測地的な曲線、つまり測地線である。<InlineMath math="M" /> はコンパクトで、像はコンパクトな測地線なので、閉じている。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">目標を平坦な円周に、定義域を平坦なトーラスにとると、等号の場合の例が得られます。</p>

            <ContentBox type="example" title="Example 4.2-3 (トーラスから円周への調和写像)">
                <p><InlineMath math="M = T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2" />（平坦）から <InlineMath math="N = S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> への写像 <InlineMath math="f(x, y) = mx + ny" />（<InlineMath math="m, n" /> は整数）を考える。<InlineMath math="K^N = 0" />、<InlineMath math="\mathrm{Ric}^M = 0" /> で、<InlineMath math="\nabla df = 0" />、<InlineMath math="\tau = 0" /> なので、<InlineMath math="f" /> は調和で、<InlineMath math="e = (m^2 + n^2)/2" /> は定数である。エネルギーは、<InlineMath math="E = \dfrac{m^2 + n^2}{2}\cdot4\pi^2 = 2\pi^2(m^2 + n^2)" /> で、たとえば <InlineMath math="(m, n) = (1, 2)" /> では <InlineMath math="10\pi^2 = 98.7" /> である。Theorem 4.2-2 は、<InlineMath math="K^N \le 0" />、<InlineMath math="\mathrm{Ric}^M \ge 0" /> の仮定を満たすので、すべての調和写像は、このように <InlineMath math="\nabla df = 0" /> をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">目標の曲率が負の場合は、写像が、閉じた測地線を通ることがわかります。</p>

            <ContentBox type="example" title="Example 4.2-4 (トーラスから双曲曲面への調和写像)">
                <p><InlineMath math="M = T^2" />（平坦、上と同じ）から、種数 <InlineMath math="2" /> の閉じた双曲曲面 <InlineMath math="\Sigma" />（<InlineMath math="K = -1" />）への調和写像 <InlineMath math="f" /> を考える。Theorem 4.2-2 (3) により、<InlineMath math="f" /> が定数でなければ、<InlineMath math="f" /> の像は、<InlineMath math="\Sigma" /> の閉じた測地線 <InlineMath math="\gamma" />（長さ <InlineMath math="\ell" />）で、<InlineMath math="f(x, y) = \gamma\bigl(\tfrac{\ell}{2\pi}(mx + ny)\bigr)" />（<InlineMath math="m, n" /> は整数）の形である。このとき、<InlineMath math="e = \tfrac12\bigl(\tfrac{\ell}{2\pi}\bigr)^2(m^2 + n^2)" /> は定数で、エネルギーは、<InlineMath math="E = \dfrac{\ell^2(m^2 + n^2)}{2}" /> である。たとえば、<InlineMath math="\ell = 3" />、<InlineMath math="(m, n) = (1, 2)" /> では、<InlineMath math="E = \dfrac{9 \cdot 5}{2} = 22.5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義域の曲率が正のときは、調和関数の場合と同様に、定数写像だけになります。</p>

            <ContentBox type="example" title="Example 4.2-5 (球面から平坦なトーラスへ)">
                <p><InlineMath math="M = S^2" />（<InlineMath math="\mathrm{Ric} = g > 0" />）から、平坦な <InlineMath math="N = T^2" /> への調和写像を考える。<InlineMath math="N" /> の座標関数 <InlineMath math="(f^1, f^2)" /> は、<InlineMath math="\Delta f^i = 0" /> を満たす <InlineMath math="S^2" /> 上の調和関数である。<InlineMath math="S^2" /> はコンパクトで、調和関数は定数（最大値原理、または固有関数展開で <InlineMath math="\lambda_0 = 0" /> の固有空間が定数のみ、Theorem 2.2-1）なので、<InlineMath math="f" /> は定数である。Theorem 4.2-2 (2) の結論と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">ボホナーの公式は、定義域と目標の曲率の符号に応じて、調和写像のふるまいを決めます。</p>

            <ContentBox type="remark" title="剛性定理の仮定と一意性">
                <p>Theorem 4.2-2 は、<InlineMath math="\mathrm{Ric}^M \ge 0" /> と <InlineMath math="K^N \le 0" /> の、両方の仮定を必要とします。<InlineMath math="K^N \le 0" /> だけでは、全測地的でない調和写像が現れます。たとえば、種数 <InlineMath math="2" /> の閉曲面 <InlineMath math="\Sigma" /> の、2 つの異なる双曲計量 <InlineMath math="g_0, g_1" /> に対し、恒等写像と同じホモトピー類の調和写像 <InlineMath math="(\Sigma, g_1) \to (\Sigma, g_0)" /> は、一般に全測地的でありません（<InlineMath math="\mathrm{Ric}^M = -g_1 < 0" /> で、定理の仮定を満たさない）。ショーン＝ヤウ（1978）とサンプソン（1978）は、<InlineMath math="N" /> が曲率負の閉曲面のとき、次数 <InlineMath math="\pm1" /> の調和写像が微分同相になることを示しました。</p>
                <p>同じホモトピー類の調和写像の一意性については、ハートマン（1967）が、<InlineMath math="K^N \le 0" /> のとき、同じホモトピー類の 2 つの調和写像のエネルギーは等しく、<InlineMath math="K^N < 0" /> なら、定数でない限り一意であることを示しました。この結果は、次の節の存在定理（イールズ＝サンプソン）と合わせて、<InlineMath math="K \le 0" /> のときの調和写像の理論の骨格を与えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ボホナーの公式と、曲率の符号による調和写像の剛性を見ました。次の節では、このような曲率の符号のもとで、調和写像が、熱流によって存在することを示します。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ボホナーの公式: <InlineMath math="\Delta e(f) = |\nabla df|^2 + \langle\nabla\tau, df\rangle + \sum\langle df(\mathrm{Ric}^M e_a), df(e_a)\rangle - \sum K^N|df(e_a) \wedge df(e_b)|^2" />。</li>
                    <li><InlineMath math="N = \mathbb{R}" /> のとき、関数のボホナーの公式となり、リヒネロヴィッツの不等式（Theorem 2.4-2）の証明に使った式に一致する。</li>
                    <li><InlineMath math="\mathrm{Ric}^M \ge 0" />、<InlineMath math="K^N \le 0" /> のとき、調和写像は全測地的（<InlineMath math="\nabla df = 0" />）で、<InlineMath math="\mathrm{Ric}^M > 0" /> の点があれば定数、<InlineMath math="K^N < 0" /> なら像は閉じた測地線である。</li>
                    <li>平坦トーラスから円周への調和写像は、<InlineMath math="f = mx + ny" /> で、エネルギーは <InlineMath math="2\pi^2(m^2 + n^2)" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
