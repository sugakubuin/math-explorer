import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig12_2_1 } from '../figures/Figures';

export default function Section2_2_12_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                スカラー場の線積分が「針金の質量」という静的なモデルに基づいていたのに対し、物理学、特に力学や電磁気学で圧倒的に重要な役割を果たすのが<strong>ベクトル場の線積分</strong>です。
                これは直感的には「力場の中を移動する粒子に対して、その力がする<strong>仕事（Work）</strong>」を計算する操作に相当します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトル場の線積分の定義</h2>

            <p>
                物体に一定の力 <InlineMath math="\mathbf{F}" /> を加えながら直線的な変位ベクトル <InlineMath math="\mathbf{d}" /> だけ移動させたとき、力がした仕事は「力ベクトルと変位ベクトルの内積」 <InlineMath math="W = \mathbf{F} \cdot \mathbf{d}" /> で定義されます（進行方向に垂直な力は仕事をしません）。
            </p>
            <p>
                力が場所によって変化し（ベクトル場 <InlineMath math="\mathbf{F}(\mathbf{x})" />）、移動経路も曲線 <InlineMath math="C" /> である場合、曲線を微小な変位ベクトル <InlineMath math="d\mathbf{r}" /> の連続と考え、各微小変位での仕事 <InlineMath math="\mathbf{F} \cdot d\mathbf{r}" /> を足し合わせることで線積分を定義します。
            </p>

            <ContentBox type="definition" title="Definition 12.2-1 (ベクトル場の線積分)">
                <p>
                    <InlineMath math="C" /> を空間内の滑らかで<b>向き付けられた</b>曲線とし、<InlineMath math="\mathbf{F}" /> を <InlineMath math="C" /> 上で定義された連続なベクトル場とする。
                </p>
                <p className="mt-2">
                    曲線 <InlineMath math="C" /> をパラメータ <InlineMath math="t" /> （<InlineMath math="a \le t \le b" />）を用いて <InlineMath math="\mathbf{r}(t)" /> として表す（ここで <InlineMath math="\mathbf{r}(a)" /> を始点、<InlineMath math="\mathbf{r}(b)" /> を終点とする向きを仮定する）。
                    このとき、ベクトル場 <InlineMath math="\mathbf{F}" /> の曲線 <InlineMath math="C" /> に沿った<b>線積分</b>を次のように定義・計算する：
                </p>
                <BlockMath math="\int_C \mathbf{F} \cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t) \, dt" />
                <p className="mt-2">
                    成分で表して、<InlineMath math="\mathbf{F} = (P, Q, R)" />、<InlineMath math="d\mathbf{r} = (dx, dy, dz)" /> とすると、次の微分形式の記法も頻繁に用いられる：
                </p>
                <BlockMath math="\int_C \mathbf{F} \cdot d\mathbf{r} = \int_C P\, dx + Q\, dy + R\, dz" />
            </ContentBox>

            <ContentBox type="example" title="Example 12.2-1 (円周に沿った仕事)">
                <p><InlineMath math="\boldsymbol{F} = (-y, x)" /> の円周 <InlineMath math="\boldsymbol{r}(t) = (\cos t, \sin t)" />（<InlineMath math="0 \le t \le 2\pi" />、反時計回り）に沿った線積分は、<InlineMath math="\boldsymbol{F}(\boldsymbol{r}(t)) = (-\sin t, \cos t)" />、<InlineMath math="\boldsymbol{r}'(t) = (-\sin t, \cos t)" /> より</p>
                <BlockMath math="\int_C\boldsymbol{F} \cdot d\boldsymbol{r} = \int_0^{2\pi}(\sin^2 t + \cos^2 t)\,dt = 2\pi" />
                <p className="mt-2">である。逆向き（時計回り）に回ると、符号が反転して <InlineMath math="-2\pi" /> になる。</p>
            </ContentBox>

            <Figure label="Figure 12.2-1" caption={<>ベクトル場 <InlineMath math="\boldsymbol{F}=(-y,x)" /> の単位円に沿った線積分。反時計回りでは、接線方向の成分がつねに正であり、積分は <InlineMath math="2\pi" /> になる。</>}>
                <Fig12_2_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、経路による積分の値の違いを調べます。</p>

            <ContentBox type="example" title="Example 12.2-2 (経路による積分の比較)">
                <p><InlineMath math="\boldsymbol{F} = (y, x)" /> の、<InlineMath math="(0,0)" /> から <InlineMath math="(1,1)" /> への2つの経路に沿った線積分を求める。直線 <InlineMath math="\boldsymbol{r}(t) = (t, t)" /> では <InlineMath math="\boldsymbol{F} \cdot \boldsymbol{r}' = (t, t) \cdot (1, 1) = 2t" /> であり、積分は <InlineMath math="\displaystyle\int_0^1 2t\,dt = 1" /> である。放物線 <InlineMath math="\boldsymbol{r}(t) = (t, t^2)" /> では <InlineMath math="\boldsymbol{F} \cdot \boldsymbol{r}' = (t^2, t) \cdot (1, 2t) = 3t^2" /> であり、積分は <InlineMath math="\displaystyle\int_0^1 3t^2\,dt = 1" /> である。2つの値は一致している。</p>
            </ContentBox>

            <p>
                ここで、スカラー場の線積分との違いを整理しておきます。
            </p>

            <ContentBox type="remark" title="スカラー場の線積分との関係と向きへの依存性">
                <p>
                    前節のスカラー場の線積分と異なり、今回の被積分関数は「内積」です。<InlineMath math="\mathbf{T}(t) = \mathbf{r}'(t) / \|\mathbf{r}'(t)\|" /> を単位接ベクトルとすれば、<InlineMath math="d\mathbf{r} = \mathbf{r}'(t) \, dt = \mathbf{T} \|\mathbf{r}'(t)\| \, dt = \mathbf{T} \, ds" /> と書けるため、
                </p>
                <BlockMath math="\int_C \mathbf{F} \cdot d\mathbf{r} = \int_C (\mathbf{F} \cdot \mathbf{T}) \, ds" />
                <p className="mt-2">
                    となり、これは「ベクトル場 <InlineMath math="\mathbf{F}" /> の曲線に対する<strong>接成分</strong>（スカラー）の線積分」とみなせます。
                </p>
                <p className="mt-2">
                    <strong>重要：</strong> 曲線の進む向きを逆（<InlineMath math="-C" />）にすると、変位ベクトル <InlineMath math="d\mathbf{r}" /> の向き（接ベクトル <InlineMath math="\mathbf{T}" /> の向き）が逆転するため、<strong>線積分の値は符号が反転します</strong>。
                    <InlineMath math="\displaystyle \int_{-C} \mathbf{F} \cdot d\mathbf{r} = - \int_C \mathbf{F} \cdot d\mathbf{r}" />。
                </p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">保存力場とポテンシャル</h2>

            <p>
                一般に、空間の2点 A から B へ移動する際、経路 <InlineMath math="C_1" /> を通るか <InlineMath math="C_2" /> を通るかによって、線積分の値（なされた仕事）は異なります。
                しかし、ある特別なベクトル界においては、「<strong>どの経路を通っても仕事が同じになる（始点と終点だけで決まる）</strong>」という驚くべき性質が成り立ちます。
            </p>

            <ContentBox type="definition" title="Definition 12.2-2 (保存力場・ポテンシャル関数)">
                <p>
                    ベクトル場 <InlineMath math="\mathbf{F}" /> が、あるスカラー関数 <InlineMath math="f" /> の勾配（gradient）として表されるとき、すなわち
                </p>
                <BlockMath math="\mathbf{F} = \nabla f = \left( \frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}, \frac{\partial f}{\partial z} \right)" />
                <p className="mt-2">
                    となるとき、<InlineMath math="\mathbf{F}" /> を<b>保存力場</b>（Conservative vector field）と呼び、<InlineMath math="f" /> を <InlineMath math="\mathbf{F}" /> の<b>ポテンシャル関数</b>（Potential function、位置エネルギー）と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.2-3 (保存力場の例と反例)">
                <p><InlineMath math="\boldsymbol{F} = (2xy, x^2)" /> は <InlineMath math="f = x^2y" /> のポテンシャルをもち、保存力場である。一方、<InlineMath math="\boldsymbol{F} = (-y, x)" /> は保存力場でない。実際、<InlineMath math="f_x = -y" /> とすると <InlineMath math="f = -xy + g(y)" /> であり、<InlineMath math="f_y = -x + g'(y)" /> が <InlineMath math="x" /> に一致するには <InlineMath math="g'(y) = 2x" /> が必要となるが、これは <InlineMath math="y" /> だけの関数 <InlineMath math="g'" /> としては不可能である。このことは、Example 12.2-1 で円周に沿った線積分が <InlineMath math="0" /> でなかったこととも整合している。</p>
            </ContentBox>

            <p>
                保存力場の線積分には、経路によらないという著しい性質があります。これを定理として述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 12.2-1 (線積分の基本定理 / 経路独立性)">
                <p>
                    開領域 <InlineMath math="D" /> 上で定義された連続なベクトル場 <InlineMath math="\mathbf{F}" /> について、以下の3つの条件は互いに同値である：
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>(A) ポテンシャルの存在：</strong> <InlineMath math="\mathbf{F}" /> は保存力場である（<InlineMath math="\mathbf{F} = \nabla f" /> となる <InlineMath math="f" /> が存在する）。</li>
                    <li><strong>(B) 経路独立性：</strong> <InlineMath math="D" /> 内の任意の2点 <InlineMath math="A, B" /> を結ぶ任意の区分的に滑らかな曲線 <InlineMath math="C" /> について、積分 <InlineMath math="\displaystyle \int_C \mathbf{F} \cdot d\mathbf{r}" /> の値は経路 <InlineMath math="C" /> の選び方に依存せず、始点 <InlineMath math="A" /> と終点 <InlineMath math="B" /> のみに依存する。</li>
                    <li><strong>(C) 閉曲線上の積分がゼロ：</strong> <InlineMath math="D" /> 内の任意の閉曲線（始点と終点が一致する曲線）<InlineMath math="K" /> に沿う積分が <InlineMath math="0" /> になる（<InlineMath math="\displaystyle \oint_K \mathbf{F} \cdot d\mathbf{r} = 0" />）。</li>
                </ul>
                <p className="mt-2">
                    特に、(A)が成り立つとき、積分値はポテンシャル関数の差のみで計算できる：
                </p>
                <BlockMath math="\int_C \nabla f \cdot d\mathbf{r} = f(\mathbf{B}) - f(\mathbf{A})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{F} = \nabla f" /> とする。(A) <InlineMath math="\Rightarrow" /> 値の公式、(A) <InlineMath math="\Rightarrow" /> (B)・(C)、(B) <InlineMath math="\Leftrightarrow" /> (C)、(B) <InlineMath math="\Rightarrow" /> (A) の順に示す。</p>
                <p className="mt-2">(A) <InlineMath math="\Rightarrow" /> 値の公式。滑らかな曲線 <InlineMath math="C" />：<InlineMath math="\boldsymbol{r}(t)" />（<InlineMath math="a \le t \le b" />）に対して、連鎖律（Theorem 5.1-1）より <InlineMath math="\dfrac{d}{dt}f(\boldsymbol{r}(t)) = \nabla f(\boldsymbol{r}(t)) \cdot \boldsymbol{r}'(t)" /> であるから、微分積分学の基本定理により</p>
                <BlockMath math="\begin{aligned} \int_C \nabla f \cdot d\boldsymbol{r} &= \int_a^b \frac{d}{dt}f(\boldsymbol{r}(t))\,dt \\ &= f(\boldsymbol{r}(b)) - f(\boldsymbol{r}(a)) \\ &= f(\mathrm{B}) - f(\mathrm{A}) \end{aligned}" />
                <p className="mt-2">を得る。区分的に滑らかな曲線では、滑らかな部分ごとに適用して足し合わせればよい（途中の値が打ち消し合う）。</p>
                <p className="mt-2">(A) <InlineMath math="\Rightarrow" /> (B)、(C)。上の公式より、積分値は端点 <InlineMath math="\mathrm{A}, \mathrm{B}" /> の値だけで決まるので (B) が成り立つ。閉曲線では <InlineMath math="\mathrm{A} = \mathrm{B}" /> であるから積分値は <InlineMath math="0" /> となり、(C) が成り立つ。</p>
                <p className="mt-2">(B) <InlineMath math="\Rightarrow" /> (C)。閉曲線 <InlineMath math="K" /> 上に2点 <InlineMath math="\mathrm{A}, \mathrm{B}" /> を取り、<InlineMath math="K" /> を <InlineMath math="\mathrm{A}" /> から <InlineMath math="\mathrm{B}" /> への曲線 <InlineMath math="C_1" /> と、<InlineMath math="\mathrm{B}" /> から <InlineMath math="\mathrm{A}" /> への曲線 <InlineMath math="C_2" /> に分ける。<InlineMath math="-C_2" /> も <InlineMath math="\mathrm{A}" /> から <InlineMath math="\mathrm{B}" /> への曲線であるから、(B) より <InlineMath math="\displaystyle\int_{C_1}\boldsymbol{F} \cdot d\boldsymbol{r} = \int_{-C_2}\boldsymbol{F} \cdot d\boldsymbol{r} = -\int_{C_2}\boldsymbol{F} \cdot d\boldsymbol{r}" /> であり、<InlineMath math="\displaystyle\oint_K\boldsymbol{F} \cdot d\boldsymbol{r} = \int_{C_1} + \int_{C_2} = 0" /> を得る。</p>
                <p className="mt-2">(C) <InlineMath math="\Rightarrow" /> (B)。<InlineMath math="\mathrm{A}" /> から <InlineMath math="\mathrm{B}" /> への2つの曲線 <InlineMath math="C_1, C_2" /> に対して、<InlineMath math="C_1" /> に続けて <InlineMath math="-C_2" /> をたどる閉曲線を考える。(C) より <InlineMath math="\displaystyle 0 = \int_{C_1}\boldsymbol{F} \cdot d\boldsymbol{r} - \int_{C_2}\boldsymbol{F} \cdot d\boldsymbol{r}" /> であり、(B) が従う。</p>
                <p className="mt-2">(B) <InlineMath math="\Rightarrow" /> (A)。<InlineMath math="D" /> は領域（開かつ連結）であるから、任意の2点は区分的に滑らかな曲線（折れ線）で結べる。点 <InlineMath math="\boldsymbol{x}_0 \in D" /> を固定し、<InlineMath math="f(\boldsymbol{x}) = \displaystyle\int_{C_{\boldsymbol{x}}}\boldsymbol{F} \cdot d\boldsymbol{r}" />（<InlineMath math="C_{\boldsymbol{x}}" /> は <InlineMath math="\boldsymbol{x}_0" /> から <InlineMath math="\boldsymbol{x}" /> への任意の曲線）と定める。(B) により、これは曲線の取り方によらず定まる。<InlineMath math="\boldsymbol{x} \in D" /> と、十分小さい <InlineMath math="h" /> に対し、線分 <InlineMath math="\boldsymbol{x} \to \boldsymbol{x} + h\boldsymbol{e}_i" /> は <InlineMath math="D" /> に含まれる。<InlineMath math="C_{\boldsymbol{x}}" /> に、この線分をつなげた曲線を <InlineMath math="C_{\boldsymbol{x} + h\boldsymbol{e}_i}" /> として使えるので</p>
                <BlockMath math="f(\boldsymbol{x} + h\boldsymbol{e}_i) - f(\boldsymbol{x}) = \int_0^h F_i(\boldsymbol{x} + t\boldsymbol{e}_i)\,dt" />
                <p className="mt-2">である。<InlineMath math="F_i" /> は連続であるから、微分積分学の基本定理より <InlineMath math="\dfrac{\partial f}{\partial x_i}(\boldsymbol{x}) = F_i(\boldsymbol{x})" /> を得る。よって <InlineMath math="\nabla f = \boldsymbol{F}" /> であり、(A) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ポテンシャルが分かっていれば、線積分は始点と終点の値の差だけで計算できます。
            </p>

            <ContentBox type="example" title="Example 12.2-4 (ポテンシャルを利用した線積分の計算)">
                <p><InlineMath math="\boldsymbol{F} = (2xy, x^2)" /> の <InlineMath math="(0,0)" /> から <InlineMath math="(1,2)" /> への線積分は、ポテンシャル <InlineMath math="f = x^2y" /> を用いて <InlineMath math="f(1,2) - f(0,0) = 2" /> である。実際、直線 <InlineMath math="\boldsymbol{r}(t) = (t, 2t)" /> では <InlineMath math="\boldsymbol{F} \cdot \boldsymbol{r}' = (4t^2, t^2) \cdot (1, 2) = 6t^2" /> より <InlineMath math="\displaystyle\int_0^1 6t^2\,dt = 2" /> である。折れ線 <InlineMath math="(0,0) \to (1,0) \to (1,2)" /> では、前半は <InlineMath math="\boldsymbol{F} = (0, x^2)" /> で <InlineMath math="d\boldsymbol{r} = (dx, 0)" /> なので <InlineMath math="0" />、後半は <InlineMath math="\boldsymbol{F} = (2y, 1)" /> で <InlineMath math="d\boldsymbol{r} = (0, dy)" /> なので <InlineMath math="\displaystyle\int_0^2 dy = 2" /> となり、どちらも <InlineMath math="2" /> で一致する。</p>
            </ContentBox>

            <p>
                最後に、平面の場合に保存力場であるかどうかを判定する方法を述べます。
            </p>

            <ContentBox type="remark" title="平面における保存力場の判定">
                <p><InlineMath math="\boldsymbol{F} = (P, Q)" /> が <InlineMath math="C^1" /> 級で <InlineMath math="f" /> のポテンシャルをもつならば、<InlineMath math="P = f_x" />、<InlineMath math="Q = f_y" /> であり、<InlineMath math="f" /> が <InlineMath math="C^2" /> 級であれば偏微分の順序が交換できて <InlineMath math="Q_x = f_{yx} = f_{xy} = P_y" /> が成り立ちます。逆に、領域 <InlineMath math="D" /> が単連結であれば、<InlineMath math="Q_x = P_y" /> ならば <InlineMath math="\boldsymbol{F}" /> は保存力場になります。これは、グリーンの定理（Theorem 12.4-1）から閉曲線に沿った線積分が <InlineMath math="0" /> になることが従うためで、ベクトル解析で一般化されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ベクトル場の線積分（仕事）」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §12.3 では「スカラー場・ベクトル場の面積分」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§12.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベクトル場の線積分は、力場の中を移動する粒子に対して力がする仕事を計算する操作に相当する。</li>
                    <li>スカラー場の線積分とは異なり、ベクトル場の線積分は曲線の進む向きを逆にすると符号が反転する。</li>
                    <li>ベクトル場が保存力場（ポテンシャルの勾配）であることと、線積分が経路に依存せず始点と終点のみで決まることは同値である（線積分の基本定理）。</li>
                    <li>保存力場の線積分はポテンシャルの差で計算でき、Example 12.2-1 のように保存力場でない場では向きや経路で値が変わる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
