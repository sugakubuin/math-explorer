import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function VectorFieldAndDivergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.1 では空間の各点に数を対応させるスカラー場を扱いました。本節では、各点にベクトルを対応させるベクトル場を導入し、その「湧き出し」の強さを測る発散を定義します。発散は Chapter 6 のガウスの発散定理の主役です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトル場の定義</h2>

            <p>
                流体の速度や電場のように、向きと大きさをもつ量の分布を表すのがベクトル場です。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (ベクトル場)">
                <p>開集合 <InlineMath math="U \subset \mathbb{R}^n" /> 上で定義された写像 <InlineMath math="\mathbf{F} : U \to \mathbb{R}^n" /> を、<InlineMath math="U" /> 上の<b>ベクトル場（vector field）</b>という。<InlineMath math="n = 3" /> のとき <InlineMath math="\mathbf{F} = (F_1, F_2, F_3)" /> と成分で書く。各成分が <InlineMath math="C^k" /> 級のスカラー場であるとき、<InlineMath math="\mathbf{F}" /> を<b><InlineMath math="C^k" /> 級ベクトル場</b>という。位置ベクトルを <InlineMath math="\mathbf{r} = (x, y, z)" />、その大きさを <InlineMath math="r = |\mathbf{r}| = \sqrt{x^2 + y^2 + z^2}" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (ベクトル場の例)">
                <p>(1) 放射状の場 <InlineMath math="\mathbf{F}(\mathbf{r}) = \mathbf{r} = (x, y, z)" />：点 <InlineMath math="(1, 2, 2)" /> での値は <InlineMath math="(1, 2, 2)" /> で、原点から外向きに、原点からの距離に比例する大きさをもつ。</p>
                <p className="mt-2">(2) 回転する流れ <InlineMath math="\mathbf{G}(x, y, z) = (-y, x, 0)" />：点 <InlineMath math="(1, 0, 0)" /> で <InlineMath math="(0, 1, 0)" />、点 <InlineMath math="(0, 1, 0)" /> で <InlineMath math="(-1, 0, 0)" /> となり、<InlineMath math="z" /> 軸のまわりを反時計回りに回る。</p>
                <p className="mt-2">(3) 重力場 <InlineMath math="\mathbf{H}(\mathbf{r}) = -GMm\,\mathbf{r}/r^3" />（<InlineMath math="\mathbf{r} \neq \mathbf{0}" />）：原点にある質量 <InlineMath math="M" /> の物体が点 <InlineMath math="\mathbf{r}" /> の質量 <InlineMath math="m" /> の物体に及ぼす万有引力である。点 <InlineMath math="(0, 0, 2)" /> での値は <InlineMath math="-GMm(0, 0, 2)/8 = (0, 0, -GMm/4)" /> で、大きさは距離の2乗に反比例する。</p>

            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>ベクトル場の例。左から、放射状の場 <InlineMath math="\mathbf{F}=(x,y,z)" />（点 <InlineMath math="(1,2,2)" /> での値は <InlineMath math="(1,2,2)" />）、回転する流れ <InlineMath math="\mathbf{G}=(-y,x,0)" />、重力場 <InlineMath math="\mathbf{H}" />（点 <InlineMath math="(0,0,2)" /> での値は <InlineMath math="(0,0,-GMm/4)" />）。</>}>
                <Fig1_2_1 />
            </Figure>

            <p>
                ベクトル場の形をとらえるには、流線を描くのが便利です。
            </p>

            <ContentBox type="remark" title="流線">
                <p>曲線 <InlineMath math="\mathbf{x}(t)" /> が各点でベクトル場に接する、すなわち <InlineMath math="\mathbf{x}'(t) = \mathbf{F}(\mathbf{x}(t))" /> をみたすとき、これを <InlineMath math="\mathbf{F}" /> の流線（積分曲線）といいます。<InlineMath math="(-y, x, 0)" /> の流線は <InlineMath math="z" /> 軸を中心とする円 <InlineMath math="(R\cos t, R\sin t, z_0)" /> です。流線を求めることは連立常微分方程式を解くことであり、微分方程式の内容とつながっています。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">流線は、各点での場の向きを順にたどって得られる曲線です。矢印を並べた図だけでは見えにくい全体の流れも、流線を描くと捉えやすくなります。放射状の場の流線は原点から伸びる半直線になり、軸のまわりを回る場の流線は円になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">発散の定義と計算</h2>

            <p>
                流体の中の小さな領域から、正味でどれだけ流れ出しているかを測るのが発散です。まず定義を述べ、その意味は後半で明らかにします。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (発散)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> 上の <InlineMath math="C^1" /> 級ベクトル場 <InlineMath math="\mathbf{F} = (F_1, F_2, F_3)" /> に対して、スカラー場</p>
                <BlockMath math="\nabla \cdot \mathbf{F} = \mathrm{div}\,\mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}" />
                <p className="mt-2">を <InlineMath math="\mathbf{F}" /> の<b>発散（divergence）</b>という。記号 <InlineMath math="\nabla \cdot \mathbf{F}" /> は、ナブラと <InlineMath math="\mathbf{F}" /> の形式的な内積を表す。平面のベクトル場 <InlineMath math="(F_1, F_2)" /> の発散も <InlineMath math="\partial F_1/\partial x + \partial F_2/\partial y" /> と定める。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (発散の計算)">
                <p>(1) <InlineMath math="\mathbf{F} = (x, y, z)" /> のとき、<InlineMath math="\mathrm{div}\,\mathbf{F} = 1 + 1 + 1 = 3" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbf{G} = (-y, x, 0)" /> のとき、<InlineMath math="\mathrm{div}\,\mathbf{G} = 0 + 0 + 0 = 0" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbf{H} = (x^2 y, yz, xz)" /> のとき、<InlineMath math="\mathrm{div}\,\mathbf{H} = 2xy + z + x" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (逆二乗則の場の発散)">
                <p><InlineMath math="\mathbf{F} = \mathbf{r}/r^3" />（<InlineMath math="\mathbf{r} \neq \mathbf{0}" />）の発散を計算する。<InlineMath math="\partial r/\partial x = x/r" /> なので</p>
                <BlockMath math="\frac{\partial}{\partial x}\left(\frac{x}{r^3}\right) = \frac{1}{r^3} - \frac{3x}{r^4} \cdot \frac{x}{r} = \frac{1}{r^3} - \frac{3x^2}{r^5}" />
                <p className="mt-2">である。<InlineMath math="y, z" /> についても同様で、加えると</p>
                <BlockMath math="\mathrm{div}\,\mathbf{F} = \frac{3}{r^3} - \frac{3(x^2 + y^2 + z^2)}{r^5} = \frac{3}{r^3} - \frac{3}{r^3} = 0" />
                <p className="mt-2">となる。万有引力やクーロン力のような逆二乗則の場は、原点以外で発散が <InlineMath math="0" /> である。この事実は §6.4 で重要な役割を果たす。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">計算そのものは、各成分を対応する変数で偏微分して足すだけです。第1成分を <InlineMath math="y" /> や <InlineMath math="z" /> で微分した値は、発散に現れません。逆二乗則の場は矢印が外へ向かって広がっていますが、原点以外では発散が <InlineMath math="0" /> です。遠くほど矢印が短くなることが、広がりをちょうど打ち消しています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">流束密度としての発散</h2>

            <p>
                発散の定義は偏導関数の和にすぎませんが、その意味は「小さな箱から単位体積あたりどれだけ流れ出すか」です。これを、座標軸に平行な小立方体で確かめます。立方体の面 <InlineMath math="x = a" /> を正の <InlineMath math="x" /> 方向に通る流量は、その面上での <InlineMath math="F_1" /> の積分で測ります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (小立方体からの流出量)">
                <p><InlineMath math="\mathbf{F} = (F_1, F_2, F_3)" /> を開集合 <InlineMath math="U \subset \mathbb{R}^3" /> 上の <InlineMath math="C^1" /> 級ベクトル場、<InlineMath math="\mathbf{p} = (p_1, p_2, p_3) \in U" /> とする。<InlineMath math="h > 0" /> に対して、<InlineMath math="\mathbf{p}" /> を中心とする一辺 <InlineMath math="h" /> の立方体を <InlineMath math="Q_h = [p_1 - h/2, p_1 + h/2] \times [p_2 - h/2, p_2 + h/2] \times [p_3 - h/2, p_3 + h/2]" /> とし、<InlineMath math="Q_h \subset U" /> とする。<InlineMath math="Q_h" /> の6面を外向きに通る流出量</p>
                <BlockMath math="\begin{aligned} \Phi(h) &= \iint \left[F_1\left(p_1 + \frac{h}{2}, y, z\right) - F_1\left(p_1 - \frac{h}{2}, y, z\right)\right] dy\,dz \\ &\quad + (y \text{ 方向の2面}) + (z \text{ 方向の2面}) \end{aligned}" />
                <p className="mt-2">について（各二重積分は面の範囲の正方形上でとる）、</p>
                <BlockMath math="\lim_{h \to 0} \frac{\Phi(h)}{h^3} = \mathrm{div}\,\mathbf{F}(\mathbf{p})" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> 方向の2面について、微分積分学の基本定理より</p>
                <BlockMath math="\begin{aligned} &F_1\left(p_1 + \frac{h}{2}, y, z\right) - F_1\left(p_1 - \frac{h}{2}, y, z\right) \\ &\quad = \int_{p_1 - h/2}^{p_1 + h/2} \frac{\partial F_1}{\partial x}(x, y, z)\,dx \end{aligned}" />
                <p className="mt-2">である。これを <InlineMath math="(y, z)" /> について積分すると、フビニの定理（微分積分学）より <InlineMath math="x" /> 方向の寄与は <InlineMath math="\displaystyle \iiint_{Q_h} \partial F_1/\partial x\,dV" /> に等しい。<InlineMath math="y, z" /> 方向も同様なので</p>
                <BlockMath math="\Phi(h) = \iiint_{Q_h} \mathrm{div}\,\mathbf{F}\,dV" />
                <p className="mt-2">である。<InlineMath math="\mathrm{div}\,\mathbf{F}" /> は連続なので、任意の <InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="h" /> が十分小さければ <InlineMath math="Q_h" /> 上で <InlineMath math="|\mathrm{div}\,\mathbf{F}(\mathbf{x}) - \mathrm{div}\,\mathbf{F}(\mathbf{p})| < \varepsilon" /> である。<InlineMath math="Q_h" /> の体積は <InlineMath math="h^3" /> なので</p>
                <BlockMath math="\begin{aligned} &\left|\frac{\Phi(h)}{h^3} - \mathrm{div}\,\mathbf{F}(\mathbf{p})\right| \\ &\quad = \frac{1}{h^3}\left|\iiint_{Q_h} (\mathrm{div}\,\mathbf{F}(\mathbf{x}) - \mathrm{div}\,\mathbf{F}(\mathbf{p}))\,dV\right| \quad \le \varepsilon \end{aligned}" />
                <p className="mt-2">となり、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明の途中で得た等式 <InlineMath math="\displaystyle \Phi(h) = \iiint_{Q_h} \mathrm{div}\,\mathbf{F}\,dV" /> は、立方体に対するガウスの発散定理そのものです。Chapter 6 では、これを一般の領域へ広げます。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (流出量の直接計算)">
                <p><InlineMath math="\mathbf{F} = (x^2, 0, 0)" />、<InlineMath math="\mathbf{p} = (1, 0, 0)" /> とする。<InlineMath math="y, z" /> 方向の面では <InlineMath math="F_2 = F_3 = 0" /> なので寄与はない。<InlineMath math="x" /> 方向の2面の差は</p>
                <BlockMath math="\left(1 + \frac{h}{2}\right)^2 - \left(1 - \frac{h}{2}\right)^2 = 2h" />
                <p className="mt-2">であり、これを一辺 <InlineMath math="h" /> の正方形上で積分すると <InlineMath math="\Phi(h) = 2h \cdot h^2 = 2h^3" /> である。よって <InlineMath math="\Phi(h)/h^3 = 2" /> であり、<InlineMath math="\mathrm{div}\,\mathbf{F}(1, 0, 0) = 2x|_{x = 1} = 2" /> と一致する。</p>

            </ContentBox>

            <p>
                この命題から、発散の符号には次のような物理的な意味があります。
            </p>

            <ContentBox type="remark" title="湧き出しと吸い込み">
                <p><InlineMath math="\mathrm{div}\,\mathbf{F}(\mathbf{p}) > 0" /> ならば、点 <InlineMath math="\mathbf{p}" /> のまわりの小さな箱から正味で流れが出ていきます。これを湧き出しといいます。<InlineMath math="\mathrm{div}\,\mathbf{F}(\mathbf{p}) < 0" /> ならば流れが入ってくる吸い込みです。水のように体積の変わらない流体（非圧縮流体）では、どの箱からも正味の流出がないので速度場の発散は <InlineMath math="0" /> になります。この関係は §6.3 で連続の方程式として正確に述べます。</p>

            </ContentBox>

            <p className="leading-relaxed">発散は、ベクトル場から作るスカラー場です。値が正なら湧き出し、負なら吸い込み、<InlineMath math="0" /> ならその点では単位体積あたりの正味の流出がないと読みます。次節では、同じ場の変化を、流れの渦という別の観点から測ります。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベクトル場は開集合の各点にベクトルを対応させる写像であり、流線で可視化できる。</li>
                    <li>発散は <InlineMath math="\mathrm{div}\,\mathbf{F} = \partial F_1/\partial x + \partial F_2/\partial y + \partial F_3/\partial z" /> で定義されるスカラー場である。</li>
                    <li>逆二乗則の場 <InlineMath math="\mathbf{r}/r^3" /> は原点以外で発散が <InlineMath math="0" /> である。</li>
                    <li>発散は小立方体からの単位体積あたりの流出量の極限であり、湧き出し（正）と吸い込み（負）を表す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
