import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FenchelMoreauTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節の結果から、共役を2回とってもとに戻る関数が完全に決まります。この定理により、閉凸関数の理論は共役について対称になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">もとに戻るための条件は、下半連続で凸という性質でした。このクラスの中では、関数とその共役は同じ情報をもっています。どちらの側で考えてもよいので、解きやすい側を選べます。</p>
            <p className="leading-relaxed">条件は、真で下半連続な凸関数であることです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">フェンシェル＝モロの定理</h2>

            <ContentBox type="theorem" title="Theorem 5.4-1 (フェンシェル＝モロの定理)">
                <p>真の関数 <InlineMath math="f : \mathbb{R}^n \to (-\infty, +\infty]" /> について、<InlineMath math="f = f^{**}" /> であることは <InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = f^{**}" /> ならば、Proposition 5.1-1 (1) より <InlineMath math="f" /> は下半連続な凸関数である。逆に <InlineMath math="f \in \Gamma_0" /> ならば、Theorem 3.3-1 よりアフィン下界をもつ。<InlineMath math="f" /> 自身が <InlineMath math="f" /> 以下の下半連続凸関数なので、Theorem 5.3-1 より <InlineMath math="f \le f^{**} \le f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって共役 <InlineMath math="f \mapsto f^*" /> は、<InlineMath math="\Gamma_0(\mathbb{R}^n)" /> からそれ自身への全単射で、2回で恒等写像になります。</p>
            <p className="leading-relaxed">指数関数で、2回の共役がもとに戻ることを計算で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-1 (指数関数の往復)">
                <p><InlineMath math="f(x) = e^x" /> の共役は <InlineMath math="f^*(y) = y\log y - y" />（<InlineMath math="y \ge 0" />）であった。<InlineMath math="\displaystyle f^{**}(x) = \sup_{y\ge0}(xy - y\log y + y)" /> は、<InlineMath math="y = e^x" /> で最大になり、値は <InlineMath math="e^x" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">対称性があるので、ある共役の公式は、逆向きに読んでも正しい公式になります。表を作るときには、半分を覚えておけば、残りは共役の往復で得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">劣微分の反転</h2>
            <p className="leading-relaxed">共役の対称性から、劣微分は互いに逆の対応になります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (劣微分の反転公式)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> に対し、次の3条件は同値である。</p>
                <p>(1) <InlineMath math="y \in \partial f(x)" /></p>
                <p>(2) <InlineMath math="x \in \partial f^*(y)" /></p>
                <p>(3) <InlineMath math="f(x) + f^*(y) = \langle x, y\rangle" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (3) の同値は Theorem 5.1-1 である。Theorem 5.4-1 より <InlineMath math="f^{**} = f" /> なので、(3) は <InlineMath math="f^*(y) + f^{**}(x) = \langle x, y\rangle" /> と書ける。これは <InlineMath math="f^*" /> に Theorem 5.1-1 を使うと (2) と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">1変数の例で、2つの劣微分のグラフを見比べます。</p>

            <ContentBox type="example" title="Example 5.4-2 (絶対値と区間)">
                <p><InlineMath math="f(x) = |x|" /> の共役は <InlineMath math="\delta_{[-1,1]}" /> である。<InlineMath math="\partial f" /> は「<InlineMath math="x < 0" /> で <InlineMath math="-1" />、<InlineMath math="0" /> で <InlineMath math="[-1,1]" />、<InlineMath math="x > 0" /> で <InlineMath math="1" />」で、<InlineMath math="\partial\delta_{[-1,1]} = N_{[-1,1]}" /> はそのグラフの縦横を入れ替えたものになっている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">劣微分の反転は、傾きと点の役割が入れ替わることを意味します。グラフでは、座標軸を交換して眺めたものになります。尖った点は平らな区間に対応し、平らな区間は尖った点に対応します。</p>
            <p className="leading-relaxed">この対応は、双対問題の解から主問題の解を復元するときに、そのまま使われます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">強凸性と滑らかさの双対性</h2>
            <p className="leading-relaxed">共役は、「よく曲がる」性質と「勾配がゆっくり変わる」性質を入れ替えます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (強凸関数の共役)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> が <InlineMath math="\mu" />-強凸ならば、<InlineMath math="f^*" /> は全体で微分可能で、<InlineMath math="\nabla f^*" /> は定数 <InlineMath math="1/\mu" /> のリプシッツ連続である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="y" /> で、<InlineMath math="f - \langle y, \cdot\rangle" /> は閉真 <InlineMath math="\mu" />-強凸なので、Theorem 3.6-1 より最小点がただ1つある。よって <InlineMath math="f^*(y)" /> は有限で、<InlineMath math="0 \in \partial f(x) - y" /> となる <InlineMath math="x" />、すなわち Theorem 5.4-2 より <InlineMath math="\partial f^*(y)" /> の元は、ただ1つである。Corollary 4.1-1 より <InlineMath math="f^*" /> は微分可能である。<InlineMath math="x_i = \nabla f^*(y_i)" /> とすると、Theorem 3.6-1 の増大条件を <InlineMath math="f - \langle y_i, \cdot\rangle" /> に使って</p>
                <BlockMath math="\begin{aligned} f(x_2) - \langle y_1, x_2\rangle &\ge f(x_1) - \langle y_1, x_1\rangle \\ &\quad + \frac{\mu}{2}\|x_1 - x_2\|^2 \end{aligned}" />
                <p>を得る。添字を入れ替えた式と足すと <InlineMath math="\langle y_1 - y_2, x_1 - x_2\rangle \ge \mu\|x_1 - x_2\|^2" /> となり、コーシー＝シュワルツの不等式より結論が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="平滑化の方法">
                <p>尖った凸関数 <InlineMath math="g" /> を滑らかにするには、共役に <InlineMath math="\mu\|y\|^2/2" /> を足してから、もう一度共役をとります。Theorem 5.4-3 より結果は微分可能です。次節のモロー包絡は、この方法で得られる関数です。</p>
            </ContentBox>
            <p className="leading-relaxed">これで、関数とその共役を自由に行き来できるようになりました。次節では、2つの関数を組み合わせる操作が、共役の側でどのように見えるかを調べます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="f = f^{**}" /> となる真の関数は、閉真凸関数に限る（Theorem 5.4-1）。</li>
                    <li><InlineMath math="\partial f" /> と <InlineMath math="\partial f^*" /> は互いに逆の対応である（Theorem 5.4-2）。</li>
                    <li>強凸関数の共役は、勾配がリプシッツ連続である（Theorem 5.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
