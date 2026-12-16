import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DistributionDetermination() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                特性関数が役に立つ最大の理由は、それが分布を完全に決めることです。この節では、特性関数から区間の確率を復元するレヴィの反転公式を証明し、そこから一意性定理を導きます。特性関数が可積分なら、密度を逆フーリエ変換で直接書き表すこともできます。最後に、独立な和の特性関数が積になることを示し、一意性定理と組み合わせて和の分布を決定します。§4.3 の畳み込みの計算が、特性関数の掛け算に置き換わります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">反転公式</h2>

            <p className="leading-relaxed">
                反転公式の証明には、ディリクレ積分 <InlineMath math="\displaystyle \int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}" />（2-3 実解析 の Example 10.4-6）を使います。この積分は絶対収束しないので、有限区間での積分の振る舞いを補題としてまとめておきます。
            </p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (ディリクレ積分)">
                <p><InlineMath math="T \ge 0" /> について <InlineMath math="\displaystyle S(T) = \int_0^T \frac{\sin x}{x}\,dx" /> とおく。</p>
                <p>(1) <InlineMath math="S" /> は <InlineMath math="[0, \infty)" /> 上で有界で、<InlineMath math="T \to \infty" /> のとき <InlineMath math="S(T) \to \pi/2" /> である。</p>
                <p>(2) 実数 <InlineMath math="\theta" /> と <InlineMath math="T \ge 0" /> について</p>
                <BlockMath math="\int_0^T \frac{\sin \theta x}{x}\,dx = \mathrm{sgn}(\theta)\,S(|\theta| T)" />
                <p>が成り立つ。ここで <InlineMath math="\mathrm{sgn}(\theta)" /> は <InlineMath math="\theta > 0" /> で 1、<InlineMath math="\theta < 0" /> で <InlineMath math="-1" />、<InlineMath math="\theta = 0" /> で 0 である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 収束は 2-3 実解析 の Example 10.4-6 である。<InlineMath math="S" /> は連続で（被積分関数は <InlineMath math="x = 0" /> で 1 として連続に延長される）、<InlineMath math="T \to \infty" /> で有限の極限をもつので、<InlineMath math="[0, \infty)" /> 上で有界である。</p>
                <p>(2) <InlineMath math="\theta = 0" /> なら両辺 0 である。<InlineMath math="\theta > 0" /> なら <InlineMath math="y = \theta x" /> と置換すると <InlineMath math="\displaystyle \int_0^{\theta T}\frac{\sin y}{y}\,dy = S(\theta T)" /> である。<InlineMath math="\theta < 0" /> なら <InlineMath math="\sin\theta x = -\sin|\theta|x" /> を使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                反転公式は、区間 <InlineMath math="(a, b)" /> の確率を特性関数の積分で表します。ただし端点に確率の質量がある場合には、その半分が加わります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (レヴィの反転公式)">
                <p>確率変数 <InlineMath math="X" /> の特性関数を <InlineMath math="\varphi" /> とする。<InlineMath math="a < b" /> について</p>
                <BlockMath math="\begin{aligned} &\lim_{T \to \infty} \frac{1}{2\pi}\int_{-T}^T \frac{e^{-ita} - e^{-itb}}{it}\,\varphi(t)\,dt \\ &= P(a < X < b) + \frac{P(X = a) + P(X = b)}{2} \end{aligned}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺の極限をとる前の量を <InlineMath math="I_T" /> とおく。<InlineMath math="\displaystyle \frac{e^{-ita} - e^{-itb}}{it} = \int_a^b e^{-itu}\,du" /> なので、この絶対値は <InlineMath math="b - a" /> 以下である。よって <InlineMath math="[-T, T] \times \Omega" /> 上の被積分関数は有界で、フビニの定理により積分と期待値を交換できて</p>
                <BlockMath math="I_T = E\Big[\frac{1}{2\pi}\int_{-T}^T \frac{e^{it(X - a)} - e^{it(X - b)}}{it}\,dt\Big]" />
                <p>となる。<InlineMath math="e^{itc} = \cos tc + i\sin tc" /> と分けると、<InlineMath math="(\cos t(X - a) - \cos t(X - b))/t" /> は <InlineMath math="t" /> の有界な奇関数なので、<InlineMath math="[-T, T]" /> での積分は 0 である。残る <InlineMath math="\sin" /> の部分は偶関数なので、Lemma 7.3-1 (2) より内側の積分は</p>
                <BlockMath math="\begin{aligned} J_T(X) &= \frac{1}{\pi}\int_0^T \frac{\sin t(X - a) - \sin t(X - b)}{t}\,dt \\ &= \frac{1}{\pi}\Big(\mathrm{sgn}(X - a)S(|X - a|T) \\ &\qquad - \mathrm{sgn}(X - b)S(|X - b|T)\Big) \end{aligned}" />
                <p>となる。Lemma 7.3-1 (1) より <InlineMath math="|J_T| \le \frac{2}{\pi}\sup S" /> は有界であり、<InlineMath math="T \to \infty" /> で</p>
                <BlockMath math="J_T(x) \to \frac{1}{2}\big(\mathrm{sgn}(x - a) - \mathrm{sgn}(x - b)\big) = \begin{cases} 1 & (a < x < b) \\ 1/2 & (x = a, b) \\ 0 & (\text{その他}) \end{cases}" />
                <p>となる。有界収束定理（優収束定理）より <InlineMath math="I_T = E[J_T(X)]" /> は右辺の関数の期待値に収束し、それが主張の右辺である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最も単純な分布で、反転公式の右辺が正しい値になることを確かめておきます。
            </p>

            <ContentBox type="example" title="Example 7.3-1 (定数 0 の場合)">
                <p><InlineMath math="X = 0" /> なら <InlineMath math="\varphi \equiv 1" /> である。<InlineMath math="a < 0 < b" /> とすると、証明と同じく偶関数の部分だけが残り</p>
                <BlockMath math="\begin{aligned} I_T &= \frac{1}{\pi}\int_0^T \frac{\sin bt - \sin at}{t}\,dt \\ &= \frac{1}{\pi}\big(S(bT) + S(|a|T)\big) \to 1 \end{aligned}" />
                <p>であり、<InlineMath math="P(a < X < b) = 1" /> と一致する。<InlineMath math="a = 0 < b" /> なら <InlineMath math="I_T = S(bT)/\pi \to 1/2" /> で、端点の質量 <InlineMath math="P(X = 0) = 1" /> の半分と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性定理</h2>

            <p className="leading-relaxed">
                反転公式の左辺は特性関数だけで決まります。したがって、特性関数が等しければ区間の確率が等しくなり、分布が一致します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (一意性定理)">
                <p>確率変数 <InlineMath math="X, Y" /> の特性関数がすべての <InlineMath math="t" /> で等しければ、<InlineMath math="X" /> と <InlineMath math="Y" /> は同じ分布をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P(X = x) > 0" /> または <InlineMath math="P(Y = x) > 0" /> となる点 <InlineMath math="x" /> の集合 <InlineMath math="D" /> は高々可算である（Proposition 2.2-1）。<InlineMath math="a < b" /> がともに <InlineMath math="D" /> に属さなければ、Theorem 7.3-1 の左辺は <InlineMath math="X" /> と <InlineMath math="Y" /> で等しいので <InlineMath math="P(a < X \le b) = P(a < Y \le b)" /> である。<InlineMath math="a \notin D" /> を保って <InlineMath math="a \to -\infty" /> とすると、<InlineMath math="b \notin D" /> について <InlineMath math="F_X(b) = F_Y(b)" /> となる。<InlineMath math="D" /> の補集合は稠密なので、任意の <InlineMath math="x" /> に対して <InlineMath math="b_n \downarrow x" />、<InlineMath math="b_n \notin D" /> となる列がとれ、右連続性より <InlineMath math="F_X(x) = F_Y(x)" /> となる。分布関数は分布を決めるので（Theorem 2.2-2）、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                特性関数が可積分なら、反転公式の極限を通常の積分に直すことができ、密度を明示的に書けます。これはフーリエ逆変換の公式の確率論版です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-3 (密度の反転公式)">
                <p><InlineMath math="\displaystyle \int_{-\infty}^\infty |\varphi(t)|\,dt < \infty" /> なら、<InlineMath math="X" /> は有界連続な密度</p>
                <BlockMath math="f(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty} e^{-itx}\varphi(t)\,dt" />
                <p>をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|e^{-itx}\varphi(t)| = |\varphi(t)|" /> は可積分なので <InlineMath math="f" /> は定義され、<InlineMath math="|f| \le \frac{1}{2\pi}\int|\varphi|" /> で有界であり、優収束定理より連続である。</p>
                <p>Theorem 7.3-1 の被積分関数は <InlineMath math="(b - a)|\varphi(t)|" /> で抑えられるので、優収束定理より左辺の極限は <InlineMath math="\mathbb{R}" /> 全体での積分になり、その絶対値は <InlineMath math="\frac{b - a}{2\pi}\int|\varphi|" /> 以下である。右辺は <InlineMath math="P(X = a)/2" /> 以上なので、<InlineMath math="b \downarrow a" /> として <InlineMath math="P(X = a) = 0" /> がすべての <InlineMath math="a" /> で成り立つ。よって</p>
                <BlockMath math="P(a < X \le b) = \frac{1}{2\pi}\int_{-\infty}^\infty \Big(\int_a^b e^{-itx}\,dx\Big)\varphi(t)\,dt" />
                <p>である。被積分関数は <InlineMath math="[a, b] \times \mathbb{R}" /> 上で可積分なので、フビニの定理で順序を入れ替えると右辺は <InlineMath math="\displaystyle \int_a^b f(x)\,dx" /> となる。左辺は実数で非負なので、連続関数 <InlineMath math="f" /> の虚部はすべての区間での積分が 0 となり恒等的に 0、実部も負の値をとれない。よって <InlineMath math="f \ge 0" /> であり、<InlineMath math="a \to -\infty" /> とすれば <InlineMath math="f" /> が密度であることがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理を使うと、直接の積分計算が難しい特性関数を、別の分布の特性関数から「裏返して」求めることができます。まずラプラス分布の特性関数を計算します。
            </p>

            <ContentBox type="example" title="Example 7.3-2 (ラプラス分布の特性関数)">
                <p>密度 <InlineMath math="f(x) = e^{-|x|}/2" /> をもつ分布をラプラス分布（両側指数分布）という。分布は対称なので、Proposition 7.1-1 (5) と Example 7.1-2 (2) の計算（<InlineMath math="\lambda = 1" />）より</p>
                <BlockMath math="\begin{aligned} \varphi(t) &= \int_0^\infty \cos(tx)\,e^{-x}\,dx = \mathrm{Re}\,\frac{1}{1 - it} \\ &= \frac{1}{1 + t^2} \end{aligned}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-3 (コーシー分布の特性関数)">
                <p>Example 7.3-2 の <InlineMath math="1/(1 + t^2)" /> は可積分なので、Theorem 7.3-3 より、すべての <InlineMath math="x" /> で（両辺とも連続な密度なので）</p>
                <BlockMath math="\frac{e^{-|x|}}{2} = \frac{1}{2\pi}\int_{-\infty}^{\infty} \frac{e^{-itx}}{1 + t^2}\,dt" />
                <p>である。<InlineMath math="x" /> を <InlineMath math="-s" /> に置き換えて両辺に 2 を掛けると</p>
                <BlockMath math="\int_{-\infty}^{\infty} e^{ist}\,\frac{1}{\pi(1 + t^2)}\,dt = e^{-|s|}" />
                <p>となる。左辺は密度 <InlineMath math="1/(\pi(1 + t^2))" /> の標準コーシー分布の特性関数なので、それは <InlineMath math="e^{-|s|}" /> である。この特性関数は原点で微分できず、コーシー分布が平均をもたないこと（Theorem 7.2-1）と整合する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">独立和の特性関数</h2>

            <p className="leading-relaxed">
                <InlineMath math="e^{it(X + Y)} = e^{itX}e^{itY}" /> なので、独立性から積の期待値が期待値の積になれば、和の特性関数は特性関数の積になります。複素数値の場合は、実部と虚部に分けて Theorem 4.3-1 を使います。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-4 (独立和の特性関数)">
                <p><InlineMath math="X_1, \ldots, X_n" /> が独立なら</p>
                <BlockMath math="\varphi_{X_1 + \cdots + X_n}(t) = \varphi_{X_1}(t) \cdots \varphi_{X_n}(t)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\sigma(X_1, \ldots, X_{n-1})" /> と <InlineMath math="\sigma(X_n)" /> が独立であることを確かめる。事象 <InlineMath math="\{X_1 \in B_1, \ldots, X_{n-1} \in B_{n-1}\}" /> の全体は <InlineMath math="\Omega" /> を含み、共通部分で閉じ、<InlineMath math="\sigma(X_1, \ldots, X_{n-1})" /> を生成する。これと <InlineMath math="\{X_n \in B_n\}" /> について積の公式が成り立つ（Proposition 4.2-1）ので、Theorem 4.2-1 より 2 つの <InlineMath math="\sigma" />-加法族は独立である。</p>
                <p><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="W = e^{it(X_1 + \cdots + X_{n-1})} = U + iV" />、<InlineMath math="e^{itX_n} = C + iS" /> とおくと、<InlineMath math="U, V" /> は <InlineMath math="\sigma(X_1, \ldots, X_{n-1})" />-可測、<InlineMath math="C, S" /> は <InlineMath math="\sigma(X_n)" />-可測な有界確率変数なので、Theorem 4.3-1 より</p>
                <BlockMath math="\begin{aligned} E[WC + iWS] &= E[UC - VS] + iE[US + VC] \\ &= (E[U] + iE[V])(E[C] + iE[S]) \end{aligned}" />
                <p>となる。すなわち <InlineMath math="\varphi_{X_1 + \cdots + X_n}(t) = E[W]\varphi_{X_n}(t)" /> であり、帰納法の仮定より <InlineMath math="E[W] = \varphi_{X_1}(t) \cdots \varphi_{X_{n-1}}(t)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理と一意性定理を組み合わせると、§4.3 で畳み込みを計算して得た再生性が、特性関数の掛け算だけで示せます。
            </p>

            <ContentBox type="example" title="Example 7.3-4 (正規分布とポアソン分布の再生性)">
                <p>(1) <InlineMath math="X \sim \mathcal{N}(\mu_1, \sigma_1^2)" />、<InlineMath math="Y \sim \mathcal{N}(\mu_2, \sigma_2^2)" /> が独立なら、Example 7.1-4 より</p>
                <BlockMath math="\varphi_{X+Y}(t) = e^{i(\mu_1 + \mu_2)t - (\sigma_1^2 + \sigma_2^2)t^2/2}" />
                <p>で、これは <InlineMath math="\mathcal{N}(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)" /> の特性関数である。一意性定理より <InlineMath math="X + Y" /> はこの分布に従う（Example 4.3-6 の平方完成が不要になる）。</p>
                <p>(2) <InlineMath math="X \sim \mathrm{Po}(\lambda)" />、<InlineMath math="Y \sim \mathrm{Po}(\mu)" /> が独立なら、<InlineMath math="\varphi_{X+Y}(t) = e^{(\lambda + \mu)(e^{it} - 1)}" /> なので <InlineMath math="X + Y \sim \mathrm{Po}(\lambda + \mu)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-5 (コーシー分布の標本平均)">
                <p><InlineMath math="X_1, \ldots, X_n" /> を標準コーシー分布の i.i.d. 列とし、<InlineMath math="\bar{X}_n = (X_1 + \cdots + X_n)/n" /> とする。Theorem 7.3-4、Proposition 7.1-1 (4)、Example 7.3-3 より</p>
                <BlockMath math="\varphi_{\bar{X}_n}(t) = \big(\varphi_{X_1}(t/n)\big)^n = \big(e^{-|t|/n}\big)^n = e^{-|t|}" />
                <p>である。一意性定理より <InlineMath math="\bar{X}_n" /> は再び標準コーシー分布に従う。標本をいくら増やしても標本平均のばらつきは減らず、大数の法則は成り立たない。コーシー分布は平均をもたないので、§8.2 の大数の法則の仮定を満たさないのである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 7.3-4 の逆、すなわち和の特性関数が積に分解すれば独立である、という主張は成り立ちません。
            </p>

            <ContentBox type="remark" title="特性関数の積への分解は独立性を意味しない">
                <p><InlineMath math="X" /> を標準コーシー分布に従う確率変数とし、<InlineMath math="Y = X" /> とします。<InlineMath math="X + Y = 2X" /> の特性関数は <InlineMath math="e^{-2|t|} = e^{-|t|} \cdot e^{-|t|} = \varphi_X(t)\varphi_Y(t)" /> ですが、<InlineMath math="X" /> と <InlineMath math="Y" /> はもちろん独立ではありません。独立性を特性関数で判定するには、2 変数の特性関数 <InlineMath math="E[e^{i(sX + tY)}]" /> が <InlineMath math="\varphi_X(s)\varphi_Y(t)" /> に分解することを調べる必要があります（多次元の一意性定理、発展的な確率論）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「特性関数による分布の決定」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「連続性定理（レヴィの定理）」を扱います。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>レヴィの反転公式により、区間の確率（端点の質量は半分）が特性関数の積分の極限で表される。証明の鍵はディリクレ積分である。</li>
                    <li>一意性定理：特性関数が等しい確率変数は同じ分布をもつ。</li>
                    <li>特性関数が可積分なら、密度は <InlineMath math="\frac{1}{2\pi}\int e^{-itx}\varphi(t)\,dt" /> で与えられる。これからコーシー分布の特性関数 <InlineMath math="e^{-|t|}" /> が得られる。</li>
                    <li>独立和の特性関数は特性関数の積であり、再生性が掛け算で示せる。ただし積への分解は独立性を意味しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
