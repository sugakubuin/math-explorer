import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RellichKondrachov() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の埋め込みは、連続でした。つまり、<InlineMath math="W^{1,p}" /> の有界集合は、<InlineMath math="L^{p^*}" /> の有界集合に写ります。この節では、指数を少し下げると、有界集合が、列コンパクト（任意の列が収束する部分列をもつ）集合に写ることを示します。これが、レリッヒ＝コンドラショフのコンパクト埋め込み定理で、微分方程式の解を、最小化列や近似解の極限として構成するときに、弱収束を強収束に改善する、決定的な道具になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト埋め込み</h2>

            <ContentBox type="definition" title="Definition 1.5-1 (コンパクト埋め込み)">
                <p>ノルム空間 <InlineMath math="X" /> が <InlineMath math="Y" /> に<b>コンパクトに埋め込まれる</b>とは、包含写像 <InlineMath math="X \hookrightarrow Y" /> が連続で、<InlineMath math="X" /> の有界集合が、<InlineMath math="Y" /> で相対コンパクト（閉包がコンパクト）となることをいう。このとき、<InlineMath math="X \subset\subset Y" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-1 (1 次元の例)">
                <p><InlineMath math="\Omega = (0, 1)" /> で、<InlineMath math="H_0^1(0, 1)" /> の単位球 <InlineMath math="\{u : \|u'\|_2 \le 1\}" /> を考える。<InlineMath math="u(0) = 0" /> なので、<InlineMath math="\displaystyle |u(x) - u(y)| = \left|\displaystyle \int_y^xu'\right| \le |x - y|^{1/2}\|u'\|_2 \le |x - y|^{1/2}" /> で、この集合は同程度連続、かつ一様有界（<InlineMath math="|u| \le 1" />）である。アスコリ＝アルツェラの定理（2-3 実解析 の Theorem 7.5-1）により、相対コンパクトで、<InlineMath math="H_0^1(0, 1) \subset\subset C[0, 1]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">高次元では、微分の評価から、同程度連続性は得られません。代わりに、軟化子で近似して、一様な近似を作ります。</p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (レリッヒ＝コンドラショフの定理)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界な開集合とし、<InlineMath math="1 \le p < n" /> とする。このとき、<InlineMath math="1 \le q < p^*" /> について、次が成り立つ。</p>
                <BlockMath math="W_0^{1,p}(\Omega) \subset\subset L^q(\Omega)" />
                <p><InlineMath math="p \ge n" /> のときは、すべての <InlineMath math="1 \le q < \infty" /> について、<InlineMath math="W_0^{1,p}(\Omega) \subset\subset L^q(\Omega)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。有界列を軟化子で滑らかにすると、滑らかにした列は、一様有界で同程度連続になり、アスコリ＝アルツェラの定理で、一様収束する部分列が取れます。軟化による誤差は、勾配のノルムで、<InlineMath math="\varepsilon" /> に比例して小さくできるので、元の列にも、収束する部分列が取れます。</p>

            <ContentBox type="proof" title="Proof">
                <p><b>(i) <InlineMath math="q = 1" />。</b> <InlineMath math="\mathcal{F}" /> を <InlineMath math="W_0^{1,p}(\Omega)" /> の有界集合、<InlineMath math="\|u\|_{W^{1,p}} \le M" />（<InlineMath math="u \in \mathcal{F}" />）とする。<InlineMath math="u \in \mathcal{F}" /> を <InlineMath math="\Omega" /> の外で <InlineMath math="0" /> とおいて、<InlineMath math="W^{1,p}(\mathbb{R}^n)" /> の元とみなす。<InlineMath math="\Omega" /> は有界なので、<InlineMath math="\|\nabla u\|_{L^1} \le |\Omega|^{1 - 1/p}M" /> である。</p>
                <p>軟化子 <InlineMath math="\eta_\varepsilon" /> について、<InlineMath math="u_\varepsilon = \eta_\varepsilon * u" /> とおく。<InlineMath math="u \in C_c^\infty" /> では、<InlineMath math="\displaystyle u(x - z) - u(x) = -\displaystyle \int_0^1\nabla u(x - tz)\cdot z\, dt" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned}\int|u_\varepsilon - u|\, dx &\le \int\eta_\varepsilon(z)\int_0^1 \\ &\qquad\times\int|\nabla u(x - tz)||z|\, dx\,dt\,dz \\ &\le \varepsilon\|\nabla u\|_{L^1}\end{aligned}" />
                <p>一般の <InlineMath math="u \in W_0^{1,p}" /> には、稠密性により拡張できる。したがって、<InlineMath math="\mathcal{F}" /> で一様に、<InlineMath math="\|u_\varepsilon - u\|_{L^1} \le C\varepsilon M" /> である。</p>
                <p>固定した <InlineMath math="\varepsilon" /> について、<InlineMath math="\{u_\varepsilon : u \in \mathcal{F}\}" /> を考える。<InlineMath math="|u_\varepsilon(x)| \le \|\eta_\varepsilon\|_\infty\|u\|_{L^1} \le C_\varepsilon M" /> と、<InlineMath math="|\nabla u_\varepsilon(x)| \le \|\nabla\eta_\varepsilon\|_\infty\|u\|_{L^1} \le C_\varepsilon'M" /> により、この族は一様有界かつ同程度連続で、台は、<InlineMath math="\Omega" /> の <InlineMath math="1" />-近傍に含まれる。アスコリ＝アルツェラの定理により、<InlineMath math="C" /> ノルムで、したがって <InlineMath math="L^1" /> で相対コンパクトである。</p>
                <p><InlineMath math="\delta > 0" /> に対し、<InlineMath math="C\varepsilon M < \delta/2" /> となる <InlineMath math="\varepsilon" /> を選び、<InlineMath math="\{u_\varepsilon\}" /> の有限個の <InlineMath math="\delta/2" />-網（<InlineMath math="L^1" />）をとると、それらは <InlineMath math="\mathcal{F}" /> の有限個の <InlineMath math="\delta" />-網になる。よって、<InlineMath math="\mathcal{F}" /> は <InlineMath math="L^1" /> で全有界で、相対コンパクトである。</p>
                <p><b>(ii) <InlineMath math="1 < q < p^*" />。</b> <InlineMath math="\dfrac{1}{q} = \theta + \dfrac{1 - \theta}{p^*}" />（<InlineMath math="0 < \theta < 1" />）となる <InlineMath math="\theta" /> をとる。ヘルダーの不等式による補間で、<InlineMath math="\|v\|_q \le \|v\|_1^\theta\|v\|_{p^*}^{1-\theta}" /> である。<InlineMath math="v = u - w" />（<InlineMath math="u, w \in \mathcal{F}" />）に Theorem 1.4-2 を使うと、<InlineMath math="\|v\|_{p^*} \le 2CM" /> なので、<InlineMath math="\|u - w\|_q \le C'\|u - w\|_1^\theta" /> である。<InlineMath math="\mathcal{F}" /> は <InlineMath math="L^1" /> で全有界なので、<InlineMath math="L^q" /> でも全有界である。</p>
                <p><b>(iii) <InlineMath math="p \ge n" />。</b> 有界な <InlineMath math="\Omega" /> では、<InlineMath math="W_0^{1,p}(\Omega) \subset W_0^{1,\tilde{p}}(\Omega)" />（<InlineMath math="\tilde{p} < n" /> は、<InlineMath math="\tilde{p} \le p" /> となる任意の数）で、<InlineMath math="\tilde{p}^* = \dfrac{n\tilde{p}}{n - \tilde{p}} \to \infty" />（<InlineMath math="\tilde{p} \to n" />）なので、<InlineMath math="q < \infty" /> を任意に与えて、<InlineMath math="q < \tilde{p}^*" /> となる <InlineMath math="\tilde{p}" /> をとれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">弱収束する列では、コンパクト埋め込みは、強収束を導きます。これが、次の節以降で、最小化列や近似解の極限をとるために、最もよく使う形です。</p>

            <ContentBox type="corollary" title="Corollary 1.5-1 (弱収束から強収束へ)">
                <p><InlineMath math="\Omega" /> を有界な開集合、<InlineMath math="1 < p < \infty" />、<InlineMath math="1 \le q < p^*" />（<InlineMath math="p \ge n" /> なら <InlineMath math="q < \infty" />）とする。<InlineMath math="(u_m)" /> が <InlineMath math="W_0^{1,p}(\Omega)" /> の有界列ならば、部分列と <InlineMath math="u \in W_0^{1,p}(\Omega)" /> があって、次が成り立つ。</p>
                <BlockMath math="u_{m_j} \rightharpoonup u \ (W^{1,p}\text{ で弱収束}), \qquad u_{m_j} \to u \ (L^q\text{ で強収束})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W_0^{1,p}" /> は反射的（Theorem 1.2-2）なので、有界列は、弱収束する部分列をもつ（4-1 関数解析 の Theorem 5.4-4）。極限を <InlineMath math="u \in W_0^{1,p}" /> とする。Theorem 1.5-1 により、包含写像 <InlineMath math="W_0^{1,p} \to L^q" /> はコンパクト作用素で、コンパクト作用素は弱収束列を強収束列に写す（4-1 関数解析 の Theorem 9.1-2）。よって、<InlineMath math="u_{m_j} \to u" /> が <InlineMath math="L^q" /> で成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系は、弱収束という弱い情報から、強収束という強い情報が得られることを意味します。ただし、強収束が成り立つのは、<InlineMath math="W^{1,p}" /> のノルムではなく、<InlineMath math="L^q" /> のノルムです。</p>

            <p className="leading-relaxed">次の例は、仮定（有界領域、指数 <InlineMath math="q < p^*" />）が必要であることを示します。</p>

            <ContentBox type="example" title="Example 1.5-2 (コンパクト性が成り立たない例)">
                <p><b>(1) 臨界指数。</b> <InlineMath math="1 \le p < n" /> とし、<InlineMath math="\varphi \in C_c^\infty(\mathbb{R}^n)" />、<InlineMath math="\varphi \ne 0" /> を固定して、<InlineMath math="u_m(x) = m^{(n-p)/p}\varphi(mx)" /> とおく。変数変換で、<InlineMath math="\|\nabla u_m\|_p = \|\nabla\varphi\|_p" />、<InlineMath math="\|u_m\|_{p^*} = \|\varphi\|_{p^*}" /> は <InlineMath math="m" /> によらない。一方、<InlineMath math="q < p^*" /> では、<InlineMath math="\|u_m\|_q = m^{(n-p)/p - n/q}\|\varphi\|_q \to 0" /> である（指数が負）。<InlineMath math="u_m" /> は <InlineMath math="W_0^{1,p}" /> で有界で、<InlineMath math="0" /> に弱収束するが、<InlineMath math="L^{p^*}" /> では <InlineMath math="0" /> に収束せず、<InlineMath math="W_0^{1,p} \to L^{p^*}" /> はコンパクトでない。</p>
                <p><b>(2) 非有界領域。</b> <InlineMath math="u_m(x) = \varphi(x - me_1)" /> は <InlineMath math="W^{1,p}(\mathbb{R}^n)" /> で有界だが、台が無限遠に逃げ、どの部分列も <InlineMath math="L^q" /> で収束しない。</p>
            </ContentBox>

            <p className="leading-relaxed">境界の近くの関数が <InlineMath math="0" /> でない場合も、領域が適切なら、同じ結論が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 1.5-2 (境界がなめらかな領域でのコンパクト埋め込み)">
                <p><InlineMath math="\Omega" /> を有界で <InlineMath math="C^1" /> 級の境界をもつ開集合とする。<InlineMath math="1 \le p < n" /> のとき、<InlineMath math="1 \le q < p^*" /> について、<InlineMath math="W^{1,p}(\Omega) \subset\subset L^q(\Omega)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Omega" /> を含む球 <InlineMath math="B" /> をとる。拡張作用素 <InlineMath math="E: W^{1,p}(\Omega) \to W_0^{1,p}(B)" />（有界、<InlineMath math="Eu|_\Omega = u" />）がある（Theorem 1.4-4 の証明と同様に、境界を局所的にグラフに直して反射で拡張し、カットオフ関数を掛ける）。<InlineMath math="\mathcal{F}" /> を <InlineMath math="W^{1,p}(\Omega)" /> の有界集合とすると、<InlineMath math="E\mathcal{F}" /> は <InlineMath math="W_0^{1,p}(B)" /> の有界集合で、Theorem 1.5-1 により <InlineMath math="L^q(B)" /> で相対コンパクトである。<InlineMath math="\Omega" /> への制限は連続なので、<InlineMath math="\mathcal{F}" /> は <InlineMath math="L^q(\Omega)" /> で相対コンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、コンパクト埋め込みが、後の章でどう使われるかを述べます。</p>

            <ContentBox type="remark" title="コンパクト性の役割">
                <p>コンパクト埋め込みは、無限次元の空間で、有界性から収束を引き出す、ほとんど唯一の方法です。第 2 章の固有値問題（§2.5）では、解作用素がコンパクトであることから、スペクトルが離散になります。第 5 章の変分法の直接法では、最小化列の弱極限が、非線形項の収束を保ち、極限が最小元になります。</p>
                <p>臨界指数 <InlineMath math="p^*" /> では、Example 1.5-2 のように、関数が 1 点に集中して、コンパクト性が破れます。この現象（集中コンパクト性の欠如）は、臨界指数をもつ方程式（たとえば、<InlineMath math="-\Delta u = u^{(n+2)/(n-2)}" />）の解析を難しくします。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、レリッヒ＝コンドラショフのコンパクト埋め込み定理と、その使い方を示しました。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有界領域で、<InlineMath math="W_0^{1,p}(\Omega)" /> は、<InlineMath math="q < p^*" />（<InlineMath math="p \ge n" /> では <InlineMath math="q < \infty" />）の <InlineMath math="L^q(\Omega)" /> にコンパクトに埋め込まれる（Theorem 1.5-1）。証明は、軟化子による <InlineMath math="L^1" /> での一様近似と、アスコリ＝アルツェラの定理による。</li>
                    <li>有界列は、弱収束する部分列をもち、<InlineMath math="L^q" /> では強収束する（Corollary 1.5-1）。</li>
                    <li>臨界指数 <InlineMath math="p^*" /> や非有界領域では、コンパクト性は成り立たない（Example 1.5-2）。<InlineMath math="C^1" /> 級境界の有界領域では、<InlineMath math="W^{1,p}(\Omega)" /> でも成り立つ（Theorem 1.5-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
