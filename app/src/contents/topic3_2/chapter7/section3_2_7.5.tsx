import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_5_1 } from '../figures/Figures';

export default function OpenMappingTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">実数の関数 <InlineMath math="x^2" /> は、開区間 <InlineMath math="(-1, 1)" /> を開でない区間 <InlineMath math="[0, 1)" /> に写します。定数でない正則関数では、このようなことは起こりません。本節では、偏角の原理を使って、正則関数が開集合を開集合に写すことを示します。以下、<InlineMath math="D(a, r)" /> は中心 <InlineMath math="a" /> 半径 <InlineMath math="r" /> の開円板、<InlineMath math="U" /> は <InlineMath math="\mathbb{C}" /> の開集合とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">この性質は、実関数の直感とは大きく異なります。まず、1点の近くで関数がどのように値を取るのかを詳しく調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">局所的な写像の様子</h2>
            <p className="leading-relaxed">点の近くで正則関数が何対1で写すかは、零点の位数で決まります。</p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (局所写像定理)">
                <p><InlineMath math="f" /> は <InlineMath math="a" /> の近くで正則で定数でないとし、<InlineMath math="b = f(a)" /> に対して <InlineMath math="f - b" /> の <InlineMath math="a" /> における零点の位数を <InlineMath math="m" /> とする。このとき十分小さい <InlineMath math="r > 0" /> に対して <InlineMath math="\delta > 0" /> があり、<InlineMath math="0 < |w - b| < \delta" /> を満たすすべての <InlineMath math="w" /> について、方程式 <InlineMath math="f(z) = w" /> は <InlineMath math="D(a, r)" /> にちょうど <InlineMath math="m" /> 個の相異なる解をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零点は孤立するので、閉円板 <InlineMath math="\overline{D(a, r)}" /> を定義域内にとり、<InlineMath math="0 < |z - a| \leq r" /> で <InlineMath math="f(z) \neq b" /> かつ <InlineMath math="f'(z) \neq 0" /> となるようにできる。円周 <InlineMath math="C \colon |z - a| = r" /> 上の <InlineMath math="|f - b|" /> の最小値を <InlineMath math="\delta > 0" /> とする。</p>
                <p><InlineMath math="|w - b| < \delta" /> とすると、<InlineMath math="C" /> 上で <InlineMath math="|(f - w) - (f - b)| = |w - b| < |f - b|" /> である。ルーシェの定理より、<InlineMath math="f - w" /> と <InlineMath math="f - b" /> は <InlineMath math="C" /> の内部に同じ個数の零点（重複度を込めて）をもち、その個数は <InlineMath math="m" /> である。<InlineMath math="w \neq b" /> ならば零点は <InlineMath math="a" /> でなく、そこで <InlineMath math="f' \neq 0" /> なので位数は <InlineMath math="1" /> である。よって相異なる <InlineMath math="m" /> 個の解がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="m" /> が <InlineMath math="2" /> 以上なら、<InlineMath math="a" /> の近くで <InlineMath math="f" /> は単射ではありません。</p>

            <ContentBox type="example" title="Example 7.5-1 (2対1の写像)">
                <p><InlineMath math="f(z) = z^2" />、<InlineMath math="a = 0" /> では <InlineMath math="m = 2" /> である。<InlineMath math="0" /> に近い <InlineMath math="w \neq 0" /> には、<InlineMath math="0" /> に近い解 <InlineMath math="\pm \sqrt{w}" /> がちょうど2個ある。</p>
            </ContentBox>

            <Figure label="Figure 7.5-1" caption={<>2対1の写像。<InlineMath math="f(z)=z^2" /> では、<InlineMath math="0" /> に近い <InlineMath math="w\ne0" /> に、<InlineMath math="\sqrt{w}" /> と <InlineMath math="-\sqrt{w}" /> の2点が対応する。</>}>
                <Fig7_5_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">局所写像定理によれば、点の近くの正則関数は、座標を取り直せば <InlineMath math="z^m" /> とよく似た振る舞いをします。その値は、<InlineMath math="b" /> の近くの点をすべて覆います。この事実を大域的な言葉に直します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">開写像定理とその帰結</h2>
            <p className="leading-relaxed">局所写像定理から、直ちに次が得られます。</p>

            <ContentBox type="theorem" title="Theorem 7.5-2 (開写像定理)">
                <p><InlineMath math="U" /> が領域で <InlineMath math="f \colon U \to \mathbb{C}" /> が定数でない正則関数ならば、<InlineMath math="U" /> の任意の開部分集合 <InlineMath math="V" /> に対して、<InlineMath math="f(V)" /> は開集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b = f(a)" />（<InlineMath math="a \in V" />）をとる。一致の定理より、<InlineMath math="f - b" /> は <InlineMath math="a" /> の近くで恒等的に <InlineMath math="0" /> ではないので、零点の位数 <InlineMath math="m \geq 1" /> が定まる。Theorem 7.5-1 で <InlineMath math="r" /> を <InlineMath math="D(a, r) \subset V" /> となるようにとると、<InlineMath math="D(b, \delta)" /> のすべての点が <InlineMath math="f(D(a, r))" /> に入る。<InlineMath math="b" /> 自身は <InlineMath math="f(a)" /> である。よって <InlineMath math="D(b, \delta) \subset f(V)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、正則関数の値が「1つの方向だけ」に制限されないことを意味します。</p>

            <ContentBox type="corollary" title="Corollary 7.5-1 (値の制限と最大値原理)">
                <p>領域 <InlineMath math="U" /> 上の正則関数 <InlineMath math="f" /> が、次のいずれかを満たせば定数である。</p>
                <p>(1) 実部 <InlineMath math="\mathrm{Re}\, f" /> が一定である。</p>
                <p>(2) 絶対値 <InlineMath math="|f|" /> が <InlineMath math="U" /> の内部の点で最大値をとる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f(U)" /> は1本の直線に含まれ、空でない開集合を含まない。</p>
                <p>(2) 最大値を与える点を <InlineMath math="a" /> とする。<InlineMath math="f" /> が定数でなければ、<InlineMath math="f(U)" /> は <InlineMath math="f(a)" /> を中心とする円板を含み、その中に絶対値が <InlineMath math="|f(a)|" /> より大きい点がある。これは最大性に反する。いずれの場合も、開写像定理より <InlineMath math="f" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最大値原理の別証明が、ほとんど計算なしに得られました。単射な正則関数については、さらに強いことがいえます。</p>

            <ContentBox type="theorem" title="Theorem 7.5-3 (単射な正則関数の逆関数)">
                <p><InlineMath math="f \colon U \to \mathbb{C}" /> が単射な正則関数ならば、すべての点で <InlineMath math="f'(z) \neq 0" /> であり、逆関数 <InlineMath math="f^{-1} \colon f(U) \to U" /> は正則で、次が成り立つ。</p>
                <BlockMath math="(f^{-1})'(w) = \frac{1}{f'(f^{-1}(w))}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f'(a) = 0" /> とすると <InlineMath math="f - f(a)" /> の零点の位数は <InlineMath math="2" /> 以上である。単射なので <InlineMath math="f" /> はどの連結成分でも定数でない。Theorem 7.5-1 より近くの値は2回以上とられ、単射性に反する。よって <InlineMath math="f' \neq 0" /> である。</p>
                <p>開写像定理より <InlineMath math="f(U)" /> は開集合で、<InlineMath math="g = f^{-1}" /> は開集合を逆にたどると開集合になるので連続である。<InlineMath math="w \to w_0" /> のとき <InlineMath math="z = g(w) \to z_0 = g(w_0)" /> で、<InlineMath math="z \neq z_0" /> だから次を得る。</p>
                <BlockMath math="\frac{g(w) - g(w_0)}{w - w_0} = \frac{z - z_0}{f(z) - f(z_0)} \to \frac{1}{f'(z_0)}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実関数では <InlineMath math="x^3" /> のように、単射でも導関数が <InlineMath math="0" /> になる点があります。この定理は、複素関数に特有の性質です。</p>

            <ContentBox type="example" title="Example 7.5-2 (逆は局所的にしか成り立たない)">
                <p><InlineMath math="f(z) = e^z" /> はすべての点で <InlineMath math="f' \neq 0" /> だが、<InlineMath math="f(z + 2\pi i) = f(z)" /> なので全体では単射でない。帯状領域 <InlineMath math="-\pi < \mathrm{Im}\, z < \pi" /> に制限すると単射になり、逆関数は対数の主値である。</p>
            </ContentBox>
            <p className="leading-relaxed">開写像定理は、正則関数の値の集まりが必ず広がりをもつことを主張します。実部や絶対値が一定といった制限を課すと定数になるのは、そのためです。次の章では、写像としての性質をさらに詳しく調べます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="代数学の基本定理との関係">
                <p>定数でない多項式 <InlineMath math="p" /> について、像 <InlineMath math="p(\mathbb{C})" /> は開写像定理により開集合です。また <InlineMath math="|z| \to \infty" /> で <InlineMath math="|p(z)| \to \infty" /> となることから、像は閉集合でもあります。<InlineMath math="\mathbb{C}" /> は連結なので <InlineMath math="p(\mathbb{C}) = \mathbb{C}" /> となり、特に <InlineMath math="p" /> は零点をもちます。代数学の基本定理の、もう1つの証明です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="f - f(a)" /> の零点の位数が <InlineMath math="m" /> なら、<InlineMath math="a" /> の近くで <InlineMath math="f" /> は <InlineMath math="m" /> 対1である。</li>
                    <li>定数でない正則関数は、開集合を開集合に写す。</li>
                    <li>開写像定理から、最大値原理が従う。</li>
                    <li>単射な正則関数の導関数は <InlineMath math="0" /> にならず、逆関数も正則である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
