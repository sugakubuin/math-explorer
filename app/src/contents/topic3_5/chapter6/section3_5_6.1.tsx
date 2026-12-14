import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WaveEquationDerivation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章では、双曲型方程式の代表である波動方程式を扱います。まず、張った弦の小さな振動から 1 次元波動方程式を導き、その解が「形を保って進む波」を表すことを確かめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">弦楽器の弦をはじくと、形が崩れるのではなく、波が往復して音が出ます。この振る舞いを式にするには、弦の小さな部分に働く力を考え、ニュートンの運動方程式を適用します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">弦の運動方程式の導出</h2>

            <p className="leading-relaxed">
                弦が <InlineMath math="x" /> 軸に沿って張られ、各点が縦方向にだけ変位 <InlineMath math="u(x, t)" /> で動くとします。弦の張力の大きさを <InlineMath math="T" />（一定）、単位長さあたりの質量（線密度）を <InlineMath math="\rho" /> とします。
            </p>

            <ContentBox type="example" title="Example 6.1-1 (弦の運動方程式)">
                <p>区間 <InlineMath math="[x, x + \Delta x]" /> の弦の小片を考える。両端に働く張力は弦の接線方向を向き、その縦成分は <InlineMath math="T\sin\theta" />（<InlineMath math="\theta" /> は接線と <InlineMath math="x" /> 軸のなす角）である。振幅が小さく <InlineMath math="\theta" /> が小さいとき <InlineMath math="\sin\theta \approx \tan\theta = u_x" /> なので、小片に働く縦方向の力は</p>
                <BlockMath math="T\big(u_x(x + \Delta x, t) - u_x(x, t)\big)" />
                <p>である。小片の質量は <InlineMath math="\rho\Delta x" />、加速度は <InlineMath math="u_{tt}" /> なので、ニュートンの運動方程式から</p>
                <BlockMath math="\rho\Delta x\,u_{tt} = T\big(u_x(x + \Delta x, t) - u_x(x, t)\big)" />
                <p>である。<InlineMath math="\Delta x" /> で割って <InlineMath math="\Delta x \to 0" /> とすると</p>
                <BlockMath math="u_{tt} = c^2u_{xx}, \qquad c = \sqrt{T/\rho}" />
                <p>を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">張力と質量の釣り合いから、この形が現れました。</p>

            <p className="leading-relaxed">
                導いた方程式を定義として述べます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (1 次元波動方程式)">
                <p>定数 <InlineMath math="c > 0" /> に対する方程式</p>
                <BlockMath math="u_{tt} = c^2u_{xx}" />
                <p>を<b>1 次元波動方程式</b>といい、<InlineMath math="c" /> を<b>波速</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (進行波)">
                <p><InlineMath math="F" /> を <InlineMath math="C^2" /> 関数として <InlineMath math="u = F(x - ct)" /> とおくと、<InlineMath math="u_{tt} = c^2F''" />、<InlineMath math="u_{xx} = F''" /> なので解である。<InlineMath math="u(x + ct, t) = F(x) = u(x, 0)" /> なので、時刻 <InlineMath math="t" /> の波形は初期の波形を <InlineMath math="ct" /> だけ右に平行移動したものであり、形を保って速さ <InlineMath math="c" /> で右に進む波を表す。同様に <InlineMath math="G(x + ct)" /> は左に進む波である。§4.4 で見たように、一般解はこの 2 つの和である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                波速 <InlineMath math="c = \sqrt{T/\rho}" /> は、張力が大きいほど、弦が軽いほど大きくなります。
            </p>

            <ContentBox type="remark" title="波速の意味">
                <p>張力 <InlineMath math="T = 70" /> N、線密度 <InlineMath math="\rho = 4 \times 10^{-4}" /> kg/m の弦では <InlineMath math="c = \sqrt{70/(4 \times 10^{-4})} \approx 418" /> m/s です。長さ <InlineMath math="L = 0.65" /> m の弦の両端を固定すると、基本振動数は <InlineMath math="c/(2L) \approx 322" /> Hz になります（§6.3）。ギターの弦を強く張ると音が高くなり、太く重い弦ほど音が低いのは、この式の通りです。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">方程式が得られ、決まった速さで進む波が解になることがわかりました。次に、解をまとめて扱うための一般的な性質を確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">方程式の基本性質</h2>

            <p className="leading-relaxed">
                波動方程式は線形で係数が定数なので、解からいろいろな操作で新しい解が作れます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (線形性と対称性)">
                <p><InlineMath math="u, v" /> を波動方程式の <InlineMath math="C^2" /> 解とする。次も解である。</p>
                <p>(1) 線形結合 <InlineMath math="\alpha u + \beta v" /></p>
                <p>(2) 平行移動 <InlineMath math="u(x - x_0, t - t_0)" /></p>
                <p>(3) 時間反転 <InlineMath math="u(x, -t)" /> と空間反転 <InlineMath math="u(-x, t)" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は重ね合わせの原理（Proposition 4.1-1）である。(2) は合成関数の微分で偏導関数が平行移動するだけなので明らかである。(3) <InlineMath math="w(x, t) = u(x, -t)" /> とおくと <InlineMath math="w_t = -u_t(x, -t)" />、<InlineMath math="w_{tt} = u_{tt}(x, -t)" /> で符号が 2 回変わるので、<InlineMath math="w_{tt} = c^2w_{xx}" /> である。空間反転も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">境界条件の有無によって、解の表し方は大きく変わります。</p>

            <p className="leading-relaxed">
                時間反転で解が解に移ることは、波動現象が可逆であることを意味します。これは熱方程式（§7.1）と大きく異なる点です。有限の長さの弦では、境界条件を課します。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (有限な弦の定在波)">
                <p>長さ <InlineMath math="L" /> の弦の両端を固定すると、問題は</p>
                <BlockMath math="\begin{aligned} &u_{tt} = c^2u_{xx} \quad (0 < x < L), \\ &u(0, t) = u(L, t) = 0, \\ &u(x, 0) = f(x), \quad u_t(x, 0) = g(x) \end{aligned}" />
                <p>となる。<InlineMath math="u_n = \sin(n\pi x/L)\cos(n\pi ct/L)" /> は <InlineMath math="(u_n)_{tt} = -(n\pi c/L)^2u_n = c^2(u_n)_{xx}" /> を満たし、<InlineMath math="x = 0, L" /> で 0 なので、境界条件を満たす解である。各点が同じ位相で振動し、波形が進まないので<b>定在波</b>という。積和公式から <InlineMath math="u_n = \frac{1}{2}(\sin\frac{n\pi(x + ct)}{L} + \sin\frac{n\pi(x - ct)}{L})" /> であり、左右に進む 2 つの波の和でもある。</p>
            </ContentBox>

            <p className="leading-relaxed">全直線の場合は境界を気にする必要がないので、波の伝わり方の本質がはっきり見えます。有限の弦では、端で反射した波が重なり合います。</p>

            <p className="leading-relaxed">
                次節では全直線での初期値問題を、§6.3 では有限な弦の初期境界値問題を一般の初期値について解きます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>張力 <InlineMath math="T" />、線密度 <InlineMath math="\rho" /> の弦の小さな振動は、波速 <InlineMath math="c = \sqrt{T/\rho}" /> の波動方程式 <InlineMath math="u_{tt} = c^2u_{xx}" /> に従う。</li>
                    <li><InlineMath math="F(x - ct)" /> と <InlineMath math="G(x + ct)" /> は形を保って速さ <InlineMath math="c" /> で進む波である。</li>
                    <li>解の線形結合、平行移動、時間反転も解であり、波動現象は可逆である。</li>
                    <li>両端を固定した弦では、定在波 <InlineMath math="\sin(n\pi x/L)\cos(n\pi ct/L)" /> が解になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
