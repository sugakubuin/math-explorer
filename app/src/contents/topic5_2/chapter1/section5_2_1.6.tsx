import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP16 } from '../figures/Figures';

export default function TraceTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">境界値問題では、解 <InlineMath math="u" /> が領域 <InlineMath math="\Omega" /> の境界 <InlineMath math="\partial\Omega" /> 上で与えられた値をとることを要請します。ところが、ソボレフ空間の元は、ほとんど至るところで定義された同値類で、境界 <InlineMath math="\partial\Omega" /> は測度 <InlineMath math="0" /> の集合なので、「境界での値」には、そのままでは意味がありません。この節では、境界への制限を、有界な線形作用素として定義するトレース定理を示します。これにより、<InlineMath math="H^1" /> の関数について、境界条件 <InlineMath math="u = g" /> が意味をもち、部分積分の公式（グリーンの公式）が使えるようになります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^p" /> では境界値が意味をもたない</h2>

            <p className="leading-relaxed">関数が <InlineMath math="L^p" /> に属するだけでは、境界値は定まりません。次の例は、<InlineMath math="L^p" /> ノルムでは、境界値を制御できないことを示します。</p>

            <ContentBox type="example" title={<span>Example 1.6-1 (<InlineMath math="L^p" /> のノルムは境界値を制御しない)</span>}>
                <p><InlineMath math="\Omega = (0, 1)" /> とし、<InlineMath math="u_m(x) = \max(0, 1 - mx)" /> とおく。<InlineMath math="u_m" /> は連続で、<InlineMath math="u_m(0) = 1" /> である。しかし、<InlineMath math="\displaystyle \int_0^1|u_m|^p\, dx = \dfrac{1}{m(p + 1)} \to 0" /> なので、<InlineMath math="u_m \to 0" /> が <InlineMath math="L^p" /> で成り立つ。境界値は <InlineMath math="1" /> に留まり、<InlineMath math="0" /> に収束しない。したがって、<InlineMath math="u \mapsto u(0)" /> は、<InlineMath math="L^p" /> のノルムについて連続でない。</p>
            </ContentBox>

            <Figure label="Figure 1.6-1" caption={<>Example 1.6-1 の関数 <InlineMath math="u_m(x) = \max(0, 1 - mx)" />（<InlineMath math="m = 2, 5, 20" />）。<InlineMath math="L^p" /> ノルムは <InlineMath math="0" /> に収束するが、<InlineMath math="u_m(0) = 1" /> である</>}>
                <FigP16 />
            </Figure>

            <p className="leading-relaxed">微分も込めたノルムで考えると、境界値が制御できます。次の定義は、そのような連続な制限作用素を、トレースとして定めます。</p>

            <ContentBox type="definition" title="Definition 1.6-1 (トレース作用素)">
                <p><InlineMath math="\Omega" /> を有界で <InlineMath math="C^1" /> 級の境界をもつ開集合、<InlineMath math="1 \le p < \infty" /> とする。有界線形作用素 <InlineMath math="T: W^{1,p}(\Omega) \to L^p(\partial\Omega)" /> が、<InlineMath math="u \in W^{1,p}(\Omega) \cap C(\bar{\Omega})" /> に対して <InlineMath math="Tu = u|_{\partial\Omega}" /> をみたすとき、<InlineMath math="T" /> を<b>トレース作用素</b>といい、<InlineMath math="Tu" /> を <InlineMath math="u" /> のトレース（境界値）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.6-2 (1 次元のトレース)">
                <p><InlineMath math="\Omega = (0, 1)" /> では、<InlineMath math="\partial\Omega = \{0, 1\}" /> で、トレースは両端での値 <InlineMath math="Tu = (u(0), u(1))" /> である。<InlineMath math="u \in C^1[0, 1]" /> に対し、<InlineMath math="\displaystyle u(0) = u(x) - \displaystyle \int_0^xu'" /> を <InlineMath math="x \in (0, 1)" /> で積分すると、次を得る。</p>
                <BlockMath math="u(0) = \int_0^1u\, dx - \int_0^1(1 - t)u'(t)\, dt" />
                <p>コーシー＝シュワルツの不等式により、<InlineMath math="|u(0)| \le \|u\|_{L^2} + \dfrac{1}{\sqrt{3}}\|u'\|_{L^2}" /> である（<InlineMath math="\displaystyle \int_0^1(1 - t)^2dt = \dfrac{1}{3}" />）。これは、<InlineMath math="|Tu| \le C\|u\|_{H^1}" /> という形のトレースの評価で、<InlineMath math="u(x) = x" /> では <InlineMath math="Tu = (0, 1)" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トレース定理</h2>

            <p className="leading-relaxed">一般の領域でも、同じ考え方で、境界での値をソボレフ・ノルムで評価できます。</p>

            <ContentBox type="theorem" title="Theorem 1.6-1 (トレース定理)">
                <p><InlineMath math="\Omega" /> を有界で <InlineMath math="C^1" /> 級の境界をもつ開集合、<InlineMath math="1 \le p < \infty" /> とする。このとき、トレース作用素 <InlineMath math="T: W^{1,p}(\Omega) \to L^p(\partial\Omega)" /> が存在し、次の評価が成り立つ。</p>
                <BlockMath math="\|Tu\|_{L^p(\partial\Omega)} \le C\|u\|_{W^{1,p}(\Omega)}" />
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。まず、半空間で、<InlineMath math="C^1" /> 級の関数について、境界での値を、法線方向の微分の積分で評価します。次に、一般の領域を、局所的に座標変換して、半空間の場合に帰着させます。</p>

            <ContentBox type="proof" title="Proof">
                <p><b>(i) 半空間。</b> <InlineMath math="u \in C_c^1(\overline{\mathbb{R}^n_+})" />（<InlineMath math="\mathbb{R}^n_+ = \{x_n > 0\}" />）とし、<InlineMath math="x = (x', x_n)" /> と書く。<InlineMath math="|u|^p" /> は <InlineMath math="C^1" /> 級（<InlineMath math="p > 1" />。<InlineMath math="p = 1" /> では <InlineMath math="\sqrt{u^2 + \delta^2}" /> で近似して <InlineMath math="\delta \to 0" /> とする）で、台がコンパクトなので、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\int_{\mathbb{R}^{n-1}}|u(x', 0)|^p\, dx' &= -\int_{\mathbb{R}^n_+}\partial_n|u|^p\, dx \\ &\le p\int_{\mathbb{R}^n_+}|u|^{p-1}|\partial_nu|\, dx\end{aligned}" />
                <p>ヤングの不等式 <InlineMath math="p\,a^{p-1}b \le (p - 1)a^p + b^p" /> により、右辺は <InlineMath math="(p - 1)\|u\|_p^p + \|\partial_nu\|_p^p \le p\|u\|_{W^{1,p}}^p" /> 以下である。よって、<InlineMath math="\|u(\cdot, 0)\|_{L^p(\mathbb{R}^{n-1})} \le C\|u\|_{W^{1,p}(\mathbb{R}^n_+)}" /> を得る。</p>
                <p><b>(ii) 一般の領域。</b> 境界上の各点 <InlineMath math="x_0" /> の近傍で、<InlineMath math="\Omega" /> が <InlineMath math="\{x_n > \gamma(x')\}" />（<InlineMath math="\gamma \in C^1" />）と書けるように座標をとる。<InlineMath math="\Phi(x) = (x', x_n - \gamma(x'))" /> は、<InlineMath math="C^1" /> 級の微分同相で、<InlineMath math="\Phi" /> と <InlineMath math="\Phi^{-1}" /> のヤコビ行列は有界である。局所的に、<InlineMath math="v = u \circ \Phi^{-1}" /> とおくと、<InlineMath math="v" /> は半空間の関数で、(i) により評価できる。境界は、コンパクトなので、有限個の近傍で覆われる。1 の分解 <InlineMath math="\{\zeta_j\}" /> を使って <InlineMath math="\displaystyle u = \sum_j\zeta_ju" /> と分けて、各項に (i) を使い、足し合わせると、<InlineMath math="u \in C^1(\bar{\Omega})" /> に対し、<InlineMath math="\|u\|_{L^p(\partial\Omega)} \le C\|u\|_{W^{1,p}(\Omega)}" /> を得る。</p>
                <p><b>(iii) 稠密性による拡張。</b> <InlineMath math="u \in W^{1,p}(\Omega)" /> に対し、<InlineMath math="C^\infty(\bar{\Omega})" /> の元 <InlineMath math="u_m \to u" />（<InlineMath math="W^{1,p}" />）をとる（Theorem 1.3-3）。(ii) により、<InlineMath math="(u_m|_{\partial\Omega})" /> は <InlineMath math="L^p(\partial\Omega)" /> のコーシー列で、極限は、近似列のとり方によらない。この極限を <InlineMath math="Tu" /> とおくと、評価は極限で保たれる。<InlineMath math="u \in W^{1,p} \cap C(\bar{\Omega})" /> では、Theorem 1.3-3 の近似（平行移動と軟化）は <InlineMath math="\bar{\Omega}" /> 上で一様に収束するので、<InlineMath math="Tu = u|_{\partial\Omega}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トレース作用素を使うと、部分積分の公式が、ソボレフ空間の元に拡張できます。</p>

            <ContentBox type="proposition" title="Proposition 1.6-1 (グリーンの公式)">
                <p><InlineMath math="\Omega" /> を有界で <InlineMath math="C^1" /> 級の境界をもつ開集合、<InlineMath math="\nu" /> を外向き単位法線ベクトルとする。<InlineMath math="1 < p < \infty" /> とし、<InlineMath math="u \in W^{1,p}(\Omega)" />、<InlineMath math="v \in W^{1,p'}(\Omega)" /> ならば、各 <InlineMath math="i" /> について、次が成り立つ。</p>
                <BlockMath math="\int_\Omega u\,\partial_iv\, dx = -\int_\Omega\partial_iu\,v\, dx + \int_{\partial\Omega}Tu\,Tv\,\nu_i\, dS" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u, v \in C^1(\bar{\Omega})" /> では、<InlineMath math="\partial_i(uv)" /> に、<InlineMath math="C^1" /> 級の境界をもつ領域で成り立つ発散定理を使うと、公式が成り立つ。一般の <InlineMath math="u, v" /> は、Theorem 1.3-3 により <InlineMath math="C^\infty(\bar{\Omega})" /> の元で近似し、両辺が、<InlineMath math="W^{1,p} \times W^{1,p'}" /> の連続な双線形形式であること（ヘルダーの不等式と Theorem 1.6-1）から、極限をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、境界項の値を確かめます。</p>

            <ContentBox type="example" title="Example 1.6-3 (単位円板でのグリーンの公式)">
                <p><InlineMath math="\Omega = B(0, 1) \subset \mathbb{R}^2" />、<InlineMath math="u = 1" />、<InlineMath math="v = x_1" /> とし、<InlineMath math="i = 1" /> とする。左辺は <InlineMath math="\displaystyle \int_\Omega1\cdot1\, dx = \pi" /> で、右辺の第 1 項は <InlineMath math="0" /> である。境界では <InlineMath math="Tu = 1" />、<InlineMath math="Tv = \cos\theta" />、<InlineMath math="\nu_1 = \cos\theta" /> なので、次を得る。</p>
                <BlockMath math="\int_{\partial\Omega}Tu\,Tv\,\nu_1\, dS = \int_0^{2\pi}\cos^2\theta\, d\theta = \pi" />
                <p>よって、公式が成り立っている。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、境界値が <InlineMath math="0" /> であることと、<InlineMath math="W_0^{1,p}" /> に属することが一致することを示します。これにより、<InlineMath math="H_0^1" /> が、ディリクレ境界条件を課した関数の空間として、具体的に特徴づけられます。</p>

            <ContentBox type="theorem" title={<span>Theorem 1.6-2 (<InlineMath math="W_0^{1,p}" /> の特徴づけ)</span>}>
                <p><InlineMath math="\Omega" /> を有界で <InlineMath math="C^1" /> 級の境界をもつ開集合、<InlineMath math="1 \le p < \infty" /> とする。<InlineMath math="u \in W^{1,p}(\Omega)" /> について、次が成り立つ。</p>
                <BlockMath math="u \in W_0^{1,p}(\Omega) \iff Tu = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="T" /> は連続で、<InlineMath math="C_c^\infty(\Omega)" /> の元では <InlineMath math="T = 0" /> なので、閉包 <InlineMath math="W_0^{1,p}" /> でも <InlineMath math="T = 0" /> である。</p>
                <p>(<InlineMath math="\Leftarrow" />) (概略) 局所化と座標変換により、半空間 <InlineMath math="\mathbb{R}^n_+" /> で、台がコンパクトな <InlineMath math="u" /> について考えればよい。<InlineMath math="Tu = 0" /> なので、Proposition 1.6-1 と同様の部分積分で、境界項が消え、<InlineMath math="u" /> を <InlineMath math="\{x_n < 0\}" /> で <InlineMath math="0" /> とおいた関数 <InlineMath math="\tilde{u}" /> は、<InlineMath math="W^{1,p}(\mathbb{R}^n)" /> に属し、<InlineMath math="\nabla\tilde{u} = \widetilde{\nabla u}" /> である。<InlineMath math="\tilde{u}_\varepsilon(x) = \tilde{u}(x', x_n - \varepsilon)" /> は、台が <InlineMath math="\{x_n \ge \varepsilon\}" /> に含まれ、<InlineMath math="\tilde{u}_\varepsilon \to \tilde{u}" />（<InlineMath math="W^{1,p}" />、平行移動の連続性）である。さらに半径 <InlineMath math="\varepsilon/2" /> の軟化子で近似すると、<InlineMath math="\mathbb{R}^n_+" /> に台をもつ <InlineMath math="C_c^\infty" /> の元で、<InlineMath math="u" /> を近似できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、トレース作用素の像と、その応用について述べます。</p>

            <ContentBox type="remark" title="トレースの像と応用">
                <p>トレース作用素 <InlineMath math="T: W^{1,p}(\Omega) \to L^p(\partial\Omega)" /> は有界ですが、全射ではありません。像は、境界上の分数階のソボレフ空間 <InlineMath math="W^{1-1/p,p}(\partial\Omega)" /> で、<InlineMath math="H^1(\Omega)" /> のトレースは <InlineMath math="H^{1/2}(\partial\Omega)" /> に属します。たとえば、<InlineMath math="n = 2" /> で、境界値として <InlineMath math="L^2" /> の関数を与えても、それを境界値にもつ <InlineMath math="H^1" /> の関数は、一般には存在しません。</p>
                <p>ディリクレ問題 <InlineMath math="-\Delta u = f" />、<InlineMath math="u = g" />（<InlineMath math="\partial\Omega" /> 上）の弱解は、<InlineMath math="u \in H^1(\Omega)" /> で <InlineMath math="Tu = g" /> をみたすものとして定式化されます。<InlineMath math="g = 0" /> の場合は、Theorem 1.6-2 により、<InlineMath math="u \in H_0^1(\Omega)" /> という条件になります（第 2 章）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、境界値の意味づけとして、トレース作用素を定義しました。</p>

            <ContentBox type="note" title="§1.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L^p" /> のノルムでは境界値は制御できないが、<InlineMath math="W^{1,p}" /> のノルムでは制御できる（Example 1.6-1、Theorem 1.6-1）。</li>
                    <li><InlineMath math="C^1" /> 級の境界をもつ有界領域で、有界なトレース作用素 <InlineMath math="T: W^{1,p}(\Omega) \to L^p(\partial\Omega)" /> が存在し、連続関数では <InlineMath math="u|_{\partial\Omega}" /> に一致する（Theorem 1.6-1）。</li>
                    <li>トレースを使うと、グリーンの公式がソボレフ空間の元に拡張でき（Proposition 1.6-1）、<InlineMath math="W_0^{1,p} = \{u \in W^{1,p} : Tu = 0\}" /> である（Theorem 1.6-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
