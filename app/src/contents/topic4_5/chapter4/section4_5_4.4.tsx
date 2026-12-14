import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ChainRules() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">次に、合成関数の劣微分を調べます。内側がアフィン写像の場合は、和の公式から導けます。内側が凸関数の場合は、外側の単調性が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">応用では、データ行列を掛けたあとで誤差の関数を適用する形が頻繁に現れます。変数の次元と残差の次元が異なっても使える公式が必要になります。</p>
            <p className="leading-relaxed">劣微分では、写像の行列の転置が現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">スカラー倍とアフィン写像との合成</h2>
            <p className="leading-relaxed">正の定数倍については、定義の不等式を定数倍すれば <InlineMath math="\partial(\alpha f)(x) = \alpha\,\partial f(x)" />（<InlineMath math="\alpha > 0" />）がわかります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (アフィン写像との合成)">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}^m" /> 上の真凸関数、<InlineMath math="\Phi x = Ax + b" />、<InlineMath math="h = f \circ \Phi" /> とする。</p>
                <p>(1) <InlineMath math="A^\top\partial f(\Phi x) \subset \partial h(x)" /> である。</p>
                <p>(2) <InlineMath math="\Phi x_0 \in \mathrm{ri}(\mathrm{dom}\,f)" /> となる <InlineMath math="x_0" /> があれば、次が成り立つ。</p>
                <BlockMath math="\partial h(x) = A^\top\partial f(Ax + b)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="w \in \partial f(\Phi x)" /> ならば <InlineMath math="h(z) \ge h(x) + \langle w, A(z - x)\rangle" /> である。</p>
                <p>(2) <InlineMath math="\mathbb{R}^n \times \mathbb{R}^m" /> 上で、<InlineMath math="F(z, y) = f(y)" /> と、グラフ <InlineMath math="M = \{(z, \Phi z)\}" /> の指示関数を考える。<InlineMath math="s \in \partial h(x)" /> は、<InlineMath math="(s, 0) \in \partial(F + \delta_M)(x, \Phi x)" /> と同値である。仮定より <InlineMath math="\mathrm{ri}(\mathrm{dom}\,F)" /> と <InlineMath math="\mathrm{ri}\,M = M" /> は交わるので、Theorem 4.3-1 が使える。<InlineMath math="\partial F = \{0\} \times \partial f" /> で、アフィン集合 <InlineMath math="M" /> の法線錐は <InlineMath math="\{(A^\top w, -w)\}" /> である。よって</p>
                <BlockMath math="(s, 0) = (0, g) + (A^\top w, -w)" />
                <p>となる <InlineMath math="g \in \partial f(\Phi x)" /> と <InlineMath math="w" /> がある。第2成分から <InlineMath math="w = g" />、第1成分から <InlineMath math="s = A^\top g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">残差の絶対値の和を最小化するときに現れる関数に適用します。</p>

            <ContentBox type="example" title="Example 4.4-1 (残差の1ノルム)">
                <p><InlineMath math="h(x) = \|Ax - b\|_1" /> は全体で有限なので、公式より</p>
                <BlockMath math="\partial h(x) = A^\top\partial\|\cdot\|_1(Ax - b)" />
                <p>となる。すなわち、残差の符号ベクトル（<InlineMath math="0" /> の成分は <InlineMath math="[-1,1]" /> の任意の値）に <InlineMath math="A^\top" /> を掛けたものの全体である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">アフィン写像の場合には、行列の転置が現れます。これは、合成関数の微分の連鎖律と同じ構造です。劣微分が集合なので、集合全体を転置行列で写すことになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">凸関数との合成</h2>
            <p className="leading-relaxed">内側が非線形の場合を考えます。<InlineMath math="f_1, \ldots, f_m" /> を凸関数とし、<InlineMath math="F = (f_1, \ldots, f_m)" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (単調な凸関数との合成)">
                <p><InlineMath math="f_i" /> を <InlineMath math="\mathbb{R}^n" /> 上の有限な凸関数、<InlineMath math="\varphi" /> を <InlineMath math="\mathbb{R}^m" /> 上の有限な凸関数で各変数について単調非減少とし、<InlineMath math="h = \varphi\circ F" /> とする。このとき <InlineMath math="h" /> は凸で、<InlineMath math="\partial h(x)" /> は</p>
                <BlockMath math="\sum_{i=1}^m w_i g_i" />
                <p>の全体である。ただし <InlineMath math="w \in \partial\varphi(F(x))" />、<InlineMath math="g_i \in \partial f_i(x)" /> とする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>凸性は、<InlineMath math="f_i" /> の凸性と <InlineMath math="\varphi" /> の単調性、凸性を順に使えばわかる。<InlineMath math="\varphi" /> は単調非減少なので、<InlineMath math="w \in \partial\varphi" /> の成分は非負である。右辺の集合を <InlineMath math="S" /> とする。<InlineMath math="w, w' \ge 0" /> と劣勾配の凸結合は同じ形に書き直せるので、<InlineMath math="S" /> は空でないコンパクト凸集合である。</p>
                <p><InlineMath math="\varphi" /> は局所リプシッツ連続で、<InlineMath math="F(x + td) = F(x) + tF'(x;d) + o(t)" /> なので</p>
                <BlockMath math="h'(x; d) = \varphi'(F(x); F'(x; d))" />
                <p>である。Theorem 4.1-2 を <InlineMath math="\varphi" /> と各 <InlineMath math="f_i" /> に使うと、右辺は</p>
                <BlockMath math="\max_{w}\sum_i w_i\max_{g_i}\langle g_i, d\rangle" />
                <p>で、これは <InlineMath math="S" /> の支持関数である。左辺は <InlineMath math="\partial h(x)" /> の支持関数なので、Corollary 2.5-1 より <InlineMath math="\partial h(x) = S" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">外側の関数が単調増加でないと、内側の凸性が合成で保たれないことがあります。公式に現れる係数が非負であることは、この単調性を反映しています。</p>
            <p className="leading-relaxed">外側と内側の両方の劣勾配を組み合わせる形は、通常の合成関数の微分と同じ構造です。ただし、内側の関数が尖っている点では、選び方に自由度があり、結果は集合になります。そのすべての選び方を集めて、凸集合ができます。係数を外側から、向きを内側から選ぶと考えるとよいでしょう。</p>

            <p className="leading-relaxed">合成の公式を、2乗の場合に確かめます。</p>

            <ContentBox type="example" title="Example 4.4-2 (2乗の合成)">
                <p><InlineMath math="f" /> を非負の有限な凸関数とし、<InlineMath math="\varphi(t) = \max(t, 0)^2" /> とする。<InlineMath math="\varphi" /> は単調非減少な凸関数なので <InlineMath math="h = f^2" /> は凸で</p>
                <BlockMath math="\partial h(x) = 2f(x)\,\partial f(x)" />
                <p>となる。<InlineMath math="f(x) = |x|" /> なら <InlineMath math="h(x) = x^2" /> で、<InlineMath math="x = 0" /> では右辺は <InlineMath math="\{0\}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="単調性を外せない理由">
                <p><InlineMath math="\varphi(t) = -t" /> と <InlineMath math="f(x) = x^2" /> を合成すると <InlineMath math="-x^2" /> になり、凸でありません。外側の関数が単調非減少であることは、凸性そのものを保つために必要です。内側がアフィンの場合は不等号が等号になるので、単調性は要りません。</p>
            </ContentBox>
            <p className="leading-relaxed">和の公式と合成の公式がそろうと、多くの目的関数の劣微分が機械的に計算できます。次節では、それを最適性条件に適用します。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正の定数倍は劣微分の定数倍になる。</li>
                    <li>アフィン写像との合成では <InlineMath math="\partial(f\circ\Phi)(x) = A^\top\partial f(\Phi x)" /> である（Theorem 4.4-1）。</li>
                    <li>単調非減少な凸関数との合成には、連鎖律が成り立つ（Theorem 4.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
