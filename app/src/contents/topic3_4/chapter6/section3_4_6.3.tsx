import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaplaceInverseSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ラプラス変換で微分方程式を代数方程式に直して解くと、得られるのは解の変換 <InlineMath math="F(s)" /> です。元の関数 <InlineMath math="f(t)" /> に戻すには逆変換が必要になります。この節では、フーリエ変換の反転公式から逆変換の積分公式を導き、応用で現れる有理関数については留数と部分分数分解で逆変換を求める方法を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ブロムウィッチ積分</h2>

            <p className="leading-relaxed">
                §6.1 の Remark で見たように、垂直線上のラプラス変換は減衰因子を掛けた関数のフーリエ変換です。したがって、フーリエ変換の反転公式がそのままラプラス変換の反転公式になります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (ブロムウィッチの反転公式)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, \infty)" /> 上の局所可積分関数とし、<InlineMath math="\sigma > \sigma_a" /> について <InlineMath math="\omega \mapsto F(\sigma + i\omega)" /> が可積分であるとする。このとき、ほとんどすべての <InlineMath math="t > 0" /> で</p>
                <BlockMath math="\begin{aligned} f(t) &= \frac{1}{2\pi i}\int_{\sigma - i\infty}^{\sigma + i\infty}F(s)e^{st}\,ds \\ &= \frac{1}{2\pi}\int_{-\infty}^{\infty}F(\sigma + i\omega)e^{(\sigma + i\omega)t}\,d\omega \end{aligned}" />
                <p>が成り立つ。右辺の積分を<b>ブロムウィッチ積分（Bromwich integral）</b>という。<InlineMath math="f" /> が連続な点では等号が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t \ge 0" /> で <InlineMath math="\phi(t) = f(t)e^{-\sigma t}" />、<InlineMath math="t < 0" /> で <InlineMath math="\phi(t) = 0" /> とおくと、<InlineMath math="\sigma > \sigma_a" /> より <InlineMath math="\phi \in L^1(\mathbb{R})" /> であり、<InlineMath math="\hat{\phi}(\omega) = F(\sigma + i\omega)" /> は仮定より可積分である。フーリエ変換の反転公式（Theorem 3.2-1）より、ほとんどすべての <InlineMath math="t" /> で</p>
                <BlockMath math="f(t)e^{-\sigma t} = \frac{1}{2\pi}\int_{-\infty}^{\infty}F(\sigma + i\omega)e^{i\omega t}\,d\omega" />
                <p>である。両辺に <InlineMath math="e^{\sigma t}" /> を掛け、<InlineMath math="s = \sigma + i\omega" />（<InlineMath math="ds = i\,d\omega" />）と書けば主張を得る。右辺は <InlineMath math="t" /> の連続関数なので、<InlineMath math="f" /> の連続点では等号が成り立つ（連続点の近くでほとんど至るところ等しい2つの関数は、その点で等しい値を持つ）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ブロムウィッチ積分は、積分路を左側に閉じて留数定理を使うと計算できることが多くあります。
            </p>

            <ContentBox type="example" title="Example 6.3-1 (留数定理によるブロムウィッチ積分の計算)">
                <p><InlineMath math="F(s) = 1/(s + 1)^2" /> とし、<InlineMath math="\sigma > -1" />、<InlineMath math="t > 0" /> とする。<InlineMath math="|F(\sigma + i\omega)| = 1/((\sigma + 1)^2 + \omega^2)" /> は可積分なので Theorem 6.3-1 が使える。<InlineMath math="R > |\sigma + 1|" /> とし、線分 <InlineMath math="[\sigma - iR, \sigma + iR]" /> と、<InlineMath math="\sigma" /> を中心とする半径 <InlineMath math="R" /> の左半円 <InlineMath math="C_R" /> からなる閉曲線を考える。<InlineMath math="C_R" /> 上では <InlineMath math="\mathrm{Re}\,s \le \sigma" />、<InlineMath math="|s + 1| \ge R - |\sigma + 1|" /> なので</p>
                <BlockMath math="\left|\int_{C_R}F(s)e^{st}\,ds\right| \le \frac{\pi Re^{\sigma t}}{(R - |\sigma + 1|)^2} \to 0 \qquad (R \to \infty)" />
                <p>である。閉曲線の内部の極は2位の極 <InlineMath math="s = -1" /> だけで、その留数は <InlineMath math="\frac{d}{ds}e^{st}\big|_{s=-1} = te^{-t}" /> である。留数定理（複素解析）より</p>
                <BlockMath math="f(t) = \lim_{R\to\infty}\frac{1}{2\pi i}\int_{\sigma - iR}^{\sigma + iR}F(s)e^{st}\,ds = te^{-t}" />
                <p>となり、Example 6.1-6 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.3-1 の計算は、分母の次数が分子より大きい有理関数一般に通用します。ただし、結果を確かめるには、ブロムウィッチ積分を経由せず、部分分数分解で直接示すほうが簡単です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (有理関数の逆変換)">
                <p><InlineMath math="F = P/Q" /> を多項式の比で <InlineMath math="\deg P < \deg Q" /> とし、<InlineMath math="F" /> の極を <InlineMath math="s_1, \ldots, s_r" /> とする。</p>
                <BlockMath math="f(t) = \sum_{k=1}^{r}\mathrm{Res}\big[F(s)e^{st};\ s_k\big] \qquad (t \ge 0)" />
                <p>とおくと、<InlineMath math="f" /> は連続で、<InlineMath math="\displaystyle \mathrm{Re}\,s > \max_k\mathrm{Re}\,s_k" /> で <InlineMath math="\mathcal{L}[f] = F" /> を満たす。このような連続関数は <InlineMath math="f" /> だけである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（部分分数分解）</b>：<InlineMath math="s_k" /> の位数を <InlineMath math="m_k" /> とすると、<InlineMath math="\displaystyle F(s) = \sum_k\sum_{j=1}^{m_k}A_{kj}(s - s_k)^{-j}" /> と分解できる。</p>
                <p><b>Step 2（各項の留数と変換）</b>：<InlineMath math="\displaystyle e^{st} = e^{s_kt}\sum_{l\ge 0}t^l(s - s_k)^l/l!" /> なので</p>
                <BlockMath math="\mathrm{Res}\Big[\frac{e^{st}}{(s - s_k)^j};\ s_k\Big] = \frac{t^{j-1}e^{s_kt}}{(j - 1)!}" />
                <p>である。一方、Example 6.1-3 と推移法則（Proposition 6.2-3 (1)）から <InlineMath math="\mathcal{L}\big[t^{j-1}e^{s_kt}/(j - 1)!\big] = (s - s_k)^{-j}" /> である。</p>
                <p><b>Step 3（まとめ）</b>：<InlineMath math="(s - s_l)^{-j}e^{st}" />（<InlineMath math="l \neq k" />）は <InlineMath math="s_k" /> で正則なので留数は 0 である。よって留数の線形性から <InlineMath math="\displaystyle f(t) = \sum_{k,j}A_{kj}t^{j-1}e^{s_kt}/(j - 1)!" /> であり、Step 2 より <InlineMath math="\mathcal{L}[f] = F" /> である。<InlineMath math="f" /> は明らかに連続である。一意性は、レルヒの定理（Proposition 6.1-1）と、ほとんど至るところ等しい連続関数は等しいことによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最も簡単な、相異なる実の単純極を持つ場合で計算してみます。
            </p>

            <ContentBox type="example" title="Example 6.3-2 (単純極の場合)">
                <p><InlineMath math="F(s) = \frac{1}{(s - 1)(s - 2)}" /> の極は <InlineMath math="s = 1, 2" /> で、留数は</p>
                <BlockMath math="\begin{aligned} \mathrm{Res}[Fe^{st};\ 1] &= \frac{e^t}{1 - 2} = -e^t \\ \mathrm{Res}[Fe^{st};\ 2] &= \frac{e^{2t}}{2 - 1} = e^{2t} \end{aligned}" />
                <p>なので <InlineMath math="f(t) = e^{2t} - e^t" /> である。検算：<InlineMath math="\frac{1}{s - 2} - \frac{1}{s - 1} = \frac{1}{(s - 1)(s - 2)}" />。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分分数分解法</h2>

            <p className="leading-relaxed">
                極がすべて単純な場合には、留数を微分1回で計算できる公式があります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (ヘヴィサイドの展開定理)">
                <p><InlineMath math="F = P/Q" />、<InlineMath math="\deg P < \deg Q" /> で、<InlineMath math="Q" /> の零点 <InlineMath math="s_1, \ldots, s_r" /> がすべて単純であるとする。このとき <InlineMath math="F" /> の逆変換（Proposition 6.3-1 の連続関数）は次で与えられる。</p>
                <BlockMath math="f(t) = \sum_{k=1}^{r}\frac{P(s_k)}{Q'(s_k)}e^{s_kt}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s_k" /> は <InlineMath math="Q" /> の単純零点なので <InlineMath math="Q'(s_k) \neq 0" /> であり、<InlineMath math="Q(s) = (s - s_k)\tilde{Q}(s)" />、<InlineMath math="\tilde{Q}(s_k) = Q'(s_k)" /> と書ける。よって</p>
                <BlockMath math="\begin{aligned} \mathrm{Res}\Big[\frac{P(s)e^{st}}{Q(s)};\ s_k\Big] &= \frac{P(s_k)e^{s_kt}}{\tilde{Q}(s_k)} \\ &= \frac{P(s_k)}{Q'(s_k)}e^{s_kt} \end{aligned}" />
                <p>である（<InlineMath math="P(s_k) = 0" /> の場合は極でないが、式の値も 0 なので問題ない）。Proposition 6.3-1 に代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                実の極、複素共役な極、重複した極のそれぞれについて計算してみます。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (実の単純極)">
                <p><InlineMath math="F(s) = \frac{s + 3}{(s + 1)(s + 2)}" /> とする。<InlineMath math="Q(s) = s^2 + 3s + 2" />、<InlineMath math="Q'(s) = 2s + 3" /> なので</p>
                <BlockMath math="f(t) = \frac{2}{1}e^{-t} + \frac{1}{-1}e^{-2t} = 2e^{-t} - e^{-2t}" />
                <p>である。<InlineMath math="f(0) = 1" /> は、初期値定理による <InlineMath math="\displaystyle \lim_{s\to\infty}sF(s) = 1" />（Example 6.2-5）と整合する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-4 (複素共役な極)">
                <p><InlineMath math="F(s) = \frac{1}{s^2 + 2s + 5}" /> の極は <InlineMath math="s = -1 \pm 2i" /> で、<InlineMath math="Q'(s) = 2s + 2 = \pm 4i" /> である。よって</p>
                <BlockMath math="f(t) = \frac{e^{(-1+2i)t}}{4i} - \frac{e^{(-1-2i)t}}{4i} = \frac{1}{2}e^{-t}\sin 2t" />
                <p>である。極の実部 <InlineMath math="-1" /> が減衰率、虚部 <InlineMath math="\pm 2" /> が振動の角周波数を与える。推移法則と <InlineMath math="F(s) = \frac{1}{2}\cdot\frac{2}{(s + 1)^2 + 4}" /> からも同じ結果が得られる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-5 (重複した極)">
                <p><InlineMath math="F(s) = \frac{1}{s^2(s + 1)}" /> は <InlineMath math="s = 0" /> に2位の極、<InlineMath math="s = -1" /> に単純極を持つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{Res}[Fe^{st};\ 0] &= \frac{d}{ds}\frac{e^{st}}{s + 1}\Big|_{s=0} \\ &= \frac{t(s + 1) - 1}{(s + 1)^2}e^{st}\Big|_{s=0} = t - 1 \end{aligned}" />
                <p>であり、<InlineMath math="\mathrm{Res}[Fe^{st};\ -1] = e^{-t}" /> なので、<InlineMath math="f(t) = t - 1 + e^{-t}" /> である。<InlineMath math="f(0) = 0" />、<InlineMath math="f'(0) = 0" /> であり、<InlineMath math="F(s) \sim 1/s^3" />（<InlineMath math="s \to \infty" />）と整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、実用上の注意を述べます。
            </p>

            <ContentBox type="remark" title="逆変換の数値計算の難しさ">
                <p>ブロムウィッチ積分は複素平面上の積分なので、<InlineMath math="F(s)" /> が実軸上の値しか分からない場合には使えません。実軸上の値から <InlineMath math="f" /> を求める問題は理論的には一意に解けます（一致の定理）が、数値的には非常に不安定で、<InlineMath math="F" /> のわずかな誤差が <InlineMath math="f" /> の大きな誤差を生みます。実用上は、<InlineMath math="F" /> が有理関数ならこの節の部分分数分解を使い、それ以外は変換表と諸法則を組み合わせて逆変換を求めます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「逆ラプラス変換」の内容を、次にまとめます。続く §6.4 では「ODE・連立ODEへの応用」に進みます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>垂直線上で可積分な変換は、ブロムウィッチ積分 <InlineMath math="\displaystyle \frac{1}{2\pi i}\int_{\sigma-i\infty}^{\sigma+i\infty}F(s)e^{st}ds" /> で逆変換できる（フーリエ変換の反転公式による）。</li>
                    <li>分母の次数が大きい有理関数の逆変換は、<InlineMath math="Fe^{st}" /> の留数の和である。</li>
                    <li>単純極だけなら <InlineMath math="f(t) = \sum P(s_k)e^{s_kt}/Q'(s_k)" />（ヘヴィサイドの展開定理）である。</li>
                    <li>極の実部は減衰・増大率を、虚部は振動数を、極の位数は多項式因子 <InlineMath math="t^{j-1}" /> を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
