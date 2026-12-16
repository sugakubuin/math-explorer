import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig11_4_1 } from '../figures/Figures';

export default function Section2_2_11_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                空間曲線の局所的な性質（どれくらい曲がっているか、どれくらいねじれているか）を完全に記述するための強力な枠組みが、<strong>フルネ＝セレ標構</strong>（Frenet-Serret frame）とそれに付随する公式です。
                これは、曲線上を動く粒子とともに移動する「局所的な直交座標系（動標構）」を構築するアイデア論に基づいています。
            </p>

            <p className="text-sm text-slate-600 dark:text-slate-400 my-4 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
                ※ 本節では、本質を簡明に示すため、曲線は全て「弧長パラメータ <InlineMath math="s" />」で表されているものとして議論します。
                すなわち、速度ベクトルの大きさは常に <InlineMath math="1" />（<InlineMath math="\|\mathbf{r}'(s)\| = 1" />）です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲率の定義</h2>

            <p>
                曲線がどれだけ急に曲がっているかは、接線の向きの変化の速さで測れそうです。弧長でパラメータ付けしておけば、この変化の速さがパラメータの取り方に左右されずに定まります。そこで、曲率を次のように定義します。
            </p>

            <ContentBox type="definition" title="Definition 11.4-1 (曲率と曲率半径)">
                <p>
                    弧長パラメータ <InlineMath math="s" /> で表された正則曲線 <InlineMath math="\mathbf{r}(s)" /> （<InlineMath math="\|\mathbf{r}'(s)\| = 1" />）を考える。
                </p>
                <p className="mt-2">
                    曲線に沿って進むときの「進行方向（速度ベクトル）の変化率」の大きさを<b>曲率</b>（curvature）と呼び、<InlineMath math="\kappa" /> （カッパ）で表す。
                </p>
                <BlockMath math="\kappa(s) = \|\mathbf{r}''(s)\|" />
                <p className="mt-2">
                    また、曲率の逆数 <InlineMath math="\rho(s) = 1/\kappa(s)" /> を<b>曲率半径</b>と呼ぶ（直線のように曲がっていない場合は <InlineMath math="\kappa=0, \rho=\infty" /> となる）。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.4-1 (円と直線の曲率)">
                <p>半径 <InlineMath math="R" /> の円 <InlineMath math="\boldsymbol{r}(s) = \left(R\cos\dfrac{s}{R}, R\sin\dfrac{s}{R}\right)" /> では、<InlineMath math="\boldsymbol{r}''(s) = \left(-\dfrac{1}{R}\cos\dfrac{s}{R}, -\dfrac{1}{R}\sin\dfrac{s}{R}\right)" /> であるから <InlineMath math="\kappa = \dfrac{1}{R}" /> である。直線 <InlineMath math="\boldsymbol{r}(s) = \boldsymbol{p} + s\boldsymbol{d}" />（<InlineMath math="\|\boldsymbol{d}\| = 1" />）では <InlineMath math="\boldsymbol{r}'' = \boldsymbol{0}" /> であるから <InlineMath math="\kappa = 0" /> である。</p>
            </ContentBox>

            <p>
                曲率の定義は弧長パラメータを前提としています。一般のパラメータで表された曲線についても、曲率を直接計算できる公式を導いておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 11.4-1 (一般のパラメータでの曲率の公式)">
                <p><InlineMath math="\boldsymbol{r}(t)" /> を <InlineMath math="C^2" /> 級の正則曲線とする。<InlineMath math="\boldsymbol{r}" /> を弧長パラメータで表したときの曲率は</p>
                <BlockMath math="\kappa = \frac{\|\boldsymbol{r}' \times \boldsymbol{r}''\|}{\|\boldsymbol{r}'\|^3}" />
                <p className="mt-2">で与えられる（3次元の場合）。平面曲線 <InlineMath math="\boldsymbol{r}(t) = (x(t), y(t))" /> では</p>
                <BlockMath math="\kappa = \frac{|x'y'' - y'x''|}{(x'^2 + y'^2)^{3/2}}" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v(t) = \|\boldsymbol{r}'(t)\|" /> とおく。弧長 <InlineMath math="s" /> について <InlineMath math="\dfrac{d}{ds} = \dfrac{1}{v}\dfrac{d}{dt}" /> であるから、</p>
                <BlockMath math="\begin{aligned} \boldsymbol{r}_s &= \frac{\boldsymbol{r}'}{v}, \\ \boldsymbol{r}_{ss} &= \frac{1}{v}\frac{d}{dt}\left(\frac{\boldsymbol{r}'}{v}\right) = \frac{\boldsymbol{r}''}{v^2} - \frac{v'\,\boldsymbol{r}'}{v^3} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\boldsymbol{r}'" /> との外積をとると、平行なベクトル同士の外積は <InlineMath math="\boldsymbol{0}" /> であるから <InlineMath math="\boldsymbol{r}_s \times \boldsymbol{r}_{ss} = \dfrac{\boldsymbol{r}' \times \boldsymbol{r}''}{v^3}" /> である。<InlineMath math="\|\boldsymbol{r}_s\| = 1" /> より <InlineMath math="\boldsymbol{r}_s \cdot \boldsymbol{r}_{ss} = 0" />（単位ベクトルの導関数は元のベクトルと直交する）であるから、<InlineMath math="\|\boldsymbol{r}_s \times \boldsymbol{r}_{ss}\| = \|\boldsymbol{r}_s\|\,\|\boldsymbol{r}_{ss}\| = \kappa" /> となる。よって <InlineMath math="\kappa = \dfrac{\|\boldsymbol{r}' \times \boldsymbol{r}''\|}{v^3}" /> を得る。平面曲線では <InlineMath math="\boldsymbol{r}' \times \boldsymbol{r}'' = (0, 0, x'y'' - y'x'')" /> であるから、後半の式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                曲率の公式を具体的な曲線に適用してみましょう。
            </p>

            <ContentBox type="example" title="Example 11.4-2 (楕円の曲率)">
                <p>楕円 <InlineMath math="\boldsymbol{r}(t) = (a\cos t, b\sin t)" />（<InlineMath math="a, b > 0" />）では、<InlineMath math="x' = -a\sin t" />、<InlineMath math="y' = b\cos t" />、<InlineMath math="x'' = -a\cos t" />、<InlineMath math="y'' = -b\sin t" /> であり、<InlineMath math="x'y'' - y'x'' = ab\sin^2 t + ab\cos^2 t = ab" /> である。よって</p>
                <BlockMath math="\kappa = \frac{ab}{(a^2\sin^2 t + b^2\cos^2 t)^{3/2}}" />
                <p className="mt-2">である。<InlineMath math="t = 0" /> では <InlineMath math="\kappa = \dfrac{ab}{b^3} = \dfrac{a}{b^2}" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">フルネ＝セレ標構</h2>
            <p>
                次に、曲線上の各点において、曲線の性質を捉えるための3つの直交する単位ベクトルを定義します。
            </p>

            <ContentBox type="definition" title="Definition 11.4-2 (フルネ＝セレ標構)">
                <p>
                    曲線 <InlineMath math="\mathbf{r}(s)" /> の各点に付随する、以下の3つの直交する単位ベクトルの組 <InlineMath math="\{\mathbf{T}, \mathbf{N}, \mathbf{B}\}" /> を<b>フルネ＝セレ標構</b>と呼ぶ。
                </p>
                <ol className="list-decimal list-inside mt-2 space-y-4">
                    <li>
                        <b>単位接ベクトル (Tangent vector): <InlineMath math="\mathbf{T}(s)" /></b>
                        <br />曲線の進行方向を示すベクトル。定義より初めから単位ベクトルである。
                        <BlockMath math="\mathbf{T}(s) = \mathbf{r}'(s)" />
                    </li>
                    <li>
                        <b>主法線ベクトル (Normal vector): <InlineMath math="\mathbf{N}(s)" /></b>
                        <br />進行方向が「曲がる方向」を示すベクトル（<InlineMath math="\kappa \neq 0" /> とする）。<InlineMath math="\mathbf{T}'(s)" /> は <InlineMath math="\mathbf{T}(s)" /> に直交するため（※証明後述）、その向きを単位長にしたものとする。
                        <BlockMath math="\mathbf{N}(s) = \frac{\mathbf{T}'(s)}{\|\mathbf{T}'(s)\|} = \frac{\mathbf{r}''(s)}{\kappa(s)}" />
                    </li>
                    <li>
                        <b>従法線ベクトル (Binormal vector): <InlineMath math="\mathbf{B}(s)" /></b>
                        <br /><InlineMath math="\mathbf{T}" /> と <InlineMath math="\mathbf{N}" /> の両方に直交するように外積で定義する。右手系の直交基底を構成する。
                        <BlockMath math="\mathbf{B}(s) = \mathbf{T}(s) \times \mathbf{N}(s)" />
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 11.4-3 (円柱螺旋の標構)">
                <p><InlineMath math="\boldsymbol{r}(t) = (\cos t, \sin t, t)" /> は <InlineMath math="\|\boldsymbol{r}'\| = \sqrt{2}" /> であるから、弧長パラメータは <InlineMath math="s = \sqrt{2}\,t" /> であり、<InlineMath math="\dfrac{d}{ds} = \dfrac{1}{\sqrt{2}}\dfrac{d}{dt}" /> である。このとき</p>
                <BlockMath math="\begin{aligned} \boldsymbol{T} &= \frac{1}{\sqrt{2}}(-\sin t, \cos t, 1), \\ \frac{d\boldsymbol{T}}{ds} &= \frac{1}{2}(-\cos t, -\sin t, 0) \end{aligned}" />
                <p className="mt-2">より <InlineMath math="\kappa = \dfrac{1}{2}" />、<InlineMath math="\boldsymbol{N} = (-\cos t, -\sin t, 0)" /> を得る。さらに</p>
                <BlockMath math="\boldsymbol{B} = \boldsymbol{T} \times \boldsymbol{N} = \frac{1}{\sqrt{2}}(\sin t, -\cos t, 1)" />
                <p className="mt-2">である。<InlineMath math="\boldsymbol{T} \cdot \boldsymbol{N} = \boldsymbol{T} \cdot \boldsymbol{B} = \boldsymbol{N} \cdot \boldsymbol{B} = 0" /> および <InlineMath math="\|\boldsymbol{T}\| = \|\boldsymbol{N}\| = \|\boldsymbol{B}\| = 1" /> が確かめられ、<InlineMath math="\{\boldsymbol{T}, \boldsymbol{N}, \boldsymbol{B}\}" /> は正規直交基底である。</p>
            </ContentBox>

            <Figure label="Figure 11.4-1" caption={<>円柱螺旋上のフルネ＝セレ標構。接ベクトル <InlineMath math="T" />、主法線ベクトル <InlineMath math="N" />、従法線ベクトル <InlineMath math="B" /> は、互いに直交する。</>}>
                <Fig11_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フルネ＝セレの公式</h2>

            <p>
                曲線上を進んだとき、この「標構 <InlineMath math="\{\mathbf{T}, \mathbf{N}, \mathbf{B}\}" />」の向きが空間内でどのように変化して（回転して）いくかを表す微分方程式が、フルネ＝セレの公式です。
            </p>

            <p>
                公式には、曲線のねじれを表す量が現れます。これを捩率（れいりつ）として定義します。「ねじれ率」とも呼ばれます。
            </p>

            <ContentBox type="definition" title="Definition 11.4-3 (捩率)">
                <p>弧長パラメータの曲線で <InlineMath math="\kappa > 0" /> のとき、フルネ＝セレ標構について</p>
                <BlockMath math="\tau(s) = -\boldsymbol{B}'(s) \cdot \boldsymbol{N}(s)" />
                <p className="mt-2">を<b>捩率</b>（torsion）という。曲線が接触平面（<InlineMath math="\boldsymbol{T}, \boldsymbol{N}" /> の張る平面）から離れていく度合いを表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.4-4 (円柱螺旋の捩率)">
                <p>Example 11.4-3 の標構について、<InlineMath math="\dfrac{d\boldsymbol{B}}{ds} = \dfrac{1}{\sqrt{2}}\cdot\dfrac{1}{\sqrt{2}}(\cos t, \sin t, 0) = \dfrac{1}{2}(\cos t, \sin t, 0) = -\dfrac{1}{2}\boldsymbol{N}" /> である。したがって <InlineMath math="\tau = \dfrac{1}{2}" /> であり、曲率は <InlineMath math="\kappa = \dfrac{1}{2}" /> である。次の定理の公式 <InlineMath math="\boldsymbol{N}' = -\kappa\boldsymbol{T} + \tau\boldsymbol{B}" /> も確かめられる。実際、<InlineMath math="\boldsymbol{N}' = \dfrac{1}{\sqrt{2}}(\sin t, -\cos t, 0)" /> であり、<InlineMath math="-\dfrac{1}{2}\boldsymbol{T} + \dfrac{1}{2}\boldsymbol{B} = \dfrac{1}{2\sqrt{2}}(2\sin t, -2\cos t, 0)" /> と一致する。</p>
            </ContentBox>

            <p>
                捩率を用いて、標構の変化を記述する公式を述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.4-1 (フルネ＝セレの公式)">
                <p>
                    弧長パラメータ <InlineMath math="s" /> に対する標構の微分の関係式は、次のように行列で簡潔に表される。
                </p>
                <BlockMath math="\begin{pmatrix} \mathbf{T}'(s) \\ \mathbf{N}'(s) \\ \mathbf{B}'(s) \end{pmatrix} = \begin{pmatrix} 0 & \kappa(s) & 0 \\ -\kappa(s) & 0 & \tau(s) \\ 0 & -\tau(s) & 0 \end{pmatrix} \begin{pmatrix} \mathbf{T}(s) \\ \mathbf{N}(s) \\ \mathbf{B}(s) \end{pmatrix}" />
                <p className="mt-2">
                    ここで <InlineMath math="\tau(s)" /> （タウ）は<strong>捩率</strong>（torsion：れいりつ／ねじれりつ）と呼ばれるスカラー量であり、曲線が接触平面（<InlineMath math="\mathbf{T}, \mathbf{N}" /> が張る平面）から「浮き上がる（ねじれる）」度合いを表す。
                </p>
                <p>個別の式に書き下せば：</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><InlineMath math="\mathbf{T}' = \kappa \mathbf{N}" /></li>
                    <li><InlineMath math="\mathbf{N}' = -\kappa \mathbf{T} + \tau \mathbf{B}" /></li>
                    <li><InlineMath math="\mathbf{B}' = -\tau \mathbf{N}" /></li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    証明の要となるのは、「長さが常に <InlineMath math="1" /> であるベクトルの導関数は、元のベクトルと直交する」という補題である。
                </p>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 font-bold">[補題の確認]</p>
                <p className="mt-1">
                    任意のベクトル関数 <InlineMath math="\mathbf{v}(s)" /> が <InlineMath math="\|\mathbf{v}(s)\|^2 = \mathbf{v}(s) \cdot \mathbf{v}(s) \equiv 1" /> を満たすとする。両辺を <InlineMath math="s" /> で微分すると
                </p>
                <BlockMath math="\frac{d}{ds} (\mathbf{v} \cdot \mathbf{v}) = \mathbf{v}' \cdot \mathbf{v} + \mathbf{v} \cdot \mathbf{v}' = 2(\mathbf{v} \cdot \mathbf{v}') = 0" />
                <p className="mt-1">
                    したがって、内積 <InlineMath math="\mathbf{v} \cdot \mathbf{v}' = 0" /> となり、<InlineMath math="\mathbf{v}" /> と <InlineMath math="\mathbf{v}'" /> は直交する。
                </p>

                <p className="mt-4 text-slate-700 dark:text-slate-300 font-bold">[式(1): <InlineMath math="\mathbf{T}'" /> の式の導出]</p>
                <p className="mt-2">
                    主法線の定義より <InlineMath math="\mathbf{N} = \frac{\mathbf{T}'}{\kappa}" /> である。これを移項すれば直ちに
                </p>
                <BlockMath math="\mathbf{T}' = \kappa \mathbf{N}" />
                <p className="mt-2">
                    が得られる。前述の補題により、<InlineMath math="\mathbf{T}'" /> は確かに <InlineMath math="\mathbf{T}" /> と直交しており（<InlineMath math="\mathbf{T} \cdot \mathbf{T}' = 0" />）、<InlineMath math="\mathbf{B}" /> 成分は持たない。
                </p>

                <p className="mt-4 text-slate-700 dark:text-slate-300 font-bold">[式(3): <InlineMath math="\mathbf{B}'" /> の式の導出と捩率の定義]</p>
                <p className="mt-2">
                    <InlineMath math="\mathbf{B}" /> も単位ベクトルなので、補題により <InlineMath math="\mathbf{B}' \cdot \mathbf{B} = 0" /> である。
                    また、<InlineMath math="\mathbf{B}" /> は <InlineMath math="\mathbf{T}" /> と常に直交し続ける（<InlineMath math="\mathbf{T} \cdot \mathbf{B} \equiv 0" />）ので、これを微分して
                </p>
                <BlockMath math="\mathbf{T}' \cdot \mathbf{B} + \mathbf{T} \cdot \mathbf{B}' = (\kappa \mathbf{N}) \cdot \mathbf{B} + \mathbf{T} \cdot \mathbf{B}' = 0" />
                <p className="mt-2">
                    <InlineMath math="\mathbf{N}" /> と <InlineMath math="\mathbf{B}" /> は直交するから <InlineMath math="\mathbf{N} \cdot \mathbf{B} = 0" />。よって <InlineMath math="\mathbf{T} \cdot \mathbf{B}' = 0" /> となる。
                </p>
                <p className="mt-2">
                    以上から、<InlineMath math="\mathbf{B}'" /> は <InlineMath math="\mathbf{B}" /> にも <InlineMath math="\mathbf{T}" /> にも直交するため、残る <InlineMath math="\mathbf{N}" /> の方向しか向き得ない。そこで、適当なスカラー関数 <InlineMath math="\tau(s)" /> を用いて
                </p>
                <BlockMath math="\mathbf{B}'(s) = -\tau(s) \mathbf{N}(s)" />
                <p className="mt-2">
                    と書くことができる。ここで <InlineMath math="\tau(s) = -\mathbf{B}'(s) \cdot \mathbf{N}(s)" /> は捩率（Definition 11.4-3）に他ならない。
                </p>

                <p className="mt-4 text-slate-700 dark:text-slate-300 font-bold">[式(2): <InlineMath math="\mathbf{N}'" /> の式の導出]</p>
                <p className="mt-2">
                    基底 <InlineMath math="\{\mathbf{T}, \mathbf{N}, \mathbf{B}\}" /> は正規直交系であるため、任意のベクトルはこの3つのベクトルの線形結合として完全な分解ができる。
                    <InlineMath math="\mathbf{N}'" /> を分解すると、
                </p>
                <BlockMath math="\mathbf{N}' = (\mathbf{N}' \cdot \mathbf{T})\mathbf{T} + (\mathbf{N}' \cdot \mathbf{N})\mathbf{N} + (\mathbf{N}' \cdot \mathbf{B})\mathbf{B}" />
                <p className="mt-2">
                    各係数を計算する。
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><InlineMath math="\mathbf{N}" /> は単位ベクトルなので、補題から <InlineMath math="\mathbf{N}' \cdot \mathbf{N} = 0" />。</li>
                    <li><InlineMath math="\mathbf{N} \cdot \mathbf{T} \equiv 0" /> を微分すると、<InlineMath math="\mathbf{N}' \cdot \mathbf{T} + \mathbf{N} \cdot \mathbf{T}' = 0" />。よって <InlineMath math="\mathbf{N}' \cdot \mathbf{T} = -\mathbf{N} \cdot (\kappa \mathbf{N}) = -\kappa" />。</li>
                    <li><InlineMath math="\mathbf{N} \cdot \mathbf{B} \equiv 0" /> を微分すると、<InlineMath math="\mathbf{N}' \cdot \mathbf{B} + \mathbf{N} \cdot \mathbf{B}' = 0" />。よって <InlineMath math="\mathbf{N}' \cdot \mathbf{B} = -\mathbf{N} \cdot (-\tau \mathbf{N}) = \tau" />。</li>
                </ul>
                <p className="mt-2">
                    これを代入することで、
                </p>
                <BlockMath math="\mathbf{N}' = -\kappa \mathbf{T} + \tau \mathbf{B}" />
                <p className="mt-2">
                    が得られる。以上で係数行列が交代行列になり、式がすべて証明された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                捩率が <InlineMath math="0" /> になるのはどのような場合かを、公式を用いて調べます。
            </p>

            <ContentBox type="example" title="Example 11.4-5 (平面曲線の捩率)">
                <p>平面内の曲線では、<InlineMath math="\boldsymbol{T}" />、<InlineMath math="\boldsymbol{N}" /> がその平面内にあるので、<InlineMath math="\boldsymbol{B}" /> は平面の単位法線で定ベクトルである。よって <InlineMath math="\boldsymbol{B}' = \boldsymbol{0}" /> であり、<InlineMath math="\tau = 0" /> となる。逆に、<InlineMath math="\kappa > 0" /> の曲線で <InlineMath math="\tau \equiv 0" /> ならば <InlineMath math="\boldsymbol{B}' = \boldsymbol{0}" /> であるから <InlineMath math="\boldsymbol{B} = \boldsymbol{B}_0" /> は定ベクトルである。このとき <InlineMath math="(\boldsymbol{r} \cdot \boldsymbol{B}_0)' = \boldsymbol{T} \cdot \boldsymbol{B}_0 = 0" /> より <InlineMath math="\boldsymbol{r} \cdot \boldsymbol{B}_0" /> は定数であり、曲線は平面 <InlineMath math="\{\boldsymbol{x} : \boldsymbol{x} \cdot \boldsymbol{B}_0 = \text{定数}\}" /> の中にある。</p>
            </ContentBox>

            <p>
                最後に、曲率と捩率の役割を整理しておきます。
            </p>

            <ContentBox type="remark" title="曲率と捩率による曲線の決定">
                <p>曲率 <InlineMath math="\kappa(s)" /> と捩率 <InlineMath math="\tau(s)" /> は、曲線を合同変換（平行移動と回転）を除いて決定します。これを曲線論の基本定理といい、詳細は微分幾何で扱います。フルネ＝セレ標構は、曲線に沿って動く直交座標系であり、その回転の速さが <InlineMath math="\kappa" /> と <InlineMath math="\tau" /> で与えられるのです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「曲線の曲率とフルネ＝セレ公式」を学びました。大切な点を次に整理します。次の第12章では「曲線積分・面積分」を学びます。
            </p>

            <ContentBox type="note" title="§11.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フルネ＝セレ標構は、曲線自身に付随する「動く直交座標系」である。</li>
                    <li>曲線の変化を外部の絶対座標から見るのではなく、曲線に寄り添って見るための視座を提供する。</li>
                    <li>交代行列として表される方程式は、直交基底が「回転」しながら進む様子（微小回転）を正確に述べている。</li>
                    <li><strong>曲線上の局所的な振る舞いは、2つのスカラー量「曲率 <InlineMath math="\kappa(s)" />」と「捩率 <InlineMath math="\tau(s)" />」に完全に集約される。（曲線の基本定理）</strong></li>
                    <li>曲率と捩率は、フルネ＝セレの公式により標構の変化を決め、平面曲線では捩率が <InlineMath math="0" /> になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
