import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_4_2 } from '../figures/Figures';

export default function HolonomyGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">接続があると、底空間の曲線を、水平な向きを保ったまま、主束へ持ち上げられます。閉曲線に沿って持ち上げたときの、始点と終点のずれが、ホロノミーです。ホロノミーは、曲率の大域的な側面を捉え、曲率とは、アンブローズ＝シンガーの定理でつながります。本節では、まず水平持ち上げと平行移動を定義し、次にホロノミー群を調べ、最後に、平坦接続の場合を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">水平持ち上げと平行移動</h2>
            <p className="leading-relaxed">主束 <InlineMath math="P \to M" /> に、接続形式 <InlineMath math="\omega" /> が与えられているとします。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (水平持ち上げ)">
                <p>曲線 <InlineMath math="\gamma : [0,1] \to M" /> と、<InlineMath math="p \in \pi^{-1}(\gamma(0))" /> に対し、<InlineMath math="\gamma" /> の <InlineMath math="p" /> を始点とする<b>水平持ち上げ（horizontal lift）</b>とは、<InlineMath math="\pi\circ\tilde\gamma = \gamma" />、<InlineMath math="\tilde\gamma(0) = p" />、<InlineMath math="\omega(\tilde\gamma') = 0" /> を満たす曲線 <InlineMath math="\tilde\gamma" /> のことである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (自明束での水平持ち上げ)">
                <p>自明束 <InlineMath math="M\times G" /> で、<InlineMath math="A = 0" /> ならば、<InlineMath math="\omega = g^{-1}dg" /> で、水平持ち上げは <InlineMath math="\tilde\gamma(t) = (\gamma(t),g_0)" />（<InlineMath math="g_0" /> は定数）である。<InlineMath math="G = U(1)" /> で一般の <InlineMath math="A" /> ならば、水平条件は <InlineMath math="g' = -A(\gamma')\,g" /> で、<InlineMath math="\displaystyle \tilde\gamma(t) = \big(\gamma(t),\,g_0\exp(-\int_\gamma A)\big)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">水平持ち上げは、一意に、しかも曲線の全体にわたって存在します。</p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (水平持ち上げの存在と一意性)">
                <p>任意の曲線 <InlineMath math="\gamma : [0,1] \to M" /> と <InlineMath math="p \in \pi^{-1}(\gamma(0))" /> に対し、<InlineMath math="p" /> を始点とする水平持ち上げが、<InlineMath math="[0,1]" /> 全体で、ただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所自明化 <InlineMath math="\pi^{-1}(U) \cong U\times G" /> で、曲線が <InlineMath math="(\gamma(t),g(t))" /> と書けるとき、Example 7.3-1 により、水平条件は、次と同値である。</p>
                <BlockMath math="g'(t) = -A(\gamma'(t))\,g(t)" />
                <p>これは、<InlineMath math="g" /> に関する線形な常微分方程式で、解は、<InlineMath math="\gamma" /> が <InlineMath math="U" /> に含まれる限り、一意的に、全区間で存在する。<InlineMath math="[0,1]" /> を有限個の区間に分け、各区間が1つの局所自明化に入るようにして、終点を次の区間の始点として、つなげばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、平行移動を定義します。</p>

            <ContentBox type="definition" title="Definition 7.4-2 (平行移動)">
                <p>曲線 <InlineMath math="\gamma" /> に対し、<InlineMath math="P_\gamma : \pi^{-1}(\gamma(0)) \to \pi^{-1}(\gamma(1))" /> を、<InlineMath math="P_\gamma(p) = \tilde\gamma_p(1)" /> で定め、接続 <InlineMath math="\omega" /> に関する <InlineMath math="\gamma" /> に沿った<b>平行移動（parallel transport）</b>という。付随ベクトル束 <InlineMath math="E = P\times_\rho V" /> の元 <InlineMath math="[p,v]" /> は、<InlineMath math="[P_\gamma(p),v]" /> に移る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (リーマン多様体の平行移動)">
                <p><InlineMath math="O(M)" /> 上のレビ＝チビタ接続では、<InlineMath math="O(M)" /> の元は、正規直交標構 <InlineMath math="p = (e_1,\ldots,e_n)" /> で、水平持ち上げは、<InlineMath math="\gamma" /> に沿った平行な標構 <InlineMath math="(e_1(t),\ldots,e_n(t))" /> である。実際、<InlineMath math="\nabla_{\gamma'}e_j = 0" /> は、Proposition 7.3-3 の記号で <InlineMath math="A(\gamma') = 0" /> を意味し、水平条件 <InlineMath math="g' = -A(\gamma')g" /> に一致する。ここから、<InlineMath math="TM = O(M)\times_{O(n)}\mathbb{R}^n" /> の平行移動は、通常の平行移動に一致する。</p>
            </ContentBox>

            <Figure label="Figure 7.4-1" caption={<>球面上の平行移動。</>}>
                <Fig7_4_2 />
            </Figure>
            <p className="leading-relaxed">平行移動は、群の作用と可換で、曲線のつなぎ方と整合します。</p>

            <ContentBox type="proposition" title="Proposition 7.4-2 (平行移動の性質)">
                <p>(1) <InlineMath math="P_\gamma(pg) = P_\gamma(p)\,g" /> である。</p>
                <p>(2) <InlineMath math="P_\gamma" /> は全単射で、<InlineMath math="\gamma" /> の逆向きの曲線 <InlineMath math="\bar\gamma" /> に対し、<InlineMath math="P_{\bar\gamma} = P_\gamma^{-1}" /> である。</p>
                <p>(3) <InlineMath math="\gamma_1" /> の終点が <InlineMath math="\gamma_2" /> の始点ならば、<InlineMath math="P_{\gamma_1\cdot\gamma_2} = P_{\gamma_2}\circ P_{\gamma_1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="R_g" /> は水平分布を保つ（<InlineMath math="R_g^*\omega = \mathrm{Ad}_{g^{-1}}\omega" /> の核だから）。よって <InlineMath math="R_g\circ\tilde\gamma_p" /> は、<InlineMath math="pg" /> を始点とする水平持ち上げで、Proposition 7.4-1 の一意性により <InlineMath math="\tilde\gamma_{pg} = \tilde\gamma_pg" /> である。</p>
                <p>(2)(3) 水平持ち上げの逆向き曲線、およびつなぎ合わせた曲線は、水平な曲線で、一意性による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホロノミー群</h2>
            <p className="leading-relaxed"><InlineMath math="x \in M" /> を始点・終点とする閉曲線 <InlineMath math="\gamma" /> に対し、<InlineMath math="P_\gamma" /> は、ファイバー <InlineMath math="\pi^{-1}(x)" /> の自己同型です。ファイバーでは、<InlineMath math="G" /> が自由かつ推移的に作用するので、<InlineMath math="P_\gamma(p) = p\,g" /> となる <InlineMath math="g \in G" /> が、一意に定まります。</p>

            <ContentBox type="definition" title="Definition 7.4-3 (ホロノミー群)">
                <p><InlineMath math="p \in P" />、<InlineMath math="x = \pi(p)" /> に対し、次の <InlineMath math="G" /> の部分集合を、<InlineMath math="p" /> でのホロノミー群（holonomy group）という。</p>
                <BlockMath math="\mathrm{Hol}_p(\omega) = \bigl\{g \in G : \exists\,\gamma,\ P_\gamma(p) = pg\bigr\}" />
                <p>ここで <InlineMath math="\gamma" /> は、<InlineMath math="x" /> を始点・終点とする、区分的に滑らかな閉曲線を動く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.4-3 (<InlineMath math="\mathbb{R}^n" /> と球面 <InlineMath math="S^2" />)</span>}>
                <p><InlineMath math="\mathbb{R}^n" /> の標準接続では、平行移動は恒等写像で、<InlineMath math="\mathrm{Hol} = \{I\}" /> である。</p>
                <p>単位球面 <InlineMath math="S^2" /> の、余緯度 <InlineMath math="\theta_0" /> の緯線 <InlineMath math="\varphi \mapsto (\theta_0,\varphi)" /> を考える。Example 7.3-6 の標構 <InlineMath math="p = (e_1,e_2)" /> は、<InlineMath math="\varphi = 2\pi" /> で元に戻り、水平条件は <InlineMath math="g' = -A(\partial_\varphi)g" />、<InlineMath math="A(\partial_\varphi) = \cos\theta_0\begin{pmatrix}0&-1\\1&0\end{pmatrix}" /> なので、<InlineMath math="g(2\pi)" /> は、角 <InlineMath math="-2\pi\cos\theta_0" /> の回転である。<InlineMath math="\theta_0" /> は任意なので、<InlineMath math="\mathrm{Hol} = SO(2)" /> である。回転角 <InlineMath math="2\pi(1-\cos\theta_0)" /> は、緯線が囲む極冠の面積に等しい（符号を除き、<InlineMath math="2\pi" /> の差を除く）。</p>
            </ContentBox>
            <p className="leading-relaxed">基点を取り替えたときの変化を調べます。</p>

            <ContentBox type="proposition" title="Proposition 7.4-3 (ホロノミー群の基本性質)">
                <p>(1) <InlineMath math="\mathrm{Hol}_p" /> は <InlineMath math="G" /> の部分群である。</p>
                <p>(2) <InlineMath math="\mathrm{Hol}_{pg} = g^{-1}\mathrm{Hol}_p\,g" /> である。</p>
                <p>(3) <InlineMath math="M" /> が連結ならば、<InlineMath math="p,q \in P" /> に対し、<InlineMath math="\mathrm{Hol}_q" /> は <InlineMath math="\mathrm{Hol}_p" /> と共役である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="P_{\gamma_1}(p) = pg_1" />、<InlineMath math="P_{\gamma_2}(p) = pg_2" /> のとき、Proposition 7.4-2 (1)(3) により、<InlineMath math="P_{\gamma_1\cdot\gamma_2}(p) = P_{\gamma_2}(pg_1) = pg_2g_1" /> で、<InlineMath math="P_{\bar\gamma_1}(p) = pg_1^{-1}" /> である。<InlineMath math="p" /> を動かさない定曲線は <InlineMath math="e" /> を与える。</p>
                <p>(2) <InlineMath math="P_\gamma(p) = ph" /> ならば、<InlineMath math="P_\gamma(pg) = phg = (pg)(g^{-1}hg)" /> である。</p>
                <p>(3) <InlineMath math="q" /> は、<InlineMath math="p" /> から水平曲線で結ばれる点 <InlineMath math="p'" /> を使って、<InlineMath math="q = p'g" /> と書ける（底空間の曲線 <InlineMath math="\pi(p)" /> から <InlineMath math="\pi(q)" /> に沿って持ち上げる）。<InlineMath math="\mathrm{Hol}_{p'} = \mathrm{Hol}_p" /> は、<InlineMath math="p" /> から <InlineMath math="p'" /> への水平曲線による、曲線の共役で分かり、(2) と合わせる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ホロノミー群のリー代数は、曲率で決まります。<InlineMath math="p \in P" /> から水平曲線で到達できる点の全体を、<InlineMath math="P(p)" />（ホロノミー束）と書きます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (アンブローズ＝シンガーの定理)">
                <p>底空間 <InlineMath math="M" /> が連結で、<InlineMath math="G" /> が行列群のとき、<InlineMath math="\mathrm{Hol}_p" /> のリー代数 <InlineMath math="\mathfrak{hol}_p \subset \mathfrak{g}" /> は、次の元で張られる、最小の部分空間である（<InlineMath math="\Omega" /> は、<InlineMath math="P(p)" /> 上の点 <InlineMath math="q" /> での値）。</p>
                <BlockMath math="\Omega_q(X,Y), \qquad q \in P(p),\ X,Y \in H_q" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="P(p)" /> は、<InlineMath math="\mathrm{Hol}_p" /> を構造群とする主束で、<InlineMath math="\omega" /> の制限は、<InlineMath math="\mathfrak{hol}_p" /> に値をとる接続形式である（水平持ち上げは <InlineMath math="P(p)" /> に留まるため）。よって、<InlineMath math="\Omega = d\omega + \omega\wedge\omega" /> の値は <InlineMath math="\mathfrak{hol}_p" /> に含まれる。逆向きは、<InlineMath math="q \in P(p)" /> を中心とする、小さな平行四辺形状の閉曲線を考える。その持ち上げの終点のずれは、面積の1次の項が <InlineMath math="\Omega_q(X,Y)" /> となり、これらはすべて <InlineMath math="\mathrm{Hol}_p" /> の元で、その1径数族を作るので、<InlineMath math="\Omega_q(X,Y) \in \mathfrak{hol}_p" /> が含まれるだけでなく、それらで <InlineMath math="\mathfrak{hol}_p" /> が張られる。詳細（特に、制限ホロノミー群の連結性）は省略する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理を使って、球面 <InlineMath math="S^2" /> のホロノミー群を、曲率だけから求めてみます。</p>

            <ContentBox type="example" title={<span>Example 7.4-4 (<InlineMath math="S^2" /> のホロノミー群)</span>}>
                <p><InlineMath math="S^2" /> では、<InlineMath math="\Omega" /> の値は <InlineMath math="\mathfrak{o}(2) = \mathbb{R}\begin{pmatrix}0&-1\\1&0\end{pmatrix}" /> の、<InlineMath math="0" /> でない元を含み（Example 7.3-6 の <InlineMath math="F^2{}_1 \ne 0" />）、<InlineMath math="\dim\mathfrak{o}(2) = 1" /> なので、<InlineMath math="\mathfrak{hol} = \mathfrak{o}(2)" /> である。Example 7.4-3 の結果 <InlineMath math="\mathrm{Hol} = SO(2)" /> と整合する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平坦接続と平行テンソル場</h2>
            <p className="leading-relaxed">曲率が <InlineMath math="0" /> である接続を、<b>平坦</b>といいます。このとき、水平分布は、フロベニウスの定理（4-6 多様体論 の Theorem 4.5-1）で積分でき、ホロノミーは、底空間の基本群だけで決まります。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (平坦接続と大域切断)">
                <p>(1) 接続が平坦であることと、水平分布 <InlineMath math="H" /> が可積分であることは、同値である。</p>
                <p>(2) 接続が平坦で、<InlineMath math="M" /> が単連結ならば、<InlineMath math="\mathrm{Hol}_p = \{e\}" /> で、<InlineMath math="P" /> は <InlineMath math="M\times G" /> と同型である。さらに、<InlineMath math="\omega" /> は、<InlineMath math="g^{-1}dg" /> に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 7.3-1 により、水平ベクトル場 <InlineMath math="X,Y" /> に対し <InlineMath math="\Omega(X,Y) = -\omega([X,Y])" /> で、<InlineMath math="[X,Y]" /> が水平であることは、<InlineMath math="\omega([X,Y]) = 0" />、すなわち <InlineMath math="\Omega(X,Y) = 0" /> と同値である。<InlineMath math="\Omega" /> は垂直方向で <InlineMath math="0" /> なので、これで、<InlineMath math="\Omega = 0" /> と同値である。フロベニウスの定理による。</p>
                <p>(2) <InlineMath math="p \in P" /> を通る <InlineMath math="H" /> の極大積分多様体を <InlineMath math="L" /> とする。<InlineMath math="d\pi : H_q \to T_{\pi(q)}M" /> は同型なので、<InlineMath math="\pi|_L : L \to M" /> は局所微分同相である。Proposition 7.4-1 により、任意の曲線の水平持ち上げが存在し、それは <InlineMath math="L" /> 内にあるので、<InlineMath math="\pi|_L" /> は曲線の持ち上げの性質をもち、被覆写像である。<InlineMath math="M" /> が単連結なので、<InlineMath math="\pi|_L" /> は微分同相で、<InlineMath math="\sigma = (\pi|_L)^{-1}" /> が大域的な切断で、水平である。Proposition 7.2-3 により <InlineMath math="P" /> は自明で、<InlineMath math="P_\gamma(p) = \sigma(\gamma(1))" /> から、ホロノミーは自明である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">単連結性の仮定は、必要です。</p>

            <ContentBox type="example" title={<span>Example 7.4-5 (円周上の平坦な <InlineMath math="U(1)" /> 接続)</span>}>
                <p><InlineMath math="M = S^1" /> の自明束 <InlineMath math="S^1\times U(1)" /> で、<InlineMath math="A = i\alpha\,d\varphi/(2\pi)" />（<InlineMath math="\alpha \in \mathbb{R}" />）とすると、<InlineMath math="\dim M = 1" /> なので、<InlineMath math="F = 0" />（平坦）である。一周の水平持ち上げは、<InlineMath math="g(2\pi) = g_0e^{-i\alpha}" /> で、<InlineMath math="\mathrm{Hol} = \{e^{-in\alpha}\}" /> は、自明でない（<InlineMath math="\alpha \notin 2\pi\mathbb{Z}" /> のとき）。</p>
            </ContentBox>
            <p className="leading-relaxed">リーマン幾何では、ホロノミー群の不変量が、平行なテンソル場に対応します。</p>

            <ContentBox type="proposition" title="Proposition 7.4-4 (ホロノミーと平行テンソル場)">
                <p>連結なリーマン多様体 <InlineMath math="(M,g)" /> と <InlineMath math="x \in M" /> に対し、<InlineMath math="\mathrm{Hol}_x \subset O(T_xM)" /> とし、<InlineMath math="T^{(r,s)}" /> を <InlineMath math="(r,s)" /> 型のテンソルの空間とする。<InlineMath math="T^{(r,s)}_x" /> の元 <InlineMath math="\tau_0" /> が、<InlineMath math="\mathrm{Hol}_x" /> の作用で不変であるための必要十分条件は、<InlineMath math="\tau(x) = \tau_0" /> を満たす平行なテンソル場 <InlineMath math="\tau" />（<InlineMath math="\nabla\tau = 0" />）が存在することである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>平行なテンソル場 <InlineMath math="\tau" /> は、曲線に沿って平行移動で保たれるので、閉曲線の平行移動 <InlineMath math="P_\gamma" /> について <InlineMath math="P_\gamma\tau_0 = \tau_0" /> である。逆に、<InlineMath math="\tau_0" /> が不変とすると、<InlineMath math="y \in M" /> に対し、<InlineMath math="x" /> から <InlineMath math="y" /> への曲線 <InlineMath math="c" /> を選び、<InlineMath math="\tau(y) = P_c\tau_0" /> と定める。曲線のとり方による違いは、ホロノミーの元の作用だから、<InlineMath math="\tau_0" /> の不変性より、<InlineMath math="\tau(y)" /> は、曲線によらない。平行移動の定義から、各曲線に沿って <InlineMath math="\nabla_{c'}\tau = 0" /> で、<InlineMath math="\tau" /> の滑らかさは、局所的に、標構の平行移動の滑らかな依存性による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、体積形式とホロノミーを見ます。</p>

            <ContentBox type="example" title="Example 7.4-6 (体積形式とホロノミー)">
                <p><InlineMath math="\mathrm{Hol}_x \subset SO(n)" /> は、向き付けられた体積形式 <InlineMath math="\mathrm{vol}_x" /> が、<InlineMath math="\mathrm{Hol}_x" /> の作用で不変であることと同値である。実際、<InlineMath math="g \in O(n)" /> による作用は、<InlineMath math="\det g\cdot\mathrm{vol}_x" /> だからである。よって、Proposition 7.4-4 により、向き付け可能なことと、<InlineMath math="\mathrm{Hol} \subset SO(n)" /> は、同値である（連結な <InlineMath math="M" /> で、局所ホロノミーは、常に <InlineMath math="SO(n)" /> にあることに注意）。</p>
            </ContentBox>
            <p className="leading-relaxed">補足を述べます。</p>

            <ContentBox type="remark" title="ホロノミーによる幾何構造の分類">
                <p>Proposition 7.4-4 により、ホロノミー群が小さいことは、余分な平行構造をもつことを意味します。たとえば、<InlineMath math="U(m)" /> に含まれるなら複素構造 <InlineMath math="J" /> が平行（ケーラー多様体）、<InlineMath math="SU(m)" /> なら、さらに正則体積形式が平行（カラビ＝ヤウ多様体）です。既約でシンメトリックでないリーマン多様体のホロノミー群は、ベルジェの分類で、<InlineMath math="SO(n)" />、<InlineMath math="U(m)" />、<InlineMath math="SU(m)" />、<InlineMath math="Sp(k)" /> などに限られます。これらの詳細は、本書の範囲を超えるので、省略します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>水平持ち上げは、常微分方程式 <InlineMath math="g' = -A(\gamma')g" /> を解いて得られ、一意に存在し、平行移動は群作用と可換である（Definition 7.4-1、Proposition 7.4-1、Proposition 7.4-2）。</li>
                    <li>ホロノミー群は、基点の取り替えで共役になり、リー代数は曲率で張られる（Definition 7.4-3、Proposition 7.4-3、Theorem 7.4-1）。</li>
                    <li>平坦接続は、単連結な底空間では、大域的な水平切断をもつ（Theorem 7.4-2）。</li>
                    <li>ホロノミー不変なテンソルは、平行テンソル場に対応する（Proposition 7.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
