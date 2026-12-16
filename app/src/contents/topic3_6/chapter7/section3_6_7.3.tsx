import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MultipleConstraints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §7.2 では積分制約が 1 つの場合を扱いました。この節では、まず積分制約が複数ある場合に乗数法則を拡張します。次に、積分ではなく各点 <InlineMath math="x" /> ごとに課される制約（ホロノミック制約）を扱います。この場合、乗数は定数ではなく <InlineMath math="x" /> の関数になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複数の積分制約</h2>

            <p className="leading-relaxed">
                制約が <InlineMath math="G_1[u] = \ell_1, \ldots, G_k[u] = \ell_k" /> の <InlineMath math="k" /> 個あるときは、<InlineMath math="k" /> 個の方向で係数を調節して制約を保ちます。それには、制約の第一変分が互いに独立である必要があります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (複数のラグランジュ乗数)">
                <p><InlineMath math="\displaystyle G_i[u] = \int_a^bg_i(x, u, u')\,dx" />（<InlineMath math="g_i" /> は <InlineMath math="C^2" /> 級、<InlineMath math="i = 1, \ldots, k" />）とする。<InlineMath math="u" /> が境界条件と制約 <InlineMath math="G_i[u] = \ell_i" />（<InlineMath math="i = 1, \ldots, k" />）のもとで <InlineMath math="J" /> の弱極値を与え、<InlineMath math="C^2_0[a, b]" /> 上の線形汎関数 <InlineMath math="\delta G_1[u; \cdot], \ldots, \delta G_k[u; \cdot]" /> が 1 次独立であるとする。このとき定数 <InlineMath math="\lambda_1, \ldots, \lambda_k" /> があって、<InlineMath math="u" /> は <InlineMath math="\displaystyle F - \sum_i\lambda_ig_i" /> の E-L 方程式を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（方向の選択）</b> 写像 <InlineMath math="T(\eta) = (\delta G_1[u; \eta], \ldots, \delta G_k[u; \eta])" /> は <InlineMath math="C^2_0[a, b]" /> から <InlineMath math="\mathbb{R}^k" /> への線形写像である。像が <InlineMath math="\mathbb{R}^k" /> 全体でなければ、像に直交する非零ベクトル <InlineMath math="c" /> があり、<InlineMath math="\displaystyle \sum_ic_i\delta G_i[u; \cdot] = 0" /> となって 1 次独立性に反する。よって <InlineMath math="T(\eta_j) = e_j" />（標準基底）となる <InlineMath math="\eta_1, \ldots, \eta_k" /> がとれ、行列 <InlineMath math="M = (\delta G_i[u; \eta_j])" /> は単位行列で正則である。</p>
                <p><b>Step 2（陰関数定理）</b> 任意の <InlineMath math="\eta_0 \in C^2_0[a, b]" /> に対し</p>
                <BlockMath math="\begin{aligned} \Phi(\varepsilon) &= J\Big[u + \sum_{j=0}^k\varepsilon_j\eta_j\Big], \\ \Psi_i(\varepsilon) &= G_i\Big[u + \sum_{j=0}^k\varepsilon_j\eta_j\Big] \end{aligned}" />
                <p>とおく（<InlineMath math="\varepsilon = (\varepsilon_0, \ldots, \varepsilon_k)" />）。<InlineMath math="(\varepsilon_1, \ldots, \varepsilon_k)" /> についての <InlineMath math="\Psi" /> のヤコビ行列は原点で <InlineMath math="M" /> なので、陰関数定理から <InlineMath math="C^1" /> 級関数 <InlineMath math="\theta_j(\varepsilon_0)" />（<InlineMath math="\theta_j(0) = 0" />）があって、<InlineMath math="\varepsilon_j = \theta_j(\varepsilon_0)" /> とすれば制約が保たれる。</p>
                <p><b>Step 3（乗数の決定）</b> <InlineMath math="\varepsilon_0 \mapsto \Phi(\varepsilon_0, \theta(\varepsilon_0))" /> は <InlineMath math="0" /> で極値をとるので <InlineMath math="\displaystyle \Phi_0 + \sum_j\Phi_j\theta_j'(0) = 0" /> である。また制約を微分して <InlineMath math="\displaystyle \Psi_{i,0} + \sum_j\Psi_{i,j}\theta_j'(0) = 0" /> である。ここで添字は原点での偏導関数で、<InlineMath math="\Psi_{i,j} = M_{ij} = \delta_{ij}" /> なので <InlineMath math="\theta_i'(0) = -\Psi_{i,0}" /> である。<InlineMath math="\lambda_i = \Phi_i = \delta J[u; \eta_i]" /> とおくと</p>
                <BlockMath math="\delta J[u; \eta_0] - \sum_i\lambda_i\,\delta G_i[u; \eta_0] = 0" />
                <p>で、<InlineMath math="\lambda_i" /> は <InlineMath math="\eta_0" /> によらない。Theorem 2.1-1 から結論が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                制約が 2 つの例で、乗数を実際に決めてみます。
            </p>

            <ContentBox type="example" title="Example 7.3-1 (2 つの積分制約)">
                <p><InlineMath math="\displaystyle J[u] = \int_0^1u'^2\,dx" /> を <InlineMath math="\displaystyle \int_0^1u\,dx = 0" />、<InlineMath math="\displaystyle \int_0^1xu\,dx = 1" />、<InlineMath math="u(0) = u(1) = 0" /> のもとで最小化する。<InlineMath math="g_1 = u" />、<InlineMath math="g_2 = xu" /> の第一変分 <InlineMath math="\int\eta" />、<InlineMath math="\int x\eta" /> は 1 次独立である。<InlineMath math="u'^2 - \lambda_1u - \lambda_2xu" /> の E-L 方程式は <InlineMath math="2u'' = -\lambda_1 - \lambda_2x" /> で、<InlineMath math="u" /> は 3 次式である。<InlineMath math="u(0) = u(1) = 0" /> から <InlineMath math="u = x(1 - x)(\alpha + \beta x)" /> と書け、</p>
                <BlockMath math="\int_0^1u\,dx = \frac{\alpha}{6} + \frac{\beta}{12} = 0" />
                <p>から <InlineMath math="\alpha = -\beta/2" />、すなわち <InlineMath math="u = \frac{\beta}{2}x(1 - x)(2x - 1)" /> である。<InlineMath math="\displaystyle \int_0^1x^2(1 - x)(2x - 1)\,dx = \frac{3}{4} - \frac{1}{3} - \frac{2}{5} = \frac{1}{60}" /> なので、第 2 の制約から <InlineMath math="\beta/2 = 60" /> で</p>
                <BlockMath math="u = 60x(1 - x)(2x - 1)" />
                <p>である。<InlineMath math="u'' = 360 - 720x" /> から <InlineMath math="\lambda_1 = -720" />、<InlineMath math="\lambda_2 = 1440" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホロノミック制約</h2>

            <p className="leading-relaxed">
                曲面上の最短経路や、糸につながれた質点の運動では、未知関数が各点で方程式を満たさなければなりません。このような制約は積分制約とは性質が異なります。
            </p>

            <ContentBox type="definition" title="Definition 7.3-1 (ホロノミック制約)">
                <p>未知関数 <InlineMath math="u = (u_1, u_2)" /> に対し、<InlineMath math="C^2" /> 級関数 <InlineMath math="g(x, u_1, u_2)" /> を用いて</p>
                <BlockMath math="g(x, u_1(x), u_2(x)) = 0 \quad (a \le x \le b)" />
                <p>と各点で課される制約を<b>ホロノミック制約（holonomic constraint）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (振り子)">
                <p>長さ <InlineMath math="l" /> の糸の先につけた質点が鉛直面内で運動するとき、支点を原点とすると、質点の位置 <InlineMath math="(x(t), y(t))" /> は各時刻で</p>
                <BlockMath math="g(x, y) = x^2 + y^2 - l^2 = 0" />
                <p>を満たす。これはホロノミック制約である。質点は円の上しか動けないので、自由度は 2 から 1 に減る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ホロノミック制約は各点の条件なので、乗数も各点ごとに異なってよく、<InlineMath math="x" /> の関数になります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (乗数関数)">
                <p><InlineMath math="F(x, u_1, u_2, u_1', u_2')" /> を <InlineMath math="C^2" /> 級とし、<InlineMath math="C^2" /> 級の曲線 <InlineMath math="(u_1, u_2)" /> は制約 <InlineMath math="g = 0" /> を満たし、制約を満たして端点を固定した曲線の中で <InlineMath math="\int F\,dx" /> の弱極値を与えるとする。曲線に沿って <InlineMath math="g_{u_2} \ne 0" /> ならば、連続関数 <InlineMath math="\lambda(x)" /> があって</p>
                <BlockMath math="F_{u_k} - \frac{d}{dx}F_{u_k'} = \lambda(x)\,g_{u_k} \quad (k = 1, 2)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E_k = F_{u_k} - \frac{d}{dx}F_{u_k'}" /> とおく。<InlineMath math="\lambda = E_2/g_{u_2}" /> と定めると <InlineMath math="\lambda" /> は連続で、<InlineMath math="k = 2" /> の式は成り立つ。<InlineMath math="k = 1" /> の式は各点の性質なので、各点の近くの小区間 <InlineMath math="[c, d]" /> で示せばよい。</p>
                <p><b>Step 1（1 変数の問題への帰着）</b> 陰関数定理から、曲線の近くで <InlineMath math="g = 0" /> は <InlineMath math="u_2 = \theta(x, u_1)" />（<InlineMath math="\theta" /> は <InlineMath math="C^2" /> 級）と解け、<InlineMath math="\theta_{u_1} = -g_{u_1}/g_{u_2}" /> である。<InlineMath math="\eta \in C^2_0[c, d]" /> に対し、<InlineMath math="u_1 + \varepsilon\eta" /> と <InlineMath math="\theta(x, u_1 + \varepsilon\eta)" /> の組は制約を満たし端点も変わらないので、<InlineMath math="u_1" /> は汎関数</p>
                <BlockMath math="K[v] = \int_c^dF\big(x, v, \theta, v', \theta_x + \theta_{u_1}v'\big)\,dx" />
                <p>（<InlineMath math="\theta" /> とその偏導関数は <InlineMath math="(x, v)" /> で評価）の停留関数である。被積分関数の <InlineMath math="v'" /> についての偏導関数 <InlineMath math="F_{u_1'} + F_{u_2'}\theta_{u_1}" /> は曲線に沿って <InlineMath math="x" /> の <InlineMath math="C^1" /> 級関数なので、部分積分と基本補題（Lemma 2.1-1）から <InlineMath math="K" /> の E-L 方程式が成り立つ。</p>
                <p><b>Step 2（E-L 方程式の書き換え）</b> その E-L 方程式は</p>
                <BlockMath math="\begin{aligned} &F_{u_1} + F_{u_2}\theta_{u_1} + F_{u_2'}\big(\theta_{xu_1} + \theta_{u_1u_1}u_1'\big) \\ &= \frac{d}{dx}\big(F_{u_1'} + F_{u_2'}\theta_{u_1}\big) \end{aligned}" />
                <p>である。右辺の <InlineMath math="F_{u_2'}\frac{d}{dx}\theta_{u_1} = F_{u_2'}(\theta_{u_1x} + \theta_{u_1u_1}u_1')" /> は左辺の対応する項と打ち消し合い、<InlineMath math="E_1 + \theta_{u_1}E_2 = 0" /> が残る。よって</p>
                <BlockMath math="E_1 = -\theta_{u_1}E_2 = \frac{g_{u_1}}{g_{u_2}}\lambda g_{u_2} = \lambda g_{u_1}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                乗数関数 <InlineMath math="\lambda(x)" /> には、多くの場合、物理的な意味があります。振り子では、それは糸の張力です。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (振り子の張力)">
                <p>Example 7.3-2 で <InlineMath math="y" /> 軸を鉛直上向きにとると、<InlineMath math="L = \frac{m}{2}(\dot{x}^2 + \dot{y}^2) - mgy" /> である。Theorem 7.3-2 の式は</p>
                <BlockMath math="\begin{aligned} m\ddot{x} &= -2\lambda x, \\ m\ddot{y} &= -mg - 2\lambda y \end{aligned}" />
                <p>である。<InlineMath math="x = l\sin\theta" />、<InlineMath math="y = -l\cos\theta" /> とおき、第 1 式に <InlineMath math="\cos\theta" />、第 2 式に <InlineMath math="\sin\theta" /> を掛けて足すと、<InlineMath math="\lambda" /> の項が消えて</p>
                <BlockMath math="ml\ddot{\theta} = -mg\sin\theta, \quad \text{すなわち} \quad \ddot{\theta} = -\frac{g}{l}\sin\theta" />
                <p>を得る。また第 1 式に <InlineMath math="\sin\theta" />、第 2 式に <InlineMath math="-\cos\theta" /> を掛けて足すと <InlineMath math="-ml\dot{\theta}^2 = -2\lambda l + mg\cos\theta" /> なので</p>
                <BlockMath math="2\lambda l = m(l\dot{\theta}^2 + g\cos\theta)" />
                <p>である。<InlineMath math="-2\lambda(x, y)" /> は質点を支点の方向に引く大きさ <InlineMath math="2\lambda l" /> の力で、これが糸の張力 <InlineMath math="T = m(l\dot{\theta}^2 + g\cos\theta)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                等式の制約に加えて、不等式の制約を考えることもできます。この場合、問題の性質は大きく変わります。
            </p>

            <ContentBox type="remark" title="変分不等式と障害物問題">
                <p>膜を障害物の上に張る問題では、膜の高さ <InlineMath math="u" /> は障害物の高さ <InlineMath math="\psi" /> 以上という制約 <InlineMath math="u \ge \psi" /> を受けます。最小化の解は、膜が障害物に接している部分と離れている部分に分かれ、離れた部分でだけ E-L 方程式が成り立ちます。全体としては、E-L 方程式の代わりに、すべての許容方向 <InlineMath math="v" /> について <InlineMath math="\delta J[u; v - u] \ge 0" /> という<b>変分不等式</b>が成り立ちます。接触部分の境界は未知であり、自由境界問題として偏微分方程式で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「複数制約の場合」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第8章では「多重積分汎関数と楕円型方程式への接続」を学びます。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>積分制約が <InlineMath math="k" /> 個あり、その第一変分が 1 次独立なら、定数 <InlineMath math="\lambda_1, \ldots, \lambda_k" /> について <InlineMath math="F - \sum\lambda_ig_i" /> の E-L 方程式が成り立つ。</li>
                    <li>各点で課される制約 <InlineMath math="g(x, u) = 0" /> をホロノミック制約という。</li>
                    <li>ホロノミック制約では、乗数は関数 <InlineMath math="\lambda(x)" /> になり、<InlineMath math="E_k = \lambda g_{u_k}" /> が成り立つ。</li>
                    <li>振り子では、乗数は糸の張力に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
