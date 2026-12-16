import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IsometryAndIntrinsicGeometry() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                紙を丸めて円柱にしても、紙の上の図形の長さや角度は変わりません。一方、球面の一部を、平らな紙に、長さを保ったまま写すことはできません。この違いを、数学的に表すのが、等長写像の概念です。この節では、第一基本形式を保つ写像として等長写像を定義し、第一基本形式だけで決まる量（内的な量）の考え方を導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">等長写像</h2>

            <p className="leading-relaxed">
                2 つの曲面の間の写像が、接ベクトルの長さを保つとき、等長写像といいます。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (等長写像)">
                <p>正則曲面 <InlineMath math="S_1, S_2" /> の間の微分同相写像 <InlineMath math="f: S_1 \to S_2" /> が、すべての点 <InlineMath math="p \in S_1" /> とすべての <InlineMath math="w \in T_pS_1" /> に対し、</p>
                <BlockMath math="|df_p(w)| = |w|" />
                <p>を満たすとき、<InlineMath math="f" /> を<b>等長写像（isometry）</b>という。ここで <InlineMath math="df_p: T_pS_1 \to T_{f(p)}S_2" /> は、<InlineMath math="f" /> の微分（曲線 <InlineMath math="\gamma" /> の速度ベクトルを、曲線 <InlineMath math="f \circ \gamma" /> の速度ベクトルに写す写像）である。各点の近傍に制限したものが等長写像であるとき、<b>局所等長写像</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (剛体運動と平面の巻き取り)">
                <p>剛体運動 <InlineMath math="x \mapsto Ax + v" /> は、<InlineMath math="\mathbb{R}^3" /> の距離を保つから、曲面 <InlineMath math="S" /> から <InlineMath math="S' = \Phi(S)" /> への等長写像を与える。また、平面 <InlineMath math="\sigma_1(u, v) = (u, v, 0)" /> と円柱 <InlineMath math="\sigma_2(u, v) = (\cos u, \sin u, v)" /> は、いずれも <InlineMath math="E = G = 1" />、<InlineMath math="F = 0" /> であり、<InlineMath math="f = \sigma_2 \circ \sigma_1^{-1}" />（<InlineMath math="0 < u < 2\pi" /> の範囲）は、平面の帯を円柱に巻きつける局所等長写像である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                等長写像であるかどうかは、第一基本形式を比べるだけで、判定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (等長性の判定)">
                <p><InlineMath math="\sigma_1: U \to S_1" />、<InlineMath math="\sigma_2: U \to S_2" /> を、同じパラメータ領域 <InlineMath math="U" /> 上の正則な局所座標とし、<InlineMath math="f = \sigma_2 \circ \sigma_1^{-1}" /> とする。このとき、<InlineMath math="f" /> が等長写像であることは、<InlineMath math="U" /> 上で、</p>
                <BlockMath math="E_1 = E_2, \quad F_1 = F_2, \quad G_1 = G_2" />
                <p>が成り立つことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \circ \sigma_1 = \sigma_2" /> を微分すると、<InlineMath math="df(\sigma_{1,u}) = \sigma_{2,u}" />、<InlineMath math="df(\sigma_{1,v}) = \sigma_{2,v}" /> である。したがって、<InlineMath math="w = a\sigma_{1,u} + b\sigma_{1,v}" /> に対し <InlineMath math="df(w) = a\sigma_{2,u} + b\sigma_{2,v}" /> で、</p>
                <BlockMath math="\begin{aligned} |df(w)|^2 - |w|^2 &= (E_2 - E_1)a^2 + 2(F_2 - F_1)ab \\ &\quad + (G_2 - G_1)b^2 \end{aligned}" />
                <p>である。これがすべての <InlineMath math="(a, b)" /> で <InlineMath math="0" /> になることは、<InlineMath math="a^2, ab, b^2" /> の係数が <InlineMath math="0" /> であること、すなわち <InlineMath math="E_1 = E_2" />、<InlineMath math="F_1 = F_2" />、<InlineMath math="G_1 = G_2" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この判定法を使って、一見、まったく異なる 2 つの曲面が、局所的には「同じ」であることを確かめられます。懸垂面（カテノイド）と螺旋面（ヘリコイド）が、その有名な例です。
            </p>

            <ContentBox type="example" title="Example 3.3-2 (カテノイドとヘリコイド)">
                <p>カテノイド <InlineMath math="\sigma_1(u, v) = (\cosh u\cos v, \cosh u\sin v, u)" /> では、<InlineMath math="\sigma_{1,u} = (\sinh u\cos v, \sinh u\sin v, 1)" />、<InlineMath math="\sigma_{1,v} = (-\cosh u\sin v, \cosh u\cos v, 0)" /> で、</p>
                <BlockMath math="E_1 = \cosh^2 u, \quad F_1 = 0, \quad G_1 = \cosh^2 u" />
                <p>である。ヘリコイド <InlineMath math="\sigma_2(u, v) = (\sinh u\cos v, \sinh u\sin v, v)" /> では、<InlineMath math="\sigma_{2,u} = (\cosh u\cos v, \cosh u\sin v, 0)" />、<InlineMath math="\sigma_{2,v} = (-\sinh u\sin v, \sinh u\cos v, 1)" /> で、</p>
                <BlockMath math="E_2 = \cosh^2 u, \quad F_2 = 0, \quad G_2 = \sinh^2 u + 1 = \cosh^2 u" />
                <p>である。したがって、Theorem 3.3-1 により、両者は局所等長である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内的幾何</h2>

            <p className="leading-relaxed">
                等長写像で保たれる量を、曲面の「内的な量」と呼びます。まず、どのような量が保たれるかを確認します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (等長写像で保たれる量)">
                <p><InlineMath math="f: S_1 \to S_2" /> を等長写像とする。このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="f" /> は、接ベクトルの内積を保つ。すなわち <InlineMath math="\langle df(w_1), df(w_2) \rangle = \langle w_1, w_2 \rangle" /> である。</p>
                <p>(2) <InlineMath math="f" /> は、曲面上の曲線の長さと、交わる曲線のなす角を保つ。</p>
                <p>(3) <InlineMath math="f" /> は、領域の面積を保つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 分極公式 <InlineMath math="\langle w_1, w_2 \rangle = \tfrac{1}{2}(|w_1 + w_2|^2 - |w_1|^2 - |w_2|^2)" /> と、<InlineMath math="df" /> の線形性から従う。(2) 曲線 <InlineMath math="\gamma" /> に対し、<InlineMath math="(f \circ \gamma)' = df(\gamma')" /> で、<InlineMath math="|df(\gamma')| = |\gamma'|" /> であるから、長さが保たれる。なす角は、(1) による。(3) Theorem 3.3-1 の局所座標では、<InlineMath math="E, F, G" /> が等しいから、面積の積分の被積分関数 <InlineMath math="\sqrt{EG - F^2}" /> も等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                第一基本形式だけで定まる量を内的な量、曲面が空間にどう入っているかに依存する量を外的な量といいます。内的な量は、等長写像で保たれます。
            </p>

            <ContentBox type="definition" title="Definition 3.3-2 (内的な量・外的な量)">
                <p>曲面に対して定まる量が、第一基本形式 <InlineMath math="E, F, G" />（とその微分）だけで表されるとき、その量を<b>内的（intrinsic）</b>であるという。内的でない量を<b>外的（extrinsic）</b>という。内的な量だけで述べられる性質を調べる幾何学を、<b>内的幾何（intrinsic geometry）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (内的な量と外的な量)">
                <p>曲線の長さ、曲線のなす角、面積は、Proposition 3.3-1 により、内的な量である。曲面上の 2 点の距離（2 点を結ぶ曲面上の曲線の長さの下限）も、内的な量である。一方、単位法ベクトル <InlineMath math="N" /> は、空間内の向きを使って定義されるから、外的な量である。平面と円柱は、局所等長で、内的な幾何は同じであるが、円柱は空間内で曲がっているので、<InlineMath math="N" /> の動き方は異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="内的幾何の重要性と驚異の定理への展望">
                <p>内的幾何は、曲面の中に住む存在が、外の空間を見ずに、観測できる幾何です。この見方は、一般の多様体上のリーマン幾何学や、一般相対性理論に発展します。ここで、自然な疑問が生じます。「球面の一部は、長さを保ったまま、平面に写せるか」という問いです。直観的には不可能ですが、証明は簡単ではありません。この問いに答えるのが、第 5 章のガウスの驚異の定理です。曲面の「曲がり具合」を表すガウス曲率が、実は内的な量である（第一基本形式だけで決まる）ことを示し、球面のガウス曲率は正、平面は <InlineMath math="0" /> であるから、両者は局所等長でないことがわかります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「等長写像と内的幾何」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第4章では「第二基本形式と曲率」を学びます。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>接ベクトルの長さを保つ微分同相写像が等長写像で、<InlineMath math="E, F, G" /> の一致で判定できる（Definition 3.3-1、Theorem 3.3-1）。</li>
                    <li>等長写像は、長さ、角度、面積を保つ（Proposition 3.3-1）。</li>
                    <li>第一基本形式だけで決まる量を内的な量といい、内的な量を調べるのが内的幾何である（Definition 3.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
