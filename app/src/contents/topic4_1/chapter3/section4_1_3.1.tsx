import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BoundednessAndContinuity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ここまでは空間そのものを調べました。本章からは、空間の間の線形な対応、つまり線形作用素を扱います。微分や積分、方程式の「解を与える対応」はすべて線形作用素です。本節では、線形作用素の連続性が、簡単な不等式で判定できることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界線形作用素</h2>
            <p className="leading-relaxed">線形代数では行列がすべての線形写像を表し、どれも連続でした。無限次元では連続でない線形写像があるので、条件が必要になります。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (線形作用素と有界性)">
                <p>ノルム空間 <InlineMath math="X, Y" /> に対し、線形写像 <InlineMath math="T : X \to Y" /> を<b>線形作用素（linear operator）</b>という。定数 <InlineMath math="C \ge 0" /> があって、すべての <InlineMath math="x \in X" /> で</p>
                <BlockMath math="\|Tx\| \le C\|x\|" />
                <p>が成り立つとき、<InlineMath math="T" /> は<b>有界（bounded）</b>であるという。<InlineMath math="Y = \mathbb{K}" /> のとき、線形作用素を<b>線形汎関数（linear functional）</b>という。<b>核（kernel）</b>を <InlineMath math="\mathrm{Ker}\, T = \{ x \mid Tx = 0 \}" />（<InlineMath math="N(T)" /> とも書く）、<b>値域（range）</b>を <InlineMath math="\mathrm{Ran}\, T = T(X)" />（<InlineMath math="R(T)" />、<InlineMath math="\mathrm{Im}\, T" /> とも書く）とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (積分汎関数)">
                <p><InlineMath math="X = C[a,b]" />（一様ノルム）で <InlineMath math="\displaystyle \varphi(f) = \int_a^b f(t)\,dt" /> とする。</p>
                <BlockMath math="|\varphi(f)| \le (b - a)\|f\|_\infty" />
                <p>なので <InlineMath math="\varphi" /> は有界線形汎関数である。</p>
            </ContentBox>
            <p className="leading-relaxed">「有界」は、値が一定の範囲に収まるという意味ではありません。<InlineMath math="0" /> でない線形写像の値はいくらでも大きくなります。有界とは、単位球の像が有界ということです。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (有界性と連続性の同値)">
                <p>線形作用素 <InlineMath math="T : X \to Y" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="T" /> は <InlineMath math="X" /> のすべての点で連続である。</p>
                <p>(2) <InlineMath math="T" /> は原点で連続である。</p>
                <p>(3) <InlineMath math="T" /> は有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2) は明らかである。(2) ならば (3)：原点での連続性より、<InlineMath math="\|x\| \le \delta" /> ならば <InlineMath math="\|Tx\| \le 1" /> となる <InlineMath math="\delta > 0" /> がある。<InlineMath math="x \ne 0" /> に対し <InlineMath math="z = \delta x / \|x\|" /> は <InlineMath math="\|z\| = \delta" /> なので、<InlineMath math="\|Tx\| = (\|x\|/\delta)\|Tz\| \le \|x\|/\delta" /> となる。</p>
                <p>(3) ならば (1)：線形性より <InlineMath math="\|Tx - Ty\| = \|T(x - y)\| \le C\|x - y\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明からわかるように、有界な作用素は自動的にリプシッツ連続です。次の例は、連続でない線形作用素が実際にあることを示します。</p>

            <ContentBox type="example" title="Example 3.1-2 (微分は有界でない)">
                <p><InlineMath math="X = C^1[0,1]" /> と <InlineMath math="Y = C[0,1]" /> にともに一様ノルムを与え、<InlineMath math="Df = f'" /> とする。<InlineMath math="f_n(t) = t^n" /> では <InlineMath math="\|f_n\|_\infty = 1" />、<InlineMath math="\|Df_n\|_\infty = n" /> なので、<InlineMath math="D" /> は有界でない。一方 <InlineMath math="X" /> のノルムを <InlineMath math="\|f\|_\infty + \|f'\|_\infty" /> に変えると <InlineMath math="\|Df\|_\infty \le \|f\|_{C^1}" /> となり有界である。有界性は、ノルムの選び方に依存する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">核と有限次元の場合</h2>
            <p className="leading-relaxed">有界作用素の核は、閉集合 <InlineMath math="\{0\}" /> の逆像なので閉部分空間です。汎関数の場合は、逆も成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (線形汎関数の連続性と核)">
                <p><InlineMath math="0" /> でない線形汎関数 <InlineMath math="\varphi : X \to \mathbb{K}" /> について、<InlineMath math="\varphi" /> が連続であることと <InlineMath math="\mathrm{Ker}\,\varphi" /> が閉であることは同値である。連続でないとき、<InlineMath math="\mathrm{Ker}\,\varphi" /> は <InlineMath math="X" /> で稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連続ならば核は閉である。逆に核 <InlineMath math="M" /> が閉とする。<InlineMath math="\varphi(x_0) = 1" /> となる <InlineMath math="x_0" /> をとると <InlineMath math="x_0 \notin M" /> なので <InlineMath math="\displaystyle \delta = \inf_{m \in M}\|x_0 - m\| > 0" /> である。<InlineMath math="\varphi(x) \ne 0" /> ならば <InlineMath math="x_0 - x/\varphi(x) \in M" /> なので <InlineMath math="\|x/\varphi(x)\| \ge \delta" />、すなわち <InlineMath math="|\varphi(x)| \le \|x\|/\delta" /> となる。この不等式は <InlineMath math="\varphi(x) = 0" /> でも成り立つので、<InlineMath math="\varphi" /> は有界である。</p>
                <p>後半を示す。<InlineMath math="\overline{M}" /> は <InlineMath math="M" /> を含む部分空間で、<InlineMath math="M" /> は余次元 <InlineMath math="1" /> なので、<InlineMath math="\overline{M}" /> は <InlineMath math="M" /> か <InlineMath math="X" /> である。連続でなければ <InlineMath math="M" /> は閉でないので <InlineMath math="\overline{M} = X" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">核が閉でない汎関数を、実際に1つ作ってみます。</p>

            <ContentBox type="example" title="Example 3.1-3 (閉でない核)">
                <p><InlineMath math="X = c_{00}" />（一様ノルム）で <InlineMath math="\displaystyle \varphi(x) = \sum_n x_n" /> とする。最初の <InlineMath math="N" /> 項が <InlineMath math="1/N" /> の数列 <InlineMath math="y^{(N)}" /> は <InlineMath math="\|y^{(N)}\|_\infty = 1/N" />、<InlineMath math="\varphi(y^{(N)}) = 1" /> なので <InlineMath math="\varphi" /> は連続でない。<InlineMath math="e_1 - y^{(N)}" /> は核に属して <InlineMath math="e_1" /> に収束するが、<InlineMath math="\varphi(e_1) = 1" /> なので核は閉でない。</p>
            </ContentBox>
            <p className="leading-relaxed">定義域が有限次元なら、このような病的な現象は起こりません。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (有限次元からの線形作用素は有界)">
                <p><InlineMath math="X" /> が有限次元ノルム空間ならば、すべての線形作用素 <InlineMath math="T : X \to Y" /> は有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>基底 <InlineMath math="e_1, \ldots, e_n" /> をとり <InlineMath math="\displaystyle x = \sum \xi_i e_i" /> と書く。Theorem 1.4-1 より <InlineMath math="\displaystyle \sum |\xi_i| \le C\|x\|" /> となる定数 <InlineMath math="C" /> がある。よって</p>
                <BlockMath math="\|Tx\| \le \sum |\xi_i|\,\|Te_i\| \le C \max_i \|Te_i\| \cdot \|x\|" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">それでは、定義域が無限次元のときには、不連続な線形汎関数はどのくらいあるのでしょうか。</p>

            <ContentBox type="remark" title="無限次元の不連続汎関数">
                <p>どんな無限次元ノルム空間にも、不連続な線形汎関数があります。線形独立な単位ベクトル <InlineMath math="b_1, b_2, \ldots" /> をハメル基底に延長し、<InlineMath math="\varphi(b_n) = n" /> と定めればよいからです。ただしこの構成には選択公理を使います。具体的な式で書ける解析学の作用素が不連続になる典型は、微分のように定義域が空間の一部に限られる場合です。この場合は 10.6 節の非有界作用素として扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>線形作用素の連続性は、有界性 <InlineMath math="\|Tx\| \le C\|x\|" /> と同値である（Theorem 3.1-1）。</li>
                    <li>線形汎関数は、核が閉であるときに限り連続である（Theorem 3.1-2）。</li>
                    <li>有限次元からの線形作用素は常に有界だが、微分作用素のように有界でないものがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
