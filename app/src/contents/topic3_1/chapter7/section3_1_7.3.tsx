import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_1 } from '../figures/Figures';

export default function PhysicalApplicationsOfStokes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §6.3 では、発散定理を使って保存則を微分方程式に書き換えました。本節では、ストークスの定理を使って、電流と磁場の関係（アンペールの法則）と、磁場の変化が電場を生む現象（ファラデーの電磁誘導の法則）を、積分形と微分形の間で書き換えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アンペールの法則</h2>

            <p className="leading-relaxed">どちらの法則も、ある閉曲線に沿った循環と、その曲線を縁とする曲面を貫く量を結びつけています。ストークスの定理を使うと、これを各点で成り立つ微分方程式と結びつけられます。</p>

            <p>
                §6.3 の局所化の補題に対応して、面積分についての局所化の補題を示します。点 <InlineMath math="\mathbf{p}" /> を中心とし、単位ベクトル <InlineMath math="\mathbf{m}" /> に垂直な半径 <InlineMath math="\varepsilon" /> の平らな円板を <InlineMath math="D_\varepsilon(\mathbf{p}, \mathbf{m})" /> と書き、<InlineMath math="\mathbf{m}" /> で向きづけます。
            </p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (面積分の局所化の補題)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合、<InlineMath math="\mathbf{G}" /> を <InlineMath math="U" /> 上の連続なベクトル場とする。<InlineMath math="U" /> に含まれるすべての円板 <InlineMath math="D_\varepsilon(\mathbf{p}, \mathbf{m})" /> について <InlineMath math="\displaystyle \iint_{D_\varepsilon(\mathbf{p}, \mathbf{m})} \mathbf{G} \cdot d\mathbf{S} = 0" /> ならば、<InlineMath math="U" /> 上で <InlineMath math="\mathbf{G} = \mathbf{0}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ある点 <InlineMath math="\mathbf{p}" /> で <InlineMath math="\mathbf{G}(\mathbf{p}) \neq \mathbf{0}" /> であったとし、<InlineMath math="\mathbf{m} = \mathbf{G}(\mathbf{p})/|\mathbf{G}(\mathbf{p})|" /> とおく。関数 <InlineMath math="\mathbf{G} \cdot \mathbf{m}" /> は連続で、<InlineMath math="\mathbf{p}" /> での値は <InlineMath math="|\mathbf{G}(\mathbf{p})| > 0" /> である。よって十分小さい <InlineMath math="\varepsilon" /> について、<InlineMath math="D_\varepsilon(\mathbf{p}, \mathbf{m}) \subset U" /> かつその上で <InlineMath math="\mathbf{G} \cdot \mathbf{m} > |\mathbf{G}(\mathbf{p})|/2" /> である。すると</p>
                <BlockMath math="\iint_{D_\varepsilon(\mathbf{p}, \mathbf{m})} \mathbf{G} \cdot \mathbf{m}\,dS \ge \frac{|\mathbf{G}(\mathbf{p})|}{2} \cdot \pi\varepsilon^2 > 0" />
                <p className="mt-2">となり、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                電流密度 <InlineMath math="\mathbf{J}" /> の定常電流がつくる磁場 <InlineMath math="\mathbf{B}" /> について、次が成り立ちます。<InlineMath math="\mu_0" /> は真空の透磁率です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (アンペールの法則)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合、<InlineMath math="\mathbf{B}" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場、<InlineMath math="\mathbf{J}" /> を <InlineMath math="U" /> 上の連続なベクトル場とする。次の2条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="U" /> 上で <InlineMath math="\mathrm{rot}\,\mathbf{B} = \mu_0\mathbf{J}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="U" /> に含まれ Theorem 7.1-1 の仮定をみたすすべての向きつき曲面 <InlineMath math="S" /> について</p>
                <BlockMath math="\oint_{\partial S} \mathbf{B} \cdot d\mathbf{r} = \mu_0\iint_S \mathbf{J} \cdot d\mathbf{S}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2)：ストークスの定理より <InlineMath math="\displaystyle \oint_{\partial S} \mathbf{B} \cdot d\mathbf{r} = \iint_S \mathrm{rot}\,\mathbf{B} \cdot d\mathbf{S} = \mu_0\iint_S \mathbf{J} \cdot d\mathbf{S}" /> である。</p>
                <p className="mt-2">(2) ならば (1)：<InlineMath math="\mathbf{a}, \mathbf{b}" /> を <InlineMath math="(\mathbf{a}, \mathbf{b}, \mathbf{m})" /> が右手系の正規直交基底になるようにとると、円板 <InlineMath math="D_\varepsilon(\mathbf{p}, \mathbf{m})" /> は単位円板上のパラメータ表示 <InlineMath math="\mathbf{r}(u, v) = \mathbf{p} + \varepsilon(u\mathbf{a} + v\mathbf{b})" /> をもち、<InlineMath math="\mathbf{r}_u \times \mathbf{r}_v = \varepsilon^2\mathbf{m}" /> である。これは Theorem 7.1-1 の仮定をみたすので、ストークスの定理と (2) より <InlineMath math="\displaystyle \iint_{D_\varepsilon(\mathbf{p}, \mathbf{m})} (\mathrm{rot}\,\mathbf{B} - \mu_0\mathbf{J}) \cdot d\mathbf{S} = 0" /> である。Lemma 7.3-1 より (1) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (2) の右辺は、曲面 <InlineMath math="S" /> を貫く電流の <InlineMath math="\mu_0" /> 倍です。対称性のある問題では、(2) から磁場を求められます。以下、<InlineMath math="z" /> 軸を導線とし、円柱座標 <InlineMath math="(r, \theta, z)" /> を用います。
            </p>

            <ContentBox type="example" title="Example 7.3-1 (直線電流の磁場)">
                <p><InlineMath math="z" /> 軸に沿って電流 <InlineMath math="I" /> が流れるとき、導線の外の磁場は <InlineMath math="\mathbf{B} = (\mu_0 I/(2\pi r))\,\hat{\mathbf{e}}_\theta" /> である。<InlineMath math="xy" /> 平面上の半径 <InlineMath math="R" /> の円を反時計回りにたどると、<InlineMath math="\mathbf{B} \cdot \mathbf{T} = \mu_0 I/(2\pi R)" /> で一定なので、循環は <InlineMath math="(\mu_0 I/(2\pi R)) \cdot 2\pi R = \mu_0 I" /> であり、(2) と整合する。一方、Proposition 2.2-4 より</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{B} = \frac{1}{r}\frac{\partial}{\partial r}\left(r \cdot \frac{\mu_0 I}{2\pi r}\right)\hat{\mathbf{e}}_z = \mathbf{0} \quad (r > 0)" />
                <p className="mt-2">であり、電流のない導線の外では (1) と整合する。これは Example 3.4-6 の場の定数倍であり、回転が <InlineMath math="\mathbf{0}" /> でも循環が <InlineMath math="0" /> にならない例になっている。</p>

            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>直線電流のまわりの磁場。<InlineMath math="z" /> 軸に沿う電流 <InlineMath math="I" /> がつくる磁場 <InlineMath math="\mathbf{B}" /> は、半径 <InlineMath math="R" /> の円の接線方向を向き、循環は <InlineMath math="\mu_0I" /> である。</>}>
                <Fig7_3_1 />
            </Figure>

            <p className="leading-relaxed">太い導線の内部の磁場も調べます。</p>

            <ContentBox type="example" title="Example 7.3-2 (太い導線の内部の磁場)">
                <p>半径 <InlineMath math="a" /> の円柱形の導線に、電流 <InlineMath math="I" /> が断面全体に一様に流れているとする。電流密度は <InlineMath math="\mathbf{J} = (I/(\pi a^2))\,\mathbf{e}_3" /> である。磁場が <InlineMath math="\mathbf{B} = B(r)\hat{\mathbf{e}}_\theta" /> の形だと仮定し、半径 <InlineMath math="r < a" /> の円板に (2) を適用すると、貫く電流は <InlineMath math="I r^2/a^2" /> なので <InlineMath math="B(r) \cdot 2\pi r = \mu_0 I r^2/a^2" />、すなわち <InlineMath math="B(r) = \mu_0 I r/(2\pi a^2)" /> である。微分形で確かめると、Proposition 2.2-4 より</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{B} = \frac{1}{r}\frac{\partial}{\partial r}\left(\frac{\mu_0 I r^2}{2\pi a^2}\right)\hat{\mathbf{e}}_z = \frac{\mu_0 I}{\pi a^2}\hat{\mathbf{e}}_z = \mu_0\mathbf{J}" />
                <p className="mt-2">となり、(1) がみたされている。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">対称性を利用できる場合には、循環の積分は、磁場の大きさに円周の長さを掛けたものになります。そのため、円板を貫く電流がわかれば、磁場の大きさが求まります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ファラデーの電磁誘導の法則</h2>

            <p>
                時間変化する磁場は、回転をもつ電場を生みます。この法則の微分形から積分形を導きます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (ファラデーの法則)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合、<InlineMath math="I" /> を開区間とし、<InlineMath math="\mathbf{E}" />、<InlineMath math="\mathbf{B}" /> を <InlineMath math="U \times I" /> 上の <InlineMath math="C^1" /> 級ベクトル値関数で</p>
                <BlockMath math="\mathrm{rot}\,\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}" />
                <p className="mt-2">をみたすものとする。<InlineMath math="U" /> に含まれ Theorem 7.1-1 の仮定をみたす向きつき曲面 <InlineMath math="S" /> を固定し、起電力を <InlineMath math="\displaystyle \mathcal{E}(t) = \oint_{\partial S} \mathbf{E} \cdot d\mathbf{r}" />、磁束を <InlineMath math="\displaystyle \Phi(t) = \iint_S \mathbf{B} \cdot d\mathbf{S}" /> とすると</p>
                <BlockMath math="\mathcal{E}(t) = -\frac{d\Phi}{dt}(t)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各時刻でストークスの定理を適用すると <InlineMath math="\displaystyle \mathcal{E}(t) = \iint_S \mathrm{rot}\,\mathbf{E} \cdot d\mathbf{S} = -\iint_S (\partial\mathbf{B}/\partial t) \cdot d\mathbf{S}" /> である。<InlineMath math="\displaystyle \Phi(t) = \iint_D \mathbf{B}(\mathbf{r}(u, v), t) \cdot (\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv" /> の被積分関数の <InlineMath math="t" /> による偏導関数は <InlineMath math="D \times I" /> 上で連続なので、積分記号下の微分（実解析）により <InlineMath math="\displaystyle d\Phi/dt = \iint_S (\partial\mathbf{B}/\partial t) \cdot d\mathbf{S}" /> である。よって <InlineMath math="\mathcal{E} = -d\Phi/dt" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                振動する磁場の中の回路で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (振動する磁場の中の回路)">
                <p>一様な磁場 <InlineMath math="\mathbf{B} = B_0\sin\omega t\,\mathbf{e}_3" /> の中に、<InlineMath math="xy" /> 平面上の半径 <InlineMath math="a" /> の円形回路を置き、内部の円板を上向きに向きづける。磁束は <InlineMath math="\Phi(t) = \pi a^2 B_0\sin\omega t" /> なので、起電力は</p>
                <BlockMath math="\mathcal{E}(t) = -\pi a^2 B_0\omega\cos\omega t" />
                <p className="mt-2">である。実際、<InlineMath math="\mathbf{E} = -(B_0\omega\cos\omega t/2)(-y, x, 0)" /> とすると <InlineMath math="\mathrm{rot}\,\mathbf{E} = -B_0\omega\cos\omega t\,\mathbf{e}_3 = -\partial\mathbf{B}/\partial t" /> であり、Example 3.3-4 より円に沿った循環は <InlineMath math="-(B_0\omega\cos\omega t/2) \cdot 2\pi a^2" /> となって一致する。</p>

            </ContentBox>

            <p className="leading-relaxed">磁場が時間とともに変化すると、回路に沿った電場の循環が生じます。右辺の負の符号は、生じる起電力が磁束の変化を妨げる向きであることを表しています。</p>

            <p>
                本章と前章の法則をまとめると、電磁気学の基礎方程式が得られます。
            </p>

            <ContentBox type="remark" title="マクスウェル方程式">
                <p>電場 <InlineMath math="\mathbf{E}" /> と磁場 <InlineMath math="\mathbf{B}" /> は、次の4つのマクスウェル方程式に従います。ガウスの法則 <InlineMath math="\mathrm{div}\,\mathbf{E} = \rho_e/\varepsilon_0" />（§6.3）、磁場のガウスの法則 <InlineMath math="\mathrm{div}\,\mathbf{B} = 0" />、ファラデーの法則 <InlineMath math="\mathrm{rot}\,\mathbf{E} = -\partial\mathbf{B}/\partial t" />、アンペール＝マクスウェルの法則 <InlineMath math="\mathrm{rot}\,\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\,\partial\mathbf{E}/\partial t" /> です。最後の式の第2項は時間変化する電場の寄与で、定常な場合にはアンペールの法則に戻ります。発散定理とストークスの定理によって、これらはすべて積分形に書き換えられます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「物理学的応用」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「ヘルムホルツの分解定理」を扱います。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続なベクトル場のすべての小円板を通る流束が <InlineMath math="0" /> ならば、そのベクトル場は <InlineMath math="\mathbf{0}" /> である（局所化の補題）。</li>
                    <li>アンペールの法則は、積分形（循環 = 貫く電流の <InlineMath math="\mu_0" /> 倍）と微分形 <InlineMath math="\mathrm{rot}\,\mathbf{B} = \mu_0\mathbf{J}" /> が同値である。</li>
                    <li>ファラデーの法則 <InlineMath math="\mathrm{rot}\,\mathbf{E} = -\partial\mathbf{B}/\partial t" /> から、固定した回路の起電力は磁束の時間変化の <InlineMath math="-1" /> 倍であることが従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
