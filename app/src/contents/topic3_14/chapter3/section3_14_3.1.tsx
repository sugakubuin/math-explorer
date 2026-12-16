import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function FirstFundamentalFormDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                曲面上に住む「2 次元の生き物」が、自分の世界の長さや角度を測るには、何が必要でしょうか。曲面の各接平面は、空間 <InlineMath math="\mathbb{R}^3" /> の内積を受け継いでいます。この内積を、局所座標の成分で表したものが、第一基本形式です。この節では、第一基本形式を定義し、その基本性質と、パラメータ変換での変化を調べます。以下、<InlineMath math="\sigma: U \to S" /> は正則な局所座標とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第一基本形式の定義と例</h2>

            <p className="leading-relaxed">
                接ベクトルの長さの 2 乗を、座標成分の 2 次式として表します。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (第一基本形式)">
                <p>正則曲面片 <InlineMath math="\sigma(u, v)" /> に対し、</p>
                <BlockMath math="E = \langle \sigma_u, \sigma_u \rangle, \quad F = \langle \sigma_u, \sigma_v \rangle, \quad G = \langle \sigma_v, \sigma_v \rangle" />
                <p>とおく。接ベクトル <InlineMath math="w = a\sigma_u + b\sigma_v \in T_pS" /> に対し、</p>
                <BlockMath math="\mathrm{I}_p(w) = \langle w, w \rangle = Ea^2 + 2Fab + Gb^2" />
                <p>を、<b>第一基本形式（first fundamental form）</b>という。慣習的に、<InlineMath math="ds^2 = E\,du^2 + 2F\,du\,dv + G\,dv^2" /> とも書く。対称行列 <InlineMath math="g = \begin{pmatrix} E & F \\ F & G \end{pmatrix}" /> を、<b>計量行列</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (平面・球面・トーラス)">
                <p>平面 <InlineMath math="\sigma(u, v) = (u, v, 0)" /> では、<InlineMath math="E = G = 1" />、<InlineMath math="F = 0" /> で、<InlineMath math="ds^2 = du^2 + dv^2" /> である。半径 <InlineMath math="r" /> の球面の球面座標では、Example 2.1-2 の <InlineMath math="\sigma_\theta, \sigma_\varphi" /> から、</p>
                <BlockMath math="E = r^2, \quad F = 0, \quad G = r^2\sin^2\theta" />
                <p>である。トーラス（Example 2.1-3）では、<InlineMath math="E = r^2" />、<InlineMath math="F = 0" />、<InlineMath math="G = (R + r\cos u)^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                第一基本形式は、正の値をとる 2 次形式です。この性質は、正則性の条件と同値です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (計量行列の正定値性)">
                <p>正則曲面片では、すべての点で、</p>
                <BlockMath math="EG - F^2 = |\sigma_u \times \sigma_v|^2 > 0, \qquad E > 0" />
                <p>が成り立つ。したがって、<InlineMath math="g" /> は正定値対称行列である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.1-1 の証明で用いたラグランジュの恒等式により、<InlineMath math="EG - F^2 = |\sigma_u|^2|\sigma_v|^2 - \langle \sigma_u, \sigma_v \rangle^2 = |\sigma_u \times \sigma_v|^2" /> で、正則性から正である。また、<InlineMath math="E = |\sigma_u|^2 > 0" />（<InlineMath math="\sigma_u \ne 0" /> による）である。<InlineMath math="2 \times 2" /> 対称行列で、左上の成分と行列式がともに正であれば、正定値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-2 (グラフと回転面)">
                <p>グラフ <InlineMath math="\sigma = (u, v, f(u, v))" /> では、<InlineMath math="E = 1 + f_u^2" />、<InlineMath math="F = f_uf_v" />、<InlineMath math="G = 1 + f_v^2" /> で、</p>
                <BlockMath math="EG - F^2 = 1 + f_u^2 + f_v^2" />
                <p>である。回転面 <InlineMath math="\sigma(u, v) = (h(u)\cos v, h(u)\sin v, k(u))" />（<InlineMath math="h > 0" />）では、<InlineMath math="E = h'^2 + k'^2" />、<InlineMath math="F = 0" />、<InlineMath math="G = h^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                座標曲線（<InlineMath math="u" /> 一定または <InlineMath math="v" /> 一定の曲線）どうしのなす角は、<InlineMath math="E, F, G" /> で表されます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (座標曲線のなす角)">
                <p><InlineMath math="u" />-曲線と <InlineMath math="v" />-曲線の交点でのなす角を <InlineMath math="\omega" /> とすると、</p>
                <BlockMath math="\cos\omega = \frac{F}{\sqrt{EG}}" />
                <p>が成り立つ。特に、座標曲線が直交する（<InlineMath math="\omega = \pi/2" /> となる）ことは、<InlineMath math="F = 0" /> と同値である（このとき<b>直交座標系</b>という）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2 つの座標曲線の接ベクトルは <InlineMath math="\sigma_u, \sigma_v" /> であるから、<InlineMath math="\cos\omega = \dfrac{\langle \sigma_u, \sigma_v \rangle}{|\sigma_u||\sigma_v|} = \dfrac{F}{\sqrt{E}\sqrt{G}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (球面の経線と緯線)">
                <p>球面座標では <InlineMath math="F = 0" /> であるから、経線（<InlineMath math="\varphi" /> 一定）と緯線（<InlineMath math="\theta" /> 一定）は、常に直交する。回転面の座標曲線も、<InlineMath math="F = 0" /> により直交する。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>球面の経線と緯線。</>}>
                <Fig3_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータ変換と第一基本形式</h2>

            <p className="leading-relaxed">
                局所座標を変えると、<InlineMath math="E, F, G" /> の値は変わります。しかし、第一基本形式が表す、「接ベクトルの長さ」は変わりません。この関係を、計量行列の変換則として表します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (計量行列の変換則)">
                <p><InlineMath math="\rho = \sigma \circ \varphi" /> とし、<InlineMath math="J = D\varphi" /> を <InlineMath math="\varphi" /> のヤコビ行列とする。<InlineMath math="\sigma, \rho" /> の計量行列を <InlineMath math="g, \tilde g" /> とすると、</p>
                <BlockMath math="\tilde g = J^{\top}(g \circ \varphi)\,J" />
                <p>が成り立つ。特に、<InlineMath math="\det\tilde g = (\det J)^2\,(\det g) \circ \varphi" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律により、<InlineMath math="(\rho_{\tilde u}\ \rho_{\tilde v}) = (\sigma_u\ \sigma_v)\,J" /> である。ここで <InlineMath math="D\sigma = (\sigma_u\ \sigma_v)" /> は <InlineMath math="3 \times 2" /> 行列で、<InlineMath math="g = D\sigma^{\top}D\sigma" /> である。したがって、</p>
                <BlockMath math="\tilde g = D\rho^{\top}D\rho = J^{\top}D\sigma^{\top}D\sigma\,J = J^{\top}gJ" />
                <p>を得る。行列式の積の公式から、後半が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (平面の極座標)">
                <p>平面 <InlineMath math="g = I" /> と、極座標 <InlineMath math="\varphi(r, \theta) = (r\cos\theta, r\sin\theta)" /> では、<InlineMath math="J = \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix}" /> で、</p>
                <BlockMath math="\tilde g = J^{\top}J = \begin{pmatrix} 1 & 0 \\ 0 & r^2 \end{pmatrix}" />
                <p>すなわち <InlineMath math="ds^2 = dr^2 + r^2\,d\theta^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="第一基本形式とリーマン計量">
                <p>第一基本形式は、各接平面に、正定値な内積を与える対応です。これは、一般の多様体で定義されるリーマン計量の、原型となる考え方です。ここで大事なのは、第一基本形式は、曲面がどのように空間に入っているかではなく、曲面上で長さと角度を測る方法だけを表している点です。実際、曲面を空間内で動かしても（剛体運動）、<InlineMath math="E, F, G" /> は変わりません。次の節では、曲線の長さと面積を、<InlineMath math="E, F, G" /> で表し、§3.3 では、第一基本形式だけで決まる「内的」な幾何を調べます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「第一基本形式の定義」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「弧長と面積の計算」を扱います。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第一基本形式は <InlineMath math="\mathrm{I}(w) = Ea^2 + 2Fab + Gb^2" /> で、計量行列は正定値である（Definition 3.1-1、Proposition 3.1-1）。</li>
                    <li>座標曲線のなす角は <InlineMath math="\cos\omega = F/\sqrt{EG}" /> で、直交座標系は <InlineMath math="F = 0" /> と同値である（Proposition 3.1-2）。</li>
                    <li>パラメータ変換では <InlineMath math="\tilde g = J^{\top}gJ" /> と変換される（Theorem 3.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
