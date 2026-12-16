import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PhysicalApplicationsOfDivergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                発散定理は、物理学の保存則を微分方程式に書き換えるための基本的な道具です。本節では、質量保存則から連続の方程式を、電場の法則からガウスの法則の微分形を導きます。どちらの議論でも、「すべての小さな領域で積分が等しい」ことから「各点で被積分関数が等しい」ことを導く局所化の補題を使います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続の方程式</h2>

            <p>
                まず局所化の補題を示します。以下、<InlineMath math="\bar{B}(\mathbf{p}, \varepsilon)" /> は中心 <InlineMath math="\mathbf{p}" />、半径 <InlineMath math="\varepsilon" /> の閉球を表します。
            </p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (局所化の補題)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合、<InlineMath math="g" /> を <InlineMath math="U" /> 上の連続関数とする。<InlineMath math="U" /> に含まれるすべての閉球 <InlineMath math="B" /> について <InlineMath math="\displaystyle \iiint_B g\,dV = 0" /> ならば、<InlineMath math="U" /> 上で <InlineMath math="g = 0" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ある点 <InlineMath math="\mathbf{p} \in U" /> で <InlineMath math="g(\mathbf{p}) > 0" /> であったとする。<InlineMath math="g" /> は連続なので、ある <InlineMath math="\varepsilon > 0" /> について <InlineMath math="\bar{B}(\mathbf{p}, \varepsilon) \subset U" /> かつ、その上で <InlineMath math="g > g(\mathbf{p})/2" /> である。すると</p>
                <BlockMath math="\iiint_{\bar{B}(\mathbf{p}, \varepsilon)} g\,dV \ge \frac{g(\mathbf{p})}{2} \cdot \frac{4\pi\varepsilon^3}{3} > 0" />
                <p className="mt-2">となり、仮定に反する。<InlineMath math="g(\mathbf{p}) < 0" /> の場合も、<InlineMath math="-g" /> に同じ議論を適用すれば矛盾が生じる。よって <InlineMath math="g = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                流体の密度を <InlineMath math="\rho(\mathbf{x}, t)" />、速度場を <InlineMath math="\mathbf{v}(\mathbf{x}, t)" /> とします。領域 <InlineMath math="B" /> 内の質量は <InlineMath math="\displaystyle \iiint_B \rho\,dV" /> であり、境界を通って単位時間に流れ出る質量は <InlineMath math="\displaystyle \iint_{\partial B} \rho\mathbf{v} \cdot d\mathbf{S}" /> です（§5.4）。湧き出しも吸い込みもなければ、質量の減少率は流出量に等しくなります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (連続の方程式)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合、<InlineMath math="I" /> を開区間とし、<InlineMath math="\rho" /> を <InlineMath math="U \times I" /> 上の <InlineMath math="C^1" /> 級関数、<InlineMath math="\mathbf{v}" /> を <InlineMath math="U \times I" /> 上の <InlineMath math="C^1" /> 級ベクトル値関数とする。次の2条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="U" /> に含まれるすべての閉球 <InlineMath math="B" /> と <InlineMath math="t \in I" /> について</p>
                <BlockMath math="\frac{d}{dt}\iiint_B \rho\,dV = -\iint_{\partial B} \rho\mathbf{v} \cdot d\mathbf{S}" />
                <p className="mt-2">が成り立つ（質量保存則）。</p>
                <p className="mt-2">(2) <InlineMath math="U \times I" /> 上で</p>
                <BlockMath math="\frac{\partial\rho}{\partial t} + \mathrm{div}(\rho\mathbf{v}) = 0" />
                <p className="mt-2">が成り立つ（<b>連続の方程式（equation of continuity）</b>）。ここで <InlineMath math="\mathrm{div}" /> は空間変数についての発散である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial\rho/\partial t" /> は連続で <InlineMath math="B" /> はコンパクトなので、積分記号下の微分（実解析）により左辺は <InlineMath math="\displaystyle \iiint_B \partial\rho/\partial t\,dV" /> に等しい。球 <InlineMath math="B" /> は標準領域であり（Example 6.2-1）、<InlineMath math="\rho\mathbf{v}" /> は各時刻で <InlineMath math="C^1" /> 級なので、発散定理より右辺は <InlineMath math="\displaystyle -\iiint_B \mathrm{div}(\rho\mathbf{v})\,dV" /> に等しい。よって (1) は、すべての閉球 <InlineMath math="B" /> と <InlineMath math="t" /> について</p>
                <BlockMath math="\iiint_B \left(\frac{\partial\rho}{\partial t} + \mathrm{div}(\rho\mathbf{v})\right)dV = 0" />
                <p className="mt-2">であることと同値である。(2) ならば被積分関数が <InlineMath math="0" /> なのでこれが成り立ち、逆にこれが成り立てば、各 <InlineMath math="t" /> で被積分関数は <InlineMath math="\mathbf{x}" /> の連続関数なので、Lemma 6.3-1 より (2) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の条件の一方は領域の各部分についての収支の式で、もう一方は各点で成り立つ微分方程式です。積分の形は物理的な意味がわかりやすく、微分の形は解析の道具を使いやすいという利点があります。</p>

            <p>
                一様に膨張する流れで確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-1 (一様に膨張する流れ)">
                <p>速度場 <InlineMath math="\mathbf{v} = (x, y, z)" /> は、原点から一様に膨張する流れを表す。密度を <InlineMath math="\rho = \rho_0 e^{-3t}" />（空間的に一様）とすると、Proposition 1.4-3 (2) より <InlineMath math="\mathrm{div}(\rho\mathbf{v}) = \rho\,\mathrm{div}\,\mathbf{v} = 3\rho_0 e^{-3t}" /> であり、<InlineMath math="\partial\rho/\partial t = -3\rho_0 e^{-3t}" /> なので、連続の方程式がみたされる。流体が膨張するにつれて、密度が指数関数的に減少していく。</p>

            </ContentBox>

            <p>
                連続の方程式から、いくつかの重要な帰結が得られます。
            </p>

            <ContentBox type="remark" title="非圧縮流体と熱方程式">
                <p>密度が一定の流体（非圧縮流体）では、連続の方程式は <InlineMath math="\mathrm{div}\,\mathbf{v} = 0" /> になります。§1.2 で述べた「非圧縮流体では発散が <InlineMath math="0" />」という性質は、こうして正当化されます。また、温度 <InlineMath math="u" /> の物体中を流れる熱の流れはフーリエの法則により <InlineMath math="-\kappa\nabla u" />（<InlineMath math="\kappa > 0" /> は熱伝導率）で与えられます。熱エネルギーの密度を <InlineMath math="cu" /> として同じ議論を行うと、<InlineMath math="c\,\partial u/\partial t = \kappa\Delta u" /> という熱方程式が導かれます。熱方程式の解法は微分方程式やフーリエ解析で扱います。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">同じ形の方程式は、質量のほかに、電荷のように保存される量に広く現れます。量の密度と流れの速度を定めれば、収支の式から微分方程式が得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">静電場のガウスの法則</h2>

            <p>
                電荷密度 <InlineMath math="\rho_e" /> の電荷がつくる電場 <InlineMath math="\mathbf{E}" /> について、同じ形の議論ができます。<InlineMath math="\varepsilon_0" /> は真空の誘電率です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ガウスの法則)">
                <p><InlineMath math="U \subset \mathbb{R}^3" /> を開集合、<InlineMath math="\mathbf{E}" /> を <InlineMath math="U" /> 上の <InlineMath math="C^1" /> 級ベクトル場、<InlineMath math="\rho_e" /> を <InlineMath math="U" /> 上の連続関数とする。次の2条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="U" /> 上で <InlineMath math="\mathrm{div}\,\mathbf{E} = \rho_e/\varepsilon_0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="U" /> に含まれるすべての標準領域 <InlineMath math="V" /> について</p>
                <BlockMath math="\iint_{\partial V} \mathbf{E} \cdot d\mathbf{S} = \frac{1}{\varepsilon_0}\iiint_V \rho_e\,dV" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2)：発散定理より <InlineMath math="\displaystyle \iint_{\partial V} \mathbf{E} \cdot d\mathbf{S} = \iiint_V \mathrm{div}\,\mathbf{E}\,dV = (1/\varepsilon_0)\iiint_V \rho_e\,dV" /> である。</p>
                <p className="mt-2">(2) ならば (1)：閉球は標準領域なので、発散定理と (2) より、<InlineMath math="U" /> に含まれるすべての閉球 <InlineMath math="B" /> について <InlineMath math="\displaystyle \iiint_B (\mathrm{div}\,\mathbf{E} - \rho_e/\varepsilon_0)\,dV = 0" /> である。被積分関数は連続なので、Lemma 6.3-1 より (1) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (2) の左辺は閉曲面を通る電束、右辺はその内部の全電荷を <InlineMath math="\varepsilon_0" /> で割ったものです。対称性のある問題では、(2) を使って電場を求められます。
            </p>

            <ContentBox type="example" title="Example 6.3-2 (一様に帯電した球の電場)">
                <p>半径 <InlineMath math="a" /> の球に全電荷 <InlineMath math="Q" /> が一様に分布しているとする。内部の電荷密度は <InlineMath math="\rho_e = 3Q/(4\pi a^3)" /> である。電場が球対称で <InlineMath math="\mathbf{E} = E(r)\hat{\mathbf{e}}_r" /> の形をしていると仮定し、半径 <InlineMath math="r" /> の球にガウスの法則 (2) を適用すると、左辺は <InlineMath math="E(r) \cdot 4\pi r^2" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="r \le a" /> のとき、内部の電荷は <InlineMath math="Q r^3/a^3" /> なので <InlineMath math="E(r) = Qr/(4\pi\varepsilon_0 a^3)" /> であり、<InlineMath math="\mathbf{E} = (Q/(4\pi\varepsilon_0 a^3))\,\mathbf{r}" /> となる。</p>
                <p className="mt-2">(2) <InlineMath math="r \ge a" /> のとき、内部の電荷は <InlineMath math="Q" /> なので <InlineMath math="E(r) = Q/(4\pi\varepsilon_0 r^2)" /> である。</p>
                <p className="mt-2">内部では <InlineMath math="\mathrm{div}\,\mathbf{E} = 3Q/(4\pi\varepsilon_0 a^3) = \rho_e/\varepsilon_0" /> であり、外部では Example 1.2-3 より <InlineMath math="\mathrm{div}\,\mathbf{E} = 0" /> である。いずれも微分形 (1) と整合している。</p>

            </ContentBox>

            <p>
                ガウスの法則は、電磁気学の基礎方程式の一つです。
            </p>

            <ContentBox type="remark" title="マクスウェル方程式の一部として">
                <p>ガウスの法則 <InlineMath math="\mathrm{div}\,\mathbf{E} = \rho_e/\varepsilon_0" /> は、マクスウェル方程式の一つです。磁場については、磁荷が存在しないことを表す <InlineMath math="\mathrm{div}\,\mathbf{B} = 0" />（磁場のガウスの法則）が成り立ちます。残りの2つの方程式は回転に関するもので、§7.3 でストークスの定理を使って扱います。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「物理学的応用」の内容を、次にまとめます。続く §6.4 では「立体角と逆二乗則の場」に進みます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続関数のすべての小球上の積分が <InlineMath math="0" /> ならば、その関数は <InlineMath math="0" /> である（局所化の補題）。</li>
                    <li>質量保存則は、発散定理と局所化の補題により連続の方程式 <InlineMath math="\partial\rho/\partial t + \mathrm{div}(\rho\mathbf{v}) = 0" /> と同値である。</li>
                    <li>静電場のガウスの法則は、積分形（電束 = 内部の電荷の <InlineMath math="1/\varepsilon_0" /> 倍）と微分形 <InlineMath math="\mathrm{div}\,\mathbf{E} = \rho_e/\varepsilon_0" /> が同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
