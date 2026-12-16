import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MeanValueAndMaximumPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                調和関数の最も重要な性質は、各点の値が周りの平均に等しいという平均値の性質です。定常な温度分布では、ある点の温度は周囲の温度の平均になっていると考えれば自然です。この節では平均値定理を証明し、そこから滑らかさ、最大値原理、ディリクレ問題の解の一意性を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">平均値の性質を使うと、方程式を解かなくても、調和関数の多くの性質がわかります。正則関数で学んだコーシーの積分公式と同じように、内部の値が周りの値で決まるのです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">平均値定理</h2>

            <p className="leading-relaxed">
                <InlineMath math="B_r(x_0)" /> を中心 <InlineMath math="x_0" />、半径 <InlineMath math="r" /> の開球、<InlineMath math="\omega_n" /> を単位球面の面積（<InlineMath math="\omega_2 = 2\pi" />、<InlineMath math="\omega_3 = 4\pi" />）とします。半径 <InlineMath math="r" /> の球面の面積は <InlineMath math="\omega_nr^{n-1}" />、球の体積は <InlineMath math="\omega_nr^n/n" /> です。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (平均値定理)">
                <p><InlineMath math="u" /> を開集合 <InlineMath math="\Omega" /> 上の調和関数とし、閉球 <InlineMath math="\bar{B}_r(x_0) \subset \Omega" /> とする。このとき</p>
                <BlockMath math="\begin{aligned} u(x_0) &= \frac{1}{\omega_nr^{n-1}}\int_{\partial B_r(x_0)}u\,dS \\ &= \frac{n}{\omega_nr^n}\int_{B_r(x_0)}u\,dx \end{aligned}" />
                <p>である。すなわち <InlineMath math="u(x_0)" /> は球面上の平均とも球体上の平均とも等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>球面平均。</b> <InlineMath math="0 < s \le r" /> に対し、単位球面上の点 <InlineMath math="\omega" /> を使って</p>
                <BlockMath math="\phi(s) = \frac{1}{\omega_n}\int_{|\omega|=1}u(x_0 + s\omega)\,dS(\omega)" />
                <p>とおく。これは半径 <InlineMath math="s" /> の球面上の平均である。積分記号下で微分すると</p>
                <BlockMath math="\begin{aligned} \phi'(s) &= \frac{1}{\omega_n}\int_{|\omega|=1}\nabla u(x_0 + s\omega)\cdot\omega\,dS(\omega) \\ &= \frac{1}{\omega_ns^{n-1}}\int_{\partial B_s(x_0)}\frac{\partial u}{\partial\nu}\,dS \end{aligned}" />
                <p>である（<InlineMath math="\nu" /> は外向き単位法線）。発散定理から右辺は <InlineMath math="\displaystyle \frac{1}{\omega_ns^{n-1}}\int_{B_s(x_0)}\Delta u\,dx = 0" /> なので、<InlineMath math="\phi" /> は定数である。<InlineMath math="u" /> の連続性から <InlineMath math="s \to +0" /> で <InlineMath math="\phi(s) \to u(x_0)" /> なので、<InlineMath math="\phi(r) = u(x_0)" /> である。</p>
                <p><b>球体平均。</b> 球面ごとに積分すると</p>
                <BlockMath math="\int_{B_r(x_0)}u\,dx = \int_0^r\omega_ns^{n-1}\phi(s)\,ds = \frac{\omega_nr^n}{n}u(x_0)" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">定理の意味をつかむために、平均値を実際に積分して、中心の値と比べます。</p>

            <p className="leading-relaxed">
                具体的な関数で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.2-1 (円周平均の計算)">
                <p>(1) <InlineMath math="u = x^2 - y^2" /> の原点中心、半径 <InlineMath math="r" /> の円周上の平均は</p>
                <BlockMath math="\frac{1}{2\pi}\int_0^{2\pi}r^2(\cos^2\theta - \sin^2\theta)\,d\theta = \frac{r^2}{2\pi}\int_0^{2\pi}\cos 2\theta\,d\theta = 0" />
                <p>で、<InlineMath math="u(0) = 0" /> に等しい。</p>
                <p>(2) <InlineMath math="u = e^x\cos y = \mathrm{Re}\,e^z" /> の単位円周上の平均は、<InlineMath math="z = e^{i\theta}" /> とおくと <InlineMath math="\displaystyle \mathrm{Re}\,\frac{1}{2\pi}\int_0^{2\pi}e^{e^{i\theta}}d\theta" /> である。<InlineMath math="\displaystyle e^{e^{i\theta}} = \sum_ke^{ik\theta}/k!" /> を項別に積分すると <InlineMath math="k = 0" /> の項だけが残り、平均は 1 で <InlineMath math="u(0) = 1" /> に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                平均値の性質から、調和関数が無限回微分可能であることが一般次元で示せます。<InlineMath math="\eta" /> を <InlineMath math="|x| < 1" /> に台を持つ <InlineMath math="C^\infty" /> 級の球対称な関数で <InlineMath math="\int\eta = 1" /> となるものとし、<InlineMath math="\eta_\varepsilon(x) = \varepsilon^{-n}\eta(x/\varepsilon)" /> とおきます（軟化子）。
            </p>

            <ContentBox type="corollary" title="Corollary 8.2-1 (調和関数の滑らかさ)">
                <p><InlineMath math="n" /> 次元の開集合上の調和関数は <InlineMath math="C^\infty" /> 級である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in \Omega" /> で <InlineMath math="\bar{B}_\varepsilon(x) \subset \Omega" /> とする。<InlineMath math="\eta_\varepsilon(y) = \tilde{\eta}(|y|)" /> と書き、球面ごとに積分して Theorem 8.2-1 を使うと</p>
                <BlockMath math="\begin{aligned} (\eta_\varepsilon * u)(x) &= \int_0^\varepsilon\tilde{\eta}(s)\int_{\partial B_s(x)}u\,dS\,ds \\ &= u(x)\int_0^\varepsilon\tilde{\eta}(s)\,\omega_ns^{n-1}\,ds = u(x) \end{aligned}" />
                <p>である（最後の積分は <InlineMath math="\int\eta_\varepsilon = 1" />）。<InlineMath math="\eta_\varepsilon * u = \int\eta_\varepsilon(x - y)u(y)\,dy" /> は、<InlineMath math="\eta_\varepsilon" /> が <InlineMath math="C^\infty" /> 級なので積分記号下で何回でも微分でき、<InlineMath math="x" /> の近くで <InlineMath math="C^\infty" /> 級である。よって <InlineMath math="u" /> も <InlineMath math="C^\infty" /> 級である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">平均という操作は、値をならす働きをもちます。そこから滑らかさが従いました。同じ事実は、内部で突出した値が現れないことも意味します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最大値原理と一意性</h2>

            <p className="leading-relaxed">
                ある点の値が周りの平均に等しいなら、その点が最大になるのは周りがすべて同じ値のときだけです。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (強最大値原理)">
                <p>(1) <InlineMath math="\Omega" /> を連結な開集合、<InlineMath math="u" /> を <InlineMath math="\Omega" /> 上の調和関数とする。<InlineMath math="u" /> が <InlineMath math="\Omega" /> の点で最大値 <InlineMath math="\displaystyle M = \sup_\Omega u" /> をとるならば、<InlineMath math="u" /> は定数である。</p>
                <p>(2) <InlineMath math="\Omega" /> が有界で、<InlineMath math="u \in C^2(\Omega) \cap C(\bar{\Omega})" /> が <InlineMath math="\Omega" /> で調和ならば、<InlineMath math="\displaystyle \max_{\bar{\Omega}}u = \max_{\partial\Omega}u" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="S = \{x \in \Omega : u(x) = M\}" /> とおく。仮定から <InlineMath math="S" /> は空でなく、<InlineMath math="u" /> の連続性から <InlineMath math="\Omega" /> の閉集合である。<InlineMath math="x_0 \in S" /> とし <InlineMath math="\bar{B}_r(x_0) \subset \Omega" /> とすると、Theorem 8.2-1 から</p>
                <BlockMath math="0 = u(x_0) - M = \frac{n}{\omega_nr^n}\int_{B_r(x_0)}(u - M)\,dx" />
                <p>である。被積分関数は連続で 0 以下なので、<InlineMath math="B_r(x_0)" /> で <InlineMath math="u = M" /> であり、<InlineMath math="S" /> は開集合である。<InlineMath math="\Omega" /> は連結なので <InlineMath math="S = \Omega" /> である。</p>
                <p>(2) <InlineMath math="\bar{\Omega}" /> はコンパクトなので <InlineMath math="u" /> はどこかで最大値をとる。それが境界上なら主張は成り立つ。内部の点 <InlineMath math="x_0" /> でとるなら、<InlineMath math="x_0" /> を含む <InlineMath math="\Omega" /> の連結成分で (1) から <InlineMath math="u" /> は定数であり、連続性からその成分の境界（<InlineMath math="\partial\Omega" /> に含まれる）でも同じ値をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="-u" /> に適用すれば、最小値についても同じことが成り立ちます。
            </p>

            <ContentBox type="example" title="Example 8.2-2 (鞍点と境界での最大値)">
                <p>単位円板で <InlineMath math="u = x^2 - y^2" /> を考える。境界上では <InlineMath math="u = \cos 2\theta" /> なので、最大値 1 は <InlineMath math="(\pm 1, 0)" /> で、最小値 <InlineMath math="-1" /> は <InlineMath math="(0, \pm 1)" /> でとられる。原点では <InlineMath math="\nabla u = 0" /> だが、<InlineMath math="x" /> 方向には極小、<InlineMath math="y" /> 方向には極大の鞍点であり、極値ではない。調和関数の臨界点は、このように鞍点になる。</p>
            </ContentBox>

            <p className="leading-relaxed">境界のデータから内部の解が定まることを確認します。</p>

            <p className="leading-relaxed">
                最大値原理から、ディリクレ問題の解の一意性と安定性が従います。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-3 (ディリクレ問題の解の一意性と安定性)">
                <p><InlineMath math="\Omega" /> を有界な開集合とし、<InlineMath math="u_1, u_2 \in C^2(\Omega) \cap C(\bar{\Omega})" /> が <InlineMath math="\Omega" /> で同じ方程式 <InlineMath math="\Delta u = f" /> を満たし、境界で <InlineMath math="u_i = g_i" /> とする。このとき</p>
                <BlockMath math="\sup_{\Omega}|u_1 - u_2| \le \sup_{\partial\Omega}|g_1 - g_2|" />
                <p>である。特に <InlineMath math="g_1 = g_2" /> なら <InlineMath math="u_1 = u_2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = u_1 - u_2" /> は <InlineMath math="\Omega" /> で調和で、境界で <InlineMath math="g_1 - g_2" /> に等しい。<InlineMath math="\displaystyle m = \sup_{\partial\Omega}|g_1 - g_2|" /> とすると、Theorem 8.2-2 (2) を <InlineMath math="w" /> と <InlineMath math="-w" /> に使って <InlineMath math="w \le m" />、<InlineMath math="-w \le m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                平均値の性質は、調和関数を特徴づけるほど強い性質です。
            </p>

            <ContentBox type="remark" title="平均値の性質の逆とリウヴィルの定理">
                <p>逆に、連続関数がすべての球で平均値の性質を満たせば、その関数は調和です。また平均値定理からリウヴィルの定理「<InlineMath math="\mathbb{R}^n" /> 全体で有界な調和関数は定数である」が導かれます。2 点を中心とする大きな同じ半径の球で球体平均を比べると、2 つの球の重ならない部分の体積の割合が半径とともに 0 に近づくからです。複素解析のリウヴィルの定理（有界な整関数は定数）の実関数版です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「平均値定理と最大値原理」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §8.3 では「ディリクレ問題とノイマン問題」を扱います。
            </p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>調和関数の値は、球面上の平均とも球体上の平均とも等しい（平均値定理）。</li>
                    <li>平均値の性質から、調和関数は一般次元で <InlineMath math="C^\infty" /> 級である。</li>
                    <li>連結な領域で内部に最大値をとる調和関数は定数であり、有界領域では最大値・最小値は境界でとられる。</li>
                    <li>ディリクレ問題の解は一意で、境界値の差で解の差が抑えられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
