import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function MethodOfCharacteristics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                1 階の線形 PDE は、平面上の特別な曲線（特性曲線）に沿って見ると ODE になります。この節では、その曲線を定義し、初期値問題が特性曲線に沿った ODE の初期値問題に帰着することを示します。境界条件がある場合の処理も扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">偏微分方程式を直接解くのは難しくても、ある曲線の上だけに注目すれば、変数は1つになります。その曲線をうまく選べば、偏微分の組み合わせが常微分にまとまります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">特性曲線の定義と方程式</h2>

            <p className="leading-relaxed">
                方程式 <InlineMath math="u_t + a(x, t)u_x" /> の左辺は、<InlineMath math="(x, t)" /> 平面のベクトル <InlineMath math="(a, 1)" /> 方向の方向微分です。そこで、この方向に沿って進む曲線を考えます。以下、<InlineMath math="a" /> は <InlineMath math="C^1" /> 級、<InlineMath math="c, d" /> は連続とします。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (特性曲線)">
                <p>1 階線形 PDE</p>
                <BlockMath math="u_t + a(x, t)u_x = c(x, t)u + d(x, t)" />
                <p>に対して、ODE <InlineMath math="dx/dt = a(x, t)" /> の解曲線 <InlineMath math="x = X(t)" /> を<b>特性曲線</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (特性曲線の計算)">
                <p><InlineMath math="a = c" />（定数）のとき、<InlineMath math="dx/dt = c" /> から特性曲線は直線 <InlineMath math="x = x_0 + ct" />、すなわち <InlineMath math="x - ct = x_0" />（一定）である。<InlineMath math="a = x" /> のとき、<InlineMath math="dx/dt = x" /> から <InlineMath math="x = x_0e^t" /> であり、特性曲線は <InlineMath math="xe^{-t} = x_0" />（一定）である。</p>
            </ContentBox>

            <p className="leading-relaxed">方針を一言でいえば、偏微分方程式を曲線ごとの常微分方程式の集まりに分解することです。</p>

            <p className="leading-relaxed">
                特性曲線に沿って <InlineMath math="u" /> の値を追うと、PDE は ODE になります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (特性曲線に沿った還元)">
                <p><InlineMath math="u" /> を Definition 4.2-1 の方程式の <InlineMath math="C^1" /> 解、<InlineMath math="X(t)" /> を特性曲線とする。<InlineMath math="U(t) = u(X(t), t)" /> は</p>
                <BlockMath math="U'(t) = c(X(t), t)\,U(t) + d(X(t), t)" />
                <p>を満たす。したがって、領域の各点を通る特性曲線をさかのぼると <InlineMath math="t = 0" /> に達するならば、初期条件 <InlineMath math="u(x, 0) = \phi(x)" /> を満たす <InlineMath math="C^1" /> 解は高々一つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>合成関数の微分と <InlineMath math="X' = a(X, t)" /> から</p>
                <BlockMath math="\begin{aligned} U'(t) &= u_x(X, t)X'(t) + u_t(X, t) \\ &= (u_t + au_x)(X, t) = cU + d \end{aligned}" />
                <p>である。2 つの解 <InlineMath math="u, v" /> の差 <InlineMath math="w" /> は <InlineMath math="d = 0" /> の方程式を満たし <InlineMath math="w(x, 0) = 0" /> である。点 <InlineMath math="(x_1, t_1)" /> を通る特性曲線を <InlineMath math="t = 0" /> まで延ばし、その上で <InlineMath math="W(t) = w(X(t), t)" /> とおくと、<InlineMath math="W' = cW" />、<InlineMath math="W(0) = 0" /> である。線形 ODE の解の一意性から <InlineMath math="W \equiv 0" /> であり、<InlineMath math="w(x_1, t_1) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">まず係数が定数の場合で手順を確かめます。</p>

            <p className="leading-relaxed">
                定理は解の構成法も与えます。特性曲線をさかのぼって出発点 <InlineMath math="x_0" /> を求め、そこでの初期値から ODE を解けばよいのです。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (輸送方程式)">
                <p><InlineMath math="u_t + cu_x = 0" />、<InlineMath math="u(x, 0) = \phi(x)" /> では、特性曲線 <InlineMath math="x - ct = x_0" /> に沿って <InlineMath math="U' = 0" /> なので <InlineMath math="u" /> は一定であり</p>
                <BlockMath math="u(x, t) = \phi(x - ct)" />
                <p>である。初期の波形が形を保って速さ <InlineMath math="c" /> で右に進む。減衰項がある <InlineMath math="u_t + cu_x = -\alpha u" /> では、特性曲線に沿って <InlineMath math="U' = -\alpha U" /> なので <InlineMath math="u = \phi(x - ct)e^{-\alpha t}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>輸送方程式の解。<InlineMath math="\phi(x)=e^{-x^2}" />、<InlineMath math="c=1" /> のとき、<InlineMath math="u(x,t)=\phi(x-t)" /> は <InlineMath math="t=0,2,4" /> で形を保って右へ進む。</>}>
                <Fig4_2_1 />
            </Figure>

            <p className="leading-relaxed">係数が変数に依存する場合も、特性曲線で解けます。</p>

            <ContentBox type="example" title="Example 4.2-3 (係数が変数に依存する場合)">
                <p><InlineMath math="u_t + xu_x = 0" />、<InlineMath math="u(x, 0) = \phi(x)" /> では、特性曲線は <InlineMath math="xe^{-t} = x_0" />（Example 4.2-1）で、その上で <InlineMath math="u" /> は一定なので</p>
                <BlockMath math="u(x, t) = \phi(xe^{-t})" />
                <p>である。検算：<InlineMath math="u_t = -xe^{-t}\phi'(xe^{-t})" />、<InlineMath math="u_x = e^{-t}\phi'(xe^{-t})" /> なので <InlineMath math="u_t + xu_x = 0" /> である。初期の波形は時間とともに <InlineMath math="e^t" /> 倍に横へ引き伸ばされる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまでは、直線全体で初期値を与える場合を考えました。現実の問題では領域に端があることが多く、端からも情報が入ってきます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">境界条件の処理</h2>

            <p className="leading-relaxed">
                領域が <InlineMath math="x > 0" /> のように境界を持つときは、特性曲線をさかのぼると <InlineMath math="t = 0" /> ではなく境界 <InlineMath math="x = 0" /> に達する点があります。そのような点では、境界での値を使います。
            </p>

            <ContentBox type="example" title="Example 4.2-4 (境界から流入する波)">
                <p><InlineMath math="u_t + u_x = 0" />（<InlineMath math="x > 0" />、<InlineMath math="t > 0" />）、<InlineMath math="u(x, 0) = e^{-x}" />、<InlineMath math="u(0, t) = \cos t" /> を考える。特性曲線は <InlineMath math="x - t = " /> 一定の直線である。<InlineMath math="x > t" /> の点からさかのぼると <InlineMath math="t = 0" /> の点 <InlineMath math="x - t" /> に達し、<InlineMath math="x < t" /> の点からさかのぼると境界の時刻 <InlineMath math="t - x" /> に達する。よって</p>
                <BlockMath math="u(x, t) = \begin{cases} e^{-(x-t)} & (x > t) \\ \cos(t - x) & (x < t) \end{cases}" />
                <p>である。<InlineMath math="x = t" /> では両方とも 1 で連続だが、<InlineMath math="u_x" /> は <InlineMath math="x > t" /> 側で <InlineMath math="-1" />、<InlineMath math="x < t" /> 側で 0 に近づき不連続である。初期値と境界値の「つなぎ目」の折れ目が、特性曲線 <InlineMath math="x = t" /> に沿って運ばれる。</p>
            </ContentBox>

            <p className="leading-relaxed">条件を課す場所を誤ると、解が存在しなくなります。</p>

            <p className="leading-relaxed">
                この例は、境界のどこに条件を課せるかが特性曲線の向きで決まることを示しています。
            </p>

            <ContentBox type="remark" title="特性曲線と情報の伝播">
                <p>1 階の方程式では、データは特性曲線に沿って領域内に運ばれます。特性曲線が領域に入ってくる側の境界（上の例では <InlineMath math="x = 0" />）には条件を課す必要があり、出ていく側の境界には条件を課せません。出ていく側に条件を課すと、内部から運ばれてきた値と矛盾して、一般に解が存在しなくなります。また、データの不連続や折れ目は消えずに特性曲線に沿って伝わり、拡散によってなめらかになることはありません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「1階線形PDEと特性曲線法」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §4.3 では「1階準線形PDEと衝撃波」を扱います。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>1 階線形 PDE の特性曲線は <InlineMath math="dx/dt = a(x, t)" /> の解曲線である。</li>
                    <li>特性曲線に沿うと PDE は ODE <InlineMath math="U' = cU + d" /> になり、初期値問題の解はこれから構成でき、一意である。</li>
                    <li>輸送方程式の解 <InlineMath math="\phi(x - ct)" /> は、形を保って速さ <InlineMath math="c" /> で進む波である。</li>
                    <li>境界がある場合、特性曲線が流入する境界に条件を課し、データの折れ目は特性曲線に沿って運ばれる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
