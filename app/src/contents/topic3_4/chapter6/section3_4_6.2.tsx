import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaplacePropertiesSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ラプラス変換が微分方程式に強いのは、微分が <InlineMath math="s" /> 倍に変わり、しかもその際に初期値 <InlineMath math="f(0)" /> が自然に現れるからです。この節では、微分・積分、推移、畳み込みに関する法則と、変換の極限から元の関数の初期値と最終値を読み取る定理を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分法則と積分法則</h2>

            <p className="leading-relaxed">
                フーリエ変換の微分則（Proposition 3.1-2）と異なり、積分区間の端 <InlineMath math="t = 0" /> からの境界項が残ります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (微分法則)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, \infty)" /> 上の連続関数で区分的 <InlineMath math="C^1" /> 級（各有界区間で有限個の点を除いて微分可能で、<InlineMath math="f'" /> は区分的に連続）とし、<InlineMath math="f" /> と <InlineMath math="f'" /> が指数位数 <InlineMath math="\alpha" /> であるとする。このとき <InlineMath math="\mathrm{Re}\,s > \alpha" /> で次が成り立つ。</p>
                <BlockMath math="\mathcal{L}[f'](s) = sF(s) - f(0)" />
                <p>同様に、<InlineMath math="f, \ldots, f^{(n-1)}" /> が連続で <InlineMath math="f^{(n-1)}" /> が区分的 <InlineMath math="C^1" /> 級、<InlineMath math="f, \ldots, f^{(n)}" /> が指数位数 <InlineMath math="\alpha" /> ならば、次が成り立つ。</p>
                <BlockMath math="\mathcal{L}[f^{(n)}] = s^nF(s) - s^{n-1}f(0) - \cdots - f^{(n-1)}(0)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T > 0" /> とし、<InlineMath math="[0, T]" /> を <InlineMath math="f'" /> の不連続点で小区間に分けて部分積分する。<InlineMath math="f" /> が連続なので、内部の分点での境界項は打ち消し合い</p>
                <BlockMath math="\begin{aligned} \int_0^Tf'(t)e^{-st}\,dt &= f(T)e^{-sT} - f(0) \\ &\quad + s\int_0^Tf(t)e^{-st}\,dt \end{aligned}" />
                <p>となる。<InlineMath math="|f(T)e^{-sT}| \le Me^{(\alpha - \mathrm{Re}\,s)T} \to 0" /> であり、<InlineMath math="f" />、<InlineMath math="f'" /> の変換は <InlineMath math="\mathrm{Re}\,s > \alpha" /> で収束するので、<InlineMath math="T \to \infty" /> として1つ目の式を得る。高階の公式は、これを <InlineMath math="f^{(n-1)}, \ldots, f" /> に順に適用して得られる（帰納法）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                既に知っている変換どうしの整合性を、微分法則で確かめてみます。
            </p>

            <ContentBox type="example" title="Example 6.2-1 (正弦から余弦へ)">
                <p><InlineMath math="f(t) = \sin\omega t" /> とすると <InlineMath math="f' = \omega\cos\omega t" />、<InlineMath math="f(0) = 0" /> であり、どちらも指数位数 0 である。微分法則から</p>
                <BlockMath math="\omega\,\mathcal{L}[\cos\omega t] = s\cdot\frac{\omega}{s^2 + \omega^2} - 0" />
                <p>なので <InlineMath math="\mathcal{L}[\cos\omega t] = s/(s^2 + \omega^2)" /> となり、Example 6.1-4 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、積分は <InlineMath math="1/s" /> 倍に対応します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (積分法則)">
                <p><InlineMath math="f" /> を区分的に連続で指数位数 <InlineMath math="\alpha > 0" /> の関数とし、<InlineMath math="\displaystyle g(t) = \int_0^tf(\tau)\,d\tau" /> とおく。このとき <InlineMath math="\mathrm{Re}\,s > \alpha" /> で次が成り立つ。</p>
                <BlockMath math="\mathcal{L}[g](s) = \frac{F(s)}{s}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|f| \le Me^{\alpha t}" /> より <InlineMath math="\displaystyle |g(t)| \le \int_0^tMe^{\alpha\tau}d\tau \le \frac{M}{\alpha}e^{\alpha t}" /> なので、<InlineMath math="g" /> も指数位数 <InlineMath math="\alpha" /> である。<InlineMath math="g" /> は連続で区分的 <InlineMath math="C^1" /> 級、<InlineMath math="g' = f" />（<InlineMath math="f" /> の連続点で）、<InlineMath math="g(0) = 0" /> なので、微分法則より <InlineMath math="F(s) = sG(s) - 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                積分法則を繰り返し使うと、冪関数の変換が Example 6.1-3 とは別の方法で得られます。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (積分法則の反復)">
                <p><InlineMath math="\mathcal{L}[1] = 1/s" /> から出発し、<InlineMath math="\displaystyle \int_0^t\frac{\tau^{n-1}}{(n-1)!}d\tau = \frac{t^n}{n!}" /> に積分法則を使うと、帰納的に</p>
                <BlockMath math="\mathcal{L}\Big[\frac{t^n}{n!}\Big] = \frac{1}{s}\cdot\frac{1}{s^n} = \frac{1}{s^{n+1}}" />
                <p>を得る（<InlineMath math="\mathrm{Re}\,s > 0" />、指数位数は任意の <InlineMath math="\alpha > 0" /> で取れる）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">推移法則と畳み込み定理</h2>

            <p className="leading-relaxed">
                指数関数を掛ける操作と時間の遅れは、それぞれ <InlineMath math="s" /> の平行移動と指数関数の乗算に対応します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-3 (推移法則とスケール変換)">
                <p><InlineMath math="f" /> の変換が <InlineMath math="\mathrm{Re}\,s > \sigma_0" /> で絶対収束するとする。</p>
                <p>(1) 複素数 <InlineMath math="a" /> について、<InlineMath math="\mathcal{L}[e^{at}f(t)] = F(s - a)" />（<InlineMath math="\mathrm{Re}\,s > \sigma_0 + \mathrm{Re}\,a" />）である。</p>
                <p>(2) <InlineMath math="a \ge 0" /> について、<InlineMath math="\mathcal{L}[f(t - a)H(t - a)] = e^{-as}F(s)" />（<InlineMath math="\mathrm{Re}\,s > \sigma_0" />）である。</p>
                <p>(3) <InlineMath math="c > 0" /> について、<InlineMath math="\mathcal{L}[f(ct)] = \frac{1}{c}F\big(\frac{s}{c}\big)" />（<InlineMath math="\mathrm{Re}\,s > c\sigma_0" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="e^{at}f(t)e^{-st} = f(t)e^{-(s-a)t}" /> である。</p>
                <p>(2) <InlineMath math="t < a" /> では被積分関数は 0 なので、<InlineMath math="t = \tau + a" /> と置換して</p>
                <BlockMath math="\int_a^\infty f(t - a)e^{-st}\,dt = e^{-as}\int_0^\infty f(\tau)e^{-s\tau}\,d\tau" />
                <p>である。</p>
                <p>(3) <InlineMath math="\tau = ct" /> と置換すると <InlineMath math="\displaystyle \int_0^\infty f(ct)e^{-st}dt = \frac{1}{c}\int_0^\infty f(\tau)e^{-(s/c)\tau}d\tau" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                推移法則を使うと、変換表にない関数の変換もすぐに求まります。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (推移法則の適用)">
                <p>(1) <InlineMath math="\mathcal{L}[\sin 3t] = 3/(s^2 + 9)" /> と (1) より <InlineMath math="\mathcal{L}[e^{2t}\sin 3t] = \frac{3}{(s - 2)^2 + 9}" /> である。</p>
                <p>(2) <InlineMath math="\mathcal{L}[t] = 1/s^2" /> と (2) より <InlineMath math="\mathcal{L}[(t - 1)H(t - 1)] = e^{-s}/s^2" /> である。これは <InlineMath math="t = 1" /> から立ち上がるランプ関数である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="[0, \infty)" /> 上の関数の畳み込みは、積分範囲が <InlineMath math="[0, t]" /> に限られます。フーリエ変換と同様に、畳み込みは変換の積に変わります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (畳み込み定理)">
                <p><InlineMath math="f" />、<InlineMath math="g" /> の変換が <InlineMath math="\mathrm{Re}\,s > \sigma_0" /> で絶対収束するとし、</p>
                <BlockMath math="(f * g)(t) = \int_0^tf(\tau)g(t - \tau)\,d\tau" />
                <p>とおく。このとき <InlineMath math="f * g" /> の変換も <InlineMath math="\mathrm{Re}\,s > \sigma_0" /> で絶対収束し、<InlineMath math="\mathcal{L}[f * g] = F(s)G(s)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma = \mathrm{Re}\,s > \sigma_0" /> とする。領域 <InlineMath math="0 \le \tau \le t" /> 上の二重積分にトネリの定理を使い、<InlineMath math="u = t - \tau" /> と置換すると</p>
                <BlockMath math="\begin{aligned} &\int_0^\infty\!\!\int_0^t|f(\tau)||g(t - \tau)|e^{-\sigma t}\,d\tau\,dt \\ &\quad= \int_0^\infty|f(\tau)|e^{-\sigma\tau}\,d\tau\int_0^\infty|g(u)|e^{-\sigma u}\,du < \infty \end{aligned}" />
                <p>である。よってフビニの定理が使え、同じ変形を絶対値なしで行うと <InlineMath math="\mathcal{L}[f * g] = FG" /> を得る。絶対収束性も上の式から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                畳み込みを直接計算した結果と、定理による結果を比べます。
            </p>

            <ContentBox type="example" title="Example 6.2-4 (正弦と余弦の畳み込み)">
                <p>積和公式 <InlineMath math="\sin\tau\cos(t - \tau) = \frac{1}{2}\big(\sin t + \sin(2\tau - t)\big)" /> より</p>
                <BlockMath math="\begin{aligned} (\sin * \cos)(t) &= \frac{t}{2}\sin t + \frac{1}{2}\int_0^t\sin(2\tau - t)\,d\tau \\ &= \frac{t}{2}\sin t \end{aligned}" />
                <p>である（第2項の積分は <InlineMath math="\frac{1}{2}[-\cos(2\tau - t)]_0^t = 0" />）。一方、畳み込み定理から変換は <InlineMath math="\frac{1}{s^2 + 1}\cdot\frac{s}{s^2 + 1} = \frac{s}{(s^2 + 1)^2}" /> である。Theorem 6.1-1 より <InlineMath math="\mathcal{L}[t\sin t] = -\frac{d}{ds}\frac{1}{s^2 + 1} = \frac{2s}{(s^2 + 1)^2}" /> なので、両者は一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                変換 <InlineMath math="F(s)" /> の <InlineMath math="s \to \infty" /> と <InlineMath math="s \to 0" /> での振る舞いは、それぞれ元の関数の <InlineMath math="t = 0" /> 付近と <InlineMath math="t \to \infty" /> での振る舞いを反映します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-4 (初期値定理と最終値定理)">
                <p><InlineMath math="f" /> を Proposition 6.2-1 の仮定を満たす関数とする。</p>
                <p>(1) 実数 <InlineMath math="s \to +\infty" /> のとき <InlineMath math="sF(s) \to f(0)" /> である（初期値定理）。</p>
                <p>(2) さらに <InlineMath math="f' \in L^1(0, \infty)" /> ならば、<InlineMath math="\displaystyle \lim_{t\to\infty}f(t)" /> が存在し、実数 <InlineMath math="s \to +0" /> のとき <InlineMath math="\displaystyle sF(s) \to \lim_{t\to\infty}f(t)" /> である（最終値定理）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 微分法則より <InlineMath math="sF(s) - f(0) = \mathcal{L}[f'](s)" /> であり、Theorem 6.1-1 (2) より右辺は <InlineMath math="s \to +\infty" /> で 0 に収束する。</p>
                <p>(2) <InlineMath math="\displaystyle f(t) = f(0) + \int_0^tf'" /> なので、<InlineMath math="f' \in L^1" /> から <InlineMath math="\displaystyle L = \lim_{t\to\infty}f(t) = f(0) + \int_0^\infty f'" /> が存在し、<InlineMath math="f" /> は有界である。したがって <InlineMath math="s > 0" /> で <InlineMath math="F(s)" /> は絶対収束し、Proposition 6.2-1 の証明の部分積分で境界項 <InlineMath math="f(T)e^{-sT}" /> は 0 に収束するので、<InlineMath math="s > 0" /> で <InlineMath math="\displaystyle sF(s) - f(0) = \int_0^\infty f'(t)e^{-st}dt" /> が成り立つ。<InlineMath math="|f'(t)e^{-st}| \le |f'(t)|" /> なので、優収束定理より <InlineMath math="s \to +0" /> で右辺は <InlineMath math="\displaystyle \int_0^\infty f' = L - f(0)" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体例で、定理の使い方と仮定の必要性を確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-5 (初期値と最終値)">
                <p>(1) <InlineMath math="F(s) = \frac{s + 3}{(s + 1)(s + 2)}" /> とする。<InlineMath math="sF(s) = \frac{s(s + 3)}{(s + 1)(s + 2)}" /> は <InlineMath math="s \to \infty" /> で 1、<InlineMath math="s \to +0" /> で 0 に収束する。実際 <InlineMath math="f(t) = 2e^{-t} - e^{-2t}" />（Example 6.3-3）であり、<InlineMath math="f(0) = 1" />、<InlineMath math="f(t) \to 0" /> である。</p>
                <p>(2) <InlineMath math="F(s) = \frac{1}{s^2 + 1}" /> では <InlineMath math="sF(s) \to 0" />（<InlineMath math="s \to +0" />）だが、<InlineMath math="f(t) = \sin t" /> は <InlineMath math="t \to \infty" /> で収束しない。<InlineMath math="f' = \cos t" /> が可積分でなく、最終値定理の仮定が満たされないためである。極が虚軸上にあるときは、最終値定理を使ってはならない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の法則を、時間の側の操作と <InlineMath math="s" /> の側の操作の対応としてまとめておきます。
            </p>

            <ContentBox type="remark" title={<span>時間領域と <InlineMath math="s" /> 領域の対応</span>}>
                <p>この節の法則は、時間 <InlineMath math="t" /> の側の操作と変数 <InlineMath math="s" /> の側の操作の対応表として読めます。微分は <InlineMath math="s" /> 倍（初期値の補正つき）、積分は <InlineMath math="1/s" /> 倍、<InlineMath math="e^{at}" /> 倍は <InlineMath math="s" /> の平行移動、時間の遅れは <InlineMath math="e^{-as}" /> 倍、畳み込みは積、<InlineMath math="-t" /> 倍は微分に対応します。フーリエ変換の場合（§3.1 の Remark）とほぼ同じ構造ですが、片側の関数を扱うため初期値の項が現れる点が異なります。この項のおかげで、初期値問題が直接扱えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ラプラス変換の性質」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「逆ラプラス変換」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分法則 <InlineMath math="\mathcal{L}[f'] = sF - f(0)" /> と積分法則 <InlineMath math="\displaystyle \mathcal{L}[\int_0^tf] = F/s" /> により、微分と積分が代数的な操作に変わる。</li>
                    <li><InlineMath math="e^{at}f(t) \mapsto F(s - a)" />、<InlineMath math="f(t - a)H(t - a) \mapsto e^{-as}F(s)" />、<InlineMath math="f(ct) \mapsto F(s/c)/c" /> である。</li>
                    <li>片側畳み込み <InlineMath math="\displaystyle \int_0^tf(\tau)g(t - \tau)d\tau" /> の変換は <InlineMath math="F(s)G(s)" /> である。</li>
                    <li><InlineMath math="sF(s)" /> の <InlineMath math="s \to \infty" /> での極限は <InlineMath math="f(0)" />、<InlineMath math="f'" /> が可積分なら <InlineMath math="s \to +0" /> での極限は <InlineMath math="\displaystyle \lim_{t\to\infty}f(t)" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
