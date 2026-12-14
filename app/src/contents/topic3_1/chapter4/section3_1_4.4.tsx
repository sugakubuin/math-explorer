import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function VectorFormsOfGreen() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                グリーンの定理は、成分 <InlineMath math="P, Q" /> を使った式でした。本節では、これを平面のベクトル場 <InlineMath math="\mathbf{F} = (F_1, F_2)" /> の言葉で書き直します。すると、回転を使う形と発散を使う形の2通りの読み方ができ、それぞれ Chapter 7 のストークスの定理と Chapter 6 のガウスの発散定理の2次元版になっています。以下、<InlineMath math="D" /> はグリーンの定理が成り立つ有界閉領域とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転形式（2次元のストークスの定理）</h2>

            <p>
                まず、境界に沿った循環を考えます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (循環と回転)">
                <p><InlineMath math="\mathbf{F} = (F_1, F_2)" /> を <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場とすると</p>
                <BlockMath math="\oint_{\partial D} \mathbf{F} \cdot d\mathbf{r} = \iint_D \left(\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y}\right)dx\,dy" />
                <p className="mt-2">が成り立つ。被積分関数は、<InlineMath math="\mathbf{F}" /> を空間のベクトル場 <InlineMath math="(F_1, F_2, 0)" /> とみたときの回転の <InlineMath math="z" /> 成分である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \oint_{\partial D} \mathbf{F} \cdot d\mathbf{r} = \oint_{\partial D} F_1\,dx + F_2\,dy" /> なので、グリーンの定理で <InlineMath math="P = F_1" />、<InlineMath math="Q = F_2" /> とおけばよい。回転の <InlineMath math="z" /> 成分であることは、Definition 1.3-1 で <InlineMath math="F_3 = 0" /> とし、<InlineMath math="F_1, F_2" /> が <InlineMath math="z" /> によらないとすれば得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">回転形式の右辺に現れる量は、<InlineMath math="\mathbf{F}" /> を空間の場とみなしたときの回転の第3成分です。内部の各点の小さな渦を足し合わせると、境界に沿った循環になる、と読むことができます。</p>

            <p>
                循環を両辺から計算してみます。
            </p>

            <ContentBox type="example" title="Example 4.4-1 (単位円に沿った循環)">
                <p><InlineMath math="\mathbf{F} = (x - y, x + y)" /> と単位円板 <InlineMath math="D" /> を考える。左辺は、<InlineMath math="(\cos t, \sin t)" /> に沿って</p>
                <BlockMath math="\begin{aligned} \mathbf{F} \cdot \mathbf{r}' &= (\cos t - \sin t)(-\sin t) + (\cos t + \sin t)\cos t \\ &= \sin^2 t + \cos^2 t = 1 \end{aligned}" />
                <p className="mt-2">なので <InlineMath math="2\pi" /> である。右辺は <InlineMath math="\partial F_2/\partial x - \partial F_1/\partial y = 1 - (-1) = 2" /> より <InlineMath math="2\pi" /> であり、一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">接線成分を積分すると循環が、法線成分を積分すると流出量が得られます。同じ境界と同じ場でも、どの成分を取り出すかによって、異なる量を測ることになります。次は法線成分を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">発散形式（2次元の発散定理）</h2>

            <p>
                次に、境界を横切って外へ流れ出る量を考えます。そのために外向きの法線ベクトルを定義します。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (外向き単位法線と流出量)">
                <p>正の向きにたどった <InlineMath math="\partial D" /> の正則な点で、単位接ベクトルを <InlineMath math="\mathbf{T} = (T_1, T_2)" /> とする。</p>
                <BlockMath math="\mathbf{n} = (T_2, -T_1)" />
                <p className="mt-2">を<b>外向き単位法線ベクトル（outward unit normal）</b>という。これは <InlineMath math="\mathbf{T}" /> を右に <InlineMath math="90^\circ" /> 回転させたもので、Definition 4.1-1 の内向きのベクトル <InlineMath math="(-T_2, T_1)" /> の <InlineMath math="-1" /> 倍である。連続なベクトル場 <InlineMath math="\mathbf{F}" /> に対して、スカラー場の線積分</p>
                <BlockMath math="\oint_{\partial D} \mathbf{F} \cdot \mathbf{n}\,ds" />
                <p className="mt-2">を、<InlineMath math="\partial D" /> を通って <InlineMath math="D" /> から外へ出る <InlineMath math="\mathbf{F}" /> の<b>流出量（flux）</b>という。境界のパラメータ表示を <InlineMath math="(x(t), y(t))" /> とすると <InlineMath math="\mathbf{n}\,ds = (y'(t), -x'(t))\,dt" /> なので、流出量は <InlineMath math="\displaystyle \oint_{\partial D} F_1\,dy - F_2\,dx" /> に等しい。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (単位円の外向き法線)">
                <p>単位円を反時計回りに <InlineMath math="(\cos t, \sin t)" /> とたどると、<InlineMath math="\mathbf{T} = (-\sin t, \cos t)" /> なので <InlineMath math="\mathbf{n} = (\cos t, -(-\sin t)) = (\cos t, \sin t)" /> である。これは位置ベクトルそのものであり、確かに円の外側を向いている。</p>

            </ContentBox>

            <p>
                流出量は、発散の二重積分で表されます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (流出量と発散)">
                <p><InlineMath math="\mathbf{F} = (F_1, F_2)" /> を <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場とすると</p>
                <BlockMath math="\oint_{\partial D} \mathbf{F} \cdot \mathbf{n}\,ds = \iint_D \left(\frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y}\right)dx\,dy = \iint_D \mathrm{div}\,\mathbf{F}\,dx\,dy" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Definition 4.4-1 より、左辺は <InlineMath math="\displaystyle \oint_{\partial D} (-F_2)\,dx + F_1\,dy" /> である。グリーンの定理で <InlineMath math="P = -F_2" />、<InlineMath math="Q = F_1" /> とおくと、<InlineMath math="\partial Q/\partial x - \partial P/\partial y = \partial F_1/\partial x + \partial F_2/\partial y" /> となり、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">発散形式は、回転形式を別の場に適用したものと考えることもできます。場 <InlineMath math="(-F_2, F_1)" /> の循環が、もとの場の流出量になるからです。したがって、2つの形式は、同じグリーンの定理の2通りの表現です。</p>

            <p>
                放射状の場で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.4-3 (円板からの流出量)">
                <p><InlineMath math="\mathbf{F} = (x, y)" /> と半径 <InlineMath math="R" /> の円板 <InlineMath math="D" /> を考える。境界上では <InlineMath math="\mathbf{n} = (x, y)/R" /> なので <InlineMath math="\mathbf{F} \cdot \mathbf{n} = (x^2 + y^2)/R = R" /> であり、流出量は <InlineMath math="R \cdot 2\pi R = 2\pi R^2" /> である。右辺は <InlineMath math="\mathrm{div}\,\mathbf{F} = 2" /> より <InlineMath math="2 \cdot \pi R^2 = 2\pi R^2" /> であり、一致する。</p>

            </ContentBox>

            <p>
                2つの形式は、それぞれ空間の積分定理へとつながっています。
            </p>

            <ContentBox type="remark" title="積分定理の統一的な見方">
                <p>回転形式 <InlineMath math="\displaystyle \oint_{\partial D} \mathbf{F} \cdot d\mathbf{r} = \iint_D (\mathrm{rot}\,\mathbf{F})_3\,dx\,dy" /> は、空間内の曲面に対する Chapter 7 のストークスの定理の平面版です。発散形式 <InlineMath math="\displaystyle \oint_{\partial D} \mathbf{F} \cdot \mathbf{n}\,ds = \iint_D \mathrm{div}\,\mathbf{F}\,dx\,dy" /> は、空間の立体に対する Chapter 6 のガウスの発散定理の平面版です。どちらも「領域の内部での微分の積分が、境界での値の積分に等しい」という形をしており、1変数の微分積分学の基本定理 <InlineMath math="\displaystyle \int_a^b f'(x)\,dx = f(b) - f(a)" /> の一般化です。これらは、微分形式を用いて多様体論で1つのストークスの定理に統一されます。</p>

            </ContentBox>

            <p className="leading-relaxed">領域全体で発散が <InlineMath math="0" /> の場では流出量が <InlineMath math="0" /> になり、回転が <InlineMath math="0" /> の場では循環が <InlineMath math="0" /> になります。場の局所的な性質が、境界で測る量を決めるのです。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>回転形式：<InlineMath math="\displaystyle \oint_{\partial D} \mathbf{F} \cdot d\mathbf{r} = \iint_D (\partial F_2/\partial x - \partial F_1/\partial y)\,dx\,dy" />（2次元のストークスの定理）。</li>
                    <li>外向き単位法線は <InlineMath math="\mathbf{n} = (T_2, -T_1)" /> であり、<InlineMath math="\mathbf{n}\,ds = (dy, -dx)" /> である。</li>
                    <li>発散形式：<InlineMath math="\displaystyle \oint_{\partial D} \mathbf{F} \cdot \mathbf{n}\,ds = \iint_D \mathrm{div}\,\mathbf{F}\,dx\,dy" />（2次元の発散定理）。</li>
                    <li>どちらもグリーンの定理の書き換えであり、Chapter 6・7 の積分定理の平面版である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
