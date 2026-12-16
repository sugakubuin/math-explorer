import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LyapunovStabilityDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                平衡点から少しずれた状態から出発したとき、解が平衡点の近くに留まるかどうかが安定性の問題です。この節では、リャプノフによる安定性・漸近安定性・不安定性の定義を述べ、線形系についてそれを固有値で判定します。以下、自律系 <InlineMath math="x' = f(x)" /> の平衡点を <InlineMath math="x^*" /> とし、<InlineMath math="x(t)" /> は <InlineMath math="x(0) = x_0" /> の解を表します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">工学や物理では、平衡状態が実現できるかどうかは、小さな乱れに耐えられるかで決まります。倒立した振り子は平衡点ではありますが、わずかな揺れで倒れてしまいます。この違いを数学の言葉にします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リャプノフの意味での安定性</h2>

            <p className="leading-relaxed">
                安定性は、「初期値の小さなずれが、将来にわたって小さいままである」という要請として定式化されます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (安定)">
                <p>任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="\delta > 0" /> が存在し、<InlineMath math="|x_0 - x^*| < \delta" /> ならば解がすべての <InlineMath math="t \ge 0" /> で存在して</p>
                <BlockMath math="|x(t) - x^*| < \varepsilon" />
                <p>を満たすとき、<InlineMath math="x^*" /> は（リャプノフの意味で）<b>安定</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (中心は安定)">
                <p><InlineMath math="x_1' = -x_2" />、<InlineMath math="x_2' = x_1" /> の解は原点のまわりの等速回転なので <InlineMath math="|x(t)| = |x_0|" /> である。よって <InlineMath math="\delta = \varepsilon" /> とすれば定義の条件が満たされ、原点は安定である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                中心では解は原点に近づきません。近づくことまで要請したものが漸近安定です。
            </p>

            <ContentBox type="definition" title="Definition 3.2-2 (漸近安定)">
                <p><InlineMath math="x^*" /> が安定であり、さらにある <InlineMath math="\delta_0 > 0" /> が存在して、<InlineMath math="|x_0 - x^*| < \delta_0" /> ならば <InlineMath math="\displaystyle \lim_{t\to\infty}x(t) = x^*" /> となるとき、<InlineMath math="x^*" /> は<b>漸近安定</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (漸近安定な平衡点)">
                <p><InlineMath math="x' = -x" /> の解は <InlineMath math="x_0e^{-t}" /> である。<InlineMath math="|x(t)| \le |x_0|" /> なので安定であり、さらに任意の <InlineMath math="x_0" /> で <InlineMath math="x(t) \to 0" /> なので、原点は漸近安定である。Example 3.2-1 の中心は、安定だが漸近安定ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                安定でない場合にも名前を付けておきます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-3 (不安定)">
                <p>安定でない平衡点を<b>不安定</b>であるという。すなわち、ある <InlineMath math="\varepsilon > 0" /> について、<InlineMath math="x^*" /> にいくらでも近い初期値から出て、いつか <InlineMath math="|x(t) - x^*| \ge \varepsilon" /> となる解が存在する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (不安定な平衡点)">
                <p><InlineMath math="x' = x" /> の解 <InlineMath math="x_0e^t" /> は、<InlineMath math="x_0 \neq 0" /> がどれほど小さくても限りなく大きくなるので、原点は不安定である。</p>
                <p><InlineMath math="x' = x^2" /> の解は</p>
                <BlockMath math="x(t) = \frac{x_0}{1 - x_0t}" />
                <p>である。<InlineMath math="x_0 < 0" /> では <InlineMath math="x(t) \to 0" /> だが、<InlineMath math="x_0 > 0" /> では <InlineMath math="t \to 1/x_0" /> で発散する。<InlineMath math="x_0 > 0" /> はいくらでも小さくとれるので、原点は不安定である。片側から近づく解があっても、安定とはいえない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定義は解のすべての時刻での振る舞いに関する条件なので、そのままでは確かめにくいものです。線形系では解が具体的に表せるため、行列の性質だけで判定できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">線形系の安定性判定</h2>

            <p className="leading-relaxed">
                線形系 <InlineMath math="x' = Ax" /> の原点の安定性は、<InlineMath math="A" /> の固有値の実部と、実部 0 の固有値のジョルダン細胞の大きさで完全に決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (線形系の安定性)">
                <p><InlineMath math="x' = Ax" /> の原点について、次が成り立つ。</p>
                <p>(1) 原点が漸近安定であるための必要十分条件は、<InlineMath math="A" /> のすべての固有値の実部が負であることである。</p>
                <p>(2) 実部が正の固有値があれば、原点は不安定である。</p>
                <p>(3) すべての固有値の実部が 0 以下で、実部 0 の固有値についてジョルダン細胞がすべて 1 次（代数的重複度と幾何的重複度が等しい）ならば、原点は安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>§2.2 から、<InlineMath math="e^{At}" /> の成分は <InlineMath math="t^me^{\lambda t}" /> の線形結合で、<InlineMath math="m" /> は <InlineMath math="\lambda" /> のジョルダン細胞の次数未満である。</p>
                <p>(3) 仮定のもとでは、<InlineMath math="\mathrm{Re}\,\lambda < 0" /> の項 <InlineMath math="t^me^{\lambda t}" /> は <InlineMath math="t \ge 0" /> で有界であり、<InlineMath math="\mathrm{Re}\,\lambda = 0" /> の項は <InlineMath math="m = 0" /> なので <InlineMath math="|e^{\lambda t}| = 1" /> である。よって <InlineMath math="\|e^{At}\| \le K" />（<InlineMath math="t \ge 0" />）となる <InlineMath math="K \ge 1" /> があり、<InlineMath math="|x(t)| \le K|x_0|" /> である。<InlineMath math="\delta = \varepsilon/K" /> とすればよい。</p>
                <p>(1) すべての実部が負なら、(3) から安定であり、Proposition 2.4-1 から <InlineMath math="\|e^{At}\| \le Ke^{-\alpha t} \to 0" /> なので、すべての解が 0 に近づく。逆に実部が 0 以上の固有値 <InlineMath math="\lambda = a + ib" />（<InlineMath math="a \ge 0" />）と固有ベクトル <InlineMath math="v" /> があるとする。必要なら <InlineMath math="v" /> を <InlineMath math="iv" /> に取り替えて <InlineMath math="u = \mathrm{Re}\,v \neq 0" /> としてよい。<InlineMath math="c > 0" /> に対し <InlineMath math="x(t) = c\,\mathrm{Re}(e^{\lambda t}v)" /> は実数値の解で、<InlineMath math="x(0) = cu" /> である。<InlineMath math="b = 0" /> なら <InlineMath math="x(t) = ce^{at}u" />、<InlineMath math="b \neq 0" /> なら <InlineMath math="t_k = 2\pi k/|b|" /> で <InlineMath math="x(t_k) = ce^{at_k}u" /> なので、<InlineMath math="|x(t)|" /> は 0 に近づかない。<InlineMath math="c" /> はいくらでも小さくとれるので、漸近安定ではない。</p>
                <p>(2) (1) の後半の構成で <InlineMath math="a > 0" /> とすると、<InlineMath math="|x(t_k)| = ce^{at_k}|u| \to \infty" /> である。<InlineMath math="c" /> はいくらでも小さくとれるので、原点は不安定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">固有値の実部がすべて負でなくても安定な場合があり、その判定には重複度の情報が必要になります。</p>

            <p className="leading-relaxed">
                (3) の条件のうち、ジョルダン細胞についての仮定は外せません。
            </p>

            <ContentBox type="example" title="Example 3.2-4 (固有値 0 の 2 つの行列)">
                <p><InlineMath math="A = \begin{pmatrix}0&1\\0&0\end{pmatrix}" /> の固有値は 0（重根）だけだが、ジョルダン細胞は 2 次である。解は <InlineMath math="(x_{10} + x_{20}t, x_{20})" /> であり、<InlineMath math="x_{20} \neq 0" /> ならいくら小さくても <InlineMath math="|x(t)| \to \infty" /> なので、原点は不安定である。一方 <InlineMath math="A = O" /> も固有値は 0 だけだが、ジョルダン細胞は 1 次で、解は定数なので原点は安定である（漸近安定ではない）。</p>
            </ContentBox>

            <p className="leading-relaxed">線形系の結果は、非線形系の平衡点の近くを調べるときの手がかりになります。</p>

            <p className="leading-relaxed">
                非線形系では、線形化に Theorem 3.2-1 を適用できるかどうかが問題になります。
            </p>

            <ContentBox type="remark" title="非線形系への適用">
                <p>線形化 <InlineMath math="Df(x^*)" /> のすべての固有値の実部が負なら、非線形系でも <InlineMath math="x^*" /> は漸近安定です（Theorem 3.3-2）。実部が正の固有値があれば非線形系でも不安定であることが知られています。しかし実部 0 の固有値があると、線形化では決まりません。たとえば <InlineMath math="x' = -x^3" /> と <InlineMath math="x' = x^3" /> の線形化はどちらも <InlineMath math="y' = 0" /> ですが、前者の原点は漸近安定（<InlineMath math="x^2" /> が減少する）、後者は不安定です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「リャプノフの安定性の定義」の内容を、次にまとめます。続く §3.3 では「リャプノフ関数法」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>安定とは、初期値が平衡点に十分近ければ、解が将来にわたって平衡点の近くに留まることである。</li>
                    <li>漸近安定とは、安定であり、さらに近くの解が平衡点に収束することである。</li>
                    <li>線形系の原点は、すべての固有値の実部が負のとき、かつそのときに限り漸近安定である。</li>
                    <li>実部 0 の固有値があるときは、ジョルダン細胞の大きさや非線形項によって結論が変わる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
