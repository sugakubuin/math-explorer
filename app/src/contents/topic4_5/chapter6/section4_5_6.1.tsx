import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FenchelPrimalAndDual() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">最小化問題には、同じ値を下から評価する最大化問題が対応します。共役を使うと、この対応する問題を機械的に作れます。線形計画の双対問題は、その特別な場合です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最小値を求める問題では、候補の点を見つければ上からの評価が得られます。一方、下からの評価を得るには、別の工夫が必要です。双対問題は、下からの評価を体系的に作る方法です。</p>
            <p className="leading-relaxed">本節で、その作り方を説明します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">主問題と双対問題</h2>
            <p className="leading-relaxed">以下では、<InlineMath math="f" /> を <InlineMath math="\mathbb{R}^n" /> 上、<InlineMath math="g" /> を <InlineMath math="\mathbb{R}^m" /> 上の真凸関数、<InlineMath math="A" /> を <InlineMath math="m \times n" /> 行列とします。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (フェンシェル双対)">
                <p>次の最小化問題を<b>主問題（primal problem）</b>という。</p>
                <BlockMath math="p = \inf_{x}\bigl(f(x) + g(Ax)\bigr)" />
                <p>次の最大化問題を、その<b>フェンシェル双対問題（Fenchel dual problem）</b>という。</p>
                <BlockMath math="d = \sup_{y}\bigl(-f^*(A^\top y) - g^*(-y)\bigr)" />
                <p><InlineMath math="p - d" /> を<b>双対ギャップ（duality gap）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (等式制約つきの最小ノルム)">
                <p><InlineMath math="Ax = b" /> のもとで <InlineMath math="\|x\|^2/2" /> を最小にする問題は、<InlineMath math="f = \|\cdot\|^2/2" />、<InlineMath math="g = \delta_{\{b\}}" /> の場合である。<InlineMath math="f^* = f" />、<InlineMath math="g^*(w) = \langle b, w\rangle" /> なので、双対問題は</p>
                <BlockMath math="d = \sup_y\Bigl(\langle b, y\rangle - \frac12\|A^\top y\|^2\Bigr)" />
                <p>となる。変数の数は、<InlineMath math="x" /> の <InlineMath math="n" /> 個から <InlineMath math="y" /> の <InlineMath math="m" /> 個に変わる。</p>
            </ContentBox>
            <p className="leading-relaxed">双対問題の目的関数は凹関数なので、これも凸最適化の問題です。もとの問題が凸でなくても、同じ式で双対問題は定義できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">双対問題の変数は、もとの問題の制約の次元をもちます。変数が非常に多くても制約が少なければ、双対のほうがずっと小さな問題になることがあります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">弱双対定理</h2>

            <ContentBox type="theorem" title="Theorem 6.1-1 (弱双対定理)">
                <p>つねに <InlineMath math="d \le p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="x, y" /> に対し、ヤング＝フェンシェルの不等式（Theorem 5.1-1）より</p>
                <BlockMath math="\begin{aligned} f(x) + f^*(A^\top y) &\ge \langle A^\top y, x\rangle, \\ g(Ax) + g^*(-y) &\ge -\langle y, Ax\rangle \end{aligned}" />
                <p>である。2式を足すと右辺は <InlineMath math="0" /> になり、<InlineMath math="f(x) + g(Ax) \ge -f^*(A^\top y) - g^*(-y)" /> を得る。左辺の下限と右辺の上限をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">弱双対定理は、解の良さを保証する道具になります。ある <InlineMath math="x" /> と <InlineMath math="y" /> で2つの値の差が <InlineMath math="\varepsilon" /> ならば、<InlineMath math="x" /> の目的値は最適値から <InlineMath math="\varepsilon" /> 以内です。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (最適性の証明書)">
                <p><InlineMath math="f(x) + g(Ax) = -f^*(A^\top y) - g^*(-y)" /> が有限の値で成り立つならば、<InlineMath math="x" /> は主問題の、<InlineMath math="y" /> は双対問題の最適解で、<InlineMath math="p = d" /> である。この等式は、次の2条件と同値である。</p>
                <BlockMath math="A^\top y \in \partial f(x), \qquad -y \in \partial g(Ax)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は Theorem 6.1-1 による。等式は、証明の2つの不等式がともに等号であることと同値である。Theorem 5.1-1 の等号条件より、それが後半の2条件である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明書があると、解の正しさを誰でも簡単に確かめられます。解を見つける手間と、確かめる手間は別のものです。数値計算では、2つの値の差が停止の基準になります。</p>
            <p className="leading-relaxed">アルゴリズムを途中で打ち切っても、差を見れば誤差の上限がわかるので、実用上も便利です。</p>

            <p className="leading-relaxed">最小ノルム解の場合に、この条件を確かめます。</p>

            <ContentBox type="example" title="Example 6.1-2 (最小ノルム解の検証)">
                <p>Example 6.1-1 で <InlineMath math="A = (1, 1)" />、<InlineMath math="b = 2" /> とする。<InlineMath math="x = (1,1)" />、<InlineMath math="y = 1" /> とすると、<InlineMath math="A^\top y = x = \nabla f(x)" /> で、<InlineMath math="-y \in \partial\delta_{\{b\}}(b) = \mathbb{R}" /> である。よって <InlineMath math="x" /> は最適で、主と双対の値はともに <InlineMath math="1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="下界を作るという考え方">
                <p>最小値が <InlineMath math="3" /> であることを示すには、値 <InlineMath math="3" /> をとる点を挙げるだけでは足りません。どの点でも <InlineMath math="3" /> 以上であることの証明が必要です。双対問題の解は、その証明を与える「証拠」になっています。</p>
            </ContentBox>
            <p className="leading-relaxed">弱双対は仮定なしに成り立つ不等式でした。次節では、2つの最適値が一致し、双対の解が存在するための条件を調べます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フェンシェル双対問題は、共役を使って作る最大化問題である（Definition 6.1-1）。</li>
                    <li>双対の値は主の値以下である（Theorem 6.1-1）。</li>
                    <li>値が一致する組は、2つの劣微分の条件で特徴づけられる（Corollary 6.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
