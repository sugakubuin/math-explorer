import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MotivationForWeakFormulation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §8.2 では、許容関数を <InlineMath math="C^2" /> 級の関数としてディリクレ原理を証明しました。しかしこの証明は、調和関数が存在することを前提にしていました。最小点の存在そのものを示すには、許容関数の範囲を広げる必要があります。この節では、滑らかな解が存在しない例を見たうえで、微分方程式を積分の形で表す「弱形式」を導入し、関数解析による存在証明への道筋を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">古典解の限界と弱形式</h2>

            <p className="leading-relaxed">
                領域の境界に凹んだ角があると、ディリクレ積分は有限でも、最小点の勾配が角で発散することがあります。
            </p>

            <ContentBox type="example" title="Example 8.3-1 (L 字型領域の角)">
                <p>極座標 <InlineMath math="(r, \theta)" /> で、扇形 <InlineMath math="S = \{0 < r < 1,\ 0 < \theta < 3\pi/2\}" />（L 字型領域の角の近く）上の関数 <InlineMath math="u = r^{2/3}\sin(2\theta/3)" /> を考える。<InlineMath math="u" /> は <InlineMath math="S" /> で調和で、<InlineMath math="\theta = 0" /> と <InlineMath math="\theta = 3\pi/2" /> の辺上で 0 である（3-5 微分方程式II の Example 9.2-2）。</p>
                <BlockMath math="|\nabla u|^2 = u_r^2 + \frac{u_\theta^2}{r^2} = \frac{4}{9}r^{-2/3}" />
                <p>なので</p>
                <BlockMath math="\int_S|\nabla u|^2\,dx = \frac{3\pi}{2}\int_0^1\frac{4}{9}r^{1/3}\,dr = \frac{3\pi}{2}\cdot\frac{1}{3} = \frac{\pi}{2}" />
                <p>は有限であり、<InlineMath math="D[u] = \pi/4" /> である。しかし <InlineMath math="|\nabla u| = \frac{2}{3}r^{-1/3} \to \infty" />（<InlineMath math="r \to 0" />）なので、<InlineMath math="u" /> は角を含む <InlineMath math="\bar{S}" /> で <InlineMath math="C^1" /> 級でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例のように、自然な最小点が §8.1 の許容関数の集合 <InlineMath math="\mathcal{A}" /> に入らないことがあります。そこで、2 階導関数を使わずに最小化の条件を表します。以下、<InlineMath math="f \in C(\bar{\Omega})" /> とし、<InlineMath math="V = \{v \in C^1(\bar{\Omega}) : \partial\Omega\ \text{上で}\ v = 0\}" /> とおきます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (最小化と弱形式の同値性)">
                <p><InlineMath math="\displaystyle E[v] = \int_\Omega\big(\frac{1}{2}|\nabla v|^2 - fv\big)\,dx" /> とする。<InlineMath math="u \in V" /> について、次の 2 条件は同値である。</p>
                <p>(1) すべての <InlineMath math="v \in V" /> について <InlineMath math="E[u] \le E[v]" /> である。</p>
                <p>(2) すべての <InlineMath math="\eta \in V" /> について <InlineMath math="\displaystyle \int_\Omega\nabla u \cdot \nabla\eta\,dx = \int_\Omega f\eta\,dx" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\eta \in V" /> に対し、<InlineMath math="|\nabla(u + \eta)|^2" /> を展開すると</p>
                <BlockMath math="\begin{aligned} E[u + \eta] = E[u] &+ \Big(\int_\Omega\nabla u \cdot \nabla\eta - \int_\Omega f\eta\Big) \\ &+ \frac{1}{2}\int_\Omega|\nabla\eta|^2 \end{aligned}" />
                <p>である。括弧内を <InlineMath math="B(\eta)" /> とおく。</p>
                <p>(2) ならば <InlineMath math="B(\eta) = 0" /> なので <InlineMath math="E[u + \eta] \ge E[u]" /> で、<InlineMath math="v = u + \eta" /> は <InlineMath math="V" /> 全体を動くから (1) が成り立つ。</p>
                <p>(1) ならば、<InlineMath math="\eta" /> を <InlineMath math="t\eta" />（<InlineMath math="t \in \mathbb{R}" />）に置き換えて、<InlineMath math="B" /> の線形性から</p>
                <BlockMath math="0 \le E[u + t\eta] - E[u] = tB(\eta) + \frac{t^2}{2}\int_\Omega|\nabla\eta|^2" />
                <p>がすべての <InlineMath math="t" /> で成り立つ。<InlineMath math="t > 0" /> で割って <InlineMath math="t \to +0" /> とすると <InlineMath math="B(\eta) \ge 0" />、<InlineMath math="t < 0" /> で割って <InlineMath math="t \to -0" /> とすると <InlineMath math="B(\eta) \le 0" /> なので、<InlineMath math="B(\eta) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                条件 (2) には <InlineMath math="u" /> の 1 階導関数しか現れません。<InlineMath math="u" /> が <InlineMath math="C^2" /> 級なら、グリーンの公式で (2) はポアソン方程式 <InlineMath math="-\Delta u = f" /> に戻ります。そこで、1 階の導関数が「2 乗可積分」であれば十分とする関数空間で (2) を考えます。
            </p>

            <ContentBox type="definition" title="Definition 8.3-1 (弱解)">
                <p><InlineMath math="C_c^\infty(\Omega)" /> を、ノルム</p>
                <BlockMath math="\|u\|_{H^1} = \Big(\int_\Omega u^2\,dx + \int_\Omega|\nabla u|^2\,dx\Big)^{1/2}" />
                <p>について完備化した空間を<b>ソボレフ空間</b> <InlineMath math="H^1_0(\Omega)" /> という。その元は、2 乗可積分な関数で、2 乗可積分な弱導関数（部分積分の公式で定義される導関数）をもち、境界で 0 であるものと考えられる。<InlineMath math="u \in H^1_0(\Omega)" /> が、すべての <InlineMath math="\eta \in H^1_0(\Omega)" /> について</p>
                <BlockMath math="\int_\Omega\nabla u \cdot \nabla\eta\,dx = \int_\Omega f\eta\,dx" />
                <p>を満たすとき、<InlineMath math="u" /> を境界値問題 <InlineMath math="-\Delta u = f" />、<InlineMath math="u|_{\partial\Omega} = 0" /> の<b>弱解（weak solution）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-2 (不連続な右辺)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="f = 1" />（<InlineMath math="x < 1/2" />）、<InlineMath math="f = -1" />（<InlineMath math="x > 1/2" />）として、<InlineMath math="-u'' = f" />、<InlineMath math="u(0) = u(1) = 0" /> を考える。<InlineMath math="f" /> は <InlineMath math="x = 1/2" /> の前後で符号が反対なので、<InlineMath math="1/2" /> について反対称な解を探すと</p>
                <BlockMath math="u(x) = \begin{cases} \frac{x}{4} - \frac{x^2}{2} & (0 \le x \le \frac{1}{2}) \\ -u(1 - x) & (\frac{1}{2} \le x \le 1) \end{cases}" />
                <p>を得る。<InlineMath math="u(1/2) = 0" /> で、両側から <InlineMath math="u'(1/2) = -1/4" /> なので <InlineMath math="u" /> は <InlineMath math="C^1" /> 級だが、<InlineMath math="u''" /> は <InlineMath math="-1" /> から <InlineMath math="1" /> に跳ぶので <InlineMath math="C^2" /> 級でない。<InlineMath math="\eta(0) = \eta(1) = 0" /> を満たす <InlineMath math="C^1" /> 級関数 <InlineMath math="\eta" /> について、<InlineMath math="[0, 1/2]" /> と <InlineMath math="[1/2, 1]" /> で別々に部分積分すると、<InlineMath math="x = 1/2" /> での境界項は <InlineMath math="u'" /> の連続性から打ち消し合い</p>
                <BlockMath math="\int_0^1u'\eta'\,dx = \int_0^1(-u'')\eta\,dx = \int_0^1f\eta\,dx" />
                <p>である。よって <InlineMath math="u" /> は弱解である（<InlineMath math="H^1_0" /> の一般の <InlineMath math="\eta" /> へは近似で拡張される）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラックス＝ミルグラムの定理への展望</h2>

            <p className="leading-relaxed">
                弱解の存在を示す鍵は、<InlineMath math="\int|\nabla u|^2" /> だけで <InlineMath math="\int u^2" /> も制御できることです。境界で 0 になる関数は、勾配が小さければ関数自身も小さいはずです。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-2 (ポアンカレの不等式)">
                <p><InlineMath math="\Omega" /> は帯状領域 <InlineMath math="\{0 < x_1 < L\}" /> に含まれるとする。<InlineMath math="\Omega" /> 内にコンパクトな台をもつ <InlineMath math="C^1" /> 級関数 <InlineMath math="u" /> について</p>
                <BlockMath math="\int_\Omega u^2\,dx \le \frac{L^2}{2}\int_\Omega|\nabla u|^2\,dx" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> を <InlineMath math="\Omega" /> の外で 0 として <InlineMath math="\mathbb{R}^n" /> 上の <InlineMath math="C^1" /> 級関数とみなし、<InlineMath math="x = (x_1, x')" /> と書く。<InlineMath math="u(0, x') = 0" /> なので、<InlineMath math="0 < x_1 < L" /> に対し</p>
                <BlockMath math="u(x_1, x') = \int_0^{x_1}\partial_1u(t, x')\,dt" />
                <p>である。コーシー＝シュワルツの不等式から</p>
                <BlockMath math="u(x_1, x')^2 \le x_1\int_0^L(\partial_1u(t, x'))^2\,dt" />
                <p>である。<InlineMath math="x_1" /> について <InlineMath math="0" /> から <InlineMath math="L" /> まで積分すると <InlineMath math="\displaystyle \int_0^Lx_1\,dx_1 = L^2/2" /> なので</p>
                <BlockMath math="\int_0^Lu^2\,dx_1 \le \frac{L^2}{2}\int_0^L(\partial_1u)^2\,dt" />
                <p>である。さらに <InlineMath math="x'" /> について積分し、<InlineMath math="(\partial_1u)^2 \le |\nabla u|^2" /> を使えば結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明で使ったのは <InlineMath math="x_1 = 0" /> で <InlineMath math="u = 0" /> となることだけなので、1 変数では <InlineMath math="u(0) = 0" /> の <InlineMath math="C^1" /> 級関数に同じ不等式が成り立ちます。定数 <InlineMath math="L^2/2" /> が最良かどうかを、具体例で調べます。
            </p>

            <ContentBox type="example" title="Example 8.3-3 (最良定数)">
                <p><InlineMath math="(0, \pi)" /> 上の <InlineMath math="u = \sin x" /> では</p>
                <BlockMath math="\int_0^\pi u^2\,dx = \int_0^\pi u'^2\,dx = \frac{\pi}{2}" />
                <p>なので、比 <InlineMath math="\int u^2/\int u'^2" /> は 1 で、Proposition 8.3-2 の定数 <InlineMath math="\pi^2/2 \approx 4.93" /> よりかなり小さい。実際、<InlineMath math="u(0) = u(\pi) = 0" /> を満たす <InlineMath math="C^1" /> 級関数を正弦級数 <InlineMath math="u = \sum b_n\sin nx" /> に展開すると、パーセバルの等式（フーリエ解析）から</p>
                <BlockMath math="\begin{aligned} \int_0^\pi u^2\,dx &= \frac{\pi}{2}\sum_{n \ge 1}b_n^2 \\ &\le \frac{\pi}{2}\sum_{n \ge 1}n^2b_n^2 = \int_0^\pi u'^2\,dx \end{aligned}" />
                <p>である。よって最良定数は 1 で、<InlineMath math="\sin x" /> で等号が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ポアンカレの不等式によって、弱形式の左辺は関数空間の内積として扱えるようになります。ここから先は関数解析の領域です。
            </p>

            <ContentBox type="remark" title="ラックス＝ミルグラムの定理と本コースの位置づけ">
                <p>ポアンカレの不等式から、<InlineMath math="\langle u, v\rangle = \int\nabla u \cdot \nabla v\,dx" /> は <InlineMath math="H^1_0(\Omega)" /> の内積で、そのノルムは <InlineMath math="\|\cdot\|_{H^1}" /> と同等です。弱形式の右辺 <InlineMath math="\eta \mapsto \int f\eta" /> はこの内積について連続な線形汎関数なので、リースの表現定理（より一般にはラックス＝ミルグラムの定理）により、弱解がただ 1 つ存在します（関数解析）。こうして得た弱解が実際には滑らかであることは、ワイルの補題（3-5 微分方程式II の Theorem 9.2-1）などの正則性理論で示されます。この「弱解の存在と正則性」の方法は偏微分方程式の基本であり、最適化理論や、弱形式を有限次元で近似する有限要素法（数値解析）にもつながっています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「弱定式化の動機」を学びました。大切な点を次に整理します。続く §8.4 では「レイリー＝リッツ法」に進みます。
            </p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>凹んだ角をもつ領域では、ディリクレ積分が有限でも最小点が <InlineMath math="C^1" /> 級にならないことがある。</li>
                    <li><InlineMath math="E[v] = \int(\frac{1}{2}|\nabla v|^2 - fv)" /> の最小化は、弱形式 <InlineMath math="\int\nabla u \cdot \nabla\eta = \int f\eta" /> と同値である。</li>
                    <li>ソボレフ空間 <InlineMath math="H^1_0(\Omega)" /> で弱形式を満たす関数を弱解という。</li>
                    <li>ポアンカレの不等式から弱形式は内積の問題になり、関数解析によって弱解の存在が示される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
