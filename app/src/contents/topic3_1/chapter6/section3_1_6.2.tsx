import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DivergenceTheoremProof() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §6.1 で述べた発散定理の証明を完成させます。方針は §4.2 のグリーンの定理の証明と同じで、各成分を別々に扱い、フビニの定理と微分積分学の基本定理に帰着させます。後半では、より一般の立体に定理を広げます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標準領域での証明</h2>

            <p className="leading-relaxed">定理の両辺は、ベクトル場の3つの成分について足し合わせた形をしています。そこで、<InlineMath math="F_1, F_2, F_3" /> の項を別々に示します。<InlineMath math="F_3" /> の項には <InlineMath math="z" /> に関する偏微分が現れるので、先に <InlineMath math="z" /> で積分できる形に立体を表すと都合がよくなります。ほかの2つの成分は、座標の役割を入れ替えれば同じ議論になります。</p>

            <p>
                §6.1 で導入した立体の型に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (標準領域)">
                <p>有界閉領域 <InlineMath math="D \subset \mathbb{R}^2" /> と、<InlineMath math="D" /> 上で連続かつ <InlineMath math="D" /> の内部で（有限個の区分的に滑らかな曲線を除いて）<InlineMath math="C^1" /> 級の関数 <InlineMath math="\varphi_1 \le \varphi_2" /> によって</p>
                <BlockMath math="V = \{(x, y, z) \mid (x, y) \in D,\ \varphi_1(x, y) \le z \le \varphi_2(x, y)\}" />
                <p className="mt-2">と表され、境界 <InlineMath math="\partial V" /> が区分的に滑らかな閉曲面である立体を、<b><InlineMath math="z" /> 方向に単純な領域</b>という。<InlineMath math="x" /> 方向、<InlineMath math="y" /> 方向に単純な領域も同様に定める。3つの方向のいずれにも単純な領域を<b>標準領域（standard region）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (標準領域の例)">
                <p>(1) 半径 <InlineMath math="R" /> の球は、<InlineMath math="D = \{x^2 + y^2 \le R^2\}" />、<InlineMath math="\varphi_{1,2} = \mp\sqrt{R^2 - x^2 - y^2}" /> で <InlineMath math="z" /> 方向に単純であり、対称性から <InlineMath math="x" />、<InlineMath math="y" /> 方向にも単純なので、標準領域である。</p>
                <p className="mt-2">(2) 直方体 <InlineMath math="[a_1, b_1] \times [a_2, b_2] \times [a_3, b_3]" /> は、どの方向にも定数関数を上下の境界として表せるので、標準領域である。</p>
                <p className="mt-2">(3) 円柱 <InlineMath math="\{x^2 + y^2 \le R^2,\ 0 \le z \le H\}" /> は、<InlineMath math="z" /> 方向には <InlineMath math="\varphi_1 = 0" />、<InlineMath math="\varphi_2 = H" /> で単純であり、<InlineMath math="x" /> 方向には <InlineMath math="D = [-R, R] \times [0, H]" />（<InlineMath math="(y, z)" /> の領域）上で <InlineMath math="\mp\sqrt{R^2 - y^2} \le x \le \sqrt{R^2 - y^2}" /> と表せる。<InlineMath math="y" /> 方向も同様なので、標準領域である。</p>

            </ContentBox>

            <p>
                <InlineMath math="z" /> 方向に単純な領域では、<InlineMath math="F_3" /> の項について次が成り立ちます。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 6.2-1 (<InlineMath math="z" /> 成分の等式)</span>}>
                <p><InlineMath math="V" /> を <InlineMath math="z" /> 方向に単純な領域、<InlineMath math="F_3" /> を <InlineMath math="V" /> を含む開集合上の <InlineMath math="C^1" /> 級関数、<InlineMath math="\mathbf{n} = (n_1, n_2, n_3)" /> を <InlineMath math="\partial V" /> の外向き単位法線とすると</p>
                <BlockMath math="\iiint_V \frac{\partial F_3}{\partial z}\,dV = \iint_{\partial V} F_3\,n_3\,dS" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>フビニの定理で <InlineMath math="z" /> について先に積分し、微分積分学の基本定理を用いると</p>
                <BlockMath math="\begin{aligned} &\iiint_V \frac{\partial F_3}{\partial z}\,dV \\ &\quad = \iint_D \Big(F_3(x, y, \varphi_2(x, y)) \\ &\qquad - F_3(x, y, \varphi_1(x, y))\Big)\,dx\,dy \end{aligned}" />
                <p className="mt-2">である。一方、<InlineMath math="\partial V" /> は上面 <InlineMath math="S_2" />（グラフ <InlineMath math="z = \varphi_2" />）、底面 <InlineMath math="S_1" />（グラフ <InlineMath math="z = \varphi_1" />）、側面 <InlineMath math="S_0 = \{(x, y) \in \partial D,\ \varphi_1 \le z \le \varphi_2\}" /> からなる（<InlineMath math="S_0" /> は退化していてもよい）。</p>
                <p className="mt-2">側面 <InlineMath math="S_0" /> は鉛直な直線を集めた面なので、その法線は水平であり <InlineMath math="n_3 = 0" /> である。よって <InlineMath math="S_0" /> 上の積分は <InlineMath math="0" /> である。</p>
                <p className="mt-2">上面 <InlineMath math="S_2" /> では外向き法線は上向きである。Proposition 5.4-1 (3) をベクトル場 <InlineMath math="(0, 0, F_3)" /> に適用すると、<InlineMath math="F_1 = F_2 = 0" /> なので <InlineMath math="\varphi_2" /> の偏導関数は現れず</p>
                <BlockMath math="\iint_{S_2} F_3\,n_3\,dS = \iint_D F_3(x, y, \varphi_2(x, y))\,dx\,dy" />
                <p className="mt-2">である。<InlineMath math="\varphi_2" /> が <InlineMath math="D" /> の境界や内部の有限個の曲線上で微分可能でない場合も、右辺の被積分関数は <InlineMath math="D" /> 上で連続かつ有界なので、<InlineMath math="D" /> をそれらの曲線で切り分け、各部分の内側の領域で計算して極限をとれば同じ式が得られる。底面 <InlineMath math="S_1" /> では外向き法線は下向きなので、Proposition 5.4-1 (2) より符号が反転して <InlineMath math="\displaystyle \iint_{S_1} F_3\,n_3\,dS = -\iint_D F_3(x, y, \varphi_1(x, y))\,dx\,dy" /> である。これらを加えると、最初の式の右辺に一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明では、立体の境界を下の面、上の面、側面に分けます。側面では法線が水平なので <InlineMath math="n_3 = 0" /> となり、寄与しません。上の面と下の面の寄与の差が、<InlineMath math="z" /> に関する積分の両端の値の差に対応します。</p>

            <p>
                単位球で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (単位球での確認)">
                <p>単位球 <InlineMath math="V" /> と <InlineMath math="F_3 = z" /> を考える。左辺は <InlineMath math="\displaystyle \iiint_V 1\,dV = 4\pi/3" /> である。右辺は、単位球面上で <InlineMath math="\mathbf{n} = \mathbf{r}" /> より <InlineMath math="n_3 = z" /> なので <InlineMath math="\displaystyle \iint_{\partial V} z^2\,dS" /> であり、Example 5.3-1（<InlineMath math="R = 1" />）より <InlineMath math="4\pi/3" /> である。両辺は一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の領域への拡張</h2>

            <p>
                球殻のように標準領域でない立体でも、標準領域に切り分けられれば発散定理が成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (分割できる立体での発散定理)">
                <p>有界閉領域 <InlineMath math="V" /> が有限個の標準領域 <InlineMath math="V_1, \ldots, V_m" /> に分割されているとする。すなわち <InlineMath math="V = V_1 \cup \cdots \cup V_m" /> であり、<InlineMath math="i \neq j" /> のとき <InlineMath math="V_i \cap V_j" /> は <InlineMath math="V_i, V_j" /> の境界の一部に含まれるとする。<InlineMath math="\mathbf{F}" /> を <InlineMath math="V" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場とすると</p>
                <BlockMath math="\iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} = \iiint_V \mathrm{div}\,\mathbf{F}\,dV" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="V_k" /> に Theorem 6.1-1 を適用して加える。右辺の和は、<InlineMath math="V_i \cap V_j" /> が体積 <InlineMath math="0" /> の集合なので <InlineMath math="\displaystyle \iiint_V" /> に等しい。左辺の和に現れる各 <InlineMath math="\partial V_k" /> は、<InlineMath math="\partial V" /> の一部と、他の小立体との共通の面（切り口）からなる。切り口の面は隣り合う2つの小立体の境界に属し、それぞれの外向き法線は互いに逆向きである。Proposition 5.4-1 (2) より、この面を通る2つの流束は打ち消し合う。残るのは <InlineMath math="\partial V" /> の部分であり、そこでは各 <InlineMath math="V_k" /> の外向き法線と <InlineMath math="V" /> の外向き法線が一致するので、左辺の和は <InlineMath math="\displaystyle \iint_{\partial V} \mathbf{F} \cdot d\mathbf{S}" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分割で現れる内部の面では、隣り合う2つの立体の外向き法線が互いに逆向きになります。そのため、内部の面の面積分は打ち消し合い、もとの境界の分だけが残ります。体積積分のほうは、各部分の値を足せば全体の値になります。</p>

            <p>
                内側にも境界をもつ立体で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (球殻での確認)">
                <p>球殻 <InlineMath math="V = \{a \le r \le b\}" />（<InlineMath math="0 < a < b" />）は、座標平面で8つの部分に切り分けると、それぞれが標準領域になる。<InlineMath math="\mathbf{F} = \mathbf{r}" /> とすると、右辺は <InlineMath math="3 \cdot (4\pi/3)(b^3 - a^3) = 4\pi(b^3 - a^3)" /> である。左辺について、外側の球面 <InlineMath math="r = b" /> では外向き法線は <InlineMath math="\hat{\mathbf{e}}_r" /> で <InlineMath math="\mathbf{F} \cdot \mathbf{n} = b" /> なので流束は <InlineMath math="b \cdot 4\pi b^2 = 4\pi b^3" /> である。内側の球面 <InlineMath math="r = a" /> では、<InlineMath math="V" /> の外向き法線は原点を向く <InlineMath math="-\hat{\mathbf{e}}_r" /> なので <InlineMath math="\mathbf{F} \cdot \mathbf{n} = -a" /> であり、流束は <InlineMath math="-4\pi a^3" /> である。合計は <InlineMath math="4\pi(b^3 - a^3)" /> となり一致する。</p>

            </ContentBox>

            <p>
                本章で示した発散定理は、より大きな理論の一部です。
            </p>

            <ContentBox type="remark" title="一般のストークスの定理への統一">
                <p>グリーンの定理、発散定理、Chapter 7 のストークスの定理は、いずれも「領域上の微分の積分 = 境界上の積分」という形をしています。微分形式 <InlineMath math="\omega" /> と多様体 <InlineMath math="M" /> を用いると、これらはすべて <InlineMath math="\displaystyle \int_M d\omega = \int_{\partial M} \omega" /> という1つの式（一般のストークスの定理）の特別な場合になります。この統一的な理論は多様体論で扱います。本章の証明が座標ごとの計算に頼っているのは、この一般論を使わずに済ませるためです。</p>

            </ContentBox>

            <p className="leading-relaxed">球殻の内側の球面では、立体から見た外向きの法線は、球の中心の側を指します。向きを取り違えないように注意してください。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="z" /> 方向に単純な領域では <InlineMath math="\displaystyle \iiint_V \partial F_3/\partial z\,dV = \iint_{\partial V} F_3 n_3\,dS" /> が成り立つ。証明では側面で <InlineMath math="n_3 = 0" /> となり、上面と底面の寄与だけが残る。</li>
                    <li>3方向に単純な標準領域では、3つの等式を加えて発散定理が得られる。</li>
                    <li>標準領域に分割できる立体では、切り口の面を通る流束が打ち消し合うので、発散定理が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
