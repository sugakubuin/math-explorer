import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FrenetSerretFormulas() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.2 と §1.3 で、<InlineMath math="T' = \kappa N" /> と <InlineMath math="B' = -\tau N" /> を得ました。残るのは <InlineMath math="N'" /> です。この節では、フルネ標構 <InlineMath math="\{T, N, B\}" /> の 3 つのベクトルの微分が、すべて標構自身の 1 次結合で、係数が曲率 <InlineMath math="\kappa" /> と捩率 <InlineMath math="\tau" /> だけで書けることを示します。これがフルネ＝セレの公式です。以下、<InlineMath math="\alpha(s)" /> は弧長パラメータ付きで <InlineMath math="\kappa > 0" /> の曲線とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フルネ＝セレの公式</h2>

            <p className="leading-relaxed">
                基底 <InlineMath math="\{T, N, B\}" /> は正規直交ですから、<InlineMath math="N'" /> の各成分は、<InlineMath math="N'" /> と <InlineMath math="T, N, B" /> との内積で決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (フルネ＝セレの公式)">
                <p>弧長パラメータ付き曲線 <InlineMath math="\alpha(s)" />（<InlineMath math="\kappa > 0" />）について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} T' &= \kappa N, \\ N' &= -\kappa T + \tau B, \\ B' &= -\tau N. \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1 つ目は <InlineMath math="\kappa" /> の定義（Definition 1.2-2）、3 つ目は <InlineMath math="\tau" /> の定義（Definition 1.3-2）である。2 つ目を示す。<InlineMath math="N'" /> を正規直交基底で展開すると、</p>
                <BlockMath math="N' = \langle N', T \rangle T + \langle N', N \rangle N + \langle N', B \rangle B" />
                <p>である。<InlineMath math="\langle N, T \rangle = 0" /> を微分して <InlineMath math="\langle N', T \rangle = -\langle N, T' \rangle = -\kappa" /> を得る。<InlineMath math="|N| = 1" /> を微分して <InlineMath math="\langle N', N \rangle = 0" /> である。また、<InlineMath math="\langle N, B \rangle = 0" /> を微分して <InlineMath math="\langle N', B \rangle = -\langle N, B' \rangle = \tau\langle N, N \rangle = \tau" /> を得る。これらを代入すれば、<InlineMath math="N' = -\kappa T + \tau B" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                常螺旋で、公式が成り立つことを確かめてみましょう。
            </p>

            <ContentBox type="example" title="Example 1.4-1 (常螺旋でのフルネ＝セレの公式)">
                <p>常螺旋（<InlineMath math="c = \sqrt{a^2 + b^2}" />）では、<InlineMath math="\kappa = a/c^2" />、<InlineMath math="\tau = b/c^2" /> で、<InlineMath math="N = (-\cos\tfrac{s}{c}, -\sin\tfrac{s}{c}, 0)" /> である。<InlineMath math="N'" /> を直接計算すると、</p>
                <BlockMath math="N' = \frac{1}{c}\Bigl(\sin\frac{s}{c},\ -\cos\frac{s}{c},\ 0\Bigr)" />
                <p>である。一方、右辺 <InlineMath math="-\kappa T + \tau B" /> は、Example 1.3-1 の <InlineMath math="T, B" /> を用いて、</p>
                <BlockMath math="\frac{1}{c^3}\Bigl((a^2 + b^2)\sin\frac{s}{c},\ -(a^2 + b^2)\cos\frac{s}{c},\ -ab + ab\Bigr)" />
                <p>となり、<InlineMath math="a^2 + b^2 = c^2" /> であるから、<InlineMath math="N'" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                公式を、行列の形にまとめると、構造がはっきり見えます。係数の行列は、対角成分が 0 で、非対角成分が反対称に並びます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (行列形式)">
                <p>フルネ＝セレの公式は、次のように書ける。</p>
                <BlockMath math="\frac{d}{ds}\begin{pmatrix} T \\ N \\ B \end{pmatrix} = \begin{pmatrix} 0 & \kappa & 0 \\ -\kappa & 0 & \tau \\ 0 & -\tau & 0 \end{pmatrix}\begin{pmatrix} T \\ N \\ B \end{pmatrix}" />
                <p>係数行列 <InlineMath math="K" /> は、<InlineMath math="K^{\top} = -K" /> を満たす（反対称行列である）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>行列の積を成分ごとに計算すれば、Theorem 1.4-1 の 3 つの式が得られる。係数行列の転置は、成分 <InlineMath math="(i, j)" /> と <InlineMath math="(j, i)" /> を入れ替えたもので、これは各成分の符号を変えたものに等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.4-2 (円の場合)">
                <p>半径 <InlineMath math="r" /> の円では <InlineMath math="\kappa = 1/r" />、<InlineMath math="\tau = 0" /> で、行列は <InlineMath math="\begin{pmatrix} 0 & 1/r & 0 \\ -1/r & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}" /> である。<InlineMath math="B" /> は定ベクトルで、<InlineMath math="T, N" /> は互いに回転しながら、平面内を動く。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲率・捩率の幾何学的意味：局所標準形</h2>

            <p className="leading-relaxed">
                フルネ＝セレの公式を使うと、曲線を 1 点のまわりでテイラー展開し、各項の幾何学的な意味を読み取れます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (曲線の局所標準形)">
                <p>弧長パラメータ付き曲線（<InlineMath math="\kappa > 0" />）の、<InlineMath math="s = 0" /> での曲率・捩率・フルネ標構を <InlineMath math="\kappa, \tau, T, N, B" /> とし、<InlineMath math="\kappa' = \kappa'(0)" /> とおく。このとき、<InlineMath math="s \to 0" /> で、</p>
                <BlockMath math="\begin{aligned} \alpha(s) - \alpha(0) &= \Bigl(s - \frac{\kappa^2 s^3}{6}\Bigr) T \\ &\quad + \Bigl(\frac{\kappa s^2}{2} + \frac{\kappa' s^3}{6}\Bigr) N \\ &\quad + \frac{\kappa\tau s^3}{6}\,B + o(s^3) \end{aligned}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>テイラーの定理により、<InlineMath math="\alpha(s) - \alpha(0) = s\alpha' + \dfrac{s^2}{2}\alpha'' + \dfrac{s^3}{6}\alpha''' + o(s^3)" /> である。ここで <InlineMath math="\alpha' = T" />、<InlineMath math="\alpha'' = \kappa N" />、フルネ＝セレの公式より、</p>
                <BlockMath math="\alpha''' = \kappa' N + \kappa N' = -\kappa^2 T + \kappa' N + \kappa\tau B" />
                <p>である。これらを代入して、<InlineMath math="T, N, B" /> の成分ごとにまとめればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この展開から、曲線は <InlineMath math="T" /> の方向に進みつつ、<InlineMath math="s^2" /> のオーダーで <InlineMath math="N" /> の方向に曲がり（曲率の効果）、<InlineMath math="s^3" /> のオーダーで <InlineMath math="B" /> の方向にずれる（捩率の効果）ことがわかります。
            </p>

            <ContentBox type="example" title="Example 1.4-3 (常螺旋の局所標準形)">
                <p>常螺旋は <InlineMath math="\kappa' = 0" /> であるから、<InlineMath math="s = 0" /> のまわりで、<InlineMath math="N" /> 方向に <InlineMath math="\dfrac{a s^2}{2c^2}" />、<InlineMath math="B" /> 方向に <InlineMath math="\dfrac{ab\,s^3}{6c^4}" /> だけずれる。<InlineMath math="b = 0" />（円）のときは <InlineMath math="B" /> 方向のずれが消え、曲線が平面に収まることと整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="フルネ＝セレの公式と回転運動">
                <p>フルネ＝セレの公式は、フルネ標構が、曲線に沿って動くにつれ、剛体のように回転することを表しています。実際、<InlineMath math="\omega = \tau T + \kappa B" />（ダルブーベクトル）とおくと、<InlineMath math="T' = \omega \times T" />、<InlineMath math="N' = \omega \times N" />、<InlineMath math="B' = \omega \times B" /> が成り立ちます。曲率 <InlineMath math="\kappa" /> は <InlineMath math="B" /> 軸のまわりの回転（曲がる速さ）を、捩率 <InlineMath math="\tau" /> は <InlineMath math="T" /> 軸のまわりの回転（ねじれる速さ）を表します。係数行列が反対称であることは、正規直交性が保たれることの現れです。曲面論でも、似た構造方程式が現れます（第 5 章）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「フルネ＝セレの公式」の内容を、次にまとめます。続く §1.5 では「曲線の基本定理」に進みます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フルネ＝セレの公式 <InlineMath math="T' = \kappa N" />、<InlineMath math="N' = -\kappa T + \tau B" />、<InlineMath math="B' = -\tau N" /> が成り立つ（Theorem 1.4-1）。</li>
                    <li>係数行列は反対称で、標構の回転運動を表す（Proposition 1.4-1）。</li>
                    <li>曲率は <InlineMath math="s^2" /> のオーダーの曲がり、捩率は <InlineMath math="s^3" /> のオーダーのねじれを与える（Proposition 1.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
