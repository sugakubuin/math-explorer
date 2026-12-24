import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExtensionAndItoIsometry() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、単純予測可能過程に対する確率積分を定義し、等長性を示しました。確率過程論の有限次元の場合と同じように、等長性を使えば、積分を、もっと広い被積分関数のクラスに拡張できます。この節では、その拡張を行い、ヒルベルト空間値の伊藤積分の基本的な性質を確かめます。</p>

            <p className="leading-relaxed">拡張に使う被積分関数のクラスは、予測可能なヒルベルト＝シュミット作用素値過程で、時間について 2 乗可積分なものです。単純過程がこのクラスで稠密であることを示せば、あとは有限次元の場合と同じ手順で積分が定まります。有限次元との違いは、ノルムが、ヒルベルト＝シュミットノルムになる点です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被積分関数のクラスと稠密性</h2>

            <ContentBox type="definition" title="Definition 2.2-1 (被積分関数のクラス)">
                <p><InlineMath math="[0, T] \times \Omega" /> の予測可能<InlineMath math="\sigma" />加法族（左連続で適合する過程が生成するもの）に関して可測な、<InlineMath math="L_2^0" /> 値の過程 <InlineMath math="\Phi" /> で、次を満たすものの全体を、<InlineMath math="\mathcal{N}_W^2(0, T; L_2^0)" /> と書く。</p>
                <BlockMath math="\|\Phi\|_T^2 = E\int_0^T\|\Phi(s)\|_{L_2^0}^2\, ds < \infty" />
                <p>これは、内積 <InlineMath math="\displaystyle E\displaystyle\int_0^T\langle\Phi, \Psi \rangle_{L_2^0}\, ds" /> に関するヒルベルト空間である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (ウィーナー過程自身を含む被積分関数)">
                <p><InlineMath math="H = \mathbb{R}" /> とし、<InlineMath math="\Phi(s)u = \langle W(s), u \rangle" />（<InlineMath math="u \in U_0" />）とおく。<InlineMath math="W" /> は連続で適合しているので、<InlineMath math="\Phi" /> は予測可能である。<InlineMath math="\Phi(s)g_k = \sqrt{\lambda_k}\,\langle W(s), e_k \rangle" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned} \|\Phi(s)\|_{L_2^0}^2 &= \sum_k\lambda_k\langle W(s), e_k \rangle^2 \\ &= \langle QW(s), W(s) \rangle \end{aligned}" />
                <p><InlineMath math="E\langle W(s), e_k \rangle^2 = \lambda_k s" /> なので、<InlineMath math="\displaystyle E\|\Phi(s)\|_{L_2^0}^2 = s\displaystyle\sum_k\lambda_k^2 = s\,\mathrm{Tr}\,Q^2" /> で、<InlineMath math="\|\Phi\|_T^2 = \dfrac{T^2}{2}\mathrm{Tr}\,Q^2 < \infty" /> である。<InlineMath math="\Phi \in \mathcal{N}_W^2(0, T; L_2^0)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">単純過程のクラスが、この空間で稠密であることを示します。</p>

            <p className="leading-relaxed">単純過程が十分に多くの過程を近似できることを示すのが、この補題です。等長性により、近似の良さが積分の近さに直接つながるので、稠密性が決定的な役割を果たします。この補題がなければ、単純過程の積分を拡張した結果が、望むクラス全体の積分になる保証がありません。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (単純過程の稠密性)">
                <p>単純予測可能過程の全体は、<InlineMath math="\mathcal{N}_W^2(0, T; L_2^0)" /> で稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。次の 4 段階の近似による（4-19 確率過程論 の Lemma 4.1-1 の証明と同じ構成である）。</p>
                <p>(1) 有界な <InlineMath math="\Phi" /> への近似：<InlineMath math="\Phi_n = \Phi\,\mathbf{1}_{\|\Phi\| \le n}" /> とおくと、優収束定理により <InlineMath math="\|\Phi - \Phi_n\|_T \to 0" /> である。</p>
                <p>(2) 連続な適合過程への近似：有界な <InlineMath math="\Phi" /> に対し、<InlineMath math="\displaystyle \Phi^{(m)}(t) = m\displaystyle\int_{(t - 1/m) \vee 0}^t\Phi(s)\, ds" /> とおくと、<InlineMath math="\Phi^{(m)}" /> は連続で適合し、ルベーグの微分定理（<InlineMath math="L^2" /> 版）により <InlineMath math="\|\Phi - \Phi^{(m)}\|_T \to 0" /> である。</p>
                <p>(3) 単純過程への近似：連続な <InlineMath math="\Phi^{(m)}" /> に対し、<InlineMath math="\displaystyle \Phi^{(m, n)}(t) = \displaystyle\sum_j\Phi^{(m)}(t_j)\mathbf{1}_{(t_j, t_{j+1}]}(t)" /> とおくと、一様連続性により、分割を細かくして <InlineMath math="\|\Phi^{(m)} - \Phi^{(m, n)}\|_T \to 0" /> である。</p>
                <p>(4) 値が有限個になるように近似する：<InlineMath math="L_2^0" /> は可分なので、<InlineMath math="\Phi_j" /> を、有限個の値をとる <InlineMath math="L(U, H)" /> 値の可測関数で近似できる。有限ランクの作用素は、<InlineMath math="L_2^0" /> で稠密であり、<InlineMath math="L(U, H)" /> に属するので、これで十分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率積分の構成と伊藤の等長性</h2>

            <p className="leading-relaxed">積分の定義の拡張は、コーシー列の議論で行います。単純過程 <InlineMath math="\Phi_n" /> が <InlineMath math="\Phi" /> に近づくなら、積分の列は <InlineMath math="L^2(\Omega; H)" /> のコーシー列になり、完備性（Theorem 1.4-1）によって極限が存在します。この極限が、近似の取り方によらないことも、等長性から分かります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (確率積分の構成と伊藤の等長性)">
                <p>単純過程の積分写像は、<InlineMath math="\mathcal{N}_W^2(0, T; L_2^0)" /> から、<InlineMath math="H" /> 値で連続な二乗可積分マルチンゲールの空間への、等長な線形写像 <InlineMath math="\displaystyle \Phi \mapsto \displaystyle\int_0^\cdot\Phi\, dW" /> に、一意に拡張される。さらに、<InlineMath math="\Phi, \Psi \in \mathcal{N}_W^2(0, T; L_2^0)" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &E\Bigl\langle\int_0^t\Phi\, dW, \int_0^t\Psi\, dW \Bigr\rangle \\ &= E\int_0^t\langle\Phi(s), \Psi(s) \rangle_{L_2^0}\, ds \end{aligned}" />
                <p>特に、次の伊藤の等長性と最大不等式が成り立つ。</p>
                <BlockMath math="\begin{aligned} E\Bigl\|\int_0^t\Phi\, dW\Bigr\|^2 &= E\int_0^t\|\Phi\|_{L_2^0}^2\, ds, \\ E\sup_{t \le T}\Bigl\|\int_0^t\Phi\, dW\Bigr\|^2 &\le 4\,E\int_0^T\|\Phi\|_{L_2^0}^2\, ds \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi" /> に収束する単純過程の列 <InlineMath math="\Phi_n" />（Lemma 2.2-1）をとり、<InlineMath math="\displaystyle M_n(t) = \displaystyle\int_0^t\Phi_n\, dW" /> とおく。<InlineMath math="M_n - M_m" /> は、<InlineMath math="\Phi_n - \Phi_m" /> の積分で、Proposition 1.4-4（ドゥーブの不等式）と Proposition 2.1-1 により、次を得る。</p>
                <BlockMath math="\begin{aligned} &E\sup_{t \le T}\|M_n(t) - M_m(t)\|^2 \\ &\le 4\,E\|M_n(T) - M_m(T)\|^2 = 4\|\Phi_n - \Phi_m\|_T^2 \to 0 \end{aligned}" />
                <p>したがって、<InlineMath math="(M_n)" /> は、<InlineMath math="L^2(\Omega; C([0, T]; H))" /> のコーシー列で、連続な極限 <InlineMath math="M" /> をもつ。<InlineMath math="M" /> は、マルチンゲール性（<InlineMath math="L^2" /> 極限で保たれる）と連続性をもち、近似列の取り方によらない（2 つの列の差に同じ評価を適用すればよい）。</p>
                <p>等長性は、極限で保たれる。2 つ目の等式は、1 つ目から、分極恒等式により従う。最大不等式は、Proposition 1.4-4 と等長性による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積分の値を、成分ごとに表す公式が、計算のうえで有用です。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (成分表示)">
                <p><InlineMath math="\Phi \in \mathcal{N}_W^2(0, T; L_2^0)" />、<InlineMath math="h \in H" /> について、次が成り立つ。ただし、<InlineMath math="g_k = \sqrt{\lambda_k}\,e_k" /> である。</p>
                <BlockMath math="\Bigl\langle\int_0^t\Phi\, dW, h \Bigr\rangle = \sum_{k=1}^\infty\int_0^t\langle\Phi(s)g_k, h \rangle\, d\beta_k(s)" />
                <p>ここで、右辺は、実数値の伊藤積分の <InlineMath math="L^2" /> 収束級数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単純過程では、<InlineMath math="\displaystyle \Phi_j(W(t_{j+1}) - W(t_j)) = \displaystyle\sum_k\Phi_jg_k(\beta_k(t_{j+1}) - \beta_k(t_j))" /> から、両辺が一致する。右辺の級数は、各項が直交し、<InlineMath math="\displaystyle E\Bigl|\displaystyle\sum_{k > m}\int_0^t\langle\Phi g_k, h \rangle\, d\beta_k\Bigr|^2 = E\displaystyle\int_0^t\sum_{k > m}\langle\Phi g_k, h \rangle^2\, ds \le \|h\|^2E\int_0^t\sum_{k > m}\|\Phi g_k\|^2\, ds \to 0" /> で収束する。両辺は、<InlineMath math="\Phi" /> について <InlineMath math="L^2" /> 連続なので、稠密性により、一般の <InlineMath math="\Phi" /> でも一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な積分を、1 つ計算して、等長性を確かめます。</p>

            <ContentBox type="example" title="Example 2.2-2 (ウィーナー過程自身での積分)">
                <p>Example 2.2-1 の <InlineMath math="\Phi(s)u = \langle W(s), u \rangle" /> について、Proposition 2.2-1 により、次を得る。</p>
                <BlockMath math="\begin{aligned} \int_0^T\Phi\, dW &= \sum_k\sqrt{\lambda_k}\int_0^T\langle W(s), e_k \rangle\, d\beta_k(s) \\ &= \sum_k\lambda_k\int_0^T\beta_k\, d\beta_k \\ &= \frac{1}{2}\sum_k\lambda_k\bigl(\beta_k(T)^2 - T\bigr) \end{aligned}" />
                <p>これは <InlineMath math="\dfrac{1}{2}\bigl(\|W(T)\|^2 - T\,\mathrm{Tr}\,Q\bigr)" /> に等しい。2 乗平均は、<InlineMath math="\operatorname{Var}\|W(T)\|^2 = 2T^2\,\mathrm{Tr}\,Q^2" /> から <InlineMath math="\dfrac{T^2}{2}\mathrm{Tr}\,Q^2" /> となり、Example 2.2-1 の <InlineMath math="\|\Phi\|_T^2" /> と一致する。例えば <InlineMath math="Q = \mathrm{diag}(1, \frac{1}{4})" />、<InlineMath math="T = 1" /> なら、どちらも <InlineMath math="\dfrac{1}{2}\left(1 + \dfrac{1}{16}\right) = 0.53125" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、有限次元の伊藤積分との関係と、円柱ウィーナー過程の場合の扱いを、補足します。</p>

            <ContentBox type="remark" title="有限次元との対比と円柱ウィーナー過程">
                <p><InlineMath math="U = H = \mathbb{R}" />、<InlineMath math="Q = 1" /> のとき、<InlineMath math="L_2^0 = \mathbb{R}" /> で、ノルムは絶対値、積分は通常の伊藤積分になります。ヒルベルト空間の場合の新しい点は、被積分関数が作用素で、その大きさがヒルベルト＝シュミットノルム、つまり、すべてのノイズの方向 <InlineMath math="g_k" /> での大きさの 2 乗和で測られることです。有限次元でも、<InlineMath math="m" /> 次元ブラウン運動に対する積分の二次変動は <InlineMath math="\displaystyle\sum_k\int\Phi_k^2\, ds" /> でした。この和が、無限個になっただけです。</p>
                <p><InlineMath math="W" /> が円柱ウィーナー過程（<InlineMath math="Q = I" /> にあたり、<InlineMath math="U_0 = U" />）のときも、同じ構成が通用します。被積分関数は、<InlineMath math="U" /> から <InlineMath math="H" /> へのヒルベルト＝シュミット作用素の値をとる、予測可能な過程で、<InlineMath math="\displaystyle E\int_0^T\|\Phi\|_{HS}^2\, ds < \infty" /> を満たすものです。積分は、<InlineMath math="\displaystyle\sum_k\int\Phi e_k\, d\beta_k" /> で、<InlineMath math="H" /> 内で収束します。熱方程式の白色雑音による解は、この枠組みで定義されます（§2.4、第 4 章）。</p>
            </ContentBox>

            <p className="leading-relaxed">「有限次元との対比と円柱ウィーナー過程」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>被積分関数のクラスは <InlineMath math="\mathcal{N}_W^2(0, T; L_2^0)" />（予測可能な <InlineMath math="L_2^0" /> 値過程で、<InlineMath math="\displaystyle E\int_0^T\|\Phi\|_{L_2^0}^2\,ds < \infty" />）で、単純過程が稠密である。</li>
                    <li>確率積分 <InlineMath math="\displaystyle \int_0^t\Phi\,dW" /> は、連続な <InlineMath math="H" /> 値の二乗可積分マルチンゲールで、伊藤の等長性 <InlineMath math="\displaystyle E\|\int_0^t\Phi\,dW\|^2 = E\int_0^t\|\Phi\|_{L_2^0}^2\,ds" /> とドゥーブの評価 <InlineMath math="E\sup\|\int\Phi\,dW\|^2 \le 4E\int\|\Phi\|^2\,ds" /> を満たす。</li>
                    <li>成分表示は <InlineMath math="\displaystyle \langle\int\Phi\,dW, h\rangle = \sum_k\int\langle\Phi g_k, h\rangle\,d\beta_k" /> である。</li>
                    <li><InlineMath math="\displaystyle \int_0^T\langle W, dW\rangle = \frac{1}{2}(\|W(T)\|^2 - T\,\mathrm{Tr}\,Q)" /> で、2 乗平均は <InlineMath math="\frac{T^2}{2}\mathrm{Tr}\,Q^2" /> である。</li>
                    <li>円柱ウィーナー過程の場合は、ヒルベルト＝シュミット作用素を被積分関数とすれば、同じ構成が通用する。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
