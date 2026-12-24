import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PoincareFriedrichs() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">楕円型方程式の弱解を、ラックス＝ミルグラムの定理で構成するには、双線形形式が強圧的、すなわち <InlineMath math="a(u, u) \ge c\|u\|^2" /> をみたすことを確かめる必要があります。ディリクレ問題のエネルギー <InlineMath math="\displaystyle \int|\nabla u|^2dx" /> には、関数自体の大きさ <InlineMath math="\|u\|_{L^2}" /> が含まれていないので、そのままでは、<InlineMath math="H^1" /> ノルムに対する強圧性は明らかではありません。この節では、境界値が <InlineMath math="0" /> の関数については、勾配のノルムが全体のノルムを制御するポアンカレ＝フリードリクスの不等式を、前の節のコンパクト埋め込みから証明します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界値が 0 の関数に対する不等式</h2>

            <ContentBox type="theorem" title="Theorem 1.7-1 (ポアンカレ＝フリードリクスの不等式)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界な開集合、<InlineMath math="1 \le p < \infty" /> とする。<InlineMath math="\Omega" /> と <InlineMath math="p" /> だけで決まる定数 <InlineMath math="C" /> があって、すべての <InlineMath math="u \in W_0^{1,p}(\Omega)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|u\|_{L^p(\Omega)} \le C\|\nabla u\|_{L^p(\Omega)}" />
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。不等式が成り立たないとして、<InlineMath math="\|u_m\|_p = 1" /> で、勾配が 0 に近づく列を作ります。コンパクト埋め込み（Theorem 1.5-1）で、強収束する部分列を取ると、極限は、勾配が 0 で境界値も 0 の関数になって、0 しかありえません。しかし、ノルムが 1 のまま残るので、矛盾します。</p>

            <ContentBox type="proof" title="Proof">
                <p>背理法で示す。不等式が成り立たないとすると、各 <InlineMath math="m" /> について、<InlineMath math="u_m \in W_0^{1,p}(\Omega)" /> で、<InlineMath math="\|u_m\|_p = 1" />、<InlineMath math="\|\nabla u_m\|_p < 1/m" /> をみたすものがある。<InlineMath math="(u_m)" /> は <InlineMath math="W_0^{1,p}" /> で有界である。</p>
                <p>レリッヒ＝コンドラショフの定理（Theorem 1.5-1）で、<InlineMath math="q = p < p^*" />（<InlineMath math="p \ge n" /> のときは <InlineMath math="q = p < \infty" />）として使うと、部分列で <InlineMath math="u_m \to u" /> が <InlineMath math="L^p" /> で成り立つ。このとき <InlineMath math="\|u\|_p = 1" /> である。</p>
                <p>一方、<InlineMath math="\varphi \in C_c^\infty(\Omega)" /> について、<InlineMath math="\displaystyle \int u\,\partial_i\varphi = \lim_m\int u_m\partial_i\varphi = -\lim_m\int\partial_iu_m\,\varphi = 0" /> なので、<InlineMath math="u" /> の弱勾配は <InlineMath math="0" /> である。<InlineMath math="u \in W_0^{1,p}(\Omega)" />（閉部分空間）なので、<InlineMath math="\Omega" /> の外で <InlineMath math="0" /> とおいた関数 <InlineMath math="\tilde{u}" /> は <InlineMath math="W^{1,p}(\mathbb{R}^n)" /> に属し、<InlineMath math="\nabla\tilde{u} = 0" /> である。軟化子で近似すると、<InlineMath math="\nabla(\eta_\varepsilon * \tilde{u}) = 0" /> なので、<InlineMath math="\eta_\varepsilon * \tilde{u}" /> は定数で、台がコンパクトなので <InlineMath math="0" /> である。よって、<InlineMath math="\tilde{u} = 0" /> で、<InlineMath math="\|u\|_p = 1" /> に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1 次元では、最良の定数が、フーリエ級数で具体的に求まります。</p>

            <ContentBox type="example" title="Example 1.7-1 (区間での最良の定数)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="p = 2" /> とする。次が成り立つ。</p>
                <BlockMath math="\|u\|_{L^2(0,1)} \le \frac{1}{\pi}\|u'\|_{L^2(0,1)} \qquad (u \in H_0^1(0, 1))" />
                <p>実際、<InlineMath math="\{\sqrt{2}\sin k\pi x\}_{k \ge 1}" /> は <InlineMath math="L^2(0, 1)" /> の正規直交基底で、<InlineMath math="\displaystyle u = \displaystyle \sum_kb_k\sqrt{2}\sin k\pi x" />（<InlineMath math="b_k = \displaystyle \int u\sqrt{2}\sin k\pi x\,dx" />）と展開できる。<InlineMath math="u(0) = u(1) = 0" /> により、部分積分で <InlineMath math="\displaystyle \int u'\sqrt{2}\cos k\pi x\,dx = k\pi b_k" /> となり、<InlineMath math="\displaystyle \int u'\,dx = 0" /> である。<InlineMath math="\{1, \sqrt{2}\cos k\pi x\}" /> も正規直交基底なので、パーセヴァルの等式から、次を得る。</p>
                <BlockMath math="\|u'\|_2^2 = \sum_{k \ge 1}(k\pi)^2b_k^2 \ge \pi^2\sum_kb_k^2 = \pi^2\|u\|_2^2" />
                <p>等号は、<InlineMath math="u = \sin\pi x" /> で成り立つので、定数 <InlineMath math="1/\pi" /> は最良である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の例は、境界条件や領域の有界性が、不等式に必要であることを示します。</p>

            <ContentBox type="example" title="Example 1.7-2 (不等式が成り立たない例)">
                <p><b>(1) 境界条件がない場合。</b> 有界領域で、定数関数 <InlineMath math="u = 1" /> は、<InlineMath math="W^{1,p}(\Omega)" /> に属し、<InlineMath math="\nabla u = 0" /> だが <InlineMath math="\|u\|_p > 0" /> なので、<InlineMath math="W^{1,p}" /> では不等式が成り立たない。定数は <InlineMath math="W_0^{1,p}" /> に属さない（定数のトレースは <InlineMath math="0" /> でなく、Theorem 1.6-2 による）。</p>
                <p><b>(2) 非有界領域。</b> <InlineMath math="\Omega = \mathbb{R}^n" /> では、<InlineMath math="\varphi \in C_c^\infty" />、<InlineMath math="\varphi \ne 0" /> を固定して、<InlineMath math="u_R(x) = \varphi(x/R)" /> とおくと、<InlineMath math="\|\nabla u_R\|_p/\|u_R\|_p = R^{-1}\|\nabla\varphi\|_p/\|\varphi\|_p \to 0" />（<InlineMath math="R \to \infty" />）である。比が <InlineMath math="0" /> に近づくので、定数 <InlineMath math="C" /> は存在しない。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強圧性への接続</h2>

            <p className="leading-relaxed">ポアンカレ＝フリードリクスの不等式から、<InlineMath math="H_0^1(\Omega)" /> では、勾配のノルムだけで、全体のノルムと同値なノルムが定義できます。</p>

            <ContentBox type="corollary" title={<span>Corollary 1.7-1 (<InlineMath math="H_0^1" /> の同値なノルム)</span>}>
                <p><InlineMath math="\Omega" /> を有界な開集合とする。<InlineMath math="H_0^1(\Omega)" /> で、<InlineMath math="\|u\|_{H_0^1} = \|\nabla u\|_{L^2}" /> は、<InlineMath math="H^1" /> のノルムと同値なノルムで、<InlineMath math="\displaystyle \langle u, v\rangle_{H_0^1} = \displaystyle \int_\Omega\nabla u\cdot\nabla v\,dx" /> について、<InlineMath math="H_0^1(\Omega)" /> はヒルベルト空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.7-1 の <InlineMath math="p = 2" /> の場合により、<InlineMath math="\|\nabla u\|_2^2 \le \|u\|_{H^1}^2 = \|u\|_2^2 + \|\nabla u\|_2^2 \le (1 + C^2)\|\nabla u\|_2^2" /> である。同値なノルムで完備性は保たれるので（Theorem 1.2-1）、ヒルベルト空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">楕円型方程式の係数をもつ双線形形式が強圧的であることも、同じ不等式から従います。</p>

            <ContentBox type="proposition" title="Proposition 1.7-1 (楕円型の双線形形式の強圧性)">
                <p><InlineMath math="\Omega" /> を有界な開集合とし、<InlineMath math="a_{ij}, c" /> を <InlineMath math="\Omega" /> 上の有界な可測関数で、<InlineMath math="c \ge 0" />、かつ、ある <InlineMath math="\theta > 0" /> について、ほとんどすべての <InlineMath math="x" /> とすべての <InlineMath math="\xi \in \mathbb{R}^n" /> で、<InlineMath math="\displaystyle \sum_{i,j}a_{ij}(x)\xi_i\xi_j \ge \theta|\xi|^2" /> とする。<InlineMath math="H_0^1(\Omega)" /> 上の双線形形式を、次で定める。</p>
                <BlockMath math="B[u, v] = \int_\Omega\Bigl(\sum_{i,j}a_{ij}\,\partial_ju\,\partial_iv + c\,uv\Bigr)\, dx" />
                <p>このとき、<InlineMath math="B" /> は有界で、強圧的である。すなわち、<InlineMath math="|B[u, v]| \le M\|u\|_{H^1}\|v\|_{H^1}" /> と、<InlineMath math="B[u, u] \ge \beta\|u\|_{H^1}^2" /> が成り立つ。ここで <InlineMath math="\beta = \dfrac{\theta}{1 + C^2} > 0" /> である（<InlineMath math="C" /> は Theorem 1.7-1 の定数）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有界性は、コーシー＝シュワルツの不等式から従う。強圧性は、<InlineMath math="B[u, u] \ge \theta\|\nabla u\|_2^2 + \displaystyle \int cu^2 \ge \theta\|\nabla u\|_2^2" /> と、Corollary 1.7-1 の <InlineMath math="\|u\|_{H^1}^2 \le (1 + C^2)\|\nabla u\|_2^2" /> から、<InlineMath math="B[u, u] \ge \dfrac{\theta}{1 + C^2}\|u\|_{H^1}^2" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、強圧性の定数を求めます。</p>

            <ContentBox type="example" title="Example 1.7-3 (1 次元の強圧性の定数)">
                <p><InlineMath math="\Omega = (0, 1)" /> で、<InlineMath math="\displaystyle B[u, v] = \displaystyle \int_0^1u'v'\,dx" />（<InlineMath math="a = 1" />、<InlineMath math="c = 0" />）とする。Example 1.7-1 により、<InlineMath math="C = 1/\pi" /> ととれるので、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}B[u, u] &\ge \frac{1}{1 + 1/\pi^2}\|u\|_{H^1}^2 \\ &= \frac{\pi^2}{\pi^2 + 1}\|u\|_{H^1}^2 \approx 0.908\,\|u\|_{H^1}^2\end{aligned}" />
                <p>強圧性の定数は <InlineMath math="1" /> に近く、<InlineMath math="B[u, u]" /> は <InlineMath math="\|u\|_{H^1}^2" /> とほとんど同じ大きさである。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平均値が 0 の関数に対する不等式</h2>

            <p className="leading-relaxed">ノイマン境界条件（境界での法線方向の微分が <InlineMath math="0" />）では、解は、定数の差を除いてしか定まらないので、<InlineMath math="W_0^{1,p}" /> ではなく、平均値が <InlineMath math="0" /> の関数で考えます。</p>

            <ContentBox type="theorem" title="Theorem 1.7-2 (ポアンカレ＝ヴィルティンガーの不等式)">
                <p><InlineMath math="\Omega" /> を有界で連結な、<InlineMath math="C^1" /> 級の境界をもつ開集合、<InlineMath math="1 \le p < \infty" /> とする。<InlineMath math="u \in W^{1,p}(\Omega)" /> に対し、平均値を <InlineMath math="\displaystyle \bar{u} = \dfrac{1}{|\Omega|}\displaystyle \int_\Omega u\,dx" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\|u - \bar{u}\|_{L^p(\Omega)} \le C\|\nabla u\|_{L^p(\Omega)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>背理法で示す。不等式が成り立たないとすると、<InlineMath math="u_m \in W^{1,p}(\Omega)" /> で、<InlineMath math="\bar{u}_m = 0" />、<InlineMath math="\|u_m\|_p = 1" />、<InlineMath math="\|\nabla u_m\|_p < 1/m" /> をみたすものがある。<InlineMath math="(u_m)" /> は <InlineMath math="W^{1,p}(\Omega)" /> で有界なので、Theorem 1.5-2 により、部分列で <InlineMath math="u_m \to u" /> が <InlineMath math="L^p" /> で成り立ち、<InlineMath math="\|u\|_p = 1" />、<InlineMath math="\bar{u} = 0" /> である。Theorem 1.7-1 の証明と同様に、<InlineMath math="u" /> の弱勾配は <InlineMath math="0" /> である。</p>
                <p><InlineMath math="\nabla u = 0" /> ならば、各点の近傍で <InlineMath math="u" /> は定数である。実際、<InlineMath math="u_\varepsilon = \eta_\varepsilon * u" /> は、<InlineMath math="\Omega_\varepsilon" /> で <InlineMath math="\nabla u_\varepsilon = \eta_\varepsilon * \nabla u = 0" /> なので、局所的に定数で、<InlineMath math="u_\varepsilon \to u" />（<InlineMath math="L^p_{\mathrm{loc}}" />）の極限も局所的に定数である。<InlineMath math="\Omega" /> は連結なので、<InlineMath math="u" /> は定数で、<InlineMath math="\bar{u} = 0" /> から <InlineMath math="u = 0" /> となり、<InlineMath math="\|u\|_p = 1" /> に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、ポアンカレの不等式の最良の定数が、固有値で決まることを述べます。</p>

            <ContentBox type="remark" title="ポアンカレの不等式の定数と固有値">
                <p>ポアンカレの不等式の最良の定数は、ラプラシアンの最小のディリクレ固有値 <InlineMath math="\lambda_1" /> を使って、<InlineMath math="C = \lambda_1^{-1/2}" /> と書けます（<InlineMath math="p = 2" />）。Example 1.7-1 では、<InlineMath math="\lambda_1 = \pi^2" /> です。この関係は、§2.5 で、レイリー商の最小値として示します。連結性の仮定は、ヴィルティンガー型で本質的で、領域が 2 つの成分をもつときは、各成分で別の定数をとる関数が反例になります。</p>
                <p>次の章では、この強圧性を使って、ラックス＝ミルグラムの定理から、楕円型方程式の弱解の存在と一意性を示します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、ポアンカレ＝フリードリクスの不等式を証明し、双線形形式の強圧性に接続しました。</p>

            <ContentBox type="note" title="§1.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有界領域で、<InlineMath math="u \in W_0^{1,p}" /> に対し、<InlineMath math="\|u\|_p \le C\|\nabla u\|_p" /> である（Theorem 1.7-1）。証明は、背理法とレリッヒ＝コンドラショフの定理による。<InlineMath math="(0, 1)" /> の <InlineMath math="H_0^1" /> での最良の定数は <InlineMath math="1/\pi" /> である（Example 1.7-1）。</li>
                    <li><InlineMath math="H_0^1(\Omega)" /> では、<InlineMath math="\|\nabla u\|_2" /> が同値なノルムで（Corollary 1.7-1）、楕円型の双線形形式は有界かつ強圧的になる（Proposition 1.7-1）。</li>
                    <li>連結な領域で、平均値を引けば、<InlineMath math="\|u - \bar{u}\|_p \le C\|\nabla u\|_p" /> が <InlineMath math="W^{1,p}" /> で成り立つ（Theorem 1.7-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
