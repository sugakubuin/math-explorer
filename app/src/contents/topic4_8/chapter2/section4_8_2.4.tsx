import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SymbolicDynamicsAndEntropy() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">力学系を調べる有力な方法は、状態空間を有限個の領域に分け、軌道が通る領域の列（記号列）として軌道を記述することです。記号列の空間とシフト写像を調べる理論が記号力学系で、その複雑さは位相的エントロピーで測られます。本節では、これらを定義し、倍写像との関係と、エントロピーの具体的な計算を行います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">記号空間とシフト写像</h2>
            <p className="leading-relaxed">0 と 1 の無限列の全体に、2つの列が先頭の何項まで一致するかで距離を定めます。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (記号空間とシフト写像)">
                <p><InlineMath math="\Sigma_2 = \{0,1\}^{\mathbb{Z}_{\ge0}}" />、すなわち <InlineMath math="x = (x_0,x_1,x_2,\ldots)" />（<InlineMath math="x_i\in\{0,1\}" />）の全体を<b>記号空間（symbol space）</b>という。<InlineMath math="x\ne y" /> に対し、<InlineMath math="x_i\ne y_i" /> となる最小の <InlineMath math="i" /> を <InlineMath math="k(x,y)" /> として、距離を次で定める。</p>
                <BlockMath math="d(x,y) = 2^{-k(x,y)}, \qquad d(x,x) = 0" />
                <p>写像 <InlineMath math="\sigma : \Sigma_2\to\Sigma_2" />, <InlineMath math="\sigma(x_0,x_1,x_2,\ldots) = (x_1,x_2,\ldots)" /> を<b>シフト写像（shift map）</b>、組 <InlineMath math="(\Sigma_2,\sigma)" /> を<b>全シフト（full shift）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (記号列の距離とシフト)">
                <p><InlineMath math="x = (0,1,0,1,\ldots)" /> と <InlineMath math="y = (0,1,1,0,\ldots)" /> では、最初に異なるのは第2成分なので <InlineMath math="d(x,y) = 2^{-2} = 1/4" /> である。<InlineMath math="\sigma(x) = (1,0,1,0,\ldots)" /> と <InlineMath math="\sigma(y) = (1,1,0,\ldots)" /> の距離は <InlineMath math="2^{-1} = 1/2" /> となり、シフトで距離が2倍に広がる。<InlineMath math="x = (0,1,0,1,\ldots)" /> は <InlineMath math="\sigma^2(x) = x" /> を満たす最小周期2の周期点である。</p>
            </ContentBox>
            <p className="leading-relaxed">この力学系の基本性質を、まとめて確かめます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (全シフトの性質)">
                <p>(1) <InlineMath math="(\Sigma_2,d)" /> はコンパクト距離空間で、<InlineMath math="\sigma" /> は連続である。</p>
                <p>(2) <InlineMath math="\sigma^n" /> の固定点はちょうど <InlineMath math="2^n" /> 個で、周期点は <InlineMath math="\Sigma_2" /> で稠密である。</p>
                <p>(3) <InlineMath math="\sigma" /> は稠密な軌道をもち、位相的混合的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 点列 <InlineMath math="x^{(j)}" /> に対し、第0成分が無限回同じ値をとるので、その部分列をとり、次に第1成分、…と対角線論法をとれば、収束する部分列が得られる。よってコンパクトである。<InlineMath math="d(x,y)\le2^{-n}" /> は、先頭の <InlineMath math="n" /> 成分の一致と同値で、このとき <InlineMath math="d(\sigma x,\sigma y)\le2^{-(n-1)}" /> となるので、<InlineMath math="\sigma" /> は連続（リプシッツ定数 <InlineMath math="2" />）である。</p>
                <p>(2) <InlineMath math="\sigma^n(x) = x" /> は <InlineMath math="x_{i+n} = x_i" /> と同値で、<InlineMath math="x" /> は先頭の <InlineMath math="n" /> 成分 <InlineMath math="(x_0,\ldots,x_{n-1})" /> で決まるので、<InlineMath math="2^n" /> 個である。任意の <InlineMath math="x" /> と <InlineMath math="n" /> に対し、先頭 <InlineMath math="n" /> 成分を繰り返した周期列は、<InlineMath math="x" /> との距離が <InlineMath math="2^{-n}" /> 以下なので、周期点は稠密である。</p>
                <p>(3) 有限の0-1列（語）をすべて並べて連結した列 <InlineMath math="z" /> をとる。任意の <InlineMath math="x" /> と <InlineMath math="n" /> に対し、<InlineMath math="x" /> の先頭 <InlineMath math="n" /> 成分が <InlineMath math="z" /> のある位置から現れ、<InlineMath math="\sigma^k(z)" /> が <InlineMath math="x" /> に <InlineMath math="2^{-n}" /> 以内に近づくので、<InlineMath math="z" /> の軌道は稠密である。混合性は、開集合が先頭の語 <InlineMath math="w" />（長さ <InlineMath math="m" />）で定まる筒集合 <InlineMath math="[w]" /> を含み、<InlineMath math="n\ge m" /> のとき <InlineMath math="\sigma^n([w]) = \Sigma_2" /> であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">全シフトは、周期点が稠密で、稠密軌道をもち、先頭の成分への鋭敏な依存性ももつ、典型的なカオス的な系の雛形です。次に、これが倍写像とどう結びつくかを見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">倍写像の符号化</h2>
            <p className="leading-relaxed">実数の2進展開は、倍写像の軌道の記号列による記述に他なりません。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (符号化写像による半共役)">
                <p>次の写像 <InlineMath math="\pi : \Sigma_2\to S^1" /> は、連続な全射で、倍写像 <InlineMath math="f(x) = 2x \bmod 1" /> に対して次を満たす。</p>
                <BlockMath math="\pi(x) = \sum_{i=0}^\infty\frac{x_i}{2^{i+1}} \bmod 1, \qquad \pi\circ\sigma = f\circ\pi" />
                <p><InlineMath math="\pi" /> は、2進有理数に対応する点で2対1、他の点では1対1である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連続性は、先頭 <InlineMath math="n" /> 成分が一致する2点の像の差が <InlineMath math="2^{-n}" /> 以下であることによる。全射性は、任意の実数が2進展開をもつことによる。<InlineMath math="2\pi(x)" /> の和は <InlineMath math="\displaystyle x_0+\sum_{i\ge1}x_i2^{-i}" /> で、整数 <InlineMath math="x_0" /> を除くと <InlineMath math="\displaystyle \sum_{j\ge0}x_{j+1}2^{-(j+1)} = \pi(\sigma x)" /> である。よって <InlineMath math="f(\pi(x)) = \pi(\sigma x)" /> を得る。</p>
                <p>2進有理数 <InlineMath math="t" /> は、有限展開と、末尾が <InlineMath math="1" /> の繰り返しの展開の2通りで表され、これが2対1を与える。他の点の展開は一意的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な数で、この対応を確かめます。</p>

            <ContentBox type="example" title="Example 2.4-2 (2進展開の2通りの表示)">
                <p>列 <InlineMath math="(0,1,1,1,\ldots)" /> は <InlineMath math="\pi = 0/2+1/4+1/8+\cdots = 1/2" /> で、列 <InlineMath math="(1,0,0,\ldots)" /> も <InlineMath math="\pi = 1/2" /> である。この2点は <InlineMath math="\Sigma_2" /> で異なり、<InlineMath math="f" /> で同じ点 <InlineMath math="1/2" /> から出発した軌道（<InlineMath math="1/2\to0\to0\to\cdots" />）に対応する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分シフトと位相的エントロピー</h2>
            <p className="leading-relaxed">力学系の複雑さを1つの数で測るのが、位相的エントロピーです。記号力学系では、許される有限語の個数の増え方として表されます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (部分シフトと位相的エントロピー)">
                <p><InlineMath math="\Sigma_2" /> の閉部分集合 <InlineMath math="X" /> で <InlineMath math="\sigma(X)\subset X" /> を満たすものを<b>部分シフト（subshift）</b>という。<InlineMath math="X" /> に属する列の先頭 <InlineMath math="n" /> 成分として現れる語の個数を <InlineMath math="p_n(X)" /> とするとき、次の極限を <InlineMath math="X" /> の<b>位相的エントロピー（topological entropy）</b>という。</p>
                <BlockMath math="h(X) = \lim_{n\to\infty}\frac{1}{n}\log p_n(X)" />
                <p>極限の存在は、<InlineMath math="p_{n+m}\le p_np_m" /> より <InlineMath math="\log p_n" /> が劣加法的であることから、フェケテの補題で保証される。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (全シフトと黄金比シフト)">
                <p>全シフトでは <InlineMath math="p_n = 2^n" /> なので、<InlineMath math="h(\Sigma_2) = \log2" /> である。</p>
                <p>1が2つ続かない列の全体を <InlineMath math="X_{\rm gm}" />（<b>黄金比シフト</b>）とする。長さ <InlineMath math="n" /> の許される語の個数を <InlineMath math="a_n" /> とすると、<InlineMath math="a_1 = 2" />、<InlineMath math="a_2 = 3" /> で、末尾が <InlineMath math="0" /> の語は <InlineMath math="a_{n-1}" /> 個、末尾が <InlineMath math="1" /> の語は直前が <InlineMath math="0" /> なので <InlineMath math="a_{n-2}" /> 個であり（許される語は、末尾に <InlineMath math="0" /> を続ければ <InlineMath math="X_{\rm gm}" /> の列に延長できるので <InlineMath math="p_n = a_n" /> である）、<InlineMath math="a_n = a_{n-1}+a_{n-2}" /> を満たす。フィボナッチ数列の漸化式から <InlineMath math="a_n\sim c\,\varphi^n" />（<InlineMath math="\varphi = (1+\sqrt5)/2" />）で、</p>
                <BlockMath math="h(X_{\rm gm}) = \log\frac{1+\sqrt5}{2}\approx0.4812" />
                <p>である。全シフトの <InlineMath math="\log2\approx0.6931" /> より小さい。</p>
            </ContentBox>
            <p className="leading-relaxed">部分シフトに含まれる列が少ないほど、エントロピーは小さくなります。一般の事実を1つ示します。</p>

            <ContentBox type="proposition" title="Proposition 2.4-3 (エントロピーの単調性と上限)">
                <p>部分シフト <InlineMath math="X\subset Y\subset\Sigma_2" /> について <InlineMath math="h(X)\le h(Y)\le\log2" /> である。さらに、周期点の数 <InlineMath math="|\mathrm{Fix}(\sigma^n|_X)|" /> が <InlineMath math="p_n(X)" /> 以下であるので、<InlineMath math="\displaystyle \limsup_{n\to\infty}\frac1n\log|\mathrm{Fix}(\sigma^n|_X)|\le h(X)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X\subset Y" /> なら語の個数は <InlineMath math="p_n(X)\le p_n(Y)\le2^n" /> で、対数をとって <InlineMath math="n" /> で割り極限をとると最初の主張を得る。<InlineMath math="\sigma^n" /> の固定点 <InlineMath math="x\in X" /> は、先頭の <InlineMath math="n" /> 成分で決まるので、固定点の個数は <InlineMath math="p_n(X)" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後に、位相的エントロピーの一般的な定義との関係に触れます。</p>

            <ContentBox type="remark" title="位相的エントロピーの一般の定義と区間写像">
                <p>コンパクト距離空間上の連続写像 <InlineMath math="f" /> には、<InlineMath math="n" /> ステップまでの軌道を <InlineMath math="\varepsilon" /> 以上の精度で区別できる点の個数の増加率として、位相的エントロピー <InlineMath math="h(f)" /> が定義されます（ボーウェンとディナブルクの定義）。位相共役な写像は、同じエントロピーをもちます。部分シフトの場合は、この一般の定義が Definition 2.4-2 と一致します。区間写像では、エントロピーが正であることと、<InlineMath math="2" /> の冪でない周期の周期点をもつことが同値であることが知られており、シャルコフスキーの定理（Theorem 2.2-2）の定量的な精密化になっています。倍写像のエントロピーは <InlineMath math="\log2" /> で、全シフトと同じです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>全シフトは、周期点が稠密で、稠密軌道をもち、混合的なコンパクト距離空間上の力学系である（Definition 2.4-1、Proposition 2.4-1）。</li>
                    <li>倍写像は、符号化写像による全シフトの商である（Proposition 2.4-2）。</li>
                    <li>位相的エントロピーは、許される語の個数の指数的な増え方で、全シフトで <InlineMath math="\log2" />、黄金比シフトで <InlineMath math="\log\varphi" /> である（Definition 2.4-2、Example 2.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
