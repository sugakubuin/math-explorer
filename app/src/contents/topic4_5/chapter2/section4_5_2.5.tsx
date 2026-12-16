import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_5_1 } from '../figures/Figures';

export default function SupportFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">閉凸集合は、それを含む半空間の全体で決まりました。そこで、各方向の「いちばん外側の位置」を記録した関数を作ります。集合の話が関数の話に翻訳され、Chapter 5 の共役の原型になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">方向を1つ決めて超平面を外側から近づけていくと、集合に初めて触れる位置があります。この位置をすべての方向について記録すれば、集合の外形がわかると期待できます。</p>
            <p className="leading-relaxed">この位置が支持関数の値です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">支持関数の定義</h2>

            <ContentBox type="definition" title="Definition 2.5-1 (支持関数)">
                <p>空でない集合 <InlineMath math="C \subset \mathbb{R}^n" /> に対し、</p>
                <BlockMath math="\sigma_C(y) = \sup_{x \in C}\langle y, x\rangle" />
                <p>を <InlineMath math="C" /> の<b>支持関数（support function）</b>という。値は実数か <InlineMath math="+\infty" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (球・箱・錐)">
                <p>半径 <InlineMath math="r" /> の閉球では、コーシー＝シュワルツの不等式より <InlineMath math="\sigma_C(y) = r\|y\|" /> である。箱 <InlineMath math="[-1,1]^n" /> では <InlineMath math="\displaystyle \sigma_C(y) = \sum|y_i|" /> となる。錐 <InlineMath math="K" /> では、<InlineMath math="y \in K^\circ" /> のとき <InlineMath math="\sigma_K(y) = 0" />、それ以外では <InlineMath math="+\infty" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<>支持関数と支持直線。一般の場合を示した。</>}>
                <Fig2_5_1 />
            </Figure>
            <p className="leading-relaxed">支持関数は、次の代数的な性質をもちます。</p>

            <ContentBox type="proposition" title="Proposition 2.5-1 (支持関数の性質)">
                <p>空でない集合 <InlineMath math="C, D" /> に対し次が成り立つ。</p>
                <p>(1) <InlineMath math="\lambda > 0" /> で <InlineMath math="\sigma_C(\lambda y) = \lambda\sigma_C(y)" /> である（正斉次性）。</p>
                <p>(2) <InlineMath math="\sigma_C(y + z) \le \sigma_C(y) + \sigma_C(z)" /> である（劣加法性、れつかほうせい）。</p>
                <p>(3) <InlineMath math="\sigma_{C+D} = \sigma_C + \sigma_D" /> である。</p>
                <p>(4) 次が成り立つ。</p>
                <BlockMath math="\sigma_C = \sigma_{\overline{C}} = \sigma_{\mathrm{conv}\,C}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) は上限の性質である。(3) は、<InlineMath math="x \in C" /> と <InlineMath math="w \in D" /> が独立に動くので、上限が分かれる。(4) は、1次関数の上限が、閉包をとっても凸結合を加えても変わらないことによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">正斉次かつ劣加法的な関数を<b>劣線形（sublinear）</b>といいます。ノルムはその例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">支持関数は、集合が閉でも凸でなくても定義できます。ただし、集合を凸包や閉包に置き換えても値は変わりません。支持関数が覚えているのは、閉凸包の情報だけなのです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">閉凸集合の双対的な記述</h2>
            <p className="leading-relaxed">支持関数から、閉凸集合が復元できます。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (支持関数による復元)">
                <p>空でない集合 <InlineMath math="C" /> の閉凸包 <InlineMath math="\overline{\mathrm{conv}}\,C = \overline{\mathrm{conv}\,C}" /> は、次の集合に一致する。</p>
                <BlockMath math="\{x \mid \langle y, x\rangle \le \sigma_C(y)\ (y \in \mathbb{R}^n)\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="E" /> とする。<InlineMath math="E" /> は閉半空間の共通部分なので閉凸で、<InlineMath math="C" /> を含む。よって <InlineMath math="\overline{\mathrm{conv}}\,C \subset E" /> である。<InlineMath math="x \notin \overline{\mathrm{conv}}\,C" /> ならば、Theorem 2.2-1 より <InlineMath math="\langle y, x\rangle" /> が閉凸包上の上限より大きい <InlineMath math="y" /> がある。その上限は Proposition 2.5-1 (4) より <InlineMath math="\sigma_C(y)" /> なので、<InlineMath math="x \notin E" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">関数の値を各方向で比べるだけで、集合の大小が判定できるのは、幾何の問題を解析の問題に移せるということです。</p>

            <p className="leading-relaxed">これから、集合の包含関係は関数の大小関係に翻訳されます。</p>

            <ContentBox type="corollary" title="Corollary 2.5-1 (包含と大小)">
                <p><InlineMath math="C, D" /> を空でない閉凸集合とする。<InlineMath math="C \subset D" /> と <InlineMath math="\sigma_C \le \sigma_D" /> は同値である。とくに <InlineMath math="\sigma_C = \sigma_D" /> ならば <InlineMath math="C = D" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>包含から大小は上限の定義で従う。逆に <InlineMath math="\sigma_C \le \sigma_D" /> ならば、<InlineMath math="x \in C" /> はすべての <InlineMath math="y" /> で <InlineMath math="\langle y, x\rangle \le \sigma_D(y)" /> を満たすので、Theorem 2.5-1 より <InlineMath math="x \in D" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">集合の操作は、支持関数では簡単な演算になります。特に集合の和が関数の和になることは便利です。形の複雑な和 <InlineMath math="C + D" /> を直接描かなくても、性質を調べることができます。</p>

            <p className="leading-relaxed">和の公式を使った計算例を見ます。</p>

            <ContentBox type="example" title="Example 2.5-2 (和の計算)">
                <p>正方形 <InlineMath math="[-1,1]^2" /> と単位円板の和は、角の丸い正方形である。その支持関数は Proposition 2.5-1 (3) より <InlineMath math="|y_1| + |y_2| + \|y\|" /> となる。<InlineMath math="y = (1,0)" /> では値が <InlineMath math="2" /> で、右端の位置が <InlineMath math="x_1 = 2" /> であることと一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="凸幾何学への入口">
                <p>支持関数は、和を和に写すので、凸体の足し算を関数の足し算に変えます。この性質は、凸体の体積に関するブルン＝ミンコフスキー理論の出発点です。また、形状の表現として画像処理やロボットの衝突判定にも使われます。</p>
            </ContentBox>
            <p className="leading-relaxed">本節で、集合と関数の間の対応ができました。次章からは関数の凸性を扱います。集合についての結果は、関数のエピグラフに適用することで、繰り返し使われます。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\sigma_C(y)" /> は、方向 <InlineMath math="y" /> について <InlineMath math="C" /> がどこまで伸びるかを表す（Definition 2.5-1）。</li>
                    <li>支持関数は正斉次かつ劣加法的で、集合の和を関数の和に写す（Proposition 2.5-1）。</li>
                    <li>閉凸集合は支持関数から復元できる（Theorem 2.5-1）。</li>
                    <li>閉凸集合の包含は、支持関数の大小と同値である（Corollary 2.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
