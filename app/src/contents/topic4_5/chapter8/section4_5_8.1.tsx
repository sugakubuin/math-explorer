import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProximalOperator() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">尖った関数を最小化するとき、勾配の代わりに使える操作があります。もとの点の近くにとどまりながら関数値を下げる、という小さな最小化問題を解くのです。これが近接作用素です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">勾配法は、微分できない関数にはそのまま使えません。代わりに、関数を下げることと、現在の点から離れないことの釣り合いをとる点を次の点にします。定数 <InlineMath math="\gamma" /> がこの釣り合いを調節します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">近接作用素</h2>
            <p className="leading-relaxed">Definition 5.5-2 のモロー包絡の下限は、Proposition 5.5-2 より、ただ1つの点で達成されます。</p>

            <ContentBox type="definition" title="Definition 8.1-1 (近接作用素)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" />、<InlineMath math="\gamma > 0" /> に対し</p>
                <BlockMath math="\mathrm{prox}_{\gamma f}(x) = \mathrm{argmin}_u\Bigl(f(u) + \frac{\|u - x\|^2}{2\gamma}\Bigr)" />
                <p>を<b>近接作用素（proximal operator）</b>、または近接写像という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (射影は近接作用素)">
                <p><InlineMath math="f = \delta_C" />（<InlineMath math="C" /> は空でない閉凸集合）では、<InlineMath math="C" /> 上で <InlineMath math="\|u - x\|^2" /> を最小にするので、<InlineMath math="\mathrm{prox}_{\gamma\delta_C} = P_C" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">近接作用素は、劣微分のレゾルベントです。</p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (レゾルベントとしての表示)">
                <p><InlineMath math="p = \mathrm{prox}_{\gamma f}(x)" /> は、<InlineMath math="(x - p)/\gamma \in \partial f(p)" /> と同値である。すなわち次が成り立つ。</p>
                <BlockMath math="\mathrm{prox}_{\gamma f} = (I + \gamma\,\partial f)^{-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最小点の条件は、Theorem 4.5-1 と Theorem 4.3-1 より <InlineMath math="0 \in \partial f(p) + (p - x)/\gamma" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、第7章の結果がそのまま使えます。</p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (近接作用素の非拡大性)">
                <p><InlineMath math="p = \mathrm{prox}_{\gamma f}x" />、<InlineMath math="q = \mathrm{prox}_{\gamma f}y" /> とすると、次が成り立つ。</p>
                <BlockMath math="\|p - q\|^2 \le \langle x - y, p - q\rangle" />
                <p>とくに <InlineMath math="\mathrm{prox}_{\gamma f}" /> は非拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial f" /> は極大単調（Theorem 7.2-1）なので、Proposition 8.1-1 と Corollary 7.3-1 を使う。後半はコーシー＝シュワルツの不等式による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">非拡大性は、入力のわずかな違いが出力で拡大されないという性質です。反復して使っても誤差が積み重なって暴れることがないので、アルゴリズムの部品として安心して使えます。</p>
            <p className="leading-relaxed">ノルムの意味で非拡大であることに加えて、より強い堅非拡大という性質も成り立ちます。この強い性質が、反復法の収束の証明で決定的な役割を果たします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">モロー包絡の滑らかさ</h2>
            <p className="leading-relaxed">近接点は、モロー包絡の勾配を与えます。</p>

            <ContentBox type="theorem" title="Theorem 8.1-2 (モロー包絡の勾配)">
                <p><InlineMath math="e_\gamma f" /> は全体で微分可能で、次が成り立つ。</p>
                <BlockMath math="\nabla e_\gamma f(x) = \frac{x - \mathrm{prox}_{\gamma f}(x)}{\gamma}" />
                <p><InlineMath math="\nabla e_\gamma f" /> は定数 <InlineMath math="1/\gamma" /> のリプシッツ連続である。また <InlineMath math="e_\gamma f" /> と <InlineMath math="f" /> は、最小値と最小点の集合が一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = \mathrm{prox}_{\gamma f}x" />、<InlineMath math="q = \mathrm{prox}_{\gamma f}y" />、<InlineMath math="g = (x - p)/\gamma \in \partial f(p)" /> とする。劣勾配不等式 <InlineMath math="f(q) \ge f(p) + \langle g, q - p\rangle" /> を使い、<InlineMath math="r = (y - q) - (x - p)" /> とおいて整理すると</p>
                <BlockMath math="\begin{aligned} &e_\gamma f(y) - e_\gamma f(x) - \langle g, y - x\rangle \\ &\quad \ge \frac{\|r\|^2}{2\gamma} \ge 0 \end{aligned}" />
                <p>となる。一方、<InlineMath math="e_\gamma f(y) \le f(p) + \|y - p\|^2/(2\gamma)" /> より、同じ左辺は <InlineMath math="\|y - x\|^2/(2\gamma)" /> 以下である。よって微分可能で勾配は <InlineMath math="g" /> である。リプシッツ性は、<InlineMath math="I - \mathrm{prox}_{\gamma f}" /> も Theorem 8.1-1 より非拡大であることによる。最後に、<InlineMath math="\displaystyle \inf_x e_\gamma f = \inf_u f" /> は下限の順序交換で従う。<InlineMath math="\nabla e_\gamma f(x) = 0" /> は <InlineMath math="x = \mathrm{prox}_{\gamma f}x" />、すなわち <InlineMath math="0 \in \partial f(x)" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">絶対値の場合に、勾配の式を確かめます。</p>

            <ContentBox type="example" title="Example 8.1-2 (絶対値の包絡の勾配)">
                <p>Example 5.5-2 のフーバー関数の導関数は、<InlineMath math="|x| \le \gamma" /> で <InlineMath math="x/\gamma" />、それ以外で <InlineMath math="\mathrm{sgn}\,x" /> である。これは <InlineMath math="[-1,1]" /> への <InlineMath math="x/\gamma" /> の射影で、Theorem 8.1-2 の式と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <p className="leading-relaxed">包絡が滑らかになることで、尖った関数の最小化を、滑らかな関数の最小化に置き換えられます。しかも最小点は変わりません。近似でありながら、解を正確に保つのです。</p>

            <ContentBox type="remark" title="後退オイラー法との関係">
                <p><InlineMath math="p = \mathrm{prox}_{\gamma f}x" /> は <InlineMath math="(p - x)/\gamma \in -\partial f(p)" /> と書けます。これは勾配流 <InlineMath math="x'(t) \in -\partial f(x(t))" /> の後退オイラー法の1ステップです。移動先の勾配を使うので、刻み幅 <InlineMath math="\gamma" /> を大きくしても不安定になりません。</p>
            </ContentBox>
            <p className="leading-relaxed">近接作用素は、射影と勾配のステップの両方を一般化したものです。次節では、関数と共役の近接作用素の間の関係を調べます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>近接作用素は、2次の項を加えた最小化の解である（Definition 8.1-1）。</li>
                    <li><InlineMath math="\mathrm{prox}_{\gamma f}" /> は <InlineMath math="\partial f" /> のレゾルベントで、堅非拡大である（Proposition 8.1-1、Theorem 8.1-1）。</li>
                    <li>モロー包絡は微分可能で、<InlineMath math="f" /> と同じ最小点をもつ（Theorem 8.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
