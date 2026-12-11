import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function AffineTransformationsAndInvariants() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                クラインの考え方（§7.3 で詳しく扱います）によれば、幾何学とは「ある変換群で変わらない性質」の研究です。合同変換群の不変量は長さと角度でしたが、より大きなアフィン変換群の不変量は、長さや角度よりも粗い、平行性・比・面積比などです。この節では、アフィン変換が何を保つかを調べ、さらに平面のアフィン変換が 3 点の像で一意に決まることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アフィン不変量</h2>

            <p className="leading-relaxed">
                まず、アフィン変換が保つ基本的な性質を、定理としてまとめます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (アフィン変換の不変量)">
                <p>アフィン変換 <InlineMath math="f(x) = Ax + b" /> は、次の性質をもつ。</p>
                <p>(1) 直線を直線に移す。</p>
                <p>(2) 平行な直線を、平行な直線に移す。</p>
                <p>(3) 同一直線上の 3 点 <InlineMath math="P, Q, R" />（<InlineMath math="\overrightarrow{PQ} = \lambda\overrightarrow{PR}" />）に対し、像の 3 点でも <InlineMath math="\overrightarrow{f(P)f(Q)} = \lambda\overrightarrow{f(P)f(R)}" /> が成り立つ（線分の長さの比が保たれる）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 直線 <InlineMath math="\{P + tv : t \in \mathbb{R}\}" />（<InlineMath math="v \neq 0" />）の像は <InlineMath math="\{f(P) + tAv\}" /> で、<InlineMath math="A" /> が可逆であるから <InlineMath math="Av \neq 0" /> となり、直線である。</p>
                <p>(2) 平行な直線は同じ方向ベクトル <InlineMath math="v" /> をもつ。像の直線はどちらも方向 <InlineMath math="Av" /> をもち、平行である。</p>
                <p>(3) <InlineMath math="\overrightarrow{f(P)f(Q)} = A\overrightarrow{PQ} = \lambda A\overrightarrow{PR} = \lambda\overrightarrow{f(P)f(R)}" />。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                比の保存を、数値で確かめておきます。
            </p>

            <ContentBox type="example" title="Example 2.4-1 (比の保存)">
                <p><InlineMath math="f(x, y) = (2x + y + 1, x + y - 1)" /> で、同一直線 <InlineMath math="y = x" /> 上の 3 点 <InlineMath math="(0, 0)" />、<InlineMath math="(1, 1)" />、<InlineMath math="(3, 3)" /> の像は <InlineMath math="(1, -1)" />、<InlineMath math="(4, 1)" />、<InlineMath math="(10, 5)" /> である。像のベクトルは <InlineMath math="(4, 1) - (1, -1) = (3, 2)" />、<InlineMath math="(10, 5) - (4, 1) = (6, 4)" /> で、長さの比は <InlineMath math="1 : 2" />。元の <InlineMath math="(0, 0), (1, 1), (3, 3)" /> の比 <InlineMath math="1 : 2" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                長さや角度は保たれませんが、面積は、図形によらない一定の倍率で変わります。このため、面積の比は不変量になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (面積比の保存)">
                <p>アフィン変換 <InlineMath math="f(x) = Ax + b" /> は、平面図形の面積を <InlineMath math="|\det A|" /> 倍する。したがって、2 つの図形の面積の比は <InlineMath math="f" /> によって変わらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角形 <InlineMath math="PQR" /> の面積は <InlineMath math="\frac{1}{2}|\det(Q - P, R - P)|" /> である。像の三角形では</p>
                <BlockMath math="\frac{1}{2}|\det(A(Q - P), A(R - P))| = |\det A| \cdot \frac{1}{2}|\det(Q - P, R - P)|" />
                <p>となり、面積は <InlineMath math="|\det A|" /> 倍になる。一般の図形（面積をもつもの）は、三角形の和で内側と外側から近似できるので、同じ倍率が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.4-2 (面積の変化)">
                <p><InlineMath math="f(x, y) = (2x + y, x + 3y)" /> は <InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}" />、<InlineMath math="\det A = 5" /> である。三角形 <InlineMath math="(0, 0), (1, 0), (0, 1)" />（面積 <InlineMath math="1/2" />）の像は <InlineMath math="(0, 0), (2, 1), (1, 3)" /> で、面積は <InlineMath math="\frac{1}{2}|2 \cdot 3 - 1 \cdot 1| = 5/2" /> である。確かに <InlineMath math="5" /> 倍になっている。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<><InlineMath math="f(x,y)=(2x+y,x+3y)" /> による三角形の像。面積は <InlineMath math="1/2" /> から <InlineMath math="5/2" /> に変わる。</>}>
                <Fig2_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アフィン幾何の基本定理</h2>

            <p className="leading-relaxed">
                アフィン変換は線形部分 <InlineMath math="A" />（4 つの成分）と平行移動 <InlineMath math="b" />（2 つの成分）の計 6 個のパラメータで決まります。これは、平面の 3 点の像（座標 6 個）で決まる、ということと対応します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (3 点による一意性)">
                <p>平面のアフィン独立な 3 点 <InlineMath math="P_0, P_1, P_2" /> と、アフィン独立な 3 点 <InlineMath math="Q_0, Q_1, Q_2" /> に対し、<InlineMath math="f(P_i) = Q_i" />（<InlineMath math="i = 0, 1, 2" />）を満たすアフィン変換 <InlineMath math="f" /> がただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\overrightarrow{P_0P_1}, \overrightarrow{P_0P_2}" /> は <InlineMath math="\mathbb{R}^2" /> の基底（アフィン独立性）であり、<InlineMath math="\overrightarrow{Q_0Q_1}, \overrightarrow{Q_0Q_2}" /> も基底である。基底を基底に移す線形写像 <InlineMath math="A" />（<InlineMath math="A\overrightarrow{P_0P_i} = \overrightarrow{Q_0Q_i}" />）は可逆で、<InlineMath math="f(x) = A(x - P_0) + Q_0" /> が条件を満たすアフィン変換である。</p>
                <p>一意性：別のアフィン変換 <InlineMath math="g(x) = A'x + b'" /> も <InlineMath math="g(P_i) = Q_i" /> を満たすとする。<InlineMath math="g(P_i) - g(P_0) = A'\overrightarrow{P_0P_i} = \overrightarrow{Q_0Q_i}" /> より <InlineMath math="A'" /> は基底での値が <InlineMath math="A" /> と一致して <InlineMath math="A' = A" />、さらに <InlineMath math="g(P_0) = Q_0" /> より <InlineMath math="b'" /> も一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的に、標準的な三角形を別の三角形に移すアフィン変換を求めます。
            </p>

            <ContentBox type="example" title="Example 2.4-3 (アフィン変換の構成)">
                <p><InlineMath math="(0, 0), (1, 0), (0, 1)" /> を <InlineMath math="(1, 1), (3, 2), (2, 4)" /> に移すアフィン変換を求める。<InlineMath math="Q_0 = (1, 1)" />、<InlineMath math="\overrightarrow{Q_0Q_1} = (2, 1)" />、<InlineMath math="\overrightarrow{Q_0Q_2} = (1, 3)" /> であるから <InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}" />、<InlineMath math="b = (1, 1)" /> で、</p>
                <BlockMath math="f(x, y) = (2x + y + 1, x + 3y + 1)" />
                <p>である。確認すると、<InlineMath math="f(0, 0) = (1, 1)" />、<InlineMath math="f(1, 0) = (3, 2)" />、<InlineMath math="f(0, 1) = (2, 4)" />。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この定理から、アフィン幾何の立場では、すべての三角形が区別できないことがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (三角形・平行四辺形のアフィン同値)">
                <p>平面の任意の 2 つの三角形はアフィン同値であり、任意の 2 つの平行四辺形もアフィン同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角形については、頂点の 3 点にそれぞれ Theorem 2.4-2 を適用すればよい。平行四辺形 <InlineMath math="ABCD" /> は、<InlineMath math="D = A + \overrightarrow{BC}" />（アフィン結合 <InlineMath math="D = A - B + C" />）で第 4 頂点が定まる。Theorem 2.4-2 の <InlineMath math="f" /> はアフィン結合を保つので、<InlineMath math="A, B, C" /> を <InlineMath math="A', B', C'" /> に移せば、<InlineMath math="D" /> は <InlineMath math="f(A) - f(B) + f(C) = D'" /> に移り、平行四辺形が平行四辺形に移る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 2.4-4 (楕円の面積)">
                <p>楕円 <InlineMath math="x^2/a^2 + y^2/b^2 \leqq 1" /> は、単位円板 <InlineMath math="x^2 + y^2 \leqq 1" /> を <InlineMath math="A = \mathrm{diag}(a, b)" /> で移したものである。単位円板の面積は <InlineMath math="\pi" />、<InlineMath math="\det A = ab" /> であるから、Proposition 2.4-1 より楕円の面積は <InlineMath math="\pi ab" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                アフィン不変量とそうでない量の区別について補足します。
            </p>

            <ContentBox type="remark" title="アフィン不変でない量と、正三角形による証明">
                <p>長さや角度、円であることは、アフィン変換で保たれません（円は楕円に移ります）。逆に、平行性、線分の比、面積比、重心（三角形の中線の交点）などはアフィン不変です。この事実は証明の戦略を与えます。アフィン不変な性質は、正三角形で確かめれば（Corollary 2.4-1 により）一般の三角形でも成り立ちます。次節では、この性質をもつ最も有名な 2 つの定理（メネラウスとチェバ）を、重心座標を使って証明します。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>アフィン変換は、直線・平行性・線分の比・面積比を保つ（Theorem 2.4-1、Proposition 2.4-1）。</li>
                    <li>面積は <InlineMath math="|\det A|" /> 倍に変わる。</li>
                    <li>アフィン独立な 3 点の像を決めると、アフィン変換がただ 1 つ決まる（Theorem 2.4-2）。</li>
                    <li>任意の 2 つの三角形（平行四辺形）はアフィン同値である（Corollary 2.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
