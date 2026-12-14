import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DeRhamTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コホモロジーは微分形式で定義しましたが、図形の側から「穴」を数える方法もあります。ド・ラームの定理は、2つの方法が同じ答えを与えると述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">コホモロジーの次元が穴の数を表すという直観を、正確にします。図形の中の閉じた鎖で、何かの境界になっていないものが、穴を捉えます。</p>
            <p className="leading-relaxed">この考えがホモロジーです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">特異立方体とホモロジー</h2>
            <p className="leading-relaxed">図形を、立方体からの写像の形式的な和で表します。</p>

            <ContentBox type="definition" title="Definition 8.5-1 (滑らかな特異ホモロジー)">
                <p><InlineMath math="[0,1]^k" /> の近傍からの滑らかな写像 <InlineMath math="c" /> を<b>特異 <InlineMath math="k" /> 立方体</b>という。ある座標によらないものを退化立方体という。立方体の整数係数の形式和を、退化立方体で割った群を <InlineMath math="C_k(M)" /> とする。<InlineMath math="i" /> 番目の座標を <InlineMath math="\varepsilon \in \{0,1\}" /> に固定した面を <InlineMath math="c_{i,\varepsilon}" /> として、境界を</p>
                <BlockMath math="\partial c = \sum_{i=1}^k\sum_{\varepsilon=0,1} (-1)^{i+\varepsilon}c_{i,\varepsilon}" />
                <p>と定める。<InlineMath math="H_k(M) = \mathrm{Ker}\,\partial/\mathrm{Im}\,\partial" /> を<b>（滑らかな）特異ホモロジー群</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-1 (円周の1周)">
                <p><InlineMath math="c(t) = (\cos 2\pi t, \sin 2\pi t)" /> は <InlineMath math="S^1" /> の特異 <InlineMath math="1" /> 立方体で、<InlineMath math="\partial c = c(1) - c(0) = 0" /> である。よって <InlineMath math="c" /> は <InlineMath math="H_1(S^1)" /> の元を定める。</p>
            </ContentBox>
            <p className="leading-relaxed">この定義では <InlineMath math="\partial \circ \partial = 0" /> です。面の面は2通りの順で現れ、<InlineMath math="j \ge i" /> のとき <InlineMath math="(c_{i,\varepsilon})_{j,\delta} = (c_{j+1,\delta})_{i,\varepsilon}" /> で、符号が逆になって打ち消すからです。また、退化立方体の境界は退化立方体の和になるので、<InlineMath math="\partial" /> は <InlineMath math="C_k" /> で定まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">形式を鎖の上で積分すると、ストークスの定理により、値は類だけで定まります。解析的な対象と幾何的な対象が、積分を通して対になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">積分による対応</h2>

            <ContentBox type="lemma" title="Lemma 8.5-1 (立方体上のストークスの定理)">
                <p><InlineMath math="\displaystyle \int_c\omega = \int_{[0,1]^k}c^*\omega" /> とし、和には線形に広げる。<InlineMath math="(k-1)" />-形式 <InlineMath math="\omega" /> に対して次が成り立つ。</p>
                <BlockMath math="\int_cd\omega = \int_{\partial c}\omega" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>退化立方体では <InlineMath math="c^*\omega = 0" /> なので、積分は <InlineMath math="C_k" /> で定まる。<InlineMath math="\displaystyle c^*\omega = \sum_jf_j\,dx^1 \wedge \cdots \widehat{dx^j} \cdots \wedge dx^k" /> とする。Lemma 7.3-1 より</p>
                <BlockMath math="\int_cd\omega = \sum_j(-1)^{j-1} \int\bigl(f_j|_{x^j=1} - f_j|_{x^j=0}\bigr)" />
                <p>である。面 <InlineMath math="c_{j,\varepsilon}" /> への引き戻しで残るのは <InlineMath math="f_j" /> の項だけなので、右辺は <InlineMath math="\displaystyle \sum(-1)^{j+\varepsilon}\int_{c_{j,\varepsilon}}\omega" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積分は、形式と鎖の組に数を対応させます。</p>

            <ContentBox type="definition" title="Definition 8.5-2 (ド・ラーム写像)">
                <p><InlineMath math="H^k(M;\mathbb{R}) = \mathrm{Hom}(H_k(M), \mathbb{R})" /> を実係数の<b>特異コホモロジー</b>という。<InlineMath math="I[\omega]" /> を、<InlineMath math="\displaystyle [z] \mapsto \int_z\omega" /> で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-2 (周期)">
                <p>角の形式と Example 8.5-1 の <InlineMath math="c" /> では <InlineMath math="\displaystyle \int_cd\theta = 2\pi" /> である。この値を <InlineMath math="d\theta" /> の <InlineMath math="c" /> に関する<b>周期</b>という。周期が <InlineMath math="0" /> でないので、<InlineMath math="d\theta" /> は完全でない。</p>
            </ContentBox>
            <p className="leading-relaxed">Lemma 8.5-1 より、<InlineMath math="I" /> は well-defined です。閉形式の境界上の積分は <InlineMath math="\displaystyle \int_{\partial b}\omega = \int_bd\omega = 0" />、完全形式の閉じた鎖上の積分は <InlineMath math="\displaystyle \int_zd\eta = \int_{\partial z}\eta = 0" /> だからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定理は、2つの異なる方法で定義した空間の次元が一致することを述べています。一方は微分の情報、他方は図形の情報だけを使っています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ド・ラームの定理</h2>

            <ContentBox type="theorem" title="Theorem 8.5-1 (ド・ラームの定理)">
                <p>任意の滑らかな多様体 <InlineMath math="M" /> とすべての <InlineMath math="k" /> に対し、<InlineMath math="I : H^k_{\mathrm{dR}}(M) \to H^k(M;\mathbb{R})" /> は同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>概略を述べる。</b> 第1に、<InlineMath math="\mathbb{R}^n" /> の凸開集合では、両辺とも <InlineMath math="0" /> 次が <InlineMath math="\mathbb{R}" />、他が <InlineMath math="0" /> で、<InlineMath math="I" /> は同型である。第2に、特異コホモロジーもマイヤー＝ビートリス完全系列をもち、<InlineMath math="I" /> は2つの系列の写像と可換である。したがって <InlineMath math="U" />、<InlineMath math="V" />、<InlineMath math="U \cap V" /> で同型ならば、5項補題により <InlineMath math="U \cup V" /> でも同型になる。第3に、どの有限個の共通部分も空か凸開集合に微分同相となる開被覆（良い被覆）があれば、開集合の個数に関する帰納法でコンパクトな場合が従う。一般の場合は、可算個の開集合に分ける極限の議論による。特異ホモロジーの系列と良い被覆の存在の証明には、本科目の範囲を超える準備が必要である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理により、微分形式で計算した次元は、位相だけで決まる量であることがわかります。滑らかな構造の取り方にもよりません。</p>

            <ContentBox type="example" title="Example 8.5-3 (トーラスの周期)">
                <p><InlineMath math="T^2" /> の2つの円周 <InlineMath math="c_1, c_2" /> に対し、<InlineMath math="d\theta_1/2\pi" />、<InlineMath math="d\theta_2/2\pi" /> の周期の行列は単位行列である。<InlineMath math="H^1" /> は2次元（Example 8.4-1）なので、周期をとる写像は <InlineMath math="H^1" /> から <InlineMath math="\mathbb{R}^2" /> への同型になる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="代数的トポロジーへ">
                <p>代数的トポロジーでは、単体からの写像を使って特異ホモロジーを定義し、連続写像の範囲でその性質を調べます。滑らかな立方体を使ったここでの定義と、同じ群が得られます。ド・ラームの定理は、解析と位相を結ぶ定理の出発点で、ホッジ理論や指数定理へと発展します。</p>
            </ContentBox>
            <p className="leading-relaxed">本章で、微分形式を使って空間の大域的な形を調べる方法を学びました。この考えは、多様体論の先の幾何学で繰り返し現れます。</p>

            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>特異ホモロジーは、閉じた鎖を境界で割った群である（Definition 8.5-1）。</li>
                    <li>形式の積分は、ストークスの定理により、コホモロジーと特異ホモロジーの組合せを定める（Lemma 8.5-1）。</li>
                    <li>ド・ラームコホモロジーは実係数の特異コホモロジーと同型である（Theorem 8.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
