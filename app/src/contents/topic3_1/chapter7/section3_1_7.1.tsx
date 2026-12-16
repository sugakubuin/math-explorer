import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1, Fig7_1_2 } from '../figures/Figures';

export default function StokesTheoremStatement() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 4 のグリーンの定理の回転形式（Proposition 4.4-1）は、平面領域の境界に沿った循環が、内部の回転の積分に等しいことを述べていました。本章では、これを空間内の曲面に広げたストークスの定理を扱います。本節では、曲面の向きと境界の向きの関係を定めて定理を述べ、証明に必要な補題は §7.2 で示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界の向きの規約</h2>

            <p className="leading-relaxed">空間の曲面には表と裏の2つの側があり、曲面の縁は曲線になります。定理は、縁に沿った循環と、曲面を貫く回転の流束が等しいことを主張します。縁をどちら向きにたどるかは、どちらの側を表にするかに合わせて決める必要があります。</p>

            <p>
                ストークスの定理では、曲面の向き（法線の向き）と境界曲線の向きを対応させる必要があります。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (曲面の境界の正の向き)">
                <p><InlineMath math="D \subset \mathbb{R}^2" /> をグリーンの定理が成り立つ有界閉領域、<InlineMath math="\mathbf{r} : D \to \mathbb{R}^3" /> を正則曲面とし、<InlineMath math="S" /> を <InlineMath math="\mathbf{n} = \mathbf{N}/|\mathbf{N}|" /> で向きづける。<InlineMath math="\partial D" /> を正の向き（Definition 4.1-1）にたどる曲線を <InlineMath math="\mathbf{r}" /> で写したものを考え、そのうち逆向きに2回たどられる部分と1点に退化する部分を除いたものを、<InlineMath math="S" /> の<b>境界（boundary）</b><InlineMath math="\partial S" /> という。<InlineMath math="\partial S" /> にこのたどり方で定まる向きを、<InlineMath math="S" /> の向きに関する<b>境界の正の向き</b>という。これは、法線 <InlineMath math="\mathbf{n}" /> の向きに右ねじが進むように回す向き、すなわち <InlineMath math="\mathbf{n}" /> の側に立って <InlineMath math="S" /> を左手に見ながら進む向きである。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (上半球面の境界)">
                <p>単位球面の上半分を <InlineMath math="\mathbf{r}(\phi, \theta) = (\sin\phi\cos\theta, \sin\phi\sin\theta, \cos\phi)" />、<InlineMath math="D = [0, \pi/2] \times [0, 2\pi]" /> と表すと、法線 <InlineMath math="\mathbf{N} = \sin\phi\,\hat{\mathbf{e}}_r" /> は上向き（外向き）である。<InlineMath math="\partial D" /> を反時計回りにたどると、<InlineMath math="\mathbf{r}" /> による像は次の4つの部分からなる。</p>
                <p className="mt-2">(1) <InlineMath math="\theta = 0" />、<InlineMath math="\phi" /> が <InlineMath math="0" /> から <InlineMath math="\pi/2" />：北極から赤道へ下る経線。</p>
                <p className="mt-2">(2) <InlineMath math="\phi = \pi/2" />、<InlineMath math="\theta" /> が <InlineMath math="0" /> から <InlineMath math="2\pi" />：赤道 <InlineMath math="(\cos\theta, \sin\theta, 0)" />。</p>
                <p className="mt-2">(3) <InlineMath math="\theta = 2\pi" />、<InlineMath math="\phi" /> が <InlineMath math="\pi/2" /> から <InlineMath math="0" />：(1) と同じ経線を逆向きに上る。</p>
                <p className="mt-2">(4) <InlineMath math="\phi = 0" />：北極の1点に退化する。</p>
                <p className="mt-2">(1) と (3) は打ち消し合い、(4) は退化しているので、<InlineMath math="\partial S" /> は赤道であり、その正の向きは上から見て反時計回りである。</p>

            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>上半球面の境界。<InlineMath math="\theta=0" /> の経線は往復で打ち消し合い、境界は赤道になる。向きは、上から見て反時計回りである。</>}>
                <Fig7_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">この約束は、右手の親指を法線の向きに合わせると、残りの指の曲がる向きが境界の正の向きになる、と覚えられます。法線の側に立って境界を歩くと、曲面は左側に見えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ストークスの定理</h2>

            <p>
                本章の主定理を述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (ストークスの定理)">
                <p><InlineMath math="D" /> をグリーンの定理が成り立つ有界閉領域、<InlineMath math="\mathbf{r} : D \to \mathbb{R}^3" /> を <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^2" /> 級の正則曲面とし、<InlineMath math="S" /> を <InlineMath math="\mathbf{n} = \mathbf{N}/|\mathbf{N}|" /> で向きづける。<InlineMath math="\mathbf{F}" /> を <InlineMath math="S" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場とすると</p>
                <BlockMath math="\oint_{\partial S} \mathbf{F} \cdot d\mathbf{r} = \iint_S \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S}" />
                <p className="mt-2">が成り立つ。ここで <InlineMath math="\partial S" /> は正の向きにとる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{F} = (P, Q, R) = (P, 0, 0) + (0, Q, 0) + (0, 0, R)" /> と分解する。両辺は <InlineMath math="\mathbf{F}" /> について線形であり、Definition 7.1-1 で除いた部分の線積分は打ち消し合うか <InlineMath math="0" /> である。§7.2 で示す Lemma 7.2-1 より、<InlineMath math="(P, 0, 0)" /> について等式が成り立つ。その証明は <InlineMath math="x" /> を <InlineMath math="y" /> や <InlineMath math="z" /> に置き換えても同じように成り立つので、<InlineMath math="(0, Q, 0)" />、<InlineMath math="(0, 0, R)" /> についても等式が成り立つ。3つを加えれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理の両辺を計算して確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-2 (放物面での確認)">
                <p><InlineMath math="\mathbf{F} = (-y, x, z^2)" /> と、放物面 <InlineMath math="S" />：<InlineMath math="z = 1 - x^2 - y^2" />（<InlineMath math="z \ge 0" />）を上向きに向きづけたものを考える。境界は <InlineMath math="xy" /> 平面上の単位円で、上から見て反時計回りである。左辺は、<InlineMath math="(\cos t, \sin t, 0)" /> に沿って <InlineMath math="dz = 0" /> なので</p>
                <BlockMath math="\oint_{\partial S} \mathbf{F} \cdot d\mathbf{r} = \int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = 2\pi" />
                <p className="mt-2">である。右辺について、<InlineMath math="\mathrm{rot}\,\mathbf{F} = (0 - 0,\ 0 - 0,\ 1 - (-1)) = (0, 0, 2)" /> であり、Proposition 5.4-1 (3) の被積分関数は <InlineMath math="-0 \cdot f_x - 0 \cdot f_y + 2 = 2" /> なので、流束は <InlineMath math="2 \cdot \pi = 2\pi" /> である。両辺は一致する。</p>

            </ContentBox>

            <Figure label="Figure 7.1-2" caption={<>放物面 <InlineMath math="z=1-x^2-y^2" />（<InlineMath math="z\ge0" />）と、境界の単位円。<InlineMath math="\mathbf{F}=(-y,x,z^2)" /> の循環は <InlineMath math="2\pi" />、<InlineMath math="\mathrm{rot}\,F=(0,0,2)" /> の流束も <InlineMath math="2\pi" /> である。</>}>
                <Fig7_1_2 />
            </Figure>

            <p>
                右辺の流束が境界だけで決まることから、次の帰結が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (回転の流束の曲面によらなさ)">
                <p><InlineMath math="S_1" />、<InlineMath math="S_2" /> を Theorem 7.1-1 の仮定をみたす2つの向きつき曲面で、正の向きの境界 <InlineMath math="\partial S_1" /> と <InlineMath math="\partial S_2" /> が向きも含めて同じ閉曲線であるとする。<InlineMath math="\mathbf{F}" /> を <InlineMath math="S_1 \cup S_2" /> を含む開集合上の <InlineMath math="C^1" /> 級ベクトル場とすると</p>
                <BlockMath math="\iint_{S_1} \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S} = \iint_{S_2} \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.1-1 より、両辺はともに <InlineMath math="\displaystyle \oint_{\partial S_1} \mathbf{F} \cdot d\mathbf{r} = \oint_{\partial S_2} \mathbf{F} \cdot d\mathbf{r}" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、流束を計算しやすい曲面に取り替えることができます。
            </p>

            <ContentBox type="example" title="Example 7.1-3 (平らな円板への取り替え)">
                <p>Example 7.1-2 の放物面を、同じ境界をもつ <InlineMath math="xy" /> 平面上の単位円板（上向き）に取り替える。円板上では <InlineMath math="\mathbf{n} = \mathbf{e}_3" /> なので <InlineMath math="\mathrm{rot}\,\mathbf{F} \cdot \mathbf{n} = 2" /> であり、流束は <InlineMath math="2\pi" /> である。放物面での計算と一致する。</p>

            </ContentBox>

            <p className="leading-relaxed">同じ境界をもつ曲面ならば、どれを選んでも回転の流束は同じです。曲がった面の代わりに平らな面を使えるのは、計算上の大きな利点です。ただし、取り替えた先の曲面の上でも、場が <InlineMath math="C^1" /> 級でなければなりません。</p>

            <p>
                ストークスの定理は、グリーンの定理を含んでいます。
            </p>

            <ContentBox type="remark" title="グリーンの定理との関係">
                <p>曲面 <InlineMath math="S" /> が <InlineMath math="xy" /> 平面上の領域 <InlineMath math="D" /> そのもので、<InlineMath math="\mathbf{r}(u, v) = (u, v, 0)" /> と表されるとき、<InlineMath math="\mathbf{N} = \mathbf{e}_3" /> であり、境界の正の向きは Definition 4.1-1 の向きに一致します。このときストークスの定理は <InlineMath math="\displaystyle \oint_{\partial D} P\,dx + Q\,dy = \iint_D (\partial Q/\partial x - \partial P/\partial y)\,dx\,dy" /> となり、Proposition 4.4-1 が再現されます。ただし §7.2 の証明はグリーンの定理を使うので、これはグリーンの定理の別証明ではなく、両者が整合していることの確認です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ストークスの定理の主張」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「ストークスの定理の証明」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲面の境界の正の向きは、パラメータ領域の境界の正の向きを写したものであり、法線に対して右ねじの向きである。</li>
                    <li>ストークスの定理：<InlineMath math="\displaystyle \oint_{\partial S} \mathbf{F} \cdot d\mathbf{r} = \iint_S \mathrm{rot}\,\mathbf{F} \cdot d\mathbf{S}" />。</li>
                    <li>同じ境界をもつ曲面では回転の流束が等しいので、計算しやすい曲面に取り替えられる。</li>
                    <li>平面領域に適用するとグリーンの定理の回転形式になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
