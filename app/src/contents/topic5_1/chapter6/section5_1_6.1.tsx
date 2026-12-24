import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MultiresolutionAnalysis() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">フーリエ変換は、関数を、周波数ごとの波（<InlineMath math="e^{ix\xi}" />）に分解しますが、波は、空間全体に広がっていて、局所的な性質（どの位置にどんな特徴があるか）を表すのが苦手です。ウェーブレット理論は、周波数と位置の両方を局所化して、関数を「拡大縮小と平行移動で生成される小さな波」の和で表す理論です。その枠組みが、多重解像度解析です。関数を、粗い近似と細部の補正の列として、階層的に分解します。</p>

            <p className="leading-relaxed">この節では、多重解像度解析（MRA）の公理を定め、ハール関数とシャノン関数の 2 つの基本例を調べます。また、スケーリング関数が満たす 2 スケール関係と、直交性を判定する条件（QMF 条件）を導き、フィルター係数からスケーリング関数を構成する方法を述べます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多重解像度解析の公理</h2>

            <ContentBox type="definition" title="Definition 6.1-1 (多重解像度解析)">
                <p><InlineMath math="L^2(\mathbb{R})" /> の閉部分空間の列 <InlineMath math="\{V_j\}_{j \in \mathbb{Z}}" /> が<b>多重解像度解析</b>（multiresolution analysis、MRA）であるとは、次の 4 条件を満たすことをいう。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>包含：<InlineMath math="V_j \subset V_{j+1}" />（<InlineMath math="j \in \mathbb{Z}" />）である。</li>
                    <li>スケール：<InlineMath math="f \in V_j \Leftrightarrow f(2\,\cdot) \in V_{j+1}" /> である。</li>
                    <li>完全性：<InlineMath math="\displaystyle \bigcap_jV_j = \{0\}" />、<InlineMath math="\displaystyle \overline{\bigcup_jV_j} = L^2(\mathbb{R})" /> である。</li>
                    <li>基底：ある <InlineMath math="\varphi \in V_0" /> が存在して、<InlineMath math="\{\varphi(\cdot - k)\}_{k \in \mathbb{Z}}" /> が <InlineMath math="V_0" /> の正規直交基底となる。この <InlineMath math="\varphi" /> を<b>スケーリング関数</b>という。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (ハールの MRA)">
                <p><InlineMath math="\varphi = \mathbf{1}_{[0, 1)}" />、<InlineMath math="V_j = \bigl\{f \in L^2 : f" /> は各区間 <InlineMath math="[2^{-j}k, 2^{-j}(k + 1))" /> で定数<InlineMath math="\bigr\}" /> は、MRA である。<InlineMath math="\{\varphi(\cdot - k)\}" /> は、<InlineMath math="V_0" /> の正規直交基底（区間が重ならず、<InlineMath math="\|\varphi\|_2 = 1" />）である。<InlineMath math="\bigcap V_j = \{0\}" /> は、<InlineMath math="j \to -\infty" /> で、定数の区間が任意に長くなり、<InlineMath math="L^2" /> に入る定数は <InlineMath math="0" /> だけであることによる。<InlineMath math="\overline{\bigcup V_j} = L^2" /> は、階段関数が <InlineMath math="L^2" /> で稠密であることによる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (シャノンの MRA)">
                <p><InlineMath math="V_0 = \{f \in L^2 : \operatorname{supp}\hat{f} \subset [-\pi, \pi]\}" />、<InlineMath math="V_j = \{f : \operatorname{supp}\hat{f} \subset [-2^j\pi, 2^j\pi]\}" /> は、MRA である。スケーリング関数は <InlineMath math="\varphi(x) = \dfrac{\sin\pi x}{\pi x}" />（<InlineMath math="\hat{\varphi} = \mathbf{1}_{[-\pi, \pi]}" />）で、<InlineMath math="\{\varphi(\cdot - k)\}" /> は <InlineMath math="V_0" /> の正規直交基底（標本化定理）である。<InlineMath math="\varphi(0) = 1" />、<InlineMath math="\varphi(1/2) = \dfrac{2}{\pi} \approx 0.637" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スケーリング関数の性質</h2>

            <p className="leading-relaxed">スケーリング関数は、1 段階細かい空間の基底で、展開できます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (2 スケール関係)">
                <p><InlineMath math="\varphi" /> を MRA のスケーリング関数とする。数列 <InlineMath math="h = (h_k) \in \ell^2" />（<InlineMath math="\sum|h_k|^2 = 1" />）が存在して、次が成り立つ。</p>
                <BlockMath math="\varphi(x) = \sqrt{2}\sum_{k \in \mathbb{Z}}h_k\,\varphi(2x - k), \qquad \hat{\varphi}(\xi) = m_0\!\left(\frac{\xi}{2}\right)\hat{\varphi}\!\left(\frac{\xi}{2}\right)" />
                <p>ここで <InlineMath math="\displaystyle m_0(\xi) = \dfrac{1}{\sqrt{2}}\displaystyle \sum_kh_ke^{-ik\xi}" /> は、<InlineMath math="2\pi" /> 周期関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi \in V_0 \subset V_1" /> で、<InlineMath math="\{\sqrt{2}\varphi(2x - k)\}_k" /> は <InlineMath math="V_1" /> の正規直交基底（スケール条件）なので、<InlineMath math="\displaystyle \varphi = \sum_kh_k\sqrt{2}\varphi(2x - k)" />、<InlineMath math="h_k = \langle\varphi, \sqrt{2}\varphi(2\cdot - k)\rangle" /> で、パーセヴァルの等式から <InlineMath math="\sum|h_k|^2 = \|\varphi\|_2^2 = 1" /> である。両辺のフーリエ変換をとると、<InlineMath math="\widehat{\varphi(2\cdot - k)}(\xi) = \dfrac{1}{2}e^{-ik\xi/2}\hat{\varphi}(\xi/2)" /> から、第 2 式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 6.1-1 の 2 スケール関係を、ハールのスケーリング関数で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-3 (ハールの 2 スケール関係)">
                <p>ハールでは、<InlineMath math="\varphi(x) = \varphi(2x) + \varphi(2x - 1)" /> なので、<InlineMath math="h_0 = h_1 = \dfrac{1}{\sqrt{2}}" /> で、<InlineMath math="m_0(\xi) = \dfrac{1 + e^{-i\xi}}{2}" /> である。<InlineMath math="\hat{\varphi}(\xi) = \dfrac{1 - e^{-i\xi}}{i\xi}" /> で、実際、<InlineMath math="m_0(\xi/2)\hat{\varphi}(\xi/2) = \dfrac{1 + e^{-i\xi/2}}{2}\cdot\dfrac{1 - e^{-i\xi/2}}{i\xi/2} = \dfrac{1 - e^{-i\xi}}{i\xi}" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">スケーリング関数の整数移動が正規直交系になるための条件は、フーリエ変換の側で、簡単な式になります。次の定理が、その判定条件です。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (直交性の判定)">
                <p><InlineMath math="\varphi \in L^2(\mathbb{R})" /> に対し、<InlineMath math="\{\varphi(\cdot - k)\}_{k \in \mathbb{Z}}" /> が正規直交系であるための必要十分条件は、次が成り立つことである。</p>
                <BlockMath math="\sum_{k \in \mathbb{Z}}\bigl|\hat{\varphi}(\xi + 2\pi k)\bigr|^2 = 1 \qquad (\text{ほとんどすべての } \xi)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>プランシュレルの等式により、<InlineMath math="\langle\varphi, \varphi(\cdot - k)\rangle = \dfrac{1}{2\pi}\displaystyle \int|\hat{\varphi}(\xi)|^2e^{ik\xi}\, d\xi" /> である。積分を長さ <InlineMath math="2\pi" /> の区間に分けると、次を得る。</p>
                <BlockMath math="\begin{aligned}\langle\varphi, \varphi(\cdot - k)\rangle &= \frac{1}{2\pi}\int_0^{2\pi}P(\xi)e^{ik\xi}\, d\xi, \\ P(\xi) &= \sum_l|\hat{\varphi}(\xi + 2\pi l)|^2\end{aligned}" />
                <p className="mt-2"><InlineMath math="P \in L^1(0, 2\pi)" /> は <InlineMath math="2\pi" /> 周期で、上式は、<InlineMath math="P" /> のフーリエ係数である。正規直交性（係数が <InlineMath math="\delta_{k0}" />）は、フーリエ係数の一意性により、<InlineMath math="P = 1" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.1-1 の判定条件を、ハールとシャノンのスケーリング関数で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-4 (ハールとシャノンでの確認)">
                <p>シャノンでは、<InlineMath math="\hat{\varphi} = \mathbf{1}_{[-\pi, \pi]}" /> なので、<InlineMath math="\xi \in (-\pi, \pi)" /> では、<InlineMath math="k = 0" /> の項だけが 1 で、和は 1 である。ハールでは、<InlineMath math="|\hat{\varphi}(\xi)|^2 = \dfrac{\sin^2(\xi/2)}{(\xi/2)^2}" /> で、<InlineMath math="\xi = \pi" /> のとき <InlineMath math="\displaystyle \sum_k\frac{1}{(\pi/2 + \pi k)^2} = \frac{4}{\pi^2}\sum_k\frac{1}{(2k + 1)^2} = \frac{4}{\pi^2}\cdot\frac{\pi^2}{4} = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">判定条件と 2 スケール関係を組み合わせると、フィルター <InlineMath math="m_0" /> が満たすべき条件が得られます。これが QMF 条件です。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (QMF 条件)">
                <p><InlineMath math="\varphi" /> のスケーリング関数に対する <InlineMath math="m_0" /> は、次を満たす。</p>
                <BlockMath math="|m_0(\xi)|^2 + |m_0(\xi + \pi)|^2 = 1 \qquad (\text{ほとんどすべての } \xi)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.1-1 の和に <InlineMath math="2\xi" /> を代入し、<InlineMath math="\hat{\varphi}(2\xi + 2\pi k) = m_0(\xi + \pi k)\hat{\varphi}(\xi + \pi k)" /> を使う。<InlineMath math="m_0" /> は <InlineMath math="2\pi" /> 周期なので、<InlineMath math="k" /> の偶奇で分けると、<InlineMath math="\displaystyle 1 = |m_0(\xi)|^2\displaystyle \sum_l|\hat{\varphi}(\xi + 2\pi l)|^2 + |m_0(\xi + \pi)|^2\sum_l|\hat{\varphi}(\xi + \pi + 2\pi l)|^2" /> である。Theorem 6.1-1 により、各和は 1 なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 6.1-1 の QMF 条件を、ハールのフィルターで確かめます。</p>

            <ContentBox type="example" title="Example 6.1-5 (QMF 条件の確認)">
                <p>ハールでは、<InlineMath math="|m_0(\xi)|^2 = \cos^2\dfrac{\xi}{2}" />、<InlineMath math="|m_0(\xi + \pi)|^2 = \sin^2\dfrac{\xi}{2}" /> で、和は 1 である。シャノンでは、<InlineMath math="m_0 = \mathbf{1}_{[-\pi/2, \pi/2]}" />（<InlineMath math="2\pi" /> 周期に拡張）で、<InlineMath math="m_0(\xi)" /> と <InlineMath math="m_0(\xi + \pi)" /> の台は互いに補い合い、<InlineMath math="|m_0(\xi)|^2 + |m_0(\xi + \pi)|^2 = 1" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フィルターからの構成</h2>

            <p className="leading-relaxed">逆に、QMF 条件を満たす周期関数 <InlineMath math="m_0" /> から、スケーリング関数を構成できます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (無限積による構成)">
                <p><InlineMath math="m_0" /> を、三角多項式で、<InlineMath math="m_0(0) = 1" /> と QMF 条件を満たすものとする。このとき、無限積 <InlineMath math="\displaystyle \hat{\varphi}(\xi) = \displaystyle \prod_{j=1}^\infty m_0(2^{-j}\xi)" /> は、<InlineMath math="\xi \in \mathbb{R}" /> で広義一様に収束し、コンパクトな台をもつ超関数 <InlineMath math="\varphi" /> のフーリエ変換である。さらに、コーエンの条件（<InlineMath math="m_0" /> が <InlineMath math="[-\pi/3, \pi/3]" /> に零点をもたない）を満たせば、<InlineMath math="\varphi \in L^2" /> で、<InlineMath math="\{\varphi(\cdot - k)\}" /> は正規直交系である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <InlineMath math="m_0(0) = 1" /> と、<InlineMath math="m_0" /> が滑らかなことから、<InlineMath math="|m_0(\eta) - 1| \le C|\eta|" /> で、積 <InlineMath math="\displaystyle \prod_jm_0(2^{-j}\xi)" /> は <InlineMath math="|\xi| \le R" /> で一様に収束する。<InlineMath math="m_0" /> の係数が有限個（<InlineMath math="k = 0, \dots, N" />）なら、<InlineMath math="\hat{\varphi}" /> は、指数型の整関数（Theorem 3.5-1 の逆）で、<InlineMath math="\varphi" /> の台は <InlineMath math="[0, N]" /> に含まれる。直交性は、Theorem 6.1-1 の条件を、積の有限項 <InlineMath math="\displaystyle \prod_{j=1}^J" /> から作る関数 <InlineMath math="\varphi_J = \mathbf{1}_{[0, 1)} * " /> 型の近似の直交性（QMF 条件による）を保って極限をとることで示され、コーエンの条件は、<InlineMath math="J \to \infty" /> で、<InlineMath math="\|\varphi_J\|" /> が一様に有界となる（優収束定理が使える）ための十分条件である。詳細は省略する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 6.1-2 の無限積が、ハールのスケーリング関数に収束する様子を、有限積で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-6 (ハールの無限積)">
                <p><InlineMath math="m_0(\xi) = \dfrac{1 + e^{-i\xi}}{2}" /> に対し、<InlineMath math="\displaystyle \prod_{j=1}^Jm_0(2^{-j}\xi) = \prod_{j=1}^J\frac{1 + e^{-i\xi/2^j}}{2} = \frac{1 - e^{-i\xi}}{2^J(1 - e^{-i\xi/2^J})}" /> である。<InlineMath math="J \to \infty" /> で、分母は <InlineMath math="2^J\cdot\dfrac{i\xi}{2^J} = i\xi" /> に近づくので、<InlineMath math="\hat{\varphi}(\xi) = \dfrac{1 - e^{-i\xi}}{i\xi}" />、すなわち <InlineMath math="\varphi = \mathbf{1}_{[0, 1)}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、多重解像度解析が生まれた背景を述べます。</p>

            <ContentBox type="remark" title="多重解像度解析の背景">
                <p>多重解像度解析は、メイヤーが 1986 年に連続ウェーブレットの正規直交基底を構成した後、マラとメイヤーが 1988 年に、一般的な枠組みとして定式化しました。スケーリング関数による近似空間 <InlineMath math="V_j" /> は、解像度 <InlineMath math="2^{-j}" /> での関数の近似（画像の粗い版）に対応し、<InlineMath math="V_{j+1} \ominus V_j" /> が、細部の情報（ウェーブレット空間）です。この構造が、次の節のウェーブレット基底の構成と、信号処理（高速ウェーブレット変換）の基礎になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、多重解像度解析の公理と、スケーリング関数の基本的な性質を調べました。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多重解像度解析は、入れ子の閉部分空間の列 <InlineMath math="V_j" /> で、スケールの変換で対応し、<InlineMath math="V_0" /> が整数平行移動で生成される（Definition 6.1-1）。</li>
                    <li>スケーリング関数は 2 スケール関係を満たし、<InlineMath math="m_0" /> の QMF 条件が成り立つ（Proposition 6.1-1、Corollary 6.1-1）。</li>
                    <li>整数平行移動の直交性は <InlineMath math="\sum|\hat{\varphi}(\xi + 2\pi k)|^2 = 1" /> と同値である（Theorem 6.1-1）。</li>
                    <li>フィルター <InlineMath math="m_0" /> の無限積でスケーリング関数が構成できる（Theorem 6.1-2、証明は概略）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
