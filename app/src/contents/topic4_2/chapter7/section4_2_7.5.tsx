import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function JensenFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">整関数の零点が多ければ、関数は大きく増大しなければなりません。この関係を正確に表すのがイェンセンの公式です。本節では公式を示し、増大度から零点の個数を評価します。</p>

            <p className="leading-relaxed">等式を1つ示し、そこから不等式を取り出すのが流れです。まず零点が有限個の場合の計算が基礎になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">整関数の零点の個数と増大の速さは、無関係ではありません。零点が多ければ、その間で関数は大きな値をとる必要があります。この直感を、円周上の平均を使って等式にします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">イェンセンの公式</h2>

            <ContentBox type="theorem" title="Theorem 7.5-1 (イェンセンの公式)">
                <p><InlineMath math="f" /> が <InlineMath math="|z| \le R" /> の近傍で正則で <InlineMath math="f(0) \ne 0" /> とし、<InlineMath math="|z| < R" /> の零点を重複を込めて <InlineMath math="a_1, \ldots, a_n" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \log|f(0)| &= -\sum_{k=1}^n\log\frac{R}{|a_k|} \\ &\quad + \frac{1}{2\pi}\int_0^{2\pi}\log|f(Re^{i\theta})|\,d\theta \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R = 1" /> としてよい。円周上の零点を <InlineMath math="\zeta_j" /> とする。</p>
                <BlockMath math="g(z) = f(z)\prod_{k}\frac{1 - \overline{a_k}z}{z - a_k}\prod_j\frac{1}{1 - z/\zeta_j}" />
                <p>は閉円板の近傍で零点のない正則関数なので、<InlineMath math="\log|g|" /> は調和で <InlineMath math="\log|g(0)|" /> は円周上の平均に等しい。<InlineMath math="\displaystyle |g(0)| = |f(0)|/\prod|a_k|" /> である。円周上でブラシュケ因子の絶対値は <InlineMath math="1" /> だから、<InlineMath math="\displaystyle \log|g| = \log|f| - \sum_j\log|1 - e^{i\theta}/\zeta_j|" /> となる。最後の項の平均は <InlineMath math="0" /> である。実際 <InlineMath math="\displaystyle \int_0^{2\pi}\log|1 - e^{i\theta}|\,d\theta" /> は、<InlineMath math="\log|1 - re^{i\theta}|" /> の平均 <InlineMath math="0" /> の <InlineMath math="r \to 1" /> の極限で <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで <InlineMath math="(z - a)/(1 - \overline{a}z)" /> の形の因子を<b>ブラシュケ因子（Blaschke factor）</b>といいます。零点が円周に近いほど、和への寄与は小さくなります。</p>

            <ContentBox type="example" title="Example 7.5-1 (多項式での確認)">
                <p><InlineMath math="f(z) = z - a" />（<InlineMath math="0 < |a| < R" />）では、右辺は <InlineMath math="-\log(R/|a|) + \log R = \log|a|" /> となる。円周上の <InlineMath math="\log|Re^{i\theta} - a|" /> の平均が <InlineMath math="\log R" /> であることを使った。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">公式は、零点の位置と円周上の値を結び付けています。零点の個数の関数を使うと、この関係がさらに扱いやすくなります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">零点の個数</h2>
            <p className="leading-relaxed">和の項は、零点の個数を数える関数の積分で書けます。</p>

            <ContentBox type="definition" title="Definition 7.5-1 (個数関数)">
                <p><InlineMath math="|z| \le t" /> にある <InlineMath math="f" /> の零点の個数（重複を込める）を <InlineMath math="n(t)" /> とし、<b>零点の個数関数</b>という。<InlineMath math="f(0) \ne 0" /> のとき</p>
                <BlockMath math="N(R) = \int_0^R\frac{n(t)}{t}\,dt" />
                <p>を<b>積分個数関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-2 (正弦型)">
                <p><InlineMath math="f(z) = \cos\pi z" /> の零点は <InlineMath math="\pm 1/2, \pm 3/2, \ldots" /> で、<InlineMath math="n(t)" /> はおよそ <InlineMath math="2t" />、<InlineMath math="N(R)" /> はおよそ <InlineMath math="2R" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\displaystyle \int_{|a|}^R dt/t = \log(R/|a|)" /> なので、<InlineMath math="\displaystyle N(R) = \sum\log(R/|a_k|)" /> です。したがってイェンセンの公式は次のようになります。</p>

            <ContentBox type="corollary" title="Corollary 7.5-1 (個数と最大値)">
                <p><InlineMath math="\displaystyle M(R) = \max_{|z| = R}|f(z)|" /> とすると次が成り立つ。</p>
                <BlockMath math="N(R) \le \log M(R) - \log|f(0)|" />
                <p>また</p>
                <BlockMath math="n(r)\log 2 \le \log M(2r) - \log|f(0)|" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1式は Theorem 7.5-1 の積分を <InlineMath math="\log M(R)" /> で上から抑える。第2式は <InlineMath math="\displaystyle N(2r) \ge \int_r^{2r}n(t)/t\,dt \ge n(r)\log 2" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">個数と最大値の関係がわかったので、増大の速さそのものを1つの数で表し、零点の分布との関係を述べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">位数と零点の分布</h2>
            <p className="leading-relaxed">整関数の増大の速さを数値化します。</p>

            <ContentBox type="definition" title="Definition 7.5-2 (整関数の位数)">
                <p>定数でない整関数 <InlineMath math="f" /> の<b>位数（order）</b>を</p>
                <BlockMath math="\rho = \limsup_{r\to\infty}\frac{\log\log M(r)}{\log r}" />
                <p>と定める（定数関数の位数は <InlineMath math="0" /> とする）。<InlineMath math="\rho < \infty" /> のとき有限位数という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-3 (位数の計算)">
                <p>多項式の位数は <InlineMath math="0" />、<InlineMath math="e^{z}" /> と <InlineMath math="\sin z" /> の位数は <InlineMath math="1" />、<InlineMath math="e^{z^k}" /> の位数は <InlineMath math="k" />、<InlineMath math="e^{e^z}" /> の位数は無限大である。</p>
            </ContentBox>
            <p className="leading-relaxed">位数が小さければ、零点はまばらでなければなりません。</p>

            <ContentBox type="theorem" title="Theorem 7.5-2 (零点の収束指数)">
                <p><InlineMath math="f" /> の位数を <InlineMath math="\rho < \infty" />、原点以外の零点を <InlineMath math="a_n" /> とする。すべての <InlineMath math="s > \rho" /> で次が成り立つ。</p>
                <BlockMath math="\sum_n \frac{1}{|a_n|^s} < \infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>原点の零点は <InlineMath math="z^m" /> で割って除けるので <InlineMath math="f(0) \ne 0" /> とする（位数は変わらない）。<InlineMath math="\rho < s' < s" /> をとると、大きな <InlineMath math="r" /> で <InlineMath math="\log M(r) \le r^{s'}" /> である。Corollary 7.5-1 より <InlineMath math="n(r) \le Cr^{s'}" /> となる。零点を <InlineMath math="2^k \le |a_n| < 2^{k+1}" /> に分けると</p>
                <BlockMath math="\sum_{2^k \le |a_n| < 2^{k+1}}\frac{1}{|a_n|^s} \le \frac{C2^{(k+1)s'}}{2^{ks}}" />
                <p>で、右辺は <InlineMath math="k" /> について等比級数の項となり収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">和が収束する指数の下限を、零点の<b>収束指数</b>といいます。定理は、収束指数が位数以下であることを述べています。</p>

            <ContentBox type="example" title="Example 7.5-4 (等号と真の不等号)">
                <p><InlineMath math="\sin\pi z" /> の零点は整数で、収束指数は <InlineMath math="1" />、位数も <InlineMath math="1" /> である。<InlineMath math="e^z" /> は零点がないので収束指数は <InlineMath math="0" /> で、位数 <InlineMath math="1" /> より小さい。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ブラシュケ条件">
                <p>単位円板の有界な正則関数にイェンセンの公式を使うと、零点は <InlineMath math="\displaystyle \sum(1 - |a_n|) < \infty" /> を満たすことがわかります。逆にこの条件を満たす点列には、ブラシュケ因子の無限積で有界な正則関数が作れます。ハーディ空間の理論の出発点です。</p>
            </ContentBox>
            <p className="leading-relaxed">零点の個数は、関数の増大の速さによって上から抑えられます。次節では、この事実を使って、分解定理を精密にします。</p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>イェンセンの公式は零点の位置と円周上の平均を結びつける（Theorem 7.5-1）。</li>
                    <li>零点の個数は最大値の対数で抑えられる（Corollary 7.5-1）。</li>
                    <li>位数 <InlineMath math="\rho" /> の整関数の零点は、<InlineMath math="s > \rho" /> で <InlineMath math="\displaystyle \sum|a_n|^{-s} < \infty" /> を満たす（Theorem 7.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
