import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function RegularValueTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">球面は <InlineMath math="x^2 + y^2 + z^2 = 1" /> という方程式で定まります。方程式の解の全体がいつ多様体になるかを与えるのが、正則値定理です。多くの多様体はこの方法で構成されます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">未知数が <InlineMath math="m" /> 個で方程式が <InlineMath math="n" /> 本あれば、解の集合の次元は <InlineMath math="m - n" /> と期待されます。この期待が正しくなるための条件が、各解において方程式が独立であることです。</p>
            <p className="leading-relaxed">この独立性を、微分が全射であるという形で述べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">正則値</h2>

            <ContentBox type="definition" title="Definition 3.4-1 (正則点と正則値)">
                <p>滑らかな <InlineMath math="F : M \to N" /> について、<InlineMath math="dF_p" /> が全射である点 <InlineMath math="p" /> を<b>正則点（regular point）</b>、そうでない点を<b>臨界点（critical point）</b>という。<InlineMath math="q \in N" /> の逆像がすべて正則点からなるとき、<InlineMath math="q" /> を<b>正則値（regular value）</b>という。そうでない値を臨界値という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (高さ関数)">
                <p><InlineMath math="f(x,y,z) = x^2 + y^2 + z^2" /> の微分は <InlineMath math="(2x,2y,2z)" /> で、原点以外で全射である。よって <InlineMath math="0" /> 以外の実数は正則値で、<InlineMath math="0" /> は臨界値である。逆像が空である負の数も正則値とする。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>高さ関数の正則値と臨界値。</>}>
                <Fig3_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">正則値の条件は、逆像のすべての点で微分が全射であることを要求します。逆像が空の値は、条件を調べる点がないので、自動的に正則値になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">正則値定理</h2>

            <ContentBox type="theorem" title="Theorem 3.4-1 (正則値定理)">
                <p><InlineMath math="F : M \to N" /> を滑らか、<InlineMath math="\dim M = m" />、<InlineMath math="\dim N = n" /> とし、<InlineMath math="q" /> を正則値とする。<InlineMath math="S = F^{-1}(q)" /> が空でなければ、<InlineMath math="S" /> は <InlineMath math="m-n" /> 次元の部分多様体で、次が成り立つ。</p>
                <BlockMath math="T_pS = \mathrm{Ker}\,dF_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p \in S" /> では <InlineMath math="dF_p" /> が全射なので、Corollary 3.2-1 (2) と同じく、<InlineMath math="p" /> の近くで <InlineMath math="F" /> は <InlineMath math="(x,y) \mapsto x" />、<InlineMath math="x \in \mathbb{R}^n" /> の形になる（<InlineMath math="q" /> の座標を <InlineMath math="0" /> とする）。このとき <InlineMath math="S" /> は <InlineMath math="x = 0" /> で与えられるので、部分多様体である。<InlineMath math="F" /> は <InlineMath math="S" /> 上で定値なので <InlineMath math="dF_p(T_pS) = 0" />、すなわち <InlineMath math="T_pS \subset \mathrm{Ker}\,dF_p" /> である。次元はともに <InlineMath math="m - n" /> なので一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これは陰関数定理の多様体版です。いくつかの変数を残りの変数の関数として解けることを、座標の取り替えとして述べています。</p>

            <ContentBox type="example" title="Example 3.4-2 (球面)">
                <p><InlineMath math="S^n = f^{-1}(1)" />、<InlineMath math="f(x) = |x|^2" /> は部分多様体で、<InlineMath math="T_pS^n = \mathrm{Ker}\,df_p = \{v \mid \langle p, v\rangle = 0\}" /> である。接ベクトルは位置ベクトルに直交する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-3 (直交群)">
                <p><InlineMath math="F(A) = A^\top A" /> を、<InlineMath math="n" /> 次行列から対称行列の空間への写像とする。<InlineMath math="F^{-1}(I) = O(n)" /> である。</p>
                <BlockMath math="dF_A(H) = A^\top H + H^\top A" />
                <p><InlineMath math="A \in O(n)" /> と対称行列 <InlineMath math="S" /> に対し <InlineMath math="H = AS/2" /> とすると <InlineMath math="dF_A(H) = S" /> なので、<InlineMath math="I" /> は正則値である。よって <InlineMath math="O(n)" /> は <InlineMath math="n(n-1)/2" /> 次元の部分多様体で、<InlineMath math="T_IO(n)" /> は交代行列の全体である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="O(n)" /> の積と逆元をとる写像は、行列の演算を制限したものです。Proposition 3.3-2 より滑らかなので、<InlineMath math="O(n)" /> はリー群です。同様に、<InlineMath math="\det A = 1" /> の行列の群 <InlineMath math="SL(n,\mathbb{R})" /> もリー群です。Example 2.3-2 より <InlineMath math="d(\det)_A" /> は <InlineMath math="0" /> でないので、<InlineMath math="1" /> は正則値だからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">直交群の例では、方程式の本数を数え違えないように、値域を対称行列の空間にとります。値域を全行列にすると、微分が全射にならず、定理が使えません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">仮定が必要な理由</h2>
            <p className="leading-relaxed">臨界値の逆像は、多様体になることもならないこともあります。</p>

            <ContentBox type="example" title="Example 3.4-4 (臨界値の逆像)">
                <p><InlineMath math="x^2 - y^2 = 0" /> は交差する2直線で、原点で多様体でない。<InlineMath math="y^2 - x^3 = 0" /> は原点で尖る曲線で、部分多様体でない。一方 <InlineMath math="x^2 = 0" /> は直線で部分多様体だが、<InlineMath math="\mathrm{Ker}\,df_p" /> は平面全体になり、接空間と一致しない。</p>
            </ContentBox>
            <p className="leading-relaxed">どれも原点が臨界点です。正則値の条件は十分条件であって、必要条件ではないことに注意します。</p>

            <ContentBox type="remark" title="臨界値は少ない">
                <p>滑らかな写像の臨界値の集合は、測度が <InlineMath math="0" /> です（サードの定理）。したがって「ほとんどすべての」値の逆像は部分多様体になります。この定理と、その横断性への応用は微分トポロジーで扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">正則値定理は、多様体の例を大量に作り出す方法です。次章では、各点の接ベクトルをまとめたベクトル場を調べます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>逆像のすべての点で微分が全射な値を正則値という（Definition 3.4-1）。</li>
                    <li>正則値の逆像は部分多様体で、接空間は微分の核である（Theorem 3.4-1）。</li>
                    <li>球面、直交群、特殊線形群はこの方法で得られる（Example 3.4-2、Example 3.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
