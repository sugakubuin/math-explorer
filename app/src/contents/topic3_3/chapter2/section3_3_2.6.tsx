import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_6_1 } from '../figures/Figures';

export default function LusinsTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                可測関数は、ディリクレ関数のように至るところ不連続なこともあります。それでも、測度の小さい集合を除けば連続関数として振る舞う、というのがルジンの定理です。この節では、正則性（Theorem 1.4-2）、単関数近似（Corollary 2.3-1）、エゴロフの定理（Theorem 2.5-1）を組み合わせてこの定理を証明し、さらに連続関数による近似を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ルジンの定理</h2>

            <p className="leading-relaxed">
                関数を閉集合 <InlineMath math="F" /> に制限して連続になる、という形で「ほぼ連続」を定式化します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.6-1 (ルジンの定理)">
                <p><InlineMath math="E \subset \mathbb{R}" /> をルベーグ可測集合で <InlineMath math="\lambda(E) < \infty" /> とし、<InlineMath math="f: E \to \mathbb{R}" /> をルベーグ可測関数とする。このとき任意の <InlineMath math="\delta > 0" /> について、閉集合 <InlineMath math="F \subset E" /> で</p>
                <BlockMath math="\lambda(E \setminus F) < \delta" />
                <p>を満たし、<InlineMath math="f" /> の <InlineMath math="F" /> への制限 <InlineMath math="f|_F" /> が連続となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（単関数の場合）</b>：<InlineMath math="\displaystyle s = \sum_{i=1}^m a_i \mathbf{1}_{A_i}" /> を <InlineMath math="E" /> 上の単関数の標準形とする（<InlineMath math="A_i" /> は <InlineMath math="E" /> の互いに素な可測集合への分割）。正則性（Theorem 1.4-2）より、閉集合 <InlineMath math="F_i \subset A_i" /> で <InlineMath math="\lambda(A_i \setminus F_i) < \delta / m" /> となるものがある。<InlineMath math="F = F_1 \cup \dots \cup F_m" /> は閉集合で、</p>
                <BlockMath math="\lambda(E \setminus F) = \sum_{i=1}^m \lambda(A_i \setminus F_i) < \delta" />
                <p>である。<InlineMath math="F_i" /> は互いに素な閉集合なので、<InlineMath math="\displaystyle F \setminus F_i = \bigcup_{j \ne i} F_j" /> は閉集合であり、<InlineMath math="F_i" /> は <InlineMath math="F" /> の中で開集合でもある。<InlineMath math="s" /> は各 <InlineMath math="F_i" /> 上で定数なので、<InlineMath math="s|_F" /> は各点の近傍で定数であり、連続である。</p>
                <p><b>Step 2（一般の場合）</b>：Corollary 2.3-1 より、<InlineMath math="E" /> 上の単関数の列 <InlineMath math="s_n" /> で各点で <InlineMath math="s_n \to f" /> となるものがある。Step 1 より、閉集合 <InlineMath math="F_n \subset E" /> で <InlineMath math="\lambda(E \setminus F_n) < \delta / 2^{n+1}" />、<InlineMath math="s_n|_{F_n}" /> が連続となるものがとれる。</p>
                <p><InlineMath math="\lambda(E) < \infty" /> なので、エゴロフの定理（Theorem 2.5-1）より、可測集合 <InlineMath math="E_0 \subset E" /> で <InlineMath math="\lambda(E_0) < \delta/4" />、<InlineMath math="E \setminus E_0" /> 上で <InlineMath math="s_n \to f" /> が一様収束するものがある。さらに正則性より、閉集合 <InlineMath math="F_0 \subset E \setminus E_0" /> で <InlineMath math="\lambda((E \setminus E_0) \setminus F_0) < \delta/4" /> となるものがある。</p>
                <p><InlineMath math="\displaystyle F = F_0 \cap \bigcap_{n \ge 1} F_n" /> とおくと、<InlineMath math="F" /> は閉集合で <InlineMath math="F \subset E" /> であり、</p>
                <BlockMath math="\begin{aligned} \lambda(E \setminus F) &\le \lambda(E \setminus F_0) + \sum_{n \ge 1} \lambda(E \setminus F_n) \\ &< \Bigl(\frac{\delta}{4} + \frac{\delta}{4}\Bigr) + \frac{\delta}{2} = \delta \end{aligned}" />
                <p>である。ここで <InlineMath math="E \setminus F_0 = E_0 \cup ((E \setminus E_0) \setminus F_0)" /> を使った。<InlineMath math="F \subset F_n" /> なので各 <InlineMath math="s_n|_F" /> は連続であり、<InlineMath math="F \subset E \setminus E_0" /> なので <InlineMath math="F" /> 上で <InlineMath math="s_n \to f" /> は一様収束である。連続関数の一様極限は連続なので、<InlineMath math="f|_F" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                至るところ不連続なディリクレ関数でも、ルジンの定理の結論は成り立ちます。
            </p>

            <ContentBox type="example" title="Example 2.6-1 (ディリクレ関数の連続化)">
                <p><InlineMath math="E = [0, 1]" /> 上で <InlineMath math="f = \mathbf{1}_{\mathbb{Q}}" /> を考える。<InlineMath math="\mathbb{Q} \cap [0, 1] = \{q_1, q_2, \dots\}" /> と並べ、</p>
                <BlockMath math="U = \bigcup_{k=1}^\infty \Bigl(q_k - \frac{\delta}{2^{k+2}},\ q_k + \frac{\delta}{2^{k+2}}\Bigr)" />
                <p>とおくと、<InlineMath math="U" /> は開集合で <InlineMath math="\displaystyle \lambda(U) \le \sum_k \delta / 2^{k+1} = \delta/2 < \delta" /> である。<InlineMath math="F = [0, 1] \setminus U" /> は閉集合で、<InlineMath math="\lambda([0, 1] \setminus F) \le \lambda(U) < \delta" /> である。<InlineMath math="F" /> は有理数を含まないので <InlineMath math="F" /> 上で <InlineMath math="f = 0" /> であり、<InlineMath math="f|_F" /> は連続である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-2 (制限の連続性と連続性の違い)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1/2]}" /> を <InlineMath math="[0, 1]" /> 上で考える。<InlineMath math="f" /> は <InlineMath math="x = 1/2" /> で不連続である（右から近づくと値は <InlineMath math="0" />）。<InlineMath math="0 < \delta < 1/2" /> について <InlineMath math="F = [0, 1/2] \cup [1/2 + \delta, 1]" /> とおくと、<InlineMath math="F" /> は距離 <InlineMath math="\delta" /> 離れた2つの閉区間の和であり、<InlineMath math="f|_F" /> は左の区間で <InlineMath math="1" />、右の区間で <InlineMath math="0" /> の定数なので連続である。<InlineMath math="1/2 \in F" /> だが、<InlineMath math="F" /> の中では <InlineMath math="1/2" /> の右側の近くに点がないので、跳びが見えなくなる。「制限が連続」と「元の関数が <InlineMath math="F" /> の各点で連続」とは別のことである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続関数への拡張</h2>

            <p className="leading-relaxed">
                閉集合上の連続関数は、ティーツェの拡張定理（位相空間論）により <InlineMath math="\mathbb{R}" /> 全体の連続関数に拡張できます。これを使うと、可測関数を「測度の小さい集合を除いて一致する連続関数」で置き換えられます。
            </p>

            <ContentBox type="corollary" title="Corollary 2.6-1 (連続関数による近似)">
                <p>Theorem 2.6-1 と同じ仮定のもとで、任意の <InlineMath math="\delta > 0" /> について、<InlineMath math="\mathbb{R}" /> 上の連続関数 <InlineMath math="g" /> で</p>
                <BlockMath math="\lambda(\{x \in E \mid f(x) \neq g(x)\}) < \delta" />
                <p>を満たすものが存在する。さらに <InlineMath math="E" /> 上で <InlineMath math="|f| \le M" /> ならば、<InlineMath math="\mathbb{R}" /> 上で <InlineMath math="|g| \le M" /> ととれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.6-1 の閉集合 <InlineMath math="F" /> をとる。<InlineMath math="\mathbb{R}" /> は距離空間なので正規空間であり、ティーツェの拡張定理（位相空間論）より、連続関数 <InlineMath math="f|_F" /> は <InlineMath math="\mathbb{R}" /> 上の連続関数 <InlineMath math="g_0" /> に拡張できる。<InlineMath math="g = g_0" /> とおけば、<InlineMath math="\{x \in E \mid f(x) \neq g(x)\} \subset E \setminus F" /> なので、その測度は <InlineMath math="\delta" /> 未満である。</p>
                <p><InlineMath math="|f| \le M" /> のときは</p>
                <BlockMath math="g = \max\{-M, \min\{g_0, M\}\}" />
                <p>とおく。<InlineMath math="g" /> は連続関数の合成なので連続であり、<InlineMath math="|g| \le M" /> である。<InlineMath math="F" /> 上では <InlineMath math="|g_0| = |f| \le M" /> なので <InlineMath math="g = g_0 = f" /> であり、上と同じ評価が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                階段関数の跳びを、狭い区間で一次関数につないで連続化してみます。
            </p>

            <ContentBox type="example" title="Example 2.6-3 (階段関数の連続化)">
                <p><InlineMath math="E = [0, 1]" />、<InlineMath math="f = \mathbf{1}_{[0, 1/2]}" />、<InlineMath math="0 < \delta < 1" /> とする。</p>
                <BlockMath math="g(x) = \begin{cases} 1 & (x \le 1/2) \\ 1 - \dfrac{2}{\delta}\Bigl(x - \dfrac{1}{2}\Bigr) & (1/2 < x < 1/2 + \delta/2) \\ 0 & (x \ge 1/2 + \delta/2) \end{cases}" />
                <p>とおくと、<InlineMath math="g" /> は <InlineMath math="x = 1/2" /> と <InlineMath math="x = 1/2 + \delta/2" /> で値がつながるので連続であり、<InlineMath math="0 \le g \le 1" /> である。<InlineMath math="f" /> と <InlineMath math="g" /> が異なるのは開区間 <InlineMath math="(1/2, 1/2 + \delta/2)" /> の上だけなので、</p>
                <BlockMath math="\lambda(\{f \neq g\}) = \frac{\delta}{2} < \delta" />
                <p>である。</p>
            </ContentBox>

            <Figure label="Figure 2.6-1" caption={<>階段関数の連続化。<InlineMath math="\mathbf{1}_{[0,1/2]}" /> と連続関数 <InlineMath math="g" /> は、区間 <InlineMath math="(1/2,1/2+\delta/2)" /> の上だけで異なる（図は <InlineMath math="\delta=0.4" />）。</>}>
                <Fig2_6_1 />
            </Figure>

            <p className="leading-relaxed">
                ルジンの定理の「ほぼ連続」は、直観と食い違う面もあります。
            </p>

            <ContentBox type="remark" title="「可測関数はほぼ連続」という直感とその限界">
                <p>ルジンの定理はリトルウッドの第2原理（§2.5 備考）にあたり、可測関数は「測度の小さい集合を除けば連続」です。しかしこれは、<InlineMath math="f" /> がほとんどすべての点で連続であるという意味ではありません。ディリクレ関数 <InlineMath math="\mathbf{1}_{\mathbb{Q}}" /> はすべての点で不連続ですが、Example 2.6-1 のように閉集合 <InlineMath math="F" /> への制限は連続です。また、<InlineMath math="\mathbf{1}_{[0, 1/2]}" /> は a.e. で等しい連続関数をもちません。ルジンの定理が保証するのは「制限の連続性」であり、これは跳びや振動を、測度の小さい集合へ追い出すことで得られるものです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ルジンの定理」について見てきました。最後に、要点をまとめておきます。次の第3章では「ルベーグ積分」を学びます。
            </p>

            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>測度有限なルベーグ可測集合上の可測関数は、測度がいくらでも小さい集合を除いた閉集合上で連続になる（ルジンの定理）。</li>
                    <li>証明は、単関数の場合を正則性で示し、一般の場合は単関数近似とエゴロフの定理で一様極限をとる。</li>
                    <li>ティーツェの拡張定理と組み合わせると、可測関数は測度の小さい集合を除いて連続関数と一致する。有界性も保てる。</li>
                    <li>「制限が連続」は「元の関数がその点で連続」とは異なる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
