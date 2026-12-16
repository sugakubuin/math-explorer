import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function GreensTheoremStatement() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 3 では曲線に沿った線積分を学びました。本章では、平面の閉曲線に沿った線積分と、その曲線が囲む領域上の二重積分を結びつけるグリーンの定理を扱います。これは本トピックで学ぶ3つの積分定理の最初のものです。本節では定理を述べ、証明に必要な補題は §4.2 で示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界の向き</h2>

            <p>
                グリーンの定理では、領域の境界を一定の向きにたどる必要があります。以下、平面の<b>有界閉領域</b>とは、有界な閉集合 <InlineMath math="D \subset \mathbb{R}^2" /> で、その境界 <InlineMath math="\partial D" /> が有限個の区分的に滑らかな単純閉曲線からなるものを指します。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (境界の正の向き)">
                <p>有界閉領域 <InlineMath math="D" /> の境界 <InlineMath math="\partial D" /> の各単純閉曲線に、次のように向きを定める。曲線が正則な点で単位接ベクトルを <InlineMath math="\mathbf{T} = (T_1, T_2)" /> とするとき、<InlineMath math="\mathbf{T}" /> を左に <InlineMath math="90^\circ" /> 回転させたベクトル <InlineMath math="(-T_2, T_1)" /> が <InlineMath math="D" /> の内側を向くようにする。すなわち、<InlineMath math="D" /> を左手に見ながら進む向きである。これを <InlineMath math="\partial D" /> の<b>正の向き（positive orientation）</b>という。以下、<InlineMath math="\displaystyle \oint_{\partial D}" /> は正の向きにとった線積分を表す。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (円環の境界の向き)">
                <p>円環 <InlineMath math="D = \{1 \le x^2 + y^2 \le 4\}" /> の境界は、半径 <InlineMath math="2" /> と半径 <InlineMath math="1" /> の2つの円からなる。外側の円を反時計回り <InlineMath math="(2\cos t, 2\sin t)" /> にたどると、<InlineMath math="\mathbf{T} = (-\sin t, \cos t)" /> で、左向きのベクトル <InlineMath math="(-\cos t, -\sin t)" /> は中心の方、すなわち <InlineMath math="D" /> の内側を向く。内側の円を時計回り <InlineMath math="(\cos t, -\sin t)" /> にたどると、<InlineMath math="\mathbf{T} = (-\sin t, -\cos t)" /> で、左向きのベクトル <InlineMath math="(\cos t, -\sin t)" /> は中心から離れる方、すなわち <InlineMath math="D" /> の内側を向く。よって正の向きは、外側の円が反時計回り、内側の円が時計回りである。</p>

            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>円環 <InlineMath math="1\le x^2+y^2\le 4" /> の境界の正の向き。外側の円は反時計回り、内側の円は時計回りであり、左向きのベクトルはどちらも領域の内側を向く。</>}>
                <Fig4_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">向きの約束は、領域を進行方向の左側に見る、と覚えると便利です。外側の境界は反時計回り、穴の境界は時計回りになります。向きを誤ると線積分の符号が逆になるので、定理を使う前に確認してください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">グリーンの定理</h2>

            <p>
                本章の主定理を述べます。定理を適用できる領域を、まず簡単な形のものに限ります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (グリーンの定理)">
                <p>有界閉領域 <InlineMath math="D" /> が、連続関数 <InlineMath math="g_1 \le g_2" />、<InlineMath math="k_1 \le k_2" /> を用いて</p>
                <BlockMath math="\begin{aligned} D &= \{(x, y) \mid a \le x \le b,\ g_1(x) \le y \le g_2(x)\} \\ &= \{(x, y) \mid c \le y \le d,\ k_1(y) \le x \le k_2(y)\} \end{aligned}" />
                <p className="mt-2">と2通りに表されるとする（縦線型かつ横線型）。<InlineMath math="P, Q" /> を <InlineMath math="D" /> を含む開集合上の <InlineMath math="C^1" /> 級関数とすると</p>
                <BlockMath math="\oint_{\partial D} P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>§4.2 で示す Lemma 4.2-1 を縦線型としての表示に適用すると <InlineMath math="\displaystyle \iint_D (\partial P/\partial y)\,dx\,dy = -\oint_{\partial D} P\,dx" /> であり、Lemma 4.2-2 を横線型としての表示に適用すると <InlineMath math="\displaystyle \iint_D (\partial Q/\partial x)\,dx\,dy = \oint_{\partial D} Q\,dy" /> である。後者から前者を引けば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、境界に沿った線積分と、内部にわたる二重積分が等しいことを述べています。そのため、どちらの向きにも使えます。閉曲線に沿った線積分の計算が複雑なときには、二重積分に置き換えると簡単になることがよくあります。</p>

            <p>
                定理の両辺を具体的な例で計算して確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-2 (正方形での確認)">
                <p><InlineMath math="D = [0, 1] \times [0, 1]" />、<InlineMath math="P = -y^2" />、<InlineMath math="Q = xy" /> とする。右辺は <InlineMath math="\partial Q/\partial x - \partial P/\partial y = y + 2y = 3y" /> より <InlineMath math="\displaystyle \iint_D 3y\,dx\,dy = 3/2" /> である。左辺は、反時計回りに4辺をたどる。</p>
                <p className="mt-2">(1) 下の辺 <InlineMath math="y = 0" />：<InlineMath math="P = 0" />、<InlineMath math="dy = 0" /> なので <InlineMath math="0" />。</p>
                <p className="mt-2">(2) 右の辺 <InlineMath math="x = 1" />（<InlineMath math="y" /> は <InlineMath math="0" /> から <InlineMath math="1" />）：<InlineMath math="dx = 0" />、<InlineMath math="Q = y" /> なので <InlineMath math="\displaystyle \int_0^1 y\,dy = 1/2" />。</p>
                <p className="mt-2">(3) 上の辺 <InlineMath math="y = 1" />（<InlineMath math="x" /> は <InlineMath math="1" /> から <InlineMath math="0" />）：<InlineMath math="dy = 0" />、<InlineMath math="P = -1" /> なので <InlineMath math="\displaystyle \int_1^0 (-1)\,dx = 1" />。</p>
                <p className="mt-2">(4) 左の辺 <InlineMath math="x = 0" />：<InlineMath math="dx = 0" />、<InlineMath math="Q = 0" /> なので <InlineMath math="0" />。</p>
                <p className="mt-2">合計は <InlineMath math="3/2" /> であり、右辺と一致する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (円板での確認)">
                <p>単位円板 <InlineMath math="D" /> で <InlineMath math="P = -y" />、<InlineMath math="Q = x" /> とする。右辺は <InlineMath math="\displaystyle \iint_D 2\,dx\,dy = 2\pi" /> である。左辺は、<InlineMath math="(\cos t, \sin t)" /> に沿って <InlineMath math="-y\,dx + x\,dy = (\sin^2 t + \cos^2 t)\,dt = dt" /> なので <InlineMath math="2\pi" /> であり、一致する。単位円板は <InlineMath math="g_{1,2}(x) = \mp\sqrt{1 - x^2}" />、<InlineMath math="k_{1,2}(y) = \mp\sqrt{1 - y^2}" /> で縦線型かつ横線型である。</p>

            </ContentBox>

            <p className="leading-relaxed">2つの例では、左辺と右辺の計算の仕方がまったく異なるのに、値が一致しました。線積分では境界のパラメータ表示が必要で、二重積分では偏導関数と領域の表し方が必要です。問題に応じて、簡単なほうを選びます。</p>

            <p>
                グリーンの定理は微分積分学でも現れる定理です。本章の位置づけと、定理の直感的な意味を述べておきます。
            </p>

            <ContentBox type="remark" title="小さな循環の総和としてのグリーンの定理">
                <p>グリーンの定理は、主に計算の道具として使われます。本章では証明の細部（§4.2）、面積公式への応用（§4.3）、ベクトル場の言葉での解釈（§4.4）まで掘り下げます。定理の直感的な意味は次のとおりです。Proposition 1.3-2 より、<InlineMath math="\partial Q/\partial x - \partial P/\partial y" /> は小さな正方形のまわりの単位面積あたりの循環です。<InlineMath math="D" /> を小さな正方形に分割して循環を足し合わせると、隣り合う正方形の共通の辺は逆向きに2回たどられて打ち消し合い、外周 <InlineMath math="\partial D" /> に沿った循環だけが残ります。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「グリーンの定理の主張」の内容を、次にまとめます。続く §4.2 では「グリーンの定理の証明」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有界閉領域の境界の正の向きは、領域を左手に見ながら進む向きである。</li>
                    <li>縦線型かつ横線型の有界閉領域と <InlineMath math="C^1" /> 級関数 <InlineMath math="P, Q" /> について、<InlineMath math="\displaystyle \oint_{\partial D} P\,dx + Q\,dy = \iint_D (Q_x - P_y)\,dx\,dy" /> が成り立つ（グリーンの定理）。</li>
                    <li>証明は §4.2 の2つの補題を組み合わせて行う。</li>
                    <li>グリーンの定理は、小さな正方形のまわりの循環を足し合わせたものと解釈できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
