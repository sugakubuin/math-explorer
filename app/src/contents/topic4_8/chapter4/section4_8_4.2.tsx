import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ReductionPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">中心多様体の価値は、高次元の系の局所的な振る舞いを、中心部分空間の次元の系に縮約できることにあります。この縮約が正当化される理由が縮約原理で、安定性の判定や、分岐の解析（第5章）の基礎になります。本節では、縮約原理を述べ、安定性の判定に応用し、縮約方程式の具体的な計算法を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮約方程式と縮約原理</h2>
            <p className="leading-relaxed">§4.1 の記号で、<InlineMath math="\dot u = Bu+g(u,v)" />、<InlineMath math="\dot v = Cv+k(u,v)" /> とし、局所中心多様体を <InlineMath math="v = h(u)" /> とします。中心多様体上の流れは、<InlineMath math="u" /> だけの方程式で表されます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (縮約方程式)">
                <p>中心多様体 <InlineMath math="v = h(u)" /> に制限した <InlineMath math="u" /> の方程式を<b>縮約方程式（reduced equation）</b>、または<b>中心多様体上の方程式</b>という。</p>
                <BlockMath math="\dot u = Bu+g(u,h(u))" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (縮約方程式の計算)">
                <p><InlineMath math="\dot x = xy,\ \dot y = -y-x^2" /> では、<InlineMath math="B = 0" />、<InlineMath math="C = -1" /> で、<InlineMath math="y = h(x)" /> の不変性方程式は <InlineMath math="h'(x)\,x\,h(x) = -h(x)-x^2" /> である。<InlineMath math="h = a_2x^2+a_4x^4+\cdots" /> とおくと、<InlineMath math="x^2" /> の係数から <InlineMath math="0 = -a_2-1" />、すなわち <InlineMath math="a_2 = -1" /> で、<InlineMath math="x^4" /> の係数から <InlineMath math="(-2)(-1) = -a_4" />、すなわち <InlineMath math="a_4 = -2" /> を得る。</p>
                <BlockMath math="h(x) = -x^2-2x^4-\cdots" />
                <p>縮約方程式は <InlineMath math="\dot x = xh(x) = -x^3-2x^5-\cdots" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">縮約方程式が、全体の系の局所的な振る舞いを決める、というのが縮約原理です。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (縮約原理)">
                <p>系 <InlineMath math="\dot u = Bu+g(u,v)" />、<InlineMath math="\dot v_s = C_sv_s+k_s(u,v)" />、<InlineMath math="\dot v_u = C_uv_u+k_u(u,v)" /> で、<InlineMath math="C_s" /> の固有値の実部がすべて負、<InlineMath math="C_u" /> の固有値の実部がすべて正であるとする。このとき、原点の近傍で、この系は、次の系と位相同値である。</p>
                <BlockMath math="\begin{aligned} \dot u &= Bu+g(u,h(u)), \\ \dot w_s &= C_sw_s, \\ \dot w_u &= C_uw_u \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>座標を <InlineMath math="v\mapsto v-h(u)" /> と変換すると、中心多様体が <InlineMath math="\{v = 0\}" /> に写り、系は <InlineMath math="\dot v = Cv+\tilde k(u,v)" />、<InlineMath math="\tilde k(u,0) = 0" /> の形になる。このとき非線形項は <InlineMath math="v" /> について <InlineMath math="O(|u|+|v|)\,|v|" /> で、<InlineMath math="\dot v = (C+\Delta(u,v))v" />（<InlineMath math="\Delta" /> は原点の近くで小さい行列値関数）の形に書ける。ハートマン＝グロブマンの定理（Theorem 3.4-1）の証明を、パラメータ <InlineMath math="u" /> に依存させて適用し、各 <InlineMath math="u" /> ごとに、<InlineMath math="v" /> の方程式を <InlineMath math="\dot w = Cw" /> に共役にする同相写像が、<InlineMath math="u" /> について連続に選べることを示す。この共役は中心多様体を保つので、<InlineMath math="u" /> の方程式は変化しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安定性の判定への応用</h2>
            <p className="leading-relaxed">縮約原理により、双曲型でない平衡点の安定性は、縮約方程式の原点の安定性に帰着します。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (中心多様体による安定性判定)">
                <p>Theorem 4.2-1 の系で、<InlineMath math="C_u" /> が存在しない（<InlineMath math="E^u = \{0\}" />）とする。縮約方程式の原点が安定（漸近安定）ならば、もとの系の原点も安定（漸近安定）である。縮約方程式の原点が不安定ならば、もとの系の原点も不安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.2-1 の同相写像 <InlineMath math="H" /> は、原点を原点に写し、軌道を軌道に写す。系 <InlineMath math="\dot w_s = C_sw_s" /> では <InlineMath math="w_s" /> が指数的に <InlineMath math="0" /> に収束するので、直積の系の原点の安定性は、<InlineMath math="u" /> の方程式の安定性と同値になる。同相写像は、近傍の基本系を保つので、安定性と漸近安定性（および不安定性）は <InlineMath math="H" /> と <InlineMath math="H^{-1}" /> の連続性によって、2つの系の間で移る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">Example 4.2-1 の系に、この系を適用します。</p>

            <ContentBox type="example" title="Example 4.2-2 (漸近安定な非双曲型平衡点)">
                <p>Example 4.2-1 の系 <InlineMath math="\dot x = xy,\ \dot y = -y-x^2" /> の原点では、線形化の固有値が <InlineMath math="0,-1" /> である。縮約方程式は <InlineMath math="\dot x = -x^3-2x^5-\cdots" /> で、<InlineMath math="x" /> が小さいとき <InlineMath math="\dot x" /> と <InlineMath math="x" /> の符号が逆なので、原点は漸近安定である。Corollary 4.2-1 により、もとの系の原点も漸近安定である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-3 (不安定な非双曲型平衡点)">
                <p><InlineMath math="\dot x = xy,\ \dot y = -y+x^2" /> では、不変性方程式が <InlineMath math="h'(x)\,x\,h(x) = -h(x)+x^2" /> で、<InlineMath math="h = x^2+\cdots" /> となる。縮約方程式は <InlineMath math="\dot x = x^3+\cdots" /> で、原点は不安定である。よって、もとの系の原点も不安定である。線形化は Example 4.2-2 と同じで <InlineMath math="0,-1" /> だが、非線形項の違いで、安定性が逆になる。</p>
            </ContentBox>
            <p className="leading-relaxed">縮約方程式の計算では、<InlineMath math="h" /> を完全に求める必要はなく、近似で十分なことが多くあります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮約方程式の近似計算</h2>

            <ContentBox type="proposition" title="Proposition 4.2-1 (近似による縮約方程式)">
                <p><InlineMath math="\psi" /> が Theorem 4.1-2 の条件を、ある <InlineMath math="q\ge2" /> で満たすとき、縮約方程式は次のように表される。</p>
                <BlockMath math="\dot u = Bu+g(u,\psi(u))+O(|u|^{q+1})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.1-2 により、<InlineMath math="h(u)-\psi(u) = O(|u|^q)" /> である。<InlineMath math="g" /> は <InlineMath math="C^1" /> 級で、<InlineMath math="D_vg(0,0) = 0" /> なので、平均値の定理から、<InlineMath math="|D_vg(u,v)|\le K(|u|+|v|)" /> である。したがって次が成り立つ。</p>
                <BlockMath math="\begin{aligned}|g(u,h(u))-g(u,\psi(u))|&\le K\bigl(|u|+O(|u|^2)\bigr)\\&\quad\cdot O(|u|^q)\\&= O(|u|^{q+1})\end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">中心多様体が、座標軸に一致する場合を確かめます。</p>

            <ContentBox type="example" title="Example 4.2-4 (中心多様体が平坦な場合)">
                <p><InlineMath math="\dot x = x^2+y^2,\ \dot y = -y" /> で、<InlineMath math="k = 0" /> なので、<InlineMath math="\psi = 0" /> は不変性方程式の左辺を <InlineMath math="0" /> にする。したがって、任意の <InlineMath math="q" /> で Theorem 4.1-2 の条件が成り立つので、<InlineMath math="h = O(|x|^q)" /> で、縮約方程式は <InlineMath math="\dot x = x^2+O(|x|^{q+1})" /> となる。<InlineMath math="x>0" /> で <InlineMath math="x" /> は増大するので、原点は不安定である。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、縮約の手順を整理します。</p>

            <ContentBox type="remark" title="縮約方程式による解析の手順">
                <p>非双曲型平衡点の解析は、(i) 線形化の固有値で <InlineMath math="E^c,E^s,E^u" /> に分ける、(ii) 不変性方程式からテイラー係数をレシピ的に求めて <InlineMath math="h" /> を近似する、(iii) 縮約方程式の最初の非零の係数で、原点の型を判定する、という手順で進めます。最初の非零係数が奇数次か偶数次か、符号が正か負かで、漸近安定、不安定、半安定が決まります。パラメータをもつ系では、パラメータも変数として加え、中心多様体を拡張して縮約します。これが分岐理論（第5章）の標準的な方法です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>中心多様体に制限した方程式が縮約方程式である（Definition 4.2-1）。</li>
                    <li>系は、縮約方程式と双曲型の線形系の直積と位相同値で、安定性は縮約方程式で決まる（Theorem 4.2-1、Corollary 4.2-1）。</li>
                    <li>縮約方程式は、<InlineMath math="h" /> の近似から、適当な誤差で求められる（Proposition 4.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
