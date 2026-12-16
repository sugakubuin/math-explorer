import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ChristoffelSymbols() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                曲面の 2 階偏微分ベクトル <InlineMath math="\sigma_{ij}" /> は、接平面の成分と、法線方向の成分に分解できます。法線成分は、第二基本形式の係数 <InlineMath math="h_{ij}" /> でした。この節では、接平面の成分の係数としてクリストッフェル記号を定義し、それが第一基本形式だけで書ける（内的である）ことを示します。この事実が、第 5 章の主定理であるガウスの驚異の定理の、出発点になります。以下、パラメータを <InlineMath math="(u^1, u^2) = (u, v)" /> と書き、<InlineMath math="\sigma_i = \partial\sigma/\partial u^i" />、<InlineMath math="\sigma_{ij} = \partial^2\sigma/\partial u^i\partial u^j" /> とします。計量行列を <InlineMath math="g = (g_{ij})" />（<InlineMath math="g_{11} = E, g_{12} = F, g_{22} = G" />）、その逆行列を <InlineMath math="(g^{ij})" /> と書きます。また、同じ添字が上下に現れるときは、<InlineMath math="1" /> から <InlineMath math="2" /> まで和をとります（アインシュタインの規約）。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クリストッフェル記号の定義と内的表示</h2>

            <p className="leading-relaxed">
                <InlineMath math="\{\sigma_1, \sigma_2, N\}" /> は、各点で <InlineMath math="\mathbb{R}^3" /> の基底をなしますから、<InlineMath math="\sigma_{ij}" /> をこの基底で展開できます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (クリストッフェル記号)">
                <p>正則曲面片 <InlineMath math="\sigma" /> に対し、</p>
                <BlockMath math="\sigma_{ij} = \Gamma^1_{ij}\,\sigma_1 + \Gamma^2_{ij}\,\sigma_2 + h_{ij}\,N" />
                <p>を満たす関数 <InlineMath math="\Gamma^k_{ij}" />（<InlineMath math="i, j, k \in \{1, 2\}" />）を、<b>クリストッフェル記号（Christoffel symbols）</b>という。ここで <InlineMath math="h_{ij} = \langle \sigma_{ij}, N \rangle" /> は、第二基本形式の係数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (平面の極座標と球面)">
                <p>平面の極座標 <InlineMath math="\sigma(r, \theta) = (r\cos\theta, r\sin\theta, 0)" /> では、<InlineMath math="\sigma_{rr} = 0" />、<InlineMath math="\sigma_{r\theta} = (-\sin\theta, \cos\theta, 0) = \sigma_\theta/r" />、<InlineMath math="\sigma_{\theta\theta} = -r\sigma_r" /> であるから、</p>
                <BlockMath math="\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = \frac{1}{r}, \qquad \Gamma^r_{\theta\theta} = -r" />
                <p>で、他は <InlineMath math="0" /> である。半径 <InlineMath math="r" /> の球面の球面座標 <InlineMath math="(\theta, \varphi)" /> では、Example 4.1-1 の <InlineMath math="\sigma_{\theta\theta} = -\sigma" />（法線方向のみ）、<InlineMath math="\sigma_{\theta\varphi} = \cot\theta\,\sigma_\varphi" />、<InlineMath math="\sigma_{\varphi\varphi} = -\sin\theta\cos\theta\,\sigma_\theta + (\text{法線成分})" /> から、</p>
                <BlockMath math="\Gamma^\varphi_{\theta\varphi} = \cot\theta, \qquad \Gamma^\theta_{\varphi\varphi} = -\sin\theta\cos\theta" />
                <p>で、他は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義から、クリストッフェル記号は、<InlineMath math="\sigma_{ij}" /> の接成分の内積で、計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (クリストッフェル記号の基本性質)">
                <p>クリストッフェル記号は、<InlineMath math="\Gamma^k_{ij} = \Gamma^k_{ji}" /> を満たし、</p>
                <BlockMath math="\Gamma^k_{ij} = g^{kl}\,\langle \sigma_{ij}, \sigma_l \rangle" />
                <p>で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma_{ij} = \sigma_{ji}" /> であるから、対称性が従う。定義式と <InlineMath math="\sigma_l" /> との内積をとると、<InlineMath math="\langle N, \sigma_l \rangle = 0" /> により、<InlineMath math="\langle \sigma_{ij}, \sigma_l \rangle = \Gamma^k_{ij}g_{kl}" /> を得る。両辺に <InlineMath math="g^{lm}" /> をかけて、<InlineMath math="g_{kl}g^{lm} = \delta_k^m" /> を用いると、<InlineMath math="\Gamma^m_{ij} = g^{ml}\langle \sigma_{ij}, \sigma_l \rangle" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                クリストッフェル記号は、<InlineMath math="\sigma" /> の 2 階微分を使って定義されましたが、実は、第一基本形式の 1 階微分だけで表されます。これは、驚異の定理の鍵です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (クリストッフェル記号の内的表示)">
                <p>クリストッフェル記号は、次のように、<InlineMath math="g_{ij}" /> とその 1 階偏微分だけで表される。</p>
                <BlockMath math="\Gamma^k_{ij} = \frac{1}{2}\,g^{kl}\Bigl(\partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij}\Bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[ij, l] = \langle \sigma_{ij}, \sigma_l \rangle" /> とおく。<InlineMath math="g_{jl} = \langle \sigma_j, \sigma_l \rangle" /> を <InlineMath math="u^i" /> で微分すると、積の微分法により、</p>
                <BlockMath math="\partial_i g_{jl} = [ij, l] + [il, j]" />
                <p>である。添字を入れ替えて、<InlineMath math="\partial_j g_{il} = [ij, l] + [jl, i]" />、<InlineMath math="\partial_l g_{ij} = [il, j] + [jl, i]" /> を得る。最初の 2 つの和から、3 つ目を引くと、</p>
                <BlockMath math="\partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij} = 2\,[ij, l]" />
                <p>となる。Proposition 5.1-1 の <InlineMath math="\Gamma^k_{ij} = g^{kl}[ij, l]" /> に代入すれば、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-2 (公式による極座標の計算)">
                <p>極座標の計量行列 <InlineMath math="g = \mathrm{diag}(1, r^2)" />（Example 3.1-4）に Theorem 5.1-1 を適用する。<InlineMath math="\Gamma^r_{\theta\theta} = \tfrac{1}{2}g^{rr}(2\partial_\theta g_{r\theta} - \partial_r g_{\theta\theta}) = -\tfrac{1}{2}\cdot 2r = -r" />、<InlineMath math="\Gamma^\theta_{r\theta} = \tfrac{1}{2}g^{\theta\theta}\partial_r g_{\theta\theta} = \tfrac{1}{2r^2}\cdot 2r = \tfrac{1}{r}" /> で、Example 5.1-1 の直接計算と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                座標曲線が直交する場合（<InlineMath math="F = 0" />）には、クリストッフェル記号は、<InlineMath math="E, G" /> だけで簡単に書けます。§5.3 で、この形を用います。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (直交座標系でのクリストッフェル記号)">
                <p><InlineMath math="F = 0" /> のとき、<InlineMath math="(u^1, u^2) = (u, v)" /> として、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \Gamma^1_{11} &= \frac{E_u}{2E}, & \Gamma^2_{11} &= -\frac{E_v}{2G}, \\ \Gamma^1_{12} &= \frac{E_v}{2E}, & \Gamma^2_{12} &= \frac{G_u}{2G}, \\ \Gamma^1_{22} &= -\frac{G_u}{2E}, & \Gamma^2_{22} &= \frac{G_v}{2G}. \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F = 0" /> では <InlineMath math="g^{11} = 1/E" />、<InlineMath math="g^{22} = 1/G" />、<InlineMath math="g^{12} = 0" /> である。Theorem 5.1-1 で、<InlineMath math="k = 1" /> のときは <InlineMath math="l = 1" /> の項だけが残り、たとえば <InlineMath math="\Gamma^1_{22} = \dfrac{1}{2E}(2\partial_v g_{21} - \partial_u g_{22}) = -\dfrac{G_u}{2E}" /> である。<InlineMath math="\Gamma^2_{11} = \dfrac{1}{2G}(2\partial_u g_{12} - \partial_v g_{11}) = -\dfrac{E_v}{2G}" /> も同様で、残りも、同じ計算で得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-3 (球面の直交座標系)">
                <p>球面 <InlineMath math="E = r^2" />、<InlineMath math="G = r^2\sin^2\theta" /> では、<InlineMath math="E_u = E_v = G_v = 0" />、<InlineMath math="G_u = 2r^2\sin\theta\cos\theta" /> であるから、<InlineMath math="\Gamma^2_{12} = G_u/(2G) = \cot\theta" />、<InlineMath math="\Gamma^1_{22} = -G_u/(2E) = -\sin\theta\cos\theta" /> で、他は <InlineMath math="0" /> である。Example 5.1-1 に一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共変微分としての意味</h2>

            <p className="leading-relaxed">
                クリストッフェル記号は、曲面上のベクトル場を微分するときの、補正項として現れます。接ベクトル場を、<InlineMath math="\mathbb{R}^3" /> の中で微分すると、一般に曲面から飛び出しますが、その接平面への射影をとれば、曲面の中の微分が得られます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (共変微分)">
                <p>曲面上の曲線 <InlineMath math="\gamma(t)" /> に沿った、接ベクトル場 <InlineMath math="X(t) \in T_{\gamma(t)}S" /> に対し、<InlineMath math="\dfrac{dX}{dt}" /> の接平面 <InlineMath math="T_{\gamma(t)}S" /> への正射影を、<b>共変微分（covariant derivative）</b>といい、<InlineMath math="\dfrac{DX}{dt}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (平面の円周上の共変微分)">
                <p>平面の極座標で、曲線 <InlineMath math="\gamma(t) = \sigma(1, t)" />（単位円）に沿って、<InlineMath math="X = \sigma_r = (\cos t, \sin t, 0)" /> をとる。<InlineMath math="\dfrac{dX}{dt} = (-\sin t, \cos t, 0) = \sigma_\theta" /> は接平面（<InlineMath math="xy" /> 平面）に含まれるから、<InlineMath math="\dfrac{DX}{dt} = \sigma_\theta" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                共変微分は、局所座標で、クリストッフェル記号を用いて表されます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-3 (共変微分の座標表示)">
                <p><InlineMath math="\gamma(t) = \sigma(u^1(t), u^2(t))" /> に沿った <InlineMath math="X = x^k\sigma_k" /> に対し、</p>
                <BlockMath math="\frac{DX}{dt} = \Bigl(\dot x^m + \Gamma^m_{ki}\,\dot u^i\,x^k\Bigr)\sigma_m" />
                <p>が成り立つ。特に、共変微分は、第一基本形式だけで定まる内的な量である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積の微分法と連鎖律により、<InlineMath math="\dfrac{dX}{dt} = \dot x^m\sigma_m + x^k\dot u^i\sigma_{ki}" /> である。<InlineMath math="\sigma_{ki} = \Gamma^m_{ki}\sigma_m + h_{ki}N" /> を代入すると、<InlineMath math="N" /> の成分は、接平面に直交するから、射影で消え、残った接成分が、主張の式になる。クリストッフェル記号は、Theorem 5.1-1 により内的であるから、共変微分も内的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-5 (公式による確認)">
                <p>Example 5.1-4 で、<InlineMath math="x^r = 1" />、<InlineMath math="x^\theta = 0" />、<InlineMath math="\dot u^\theta = 1" /> であるから、<InlineMath math="m = \theta" /> の成分は <InlineMath math="0 + \Gamma^\theta_{r\theta}\cdot 1\cdot 1 = 1" />、<InlineMath math="m = r" /> の成分は <InlineMath math="0 + \Gamma^r_{r\theta}\cdot 1 = 0" /> で、<InlineMath math="\dfrac{DX}{dt} = \sigma_\theta" /> を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="内的な微分と測地線・平行移動への展望">
                <p>共変微分は、曲面の住人が、外の空間を見ずに、「ベクトル場の変化率」を測る方法を与えます。これを使って、第 6 章では、加速度の共変微分が 0 になる曲線（測地線）を定義します。また、ベクトル場の共変微分が 0 になるような移動（平行移動）が定義できます。曲面が曲がっていると、閉じた曲線に沿って平行移動したベクトルが、元のベクトルと異なることがあり、その差が、ガウス曲率で測られます。次の節では、クリストッフェル記号の微分の間に成り立つ関係式（ガウス方程式）を導き、ガウス曲率を内的な量として表します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「クリストッフェル記号」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「ガウス方程式とコダッチ方程式」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クリストッフェル記号は <InlineMath math="\sigma_{ij} = \Gamma^k_{ij}\sigma_k + h_{ij}N" /> で定まり、<InlineMath math="\Gamma^k_{ij} = g^{kl}\langle \sigma_{ij}, \sigma_l \rangle" /> である（Definition 5.1-1、Proposition 5.1-1）。</li>
                    <li><InlineMath math="\Gamma^k_{ij}" /> は、<InlineMath math="g_{ij}" /> とその 1 階微分だけで書ける内的な量である（Theorem 5.1-1）。</li>
                    <li>共変微分 <InlineMath math="DX/dt" /> は、クリストッフェル記号を用いて座標表示でき、内的である（Definition 5.1-2、Proposition 5.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
