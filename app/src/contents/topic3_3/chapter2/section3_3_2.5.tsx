import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_5_1 } from '../figures/Figures';

export default function EgorovsTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                各点収束は一様収束よりずっと弱い収束です。しかし有限測度空間では、測度の小さい集合を除けば、概収束する列は一様収束します。これがエゴロフの定理です。「ほとんど一様収束」という性質は、ルジンの定理（§2.6）や積分論で、各点収束を扱いやすい一様収束に置き換えるときに使われます。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とし、<InlineMath math="f_n, f" /> は実数値可測関数とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エゴロフの定理</h2>

            <p className="leading-relaxed">
                一様収束を妨げるのは、収束が極端に遅い点の集まりです。その集まりの測度をいくらでも小さくできることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (エゴロフの定理)">
                <p><InlineMath math="\mu(X) < \infty" /> とし、<InlineMath math="f_n \to f" /> a.e. とする。このとき任意の <InlineMath math="\delta > 0" /> について、<InlineMath math="\mu(E) < \delta" /> を満たす <InlineMath math="E \in \mathcal{A}" /> で、<InlineMath math="X \setminus E" /> 上で <InlineMath math="f_n" /> が <InlineMath math="f" /> に一様収束するものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零集合 <InlineMath math="N" /> で、<InlineMath math="x \notin N" /> ならば <InlineMath math="f_n(x) \to f(x)" /> となるものをとる。正の整数 <InlineMath math="n, k" /> について</p>
                <BlockMath math="E_{n,k} = \bigcup_{m \ge n} \Bigl\{|f_m - f| \ge \frac{1}{k}\Bigr\}" />
                <p>とおく。<InlineMath math="k" /> を固定すると、<InlineMath math="E_{n,k}" /> は <InlineMath math="n" /> について減少し、Theorem 2.4-1 の証明と同じ理由で <InlineMath math="\displaystyle \bigcap_n E_{n,k} \subset N" /> である。<InlineMath math="\mu(X) < \infty" /> なので、測度の上からの連続性（Theorem 1.2-1 (2)）より <InlineMath math="\displaystyle \lim_n \mu(E_{n,k}) = 0" /> である。そこで各 <InlineMath math="k" /> について</p>
                <BlockMath math="\mu(E_{n_k, k}) < \frac{\delta}{2^k}" />
                <p>となる <InlineMath math="n_k" /> を選び、<InlineMath math="\displaystyle E = \bigcup_k E_{n_k, k}" /> とおく。劣加法性より <InlineMath math="\displaystyle \mu(E) < \sum_k \delta / 2^k = \delta" /> である。</p>
                <p><InlineMath math="x \in X \setminus E" /> ならば、すべての <InlineMath math="k" /> について <InlineMath math="x \notin E_{n_k, k}" /> なので、</p>
                <BlockMath math="m \ge n_k \implies |f_m(x) - f(x)| < \frac{1}{k}" />
                <p>である。<InlineMath math="n_k" /> は <InlineMath math="x" /> によらないので、<InlineMath math="\displaystyle \sup_{x \in X \setminus E} |f_m(x) - f(x)| \le 1/k" />（<InlineMath math="m \ge n_k" />）であり、<InlineMath math="X \setminus E" /> 上で一様収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.4-1 のべき関数で、除く集合を具体的に作ってみます。
            </p>

            <ContentBox type="example" title="Example 2.5-1 (べき関数の場合)">
                <p><InlineMath math="([0, 1], \mathcal{L}, \lambda)" /> 上で <InlineMath math="f_n(x) = x^n" /> は <InlineMath math="0" /> に概収束する。<InlineMath math="0 < \delta < 1" /> について <InlineMath math="E = [1 - \delta/2, 1]" /> とおくと <InlineMath math="\lambda(E) = \delta/2 < \delta" /> であり、</p>
                <BlockMath math="\sup_{0 \le x < 1 - \delta/2} x^n \le \Bigl(1 - \frac{\delta}{2}\Bigr)^n \to 0" />
                <p>なので、<InlineMath math="[0, 1] \setminus E" /> 上で <InlineMath math="f_n \to 0" /> は一様収束である。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<>エゴロフの定理の例。<InlineMath math="f_n(x)=x^n" /> は、<InlineMath math="E=[1-\delta/2,1]" /> の外で一様に <InlineMath math="0" /> に収束する（図は <InlineMath math="\delta=0.4" />）。</>}>
                <Fig2_5_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、除外集合が必要な理由を調べます。</p>

            <ContentBox type="example" title="Example 2.5-2 (除外集合が必要な理由)">
                <p>同じ <InlineMath math="f_n(x) = x^n" /> について、<InlineMath math="[0, 1)" /> 全体では</p>
                <BlockMath math="\sup_{0 \le x < 1} x^n = 1" />
                <p>がすべての <InlineMath math="n" /> で成り立つので、一様収束しない。<InlineMath math="x" /> が <InlineMath math="1" /> に近いほど収束が遅く、<InlineMath math="1" /> の近くの小さな集合を除くことが必要である。除く集合の測度はいくらでも小さくできるが、<InlineMath math="0" /> にはできない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">仮定の必要性と応用</h2>

            <p className="leading-relaxed">
                エゴロフの定理でも、有限測度の仮定は本質的です。Example 2.4-4 の列を再び考えます。
            </p>

            <ContentBox type="example" title="Example 2.5-3 (有限測度の仮定が必要な例)">
                <p><InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> 上で <InlineMath math="f_n = \mathbf{1}_{[n, n + 1]}" /> は各点で <InlineMath math="0" /> に収束する。<InlineMath math="E" /> を <InlineMath math="\lambda(E) < \infty" /> の可測集合とし、<InlineMath math="\mathbb{R} \setminus E" /> 上で一様収束すると仮定する。<InlineMath math="f_n" /> の値は <InlineMath math="0" /> か <InlineMath math="1" /> なので、ある <InlineMath math="n_0" /> 以降 <InlineMath math="\mathbb{R} \setminus E" /> 上で <InlineMath math="f_n = 0" />、すなわち <InlineMath math="[n, n + 1] \subset E" />（<InlineMath math="n \ge n_0" />）である。すると</p>
                <BlockMath math="\lambda(E) \ge \lambda\Bigl(\bigcup_{n \ge n_0} [n, n + 1]\Bigr) = \infty" />
                <p>となり矛盾する。よって有限測度のどんな集合を除いても、一様収束にはならない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                エゴロフの定理の結論、すなわち「任意の <InlineMath math="\delta" /> について測度 <InlineMath math="\delta" /> 未満の集合の外で一様収束する」ことを<b>概一様収束（almost uniform convergence）</b>といいます。概一様収束は、有限性の仮定なしに測度収束を導きます。
            </p>

            <ContentBox type="corollary" title="Corollary 2.5-1 (概一様収束からの測度収束)">
                <p>任意の <InlineMath math="\delta > 0" /> について、<InlineMath math="\mu(E) < \delta" /> を満たす <InlineMath math="E \in \mathcal{A}" /> があって <InlineMath math="X \setminus E" /> 上で <InlineMath math="f_n \to f" /> が一様収束するならば、<InlineMath math="f_n" /> は <InlineMath math="f" /> に測度収束する。特に、Theorem 2.5-1 と合わせて Theorem 2.4-1 の別証明が得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" />、<InlineMath math="\delta > 0" /> とし、仮定の <InlineMath math="E" /> をとる。一様収束より、ある <InlineMath math="n_0" /> があって、<InlineMath math="n \ge n_0" /> ならば <InlineMath math="X \setminus E" /> 上で <InlineMath math="|f_n - f| < \varepsilon" /> である。よって <InlineMath math="n \ge n_0" /> のとき <InlineMath math="\{|f_n - f| \ge \varepsilon\} \subset E" /> であり、</p>
                <BlockMath math="\mu(\{|f_n - f| \ge \varepsilon\}) \le \mu(E) < \delta" />
                <p>である。<InlineMath math="\delta" /> は任意なので <InlineMath math="\mu(\{|f_n - f| \ge \varepsilon\}) \to 0" /> である。</p>
                <p>有限測度空間で <InlineMath math="f_n \to f" /> a.e. ならば、Theorem 2.5-1 より仮定が満たされるので、測度収束する。これは Theorem 2.4-1 の主張である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                振動する項と、端点の近くで収束が遅い項を組み合わせた例で、一様収束する範囲を評価してみます。
            </p>

            <ContentBox type="example" title="Example 2.5-4 (応用)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="f_n(x) = \sin(nx)/n + x^n" /> とする。<InlineMath math="|\sin(nx)/n| \le 1/n" /> なので、<InlineMath math="0 \le x < 1" /> では <InlineMath math="f_n(x) \to 0" /> である。<InlineMath math="x = 1" /> では <InlineMath math="f_n(1) = \sin n / n + 1 \to 1" /> なので、<InlineMath math="f_n \to 0" /> a.e. である。<InlineMath math="0 < \delta < 1" /> について、<InlineMath math="[0, 1 - \delta]" /> 上では</p>
                <BlockMath math="|f_n(x)| \le \frac{1}{n} + (1 - \delta)^n \to 0" />
                <p>なので一様収束する。除いた集合 <InlineMath math="(1 - \delta, 1]" /> の測度は <InlineMath math="\delta" /> であり、<InlineMath math="\delta" /> はいくらでも小さくとれるので、エゴロフの定理の結論が具体的に確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                エゴロフの定理は、測度論のある種の「経験則」の1つとして知られています。
            </p>

            <ContentBox type="remark" title="リトルウッドの3原理">
                <p>リトルウッドは、実解析の直観を次の3原理にまとめました。</p>
                <p>(1) 可測集合は、ほぼ区間の有限和である（Theorem 1.4-2 の正則性から導かれる）。</p>
                <p>(2) 可測関数は、ほぼ連続である（ルジンの定理、§2.6）。</p>
                <p>(3) 収束する可測関数列は、ほぼ一様収束する（エゴロフの定理）。</p>
                <p>「ほぼ」はいずれも「測度の小さい集合を除けば」という意味です。この3原理を意識すると、測度論の多くの証明は「まず区間・連続関数・一様収束で示し、誤差が小さいことを確かめる」という流れで理解できます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「エゴロフの定理」を学びました。大切な点を次に整理します。続く §2.6 では「ルジンの定理」に進みます。
            </p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限測度空間で概収束する列は、測度がいくらでも小さい集合を除けば一様収束する（エゴロフの定理）。</li>
                    <li>除外集合は一般には必要であり、有限測度の仮定も外せない。</li>
                    <li>概一様収束は、測度の有限性なしに測度収束を導く。</li>
                    <li>エゴロフの定理は、リトルウッドの3原理の3番目「収束列はほぼ一様収束」にあたる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
