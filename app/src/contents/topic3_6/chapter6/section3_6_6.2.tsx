import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NoethersTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §6.1 で、汎関数が 1 パラメータ変換群で不変であることを定式化しました。この節では、不変性があれば E-L 方程式の解に沿って保存される量が、無限小生成子から具体的な式で得られることを証明します。これがネーターの定理です。定理を述べた後、いくつかの対称性について保存量を計算します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネーターの定理</h2>

            <p className="leading-relaxed">
                以下では <InlineMath math="F(x, u, p)" />（<InlineMath math="u, p \in \mathbb{R}^n" />）を <InlineMath math="C^2" /> 級とし、<InlineMath math="F" /> の <InlineMath math="p_k" /> についての偏導関数を <InlineMath math="F_{u_k'}" /> と書きます。保存量は、生成子 <InlineMath math="(\xi, \phi)" /> と <InlineMath math="F" /> の偏導関数だけで書けます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ネーターの定理)">
                <p>汎関数 <InlineMath math="J[u] = \int F(x, u, u')\,dx" /> が、無限小生成子 <InlineMath math="(\xi, \phi_1, \ldots, \phi_n)" /> をもつ 1 パラメータ変換群で不変であるとする。このとき、E-L 方程式 <InlineMath math="\frac{d}{dx}F_{u_k'} = F_{u_k}" />（<InlineMath math="k = 1, \ldots, n" />）の任意の <InlineMath math="C^2" /> 級の解 <InlineMath math="u" /> に沿って</p>
                <BlockMath math="I = \sum_{k=1}^nF_{u_k'}\phi_k + \Big(F - \sum_{k=1}^nu_k'F_{u_k'}\Big)\xi" />
                <p>は一定である。ここで <InlineMath math="F" /> とその偏導関数は <InlineMath math="(x, u(x), u'(x))" /> で、<InlineMath math="\xi, \phi_k" /> は <InlineMath math="(x, u(x))" /> で評価する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（被積分関数の恒等式）</b> 解 <InlineMath math="u" /> の定義域を <InlineMath math="[a, b]" /> とし、<InlineMath math="X(s, x) = X_s(x, u(x))" />、<InlineMath math="U(s, x) = U_s(x, u(x))" /> とおく。不変性を区間 <InlineMath math="[a, c]" />（<InlineMath math="a < c \le b" />）に適用すると、十分小さい <InlineMath math="|s|" /> に対して</p>
                <BlockMath math="\int_a^cF\Big(X, U, \frac{U_x}{X_x}\Big)X_x\,dx = \int_a^cF(x, u, u')\,dx" />
                <p>である。両辺を <InlineMath math="c" /> で微分すると、すべての <InlineMath math="x" /> で</p>
                <BlockMath math="F\Big(X, U, \frac{U_x}{X_x}\Big)X_x = F(x, u, u')" />
                <p>が成り立つ。右辺は <InlineMath math="s" /> によらない。</p>
                <p><b>Step 2（<InlineMath math="s = 0" /> での微分）</b> <InlineMath math="\bar{\xi}(x) = \xi(x, u(x))" />、<InlineMath math="\bar{\phi}_k(x) = \phi_k(x, u(x))" /> とおく。<InlineMath math="s = 0" /> では <InlineMath math="X = x" />、<InlineMath math="U = u" />、<InlineMath math="X_x = 1" />、<InlineMath math="U_x = u'" /> であり、<InlineMath math="\Phi" /> が <InlineMath math="C^2" /> 級なので微分の順序を交換でき、<InlineMath math="\partial_sX_x = \bar{\xi}'" />、<InlineMath math="\partial_sU_{k,x} = \bar{\phi}_k'" /> である。よって</p>
                <BlockMath math="\partial_s\Big(\frac{U_{k,x}}{X_x}\Big)\Big|_{s=0} = \bar{\phi}_k' - u_k'\bar{\xi}'" />
                <p>で、Step 1 の左辺を <InlineMath math="s" /> で微分して <InlineMath math="s = 0" /> とおくと</p>
                <BlockMath math="\begin{aligned} 0 = F_x\bar{\xi} &+ \sum_kF_{u_k}\bar{\phi}_k \\ &+ \sum_kF_{u_k'}(\bar{\phi}_k' - u_k'\bar{\xi}') + F\bar{\xi}' \end{aligned}" />
                <p>を得る。これを (*) とする。</p>
                <p><b>Step 3（<InlineMath math="I" /> の導関数）</b> E-L 方程式から <InlineMath math="(F_{u_k'})' = F_{u_k}" /> である。また連鎖律と E-L 方程式から</p>
                <BlockMath math="\begin{aligned} \frac{d}{dx}F &= F_x + \sum_kF_{u_k}u_k' + \sum_kF_{u_k'}u_k'', \\ \frac{d}{dx}\sum_ku_k'F_{u_k'} &= \sum_ku_k''F_{u_k'} + \sum_ku_k'F_{u_k} \end{aligned}" />
                <p>なので、<InlineMath math="\displaystyle \frac{d}{dx}\big(F - \sum_ku_k'F_{u_k'}\big) = F_x" /> である。これらを使って <InlineMath math="I" /> を微分すると</p>
                <BlockMath math="\begin{aligned} \frac{dI}{dx} &= \sum_kF_{u_k}\bar{\phi}_k + \sum_kF_{u_k'}\bar{\phi}_k' \\ &\quad + F_x\bar{\xi} + \Big(F - \sum_ku_k'F_{u_k'}\Big)\bar{\xi}' \end{aligned}" />
                <p>である。右辺は (*) の右辺を並べ替えたものなので 0 である。よって <InlineMath math="I" /> は一定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の要点は、不変性から得られる恒等式 (*) が任意の関数 <InlineMath math="u" /> について成り立ち、E-L 方程式を満たす <InlineMath math="u" /> ではそれがちょうど <InlineMath math="dI/dx = 0" /> になることです。
            </p>

            <ContentBox type="remark" title="定理の歴史と意義">
                <p>この定理は 1918 年にエミー・ネーターによって証明されました。動機は、一般相対性理論でエネルギー保存則がどのように成り立つかという、ヒルベルトとクラインが提起した問題でした。同じ論文には、時空の各点で独立に選べる無限次元の対称性（ゲージ対称性）を扱う第 2 定理も含まれています。第 2 定理は、保存量ではなく E-L 方程式の間の恒等式を与えます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">保存量の計算手順</h2>

            <p className="leading-relaxed">
                ネーターの定理を使うには、(1) 不変性を確かめ、(2) 生成子 <InlineMath math="(\xi, \phi)" /> を求め、(3) <InlineMath math="I" /> の式に代入します。まず、既に知っている保存量が再現されることを確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-1 (ベルトラミの公式の再導出)">
                <p><InlineMath math="F = F(u, u')" />（<InlineMath math="n = 1" />）は <InlineMath math="x" /> 方向の平行移動で不変である（Example 6.1-4）。生成子は <InlineMath math="(\xi, \phi) = (1, 0)" /> なので</p>
                <BlockMath math="I = F - u'F_{u'}" />
                <p>が保存量である。これはベルトラミの公式（Proposition 2.1-1）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (循環座標)">
                <p><InlineMath math="F = F(x, u')" />（<InlineMath math="n = 1" />）が <InlineMath math="u" /> を含まないとき、<InlineMath math="\Phi_s(x, u) = (x, u + s)" /> では <InlineMath math="U' = u'" /> なので <InlineMath math="J" /> は不変である。生成子は <InlineMath math="(0, 1)" /> なので、<InlineMath math="I = F_{u'}" /> が保存量である。このように <InlineMath math="F" /> に現れない変数を<b>循環座標</b>という。E-L 方程式 <InlineMath math="(F_{u'})' = F_u = 0" /> からも直接わかる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (力学のエネルギー)">
                <p><InlineMath math="L = \frac{m}{2}u'^2 - V(u)" />（<InlineMath math="x" /> は時刻）は時刻を含まないので、Example 6.2-1 と同じ生成子 <InlineMath math="(1, 0)" /> から</p>
                <BlockMath math="I = L - u'\cdot mu' = -\Big(\frac{m}{2}u'^2 + V(u)\Big)" />
                <p>が保存される。符号を除いて、運動エネルギーと位置エネルギーの和である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ネーターの定理は、独立変数と未知関数を同時に動かす変換にも使えます。この場合、ベルトラミの公式や循環座標だけからは見つけにくい保存量が得られます。
            </p>

            <ContentBox type="example" title="Example 6.2-4 (拡大対称性)">
                <p><InlineMath math="k > 0" /> とし、<InlineMath math="u > 0" /> で <InlineMath math="L = \frac{1}{2}\dot{u}^2 - \frac{k}{u^2}" /> を考える。変換 <InlineMath math="\Phi_s(t, u) = (e^{2s}t, e^su)" /> では <InlineMath math="T' = e^{2s}" />、<InlineMath math="U' = e^s\dot{u}" /> なので</p>
                <BlockMath math="\begin{aligned} &L\Big(U, \frac{U'}{T'}\Big)T' \\ &= \Big(\frac{e^{-2s}\dot{u}^2}{2} - \frac{ke^{-2s}}{u^2}\Big)e^{2s} = L \end{aligned}" />
                <p>であり、作用は不変である。生成子は <InlineMath math="(\xi, \phi) = (2t, u)" />、エネルギーを <InlineMath math="E = \frac{1}{2}\dot{u}^2 + \frac{k}{u^2}" /> とすると <InlineMath math="L - \dot{u}L_{\dot{u}} = -E" /> なので</p>
                <BlockMath math="I = \dot{u}\cdot u - E\cdot 2t = u\dot{u} - 2Et" />
                <p>が保存量である。E-L 方程式 <InlineMath math="\ddot{u} = 2k/u^3" /> で直接確かめると、<InlineMath math="E" /> は一定で</p>
                <BlockMath math="\frac{d}{dt}(u\dot{u}) = \dot{u}^2 + u\ddot{u} = \dot{u}^2 + \frac{2k}{u^2} = 2E" />
                <p>なので、確かに <InlineMath math="\frac{d}{dt}(u\dot{u} - 2Et) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.2-4 の 2 つの保存量 <InlineMath math="E" /> と <InlineMath math="I" /> を組み合わせると、<InlineMath math="\frac{d}{dt}(u^2) = 2u\dot{u} = 2(I + 2Et)" /> から <InlineMath math="u^2" /> が <InlineMath math="t" /> の 2 次式で表され、方程式を積分せずに解が求まります。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ネーターの定理: 汎関数が生成子 <InlineMath math="(\xi, \phi)" /> の変換群で不変なら、<InlineMath math="I = \sum F_{u_k'}\phi_k + (F - \sum u_k'F_{u_k'})\xi" /> が保存される。</li>
                    <li>証明は、不変性の式を <InlineMath math="s = 0" /> で微分した恒等式が、E-L 方程式のもとで <InlineMath math="dI/dx = 0" /> になることを示す。</li>
                    <li><InlineMath math="(1, 0)" /> からはベルトラミの公式が、<InlineMath math="(0, 1)" /> からは循環座標の運動量の保存が得られる。</li>
                    <li>拡大対称性のように <InlineMath math="x" /> と <InlineMath math="u" /> を同時に動かす変換からも保存量が得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
