import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SobolevSpacesOnManifolds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 1 章では、微分形式の空間 <InlineMath math="\Omega^k(M)" /> を、滑らかな形式だけで考えました。ホッジ分解の証明で本質的だったのは、楕円型作用素 <InlineMath math="\Delta_H" /> が、ソボレフ空間でのコンパクト性（レリッヒの定理）と、正則性の理論から、有限次元の核と閉じた像をもつことです。この章では、その舞台である関数空間を、リーマン多様体上で整備し、ラプラス＝ベルトラミ作用素のスペクトルと熱核を調べます。</p>

            <p className="leading-relaxed">この節では、偏微分方程式で学んだソボレフ空間を、閉じたリーマン多様体 <InlineMath math="(M, g)" /> に移します。定義は、座標を使わずに、共変微分のノルムの完備化として与えます。座標や計量の選び方によらないことを、1 の分割で確かめ、次に、ソボレフの埋め込み定理、レリッヒ＝コンドラショフの定理、ポアンカレ不等式を、多様体上で証明します。証明は、どれも、1 の分割を使って、<InlineMath math="\mathbb{R}^n" /> の領域での定理（5-2 偏微分方程式 の Chapter 1）に帰着させる形になります。これらは、第 2 章の固有値の理論と、第 5 章のヤマベ問題で、そのまま使う道具です。以下、<InlineMath math="(M, g)" /> は、連結な閉じた <InlineMath math="n" /> 次元リーマン多様体とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多様体上のソボレフ空間</h2>

            <p className="leading-relaxed"><InlineMath math="\mathbb{R}^n" /> の領域では、ソボレフ空間 <InlineMath math="W^{k,p}" /> は、弱微分のノルムで定めました。多様体では、偏微分の代わりに共変微分 <InlineMath math="\nabla^ju" />（<InlineMath math="u" /> の <InlineMath math="j" /> 階の共変微分で、<InlineMath math="(0, j)" /> テンソル場）を使います。<InlineMath math="|\nabla^ju|" /> は、計量 <InlineMath math="g" /> によるテンソルの長さです。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (ソボレフ空間)">
                <p>滑らかな関数 <InlineMath math="u \in C^\infty(M)" /> と、整数 <InlineMath math="k \ge 0" />、実数 <InlineMath math="1 \le p < \infty" /> に対し、次のノルムを定める。</p>
                <BlockMath math="\|u\|_{W^{k,p}(M)} = \left(\sum_{j=0}^k\int_M|\nabla^ju|^p\,\mathrm{vol}_g\right)^{1/p}" />
                <p><InlineMath math="C^\infty(M)" /> のこのノルムに関する完備化を、<b>ソボレフ空間 <InlineMath math="W^{k,p}(M)" /></b> という。<InlineMath math="p = 2" /> のときは、<InlineMath math="H^k(M) = W^{k,2}(M)" /> と書く。<InlineMath math="H^k(M)" /> は、内積 <InlineMath math="\displaystyle (u, v)_{H^k} = \displaystyle\sum_{j=0}^k\int\langle\nabla^ju, \nabla^jv\rangle\,\mathrm{vol}_g" /> をもつヒルベルト空間である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (円周とトーラスのソボレフ空間)">
                <p><InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> で、<InlineMath math="u(\theta) = |\theta|^a" />（<InlineMath math="-\pi \le \theta \le \pi" />）は、<InlineMath math="a > 1/2" /> のとき <InlineMath math="H^1(S^1)" /> に属する。実際に、<InlineMath math="\displaystyle\int_{-\pi}^\pi|u'|^2 = 2a^2\int_0^\pi\theta^{2a-2}\,d\theta" /> が、<InlineMath math="2a - 2 > -1" /> のとき有限である。<InlineMath math="a \le 1/2" /> では、弱微分が <InlineMath math="L^2" /> に属さない。</p>
                <p>平坦トーラス <InlineMath math="T^n = (\mathbb{R}/2\pi\mathbb{Z})^n" /> で、<InlineMath math="\displaystyle u = \sum_mc_me^{im\cdot x}" /> とすると、<InlineMath math="\displaystyle\sum_{i_1, \ldots, i_j}|\partial_{i_1}\cdots\partial_{i_j}u|^2" /> の積分は <InlineMath math="\displaystyle (2\pi)^n\sum_m|m|^{2j}|c_m|^2" /> なので、<InlineMath math="\displaystyle \|u\|_{H^k}^2 = (2\pi)^n\displaystyle\sum_m\Bigl(\sum_{j=0}^k|m|^{2j}\Bigr)|c_m|^2" /> である。これは、<InlineMath math="\displaystyle\sum_m(1 + |m|^2)^k|c_m|^2" /> と同値なノルムである。</p>
            </ContentBox>

            <p className="leading-relaxed">定義は、計量 <InlineMath math="g" /> と、共変微分 <InlineMath math="\nabla" /> に依存しているように見えます。しかし、コンパクト多様体では、どの計量を使っても、同じ空間と同値なノルムが得られます。それを、座標の言葉で確かめます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (座標による特徴づけと不変性)">
                <p>有限個の座標近傍 <InlineMath math="(U_\alpha, \varphi_\alpha)" /> で <InlineMath math="M" /> を覆い、<InlineMath math="\{\rho_\alpha\}" /> を従属する 1 の分割とする。このとき、<InlineMath math="u \in C^\infty(M)" /> に対する次のノルムは、Definition 2.1-1 のノルムと同値である。</p>
                <BlockMath math="\|u\|' = \sum_\alpha\|(\rho_\alpha u) \circ \varphi_\alpha^{-1}\|_{W^{k,p}(\mathbb{R}^n)}" />
                <p>特に、<InlineMath math="W^{k,p}(M)" /> は、リーマン計量の選び方、座標近傍と 1 の分割の選び方によらず、同値なノルムを除いて定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標 <InlineMath math="x" /> の上で、<InlineMath math="\displaystyle \nabla^ju = \partial^ju + \displaystyle\sum_{i<j}c_{ji}\cdot\partial^iu" /> の形に書ける。係数 <InlineMath math="c_{ji}" /> は、<InlineMath math="g_{ab}" /> とその逆、クリストッフェル記号とその微分の多項式で、<InlineMath math="\mathrm{supp}\,\rho_\alpha" /> はコンパクトなので、有界である。<InlineMath math="|\nabla^ju|_g" /> と、成分 <InlineMath math="|\partial^iu|" /> の間にも、有界な係数による評価がある。したがって、<InlineMath math="\|\rho_\alpha u\|_{W^{k,p}(M)}" /> は、<InlineMath math="\|(\rho_\alpha u) \circ \varphi_\alpha^{-1}\|_{W^{k,p}(\mathbb{R}^n)}" /> と同値で、比は <InlineMath math="\alpha" /> について有限個の定数でおさえられる。</p>
                <p><InlineMath math="\displaystyle \|u\|_{W^{k,p}(M)} \le \sum_\alpha\|\rho_\alpha u\|_{W^{k,p}(M)}" />（三角不等式）である。逆に、ライプニッツ則により、<InlineMath math="\|\rho_\alpha u\|_{W^{k,p}(M)} \le C\|u\|_{W^{k,p}(M)}" />（<InlineMath math="C" /> は <InlineMath math="\rho_\alpha" /> の <InlineMath math="k" /> 階までの導関数の最大値による）である。以上を合わせて、2 つのノルムは同値である。別の計量を使っても、同じ <InlineMath math="\|u\|'" /> と同値になるので、2 つの計量のノルムも同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ソボレフの埋め込み定理</h2>

            <p className="leading-relaxed">次に、<InlineMath math="W^{k,p}(M)" /> の元が、どれくらい滑らかか、どの <InlineMath math="L^q" /> に属するかを調べます。<InlineMath math="\mathbb{R}^n" /> の領域では、<InlineMath math="kp < n" /> なら <InlineMath math="L^q" /> への埋め込み、<InlineMath math="kp > n" /> なら <InlineMath math="C^m" /> への埋め込みでした（5-2 偏微分方程式 の Theorem 1.4-4）。多様体上でも、同じ指数で成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (ソボレフの埋め込み定理（多様体版）)">
                <p><InlineMath math="M" /> を閉じた <InlineMath math="n" /> 次元リーマン多様体、<InlineMath math="k \ge 1" />、<InlineMath math="1 \le p < \infty" /> とする。</p>
                <p>(1) <InlineMath math="kp < n" /> のとき、<InlineMath math="1 \le q \le p^* = \dfrac{np}{n - kp}" /> に対し、<InlineMath math="W^{k,p}(M) \subset L^q(M)" /> で、埋め込みは連続である。</p>
                <p>(2) <InlineMath math="kp > n" /> のとき、<InlineMath math="k - n/p > m" />（<InlineMath math="m \ge 0" /> は整数）ならば、<InlineMath math="W^{k,p}(M) \subset C^m(M)" /> で、埋め込みは連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限個の座標近傍と、従属する 1 の分割 <InlineMath math="\{\rho_\alpha\}" /> をとる。<InlineMath math="u \in C^\infty(M)" /> に対し、<InlineMath math="v_\alpha = (\rho_\alpha u) \circ \varphi_\alpha^{-1}" /> は、<InlineMath math="\mathbb{R}^n" /> の有界な開集合（例えば、<InlineMath math="\varphi_\alpha(U_\alpha)" /> を含む開球 <InlineMath math="B" />）の中にコンパクトな台をもつ。</p>
                <p>(1) <InlineMath math="\mathbb{R}^n" /> での埋め込み定理（5-2 偏微分方程式 の Theorem 1.4-4 (1)）により、<InlineMath math="\|v_\alpha\|_{L^q(B)} \le C\|v_\alpha\|_{W^{k,p}(B)}" /> である。Proposition 2.1-1 と、<InlineMath math="\|\rho_\alpha u\|_{L^q(M)} \le C\|v_\alpha\|_{L^q}" /> により、次を得る。</p>
                <BlockMath math="\begin{aligned} \|u\|_{L^q(M)} &\le \sum_\alpha\|\rho_\alpha u\|_{L^q(M)} \\ &\le C\sum_\alpha\|v_\alpha\|_{W^{k,p}(B)} \\ &\le C'\|u\|_{W^{k,p}(M)} \end{aligned}" />
                <p>(2) 同様に、5-2 偏微分方程式 の Theorem 1.4-4 (2) により、<InlineMath math="\|v_\alpha\|_{C^m(\bar{B})} \le C\|v_\alpha\|_{W^{k,p}(B)}" /> である。<InlineMath math="k - n/p" /> が整数のときは、閉多様体で <InlineMath math="W^{k,p} \subset W^{k,p'}" />（<InlineMath math="p' < p" />）であることを使い、<InlineMath math="k - n/p'" /> が整数でなく <InlineMath math="m" /> より大きくなるように <InlineMath math="p'" /> をとる。<InlineMath math="\displaystyle \|u\|_{C^m(M)} \le \sum_\alpha\|\rho_\alpha u\|_{C^m(M)}" /> と、座標の取り替えで <InlineMath math="C^m" /> ノルムが同値であることから、<InlineMath math="\|u\|_{C^m(M)} \le C\|u\|_{W^{k,p}(M)}" /> である。<InlineMath math="C^\infty(M)" /> は稠密なので、不等式は完備化に拡張され、<InlineMath math="W^{k,p}(M)" /> の元が、<InlineMath math="L^q" /> や <InlineMath math="C^m" /> の元と同一視される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">埋め込み定理が、臨界の場合 <InlineMath math="kp = n" /> では、<InlineMath math="C^0" /> への埋め込みを与えないことを、<InlineMath math="S^2" /> で確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.1-2 (臨界の場合：<InlineMath math="S^2" /> 上の <InlineMath math="H^1" />)</span>}>
                <p><InlineMath math="n = 2" />、<InlineMath math="k = 1" />、<InlineMath math="p = 2" /> では、<InlineMath math="kp = n" /> で、定理の <InlineMath math="C^0" /> への埋め込みは成り立たない。実際に、<InlineMath math="S^2" /> の北極からの距離を <InlineMath math="r" /> とし、<InlineMath math="u = \log\log(1/r)" />（<InlineMath math="0 < r < 1/e" /> の範囲を、切断関数で大域的な関数にする）を考える。<InlineMath math="|\nabla u| = \dfrac{1}{r\log(1/r)}" /> なので、面積要素 <InlineMath math="\sin r\,dr\,d\theta \le r\,dr\,d\theta" /> により、次を得る。</p>
                <BlockMath math="\int|\nabla u|^2 \le 2\pi\int_0^{1/e}\frac{dr}{r\log^2(1/r)} = 2\pi\int_1^\infty\frac{ds}{s^2} = 2\pi" />
                <p>ここで <InlineMath math="s = \log(1/r)" /> と置換した。したがって <InlineMath math="u \in H^1(S^2)" /> だが、<InlineMath math="u" /> は <InlineMath math="r \to 0" /> で非有界である。一方、すべての <InlineMath math="q < \infty" /> について <InlineMath math="H^1(S^2) \subset L^q(S^2)" /> である。</p>
                <p><InlineMath math="S^2" /> 上の <InlineMath math="H^2" /> では、<InlineMath math="k - n/p = 2 - 1 = 1 > 0" /> なので、<InlineMath math="H^2(S^2) \subset C^0(S^2)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ソボレフ空間のもう 1 つの基本定理は、コンパクト性です。<InlineMath math="\mathbb{R}^n" /> の領域では、<InlineMath math="W_0^{1,p}(\Omega)" /> から <InlineMath math="L^q" /> への埋め込みが、コンパクト（有界集合を相対コンパクト集合に写す）ことを学びました（5-2 偏微分方程式 の Theorem 1.5-1）。これを、1 の分割で多様体へ移します。これが、ラプラス＝ベルトラミ作用素のスペクトルの離散性（次の節）の根拠になります。</p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (レリッヒ＝コンドラショフの定理（多様体版）)">
                <p>閉じた多様体 <InlineMath math="M" /> 上で、<InlineMath math="H^1(M)" /> から <InlineMath math="L^2(M)" /> への包含写像は、コンパクトである。つまり、<InlineMath math="H^1(M)" /> の有界な点列は、<InlineMath math="L^2(M)" /> で収束する部分列をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{u_j\}" /> を、<InlineMath math="H^1(M)" /> で有界な点列とする。座標近傍と 1 の分割 <InlineMath math="\{\rho_\alpha\}" /> をとる。Proposition 2.1-1 により、<InlineMath math="v_{\alpha,j} = (\rho_\alpha u_j) \circ \varphi_\alpha^{-1}" /> は、開球 <InlineMath math="B" /> 内にコンパクトな台をもつ <InlineMath math="W_0^{1,2}(B)" /> の有界な列である。5-2 偏微分方程式 の Theorem 1.5-1 により、各 <InlineMath math="\alpha" /> で <InlineMath math="L^2(B)" /> に収束する部分列がとれる。<InlineMath math="\alpha" /> は有限個なので、対角線論法を有限回くり返し、すべての <InlineMath math="\alpha" /> で同時に収束する部分列がとれる。<InlineMath math="\|\rho_\alpha(u_j - u_l)\|_{L^2(M)} \le C\|v_{\alpha,j} - v_{\alpha,l}\|_{L^2(B)}" /> なので、<InlineMath math="\displaystyle u_j = \sum_\alpha\rho_\alpha u_j" /> は、<InlineMath math="L^2(M)" /> でコーシー列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">コンパクト性を、円周のフーリエ展開で、直接確かめます。</p>

            <ContentBox type="example" title="Example 2.1-3 (円周でのコンパクト性)">
                <p><InlineMath math="S^1" /> で、<InlineMath math="\displaystyle u = \sum_mc_me^{im\theta}" /> の <InlineMath math="H^1" /> ノルムの 2 乗は <InlineMath math="2\pi\sum(1 + m^2)|c_m|^2" /> である。<InlineMath math="H^1" /> のノルムが <InlineMath math="1" /> 以下の関数の集まりは、高周波成分を一様に小さくできる。実際に、<InlineMath math="\displaystyle\sum_{|m| > N}|c_m|^2 \le \frac{1}{1 + N^2}\sum(1 + m^2)|c_m|^2 \le \frac{1}{2\pi(1 + N^2)}" /> である。有限個の低周波 <InlineMath math="|m| \le N" /> の係数は有界なので、<InlineMath math="L^2" /> で収束する部分列がとれる。これが、Theorem 2.1-2 の <InlineMath math="S^1" /> での直接の証明である。</p>
                <p>一方、<InlineMath math="e^{im\theta}" />（<InlineMath math="m = 1, 2, \ldots" />）は、<InlineMath math="L^2" /> ノルムが <InlineMath math="\sqrt{2\pi}" /> で一定だが、<InlineMath math="H^1" /> ノルムは <InlineMath math="m" /> とともに増える。<InlineMath math="L^2" /> の有界な集合が相対コンパクトでないことと整合する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアンカレ不等式とソボレフの不等式</h2>

            <p className="leading-relaxed">コンパクト性の応用として、多様体上のポアンカレ不等式を示します。この不等式は、<InlineMath math="\int|\nabla u|^2" /> が小さい関数は、平均値に近いという主張で、第一固有値の下界を与えます。</p>

            <ContentBox type="theorem" title="Theorem 2.1-3 (ポアンカレ不等式)">
                <p>連結な閉じたリーマン多様体 <InlineMath math="M" /> に対し、定数 <InlineMath math="C > 0" /> が存在して、すべての <InlineMath math="u \in H^1(M)" /> について、次が成り立つ。ここで、<InlineMath math="\displaystyle \bar{u} = \dfrac{1}{\mathrm{vol}(M)}\displaystyle\int_Mu\,\mathrm{vol}_g" /> は平均値である。</p>
                <BlockMath math="\int_M|u - \bar{u}|^2\,\mathrm{vol}_g \le C\int_M|\nabla u|^2\,\mathrm{vol}_g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>成り立たないとする。すると、<InlineMath math="v_j = u_j - \bar{u}_j" /> について、<InlineMath math="\bar{v}_j = 0" />、<InlineMath math="\|v_j\|_{L^2} = 1" />、<InlineMath math="\|\nabla v_j\|_{L^2} \to 0" /> となる点列がある。<InlineMath math="\{v_j\}" /> は <InlineMath math="H^1" /> で有界なので、Theorem 2.1-2 により、<InlineMath math="L^2" /> で <InlineMath math="v" /> に収束する部分列がある。<InlineMath math="\|v\|_{L^2} = 1" />、<InlineMath math="\bar{v} = 0" /> である。</p>
                <p>座標近傍で、試験関数 <InlineMath math="\varphi \in C_c^\infty" /> に対し、<InlineMath math="\displaystyle\int v\,\partial_a\varphi = \lim\int v_j\partial_a\varphi = -\lim\int\partial_av_j\,\varphi = 0" /> なので、<InlineMath math="v" /> の弱微分は <InlineMath math="0" /> である。軟化子による近似（5-2 偏微分方程式 の Lemma 1.3-1）により、<InlineMath math="v" /> は各座標近傍の連結な部分で定数で、<InlineMath math="M" /> は連結なので、<InlineMath math="v" /> は定数である。<InlineMath math="\bar{v} = 0" /> より <InlineMath math="v = 0" /> で、<InlineMath math="\|v\|_{L^2} = 1" /> に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ポアンカレ不等式の最良の定数を、円周で計算します。</p>

            <ContentBox type="example" title="Example 2.1-4 (円周での最良の定数)">
                <p><InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> で、<InlineMath math="u = \sum c_me^{im\theta}" /> なら、<InlineMath math="\bar{u} = c_0" /> で、<InlineMath math="\displaystyle\int|u - \bar{u}|^2 = 2\pi\sum_{m \ne 0}|c_m|^2" />、<InlineMath math="\displaystyle\int|u'|^2 = 2\pi\sum m^2|c_m|^2" /> である。<InlineMath math="m^2 \ge 1" /> なので、<InlineMath math="C = 1" /> で成り立ち、<InlineMath math="u = \cos\theta" /> で等号が成り立つ。<InlineMath math="C = 1" /> は最良の定数である。</p>
                <p>同じ円周でも、周の長さが <InlineMath math="L" /> なら、最良の定数は <InlineMath math="(L/2\pi)^2" /> になる。例えば、<InlineMath math="L = 4\pi" /> なら <InlineMath math="C = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、第 5 章（ヤマベ問題）で使う形で、ソボレフの不等式を書いておきます。臨界指数 <InlineMath math="2^* = 2n/(n-2)" /> に対する不等式で、右辺に、<InlineMath math="L^2" /> ノルムの項が現れます。この項は、定数関数で左辺が正であることから、避けられません。</p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (多様体上のソボレフ不等式)">
                <p><InlineMath math="n \ge 3" /> の閉じたリーマン多様体 <InlineMath math="M" /> に対し、<InlineMath math="2^* = \dfrac{2n}{n-2}" /> とおくと、定数 <InlineMath math="A, B > 0" /> が存在して、すべての <InlineMath math="u \in H^1(M)" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \left(\int_M|u|^{2^*}\,\mathrm{vol}_g\right)^{2/2^*} &\le A\int_M|\nabla u|^2\,\mathrm{vol}_g \\ &\quad + B\int_Mu^2\,\mathrm{vol}_g \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.1-1 (1) を、<InlineMath math="k = 1" />、<InlineMath math="p = 2" />、<InlineMath math="q = 2^*" /> に適用すると、<InlineMath math="\|u\|_{L^{2^*}}^2 \le C^2\|u\|_{H^1}^2 = C^2\bigl(\|\nabla u\|_{L^2}^2 + \|u\|_{L^2}^2\bigr)" /> である。<InlineMath math="A = B = C^2" /> とおけばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この不等式で、<InlineMath math="B" /> の項が必要なことを、定数関数で確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.1-5 (<InlineMath math="B" /> が必要なこと)</span>}>
                <p><InlineMath math="u \equiv 1" /> を代入すると、左辺は <InlineMath math="\mathrm{vol}(M)^{2/2^*} = \mathrm{vol}(M)^{(n-2)/n}" />、右辺は <InlineMath math="B\,\mathrm{vol}(M)" /> である。したがって、<InlineMath math="B \ge \mathrm{vol}(M)^{-2/n}" /> が必要で、<InlineMath math="B" /> を <InlineMath math="0" /> にすることはできない。例えば、<InlineMath math="M = S^3" />（半径 <InlineMath math="1" />、体積 <InlineMath math="2\pi^2" />）では、<InlineMath math="B \ge (2\pi^2)^{-2/3} \approx 0.1369" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで得た <InlineMath math="A" /> の最小値を、<InlineMath math="B" /> を大きくとる代わりにどこまで小さくできるかは、第 5 章で調べます。そこでは、<InlineMath math="A" /> が、ユークリッド空間のソボレフ不等式の最良の定数に近づくことが重要になります。</p>

            <ContentBox type="remark" title="非整数階のソボレフ空間と作用素による定義">
                <p>この節では、整数階の <InlineMath math="H^k(M)" /> だけを扱いました。実は、閉多様体上では、<InlineMath math="\Delta" /> の固有関数展開（次の節）を使って、<InlineMath math="H^s(M)" />（<InlineMath math="s \ge 0" /> は実数）を、<InlineMath math="\sum(1 + \lambda_j)^s|c_j|^2 < \infty" /> という条件で定義できます。<InlineMath math="s" /> が偶数 <InlineMath math="2m" /> のとき、これは <InlineMath math="(1 - \Delta)^m u \in L^2" /> という条件と同値で（楕円型の正則性）、このとき <InlineMath math="H^s" /> のノルムは、定義のノルムと同値です。トーラスの Example 2.1-1 が、この特別な場合です。</p>
                <p>また、<InlineMath math="W^{k,p}" />（<InlineMath math="p \ne 2" />）の理論には、<InlineMath math="L^p" /> の楕円型評価（カルデロン＝ジグムント）が必要で、<InlineMath math="p = 2" /> のようにフーリエ変換だけでは扱えません。この章では、<InlineMath math="H^k" /> と、そこから得られる <InlineMath math="L^q" /> への埋め込みだけを使います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の埋め込み定理とコンパクト性により、次の節で、ラプラス＝ベルトラミ作用素のスペクトルを、固有値問題として扱う準備が整いました。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>閉じたリーマン多様体上のソボレフ空間 <InlineMath math="W^{k,p}(M)" /> は、共変微分のノルムによる <InlineMath math="C^\infty(M)" /> の完備化で、座標と計量の選び方によらない。</li>
                    <li><InlineMath math="kp < n" /> なら <InlineMath math="W^{k,p}(M) \subset L^q(M)" />（<InlineMath math="q \le p^* = np/(n - kp)" />）、<InlineMath math="k - n/p > m" /> なら <InlineMath math="W^{k,p}(M) \subset C^m(M)" /> が成り立つ。</li>
                    <li><InlineMath math="H^1(M) \to L^2(M)" /> はコンパクトである（レリッヒ＝コンドラショフ）。</li>
                    <li>連結な閉多様体では、ポアンカレ不等式 <InlineMath math="\|u - \bar{u}\|_{L^2}^2 \le C\|\nabla u\|_{L^2}^2" /> が成り立つ。</li>
                    <li><InlineMath math="n \ge 3" /> では、<InlineMath math="\|u\|_{L^{2^*}}^2 \le A\|\nabla u\|_{L^2}^2 + B\|u\|_{L^2}^2" /> が成り立ち、<InlineMath math="B > 0" /> は必要である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
