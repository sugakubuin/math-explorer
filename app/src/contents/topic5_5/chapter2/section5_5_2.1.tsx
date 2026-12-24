import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ElementaryStochasticIntegral() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率過程論では、ブラウン運動に対する伊藤積分を、単純過程の積分から始めて、二乗平均の意味の等長性を使って拡張しました。この章では、同じ構成を、ヒルベルト空間値のウィーナー過程に対して行います。被積分関数は、ウィーナー過程が値をとる空間 <InlineMath math="U" /> から、解の空間 <InlineMath math="H" /> への作用素になります。そこで、作用素の大きさを測る適切なノルムが必要になります。それが、ヒルベルト＝シュミットノルムです。</p>

            <p className="leading-relaxed">この節では、まずそのノルムを定義し、次に、単純予測可能過程に対する積分を定義して、等長性を示します。以下、<InlineMath math="U" />、<InlineMath math="H" /> を可分な実ヒルベルト空間、<InlineMath math="W" /> を <InlineMath math="U" /> 上の <InlineMath math="Q" />-ウィーナー過程（<InlineMath math="Q \in L_1^+(U)" />）とし、<InlineMath math="Qe_k = \lambda_k e_k" /> とします。<InlineMath math="\lambda_k > 0" /> の <InlineMath math="k" /> だけを考えれば十分なので、<InlineMath math="\lambda_k > 0" /> としておきます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルト＝シュミット型のノルム</h2>

            <p className="leading-relaxed">§1.2 で見たように、ウィーナー過程 <InlineMath math="W" /> の実質的な「ノイズの方向」は、キャメロン＝マーティン空間 <InlineMath math="U_0 = Q^{1/2}U" /> です。その正規直交基底は <InlineMath math="g_k = \sqrt{\lambda_k}\,e_k" /> です。被積分関数は、<InlineMath math="U_0" /> から <InlineMath math="H" /> へのヒルベルト＝シュミット作用素の空間に値をとるものとします。</p>

            <ContentBox type="definition" title={<span>Definition 2.1-1 (ヒルベルト＝シュミット作用素の空間 <InlineMath math="L_2^0" />)</span>}>
                <p><InlineMath math="U_0 = Q^{1/2}U" /> から <InlineMath math="H" /> へのヒルベルト＝シュミット作用素の全体を <InlineMath math="L_2^0 = L_2(U_0, H)" /> と書き、ノルムを次で定める。</p>
                <BlockMath math="\begin{aligned} \|\Phi\|_{L_2^0}^2 &= \sum_{k=1}^\infty\|\Phi g_k\|^2 \\ &= \sum_{k=1}^\infty\lambda_k\,\|\Phi e_k\|^2 \end{aligned}" />
                <p>有界作用素 <InlineMath math="\Phi \in L(U, H)" /> は、<InlineMath math="U_0" /> に制限すると <InlineMath math="L_2^0" /> に属し、<InlineMath math="\|\Phi\|_{L_2^0}^2 = \mathrm{Tr}(\Phi Q \Phi^*)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (2 次元の計算)">
                <p><InlineMath math="U = H = \mathbb{R}^2" />、<InlineMath math="Q = \mathrm{diag}(1, \frac{1}{4})" /> とし、<InlineMath math="\Phi = A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}" /> とする。<InlineMath math="Ae_1 = (1, 0)^T" />、<InlineMath math="Ae_2 = (2, 1)^T" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned} \|A\|_{L_2^0}^2 &= 1\cdot(1^2 + 0^2) + \frac{1}{4}(2^2 + 1^2) = \frac{9}{4} \\ &= \mathrm{Tr}(AQA^T) \end{aligned}" />
                <p>恒等作用素 <InlineMath math="I" />（<InlineMath math="U = H" />）では、<InlineMath math="\|I\|_{L_2^0}^2 = \mathrm{Tr}\,Q = \frac{5}{4}" /> である。<InlineMath math="\dim U = \infty" /> で <InlineMath math="Q" /> がトレース族のとき、<InlineMath math="\|I\|_{L_2^0}^2 = \mathrm{Tr}\,Q < \infty" /> で、恒等作用素も <InlineMath math="L_2^0" /> に属する。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、積分の対象になる、最も簡単な過程を定義します。</p>

            <p className="leading-relaxed">ブラウン運動による伊藤積分は、被積分関数を区間ごとの定数で近似し、増分との積の和をとって定義しました。無限次元でも同じ構成をとりますが、各区間の定数は作用素で、増分 <InlineMath math="W(t_{j+1}) - W(t_j)" /> に作用させます。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (単純予測可能過程と確率積分)">
                <p><InlineMath math="0 = t_0 < t_1 < \cdots < t_n = T" /> に対し、次の形の過程 <InlineMath math="\Phi : [0, T] \times \Omega \to L(U, H)" /> を、<b>単純予測可能過程（elementary process）</b>という。</p>
                <BlockMath math="\Phi(t) = \sum_{j=0}^{n-1}\Phi_j\,\mathbf{1}_{(t_j, t_{j+1}]}(t)" />
                <p>ここで、<InlineMath math="\Phi_j" /> は <InlineMath math="\mathcal{F}_{t_j}" /> 可測で、有限個の値だけをとる。このとき、<InlineMath math="\Phi" /> の<b>確率積分</b>を、次で定める。</p>
                <BlockMath math="\begin{aligned} &\int_0^t\Phi(s)\, dW(s) \\ &= \sum_{j=0}^{n-1}\Phi_j\bigl(W(t_{j+1} \wedge t) - W(t_j \wedge t)\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (2 期間の積分)">
                <p>Example 2.1-1 の <InlineMath math="Q" /> について、<InlineMath math="\Phi = A\,\mathbf{1}_{(0, 1]} + I\,\mathbf{1}_{(1, 2]}" />（<InlineMath math="A, I" /> は定数行列）とする。積分は <InlineMath math="\displaystyle\int_0^2\Phi\, dW = A\,W(1) + (W(2) - W(1))" /> である。<InlineMath math="W(1)" /> と <InlineMath math="W(2) - W(1)" /> は独立で、<InlineMath math="W(1) \sim N(0, Q)" /> なので、<InlineMath math="E\|\cdot\|^2 = \mathrm{Tr}(AQA^T) + \mathrm{Tr}\,Q = \frac{9}{4} + \frac{5}{4} = \frac{7}{2}" /> である。この値は、次の命題の右辺 <InlineMath math="\displaystyle\int_0^2\|\Phi\|_{L_2^0}^2\, ds = \frac{9}{4}\cdot 1 + \frac{5}{4}\cdot 1" /> に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">単純過程の積分は、有限次元の場合と同じ性質をもちます。</p>

            <p className="leading-relaxed">次の等長性は、確率積分を単純過程から一般の過程に広げるときの出発点です。ブラウン運動の増分が独立で、分散が時間の長さに比例することが、そのまま作用素のヒルベルト＝シュミット・ノルムに置き換わります。この性質により、積分は <InlineMath math="L^2" /> のノルムを保つ線形写像になります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (単純過程の積分の等長性)">
                <p><InlineMath math="\Phi" /> を単純予測可能過程とする。このとき、<InlineMath math="\Phi" /> の積分は、<InlineMath math="t" /> について連続な、<InlineMath math="H" /> 値の二乗可積分マルチンゲールで、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &E\Bigl\|\int_0^t\Phi(s)\, dW(s)\Bigr\|^2 \\ &= E\int_0^t\|\Phi(s)\|_{L_2^0}^2\, ds \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各項 <InlineMath math="\Phi_j(W(t_{j+1} \wedge t) - W(t_j \wedge t))" /> は、<InlineMath math="t" /> の連続関数なので、積分の道は連続である。</p>
                <p>マルチンゲール性：<InlineMath math="\displaystyle \Phi_j = \displaystyle\sum_i\mathbf{1}_{A_i}B_i" />（<InlineMath math="A_i \in \mathcal{F}_{t_j}" />、<InlineMath math="B_i" /> は定数の作用素）と書ける。増分 <InlineMath math="\Delta_j W = W(t_{j+1} \wedge t) - W(t_j \wedge t)" /> は <InlineMath math="\mathcal{F}_{t_j}" /> と独立で平均 0 なので、<InlineMath math="\displaystyle E[\Phi_j\Delta_j W \mid \mathcal{F}_{t_j}] = \displaystyle\sum_i\mathbf{1}_{A_i}B_i\,E[\Delta_j W] = 0" /> である。したがって、和 <InlineMath math="\displaystyle t \mapsto \displaystyle\sum_j\Phi_j\Delta_j W" /> はマルチンゲールである。</p>
                <p>等長性：<InlineMath math="j < l" /> のとき、<InlineMath math="E\langle\Phi_j\Delta_j W, \Phi_l\Delta_l W \rangle = E\langle\Phi_l^*\Phi_j\Delta_j W, \Delta_l W \rangle = 0" /> である。<InlineMath math="\Phi_l^*\Phi_j\Delta_j W" /> は <InlineMath math="\mathcal{F}_{t_l}" /> 可測で、<InlineMath math="\Delta_l W" /> は <InlineMath math="\mathcal{F}_{t_l}" /> と独立で平均 0 だからである。したがって、交差項は 0 で、<InlineMath math="\displaystyle E\|\displaystyle\int_0^t\Phi\, dW\|^2 = \displaystyle\sum_jE\|\Phi_j\Delta_j W\|^2" /> である。</p>
                <p>各項は、<InlineMath math="\displaystyle \Delta_j W = \displaystyle\sum_k\sqrt{\lambda_k}\,\Delta_j\beta_k\,e_k" /> から、定数の <InlineMath math="B" /> について <InlineMath math="\displaystyle E\|B\,\Delta_j W\|^2 = \displaystyle\sum_k\lambda_k\|Be_k\|^2\,\Delta t_j = \|B\|_{L_2^0}^2\Delta t_j" /> である（異なる <InlineMath math="k" /> の増分は独立で平均 0）。<InlineMath math="\Phi_j" /> が値をとる集合 <InlineMath math="A_i" /> ごとに適用して、<InlineMath math="E\|\Phi_j\Delta_j W\|^2 = E\|\Phi_j\|_{L_2^0}^2\,\Delta t_j" /> を得る。和をとれば主張になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題の証明で、被積分関数のノルムが <InlineMath math="\|\cdot\|_{L_2^0}" /> で測られることが、本質的でした。この点を補足します。</p>

            <ContentBox type="remark" title="ヒルベルト＝シュミット条件の必要性">
                <p>定数の有界作用素 <InlineMath math="B \in L(U, H)" /> の積分は <InlineMath math="B\,W(t)" /> で、<InlineMath math="E\|B\,W(t)\|^2 = t\|B\|_{L_2^0}^2" /> です。この右辺は、<InlineMath math="U" /> 上の円柱ウィーナー過程（<InlineMath math="Q = I" />、<InlineMath math="U_0 = U" />）では <InlineMath math="\|B\|_{HS}^2" /> になります。<InlineMath math="B" /> がヒルベルト＝シュミット作用素でないと、右辺が無限大になり、積分は <InlineMath math="H" /> 値の確率変数になりません。例えば、<InlineMath math="U = H" /> で <InlineMath math="B = I" /> のとき、<InlineMath math="\|I\|_{HS}^2 = \dim U" /> です。</p>
                <p>つまり、円柱ウィーナー過程に対する積分は、被積分関数がヒルベルト＝シュミット作用素のときだけ意味をもちます。次の節で拡張する積分は、この条件を、すべての時刻の 2 乗可積分性として課します。確率熱方程式では、熱半群 <InlineMath math="S(t)" /> が、<InlineMath math="t > 0" /> で <InlineMath math="U = L^2" /> から <InlineMath math="L^2" /> へのヒルベルト＝シュミット作用素になることが、白色雑音による積分が意味をもつ理由になります（§2.4）。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「ヒルベルト＝シュミット条件の必要性」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L_2^0 = L_2(U_0, H)" /> のノルムは <InlineMath math="\displaystyle \|\Phi\|_{L_2^0}^2 = \displaystyle\sum_k\lambda_k\|\Phi e_k\|^2 = \mathrm{Tr}(\Phi Q\Phi^*)" /> である。</li>
                    <li>単純予測可能過程 <InlineMath math="\displaystyle \Phi = \displaystyle\sum_j\Phi_j\mathbf{1}_{(t_j, t_{j+1}]}" /> の積分は、<InlineMath math="\displaystyle\sum_j\Phi_j(W(t_{j+1}) - W(t_j))" /> で定める。</li>
                    <li>積分は、連続な <InlineMath math="H" /> 値の二乗可積分マルチンゲールで、等長性 <InlineMath math="\displaystyle E\|\int_0^t\Phi\,dW\|^2 = E\int_0^t\|\Phi\|_{L_2^0}^2\,ds" /> が成り立つ。</li>
                    <li>ヒルベルト＝シュミット条件は、円柱ウィーナー過程に対する積分で本質的になる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
