import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TorsionAndBinormalVector() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                曲率は、曲線が進行方向をどれだけ変えるかを測りましたが、空間曲線には、もう 1 つの変化があります。曲線が曲がる向きの面（接ベクトルと主法線ベクトルが張る平面）そのものが、ねじれるように回転することがあります。らせん階段や、バネの形を思い浮かべるとよいでしょう。この節では、<InlineMath math="T" /> と <InlineMath math="N" /> の両方に直交する従法線ベクトルを導入し、その変化率として捩率を定義します。以下、弧長パラメータ付きの曲線で、すべての点で <InlineMath math="\kappa > 0" /> であるものを考えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">従法線ベクトル</h2>

            <p className="leading-relaxed">
                <InlineMath math="T" /> と <InlineMath math="N" /> は、直交する単位ベクトルです。この 2 つに直交する第 3 の単位ベクトルを、外積で定めます。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (従法線ベクトル)">
                <p>弧長パラメータ付き曲線 <InlineMath math="\alpha(s)" />（<InlineMath math="\kappa > 0" />）に対し、</p>
                <BlockMath math="B(s) = T(s) \times N(s)" />
                <p>を、<b>従法線ベクトル（binormal vector）</b>という。3 つ組 <InlineMath math="\{T, N, B\}" /> を、<b>フルネ標構（Frenet frame）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (常螺旋の従法線ベクトル)">
                <p>常螺旋（<InlineMath math="c = \sqrt{a^2 + b^2}" />）では、Example 1.2-2 と Example 1.2-3 より、</p>
                <BlockMath math="\begin{aligned} T &= \frac{1}{c}\Bigl(-a\sin\frac{s}{c},\ a\cos\frac{s}{c},\ b\Bigr), \\ N &= \Bigl(-\cos\frac{s}{c},\ -\sin\frac{s}{c},\ 0\Bigr) \end{aligned}" />
                <p>である。外積の成分を計算すると、</p>
                <BlockMath math="B = T \times N = \frac{1}{c}\Bigl(b\sin\frac{s}{c},\ -b\cos\frac{s}{c},\ a\Bigr)" />
                <p>を得る。確かに <InlineMath math="|B|^2 = (b^2 + a^2)/c^2 = 1" />、<InlineMath math="\langle B, T \rangle = (-ab + ab)/c^2 = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                従法線ベクトルは、<InlineMath math="T, N" /> と合わせて、各点に単位ベクトルからなる直交座標系（右手系）を与えます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (フルネ標構は正規直交基底)">
                <p>各点で、<InlineMath math="\{T, N, B\}" /> は <InlineMath math="\mathbb{R}^3" /> の正規直交基底で、次を満たす（右手系である）。</p>
                <BlockMath math="T \times N = B, \qquad N \times B = T, \qquad B \times T = N" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|T| = |N| = 1" /> で、Proposition 1.2-1 により <InlineMath math="T \perp N" /> である。したがって、外積の大きさは <InlineMath math="|B| = |T||N|\sin(\pi/2) = 1" /> で、外積の性質により <InlineMath math="B" /> は <InlineMath math="T, N" /> の両方に直交する。よって <InlineMath math="\{T, N, B\}" /> は正規直交基底で、<InlineMath math="B = T \times N" /> であるから、行列式 <InlineMath math="\det(T, N, B) = \langle T \times N, B \rangle = |B|^2 = 1" /> で、右手系である。右手系の正規直交基底では、他の 2 つの関係式（巡回置換）も成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">捩率の定義と幾何学的意味</h2>

            <p className="leading-relaxed">
                曲線がねじれるとは、従法線ベクトル <InlineMath math="B" /> の向きが変わることです。<InlineMath math="B'" /> は <InlineMath math="N" /> の方向を向くことを示し、その係数として捩率を定義します。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.3-2 (<InlineMath math="B'" /> は <InlineMath math="N" /> に平行)</span>}>
                <p>弧長パラメータ付き曲線（<InlineMath math="\kappa > 0" />）で、<InlineMath math="B'(s)" /> は <InlineMath math="N(s)" /> のスカラー倍である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|B| = 1" /> を微分して <InlineMath math="\langle B', B \rangle = 0" /> を得る（Proposition 1.2-1 と同様）。また、<InlineMath math="\langle B, T \rangle = 0" /> を微分して、</p>
                <BlockMath math="\langle B', T \rangle = -\langle B, T' \rangle = -\kappa\langle B, N \rangle = 0" />
                <p>を得る。したがって、<InlineMath math="B'" /> は <InlineMath math="B" /> と <InlineMath math="T" /> の両方に直交し、正規直交基底 <InlineMath math="\{T, N, B\}" /> の中で、<InlineMath math="N" /> の方向を向く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 1.3-2 により、<InlineMath math="B'" /> を <InlineMath math="N" /> の何倍かとして表せます。その倍率の符号を逆にしたものが捩率です。
            </p>

            <ContentBox type="definition" title="Definition 1.3-2 (捩率)">
                <p>弧長パラメータ付き曲線（<InlineMath math="\kappa > 0" />）に対し、</p>
                <BlockMath math="B'(s) = -\tau(s)\,N(s)" />
                <p>を満たす実数値関数 <InlineMath math="\tau(s)" /> を、<b>捩率（torsion）</b>という。すなわち <InlineMath math="\tau = -\langle B', N \rangle" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (常螺旋の捩率)">
                <p>Example 1.3-1 の <InlineMath math="B" /> を微分すると、</p>
                <BlockMath math="B'(s) = \frac{b}{c^2}\Bigl(\cos\frac{s}{c},\ \sin\frac{s}{c},\ 0\Bigr) = -\frac{b}{c^2}\,N(s)" />
                <p>であるから、<InlineMath math="\tau = b/c^2 = b/(a^2 + b^2)" /> で一定である。<InlineMath math="b > 0" /> のとき（右巻き）は正、<InlineMath math="b < 0" /> のとき（左巻き）は負、<InlineMath math="b = 0" /> のとき（円）は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                捩率は、<InlineMath math="\alpha" /> の微分だけを使っても書けます。これは、具体的な曲線の捩率を計算する際に役立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-3 (捩率の公式)">
                <p>弧長パラメータ付き曲線（<InlineMath math="\kappa > 0" />）の捩率は、次で与えられる。</p>
                <BlockMath math="\begin{aligned} \tau &= \frac{\langle \alpha' \times \alpha'',\ \alpha''' \rangle}{\kappa^2} \\ &= \frac{\langle \alpha' \times \alpha'',\ \alpha''' \rangle}{|\alpha' \times \alpha''|^2} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B' = T' \times N + T \times N' = \kappa N \times N + T \times N' = T \times N'" /> である。これと <InlineMath math="\tau = -\langle B', N \rangle" /> から、</p>
                <BlockMath math="\tau = -\langle T \times N', N \rangle = -\langle N', N \times T \rangle = \langle N', B \rangle" />
                <p>を得る（スカラー三重積の巡回性と、<InlineMath math="N \times T = -B" /> による）。一方、<InlineMath math="\alpha' = T" />、<InlineMath math="\alpha'' = \kappa N" />、<InlineMath math="\alpha' \times \alpha'' = \kappa B" /> で、<InlineMath math="\alpha''' = \kappa' N + \kappa N'" /> である。<InlineMath math="\langle B, N \rangle = 0" /> に注意して、</p>
                <BlockMath math="\begin{aligned} \langle \alpha' \times \alpha'', \alpha''' \rangle &= \langle \kappa B, \kappa' N + \kappa N' \rangle \\ &= \kappa^2\langle B, N' \rangle = \kappa^2 \tau \end{aligned}" />
                <p>である。<InlineMath math="|\alpha' \times \alpha''| = \kappa" /> であるから、2 つ目の等式も成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.3-3 (公式による捩率の計算)">
                <p>常螺旋の弧長パラメータ表示では、<InlineMath math="\alpha' = T" />、<InlineMath math="\alpha'' = -\dfrac{a}{c^2}(\cos\tfrac{s}{c}, \sin\tfrac{s}{c}, 0)" />、<InlineMath math="\alpha''' = \dfrac{a}{c^3}(\sin\tfrac{s}{c}, -\cos\tfrac{s}{c}, 0)" /> である。<InlineMath math="\alpha' \times \alpha'' = \kappa B" /> に <InlineMath math="\alpha'''" /> との内積をとると、</p>
                <BlockMath math="\begin{aligned} \langle \kappa B, \alpha''' \rangle &= \frac{a}{c^2}\cdot\frac{1}{c}\cdot\frac{a}{c^3}\,(b\sin^2\tfrac{s}{c} + b\cos^2\tfrac{s}{c}) \\ &= \frac{a^2 b}{c^6} \end{aligned}" />
                <p>で、<InlineMath math="\kappa^2 = a^2/c^4" /> で割って、<InlineMath math="\tau = b/c^2" /> を得る。Example 1.3-2 の値に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                捩率の幾何学的な意味を確かめましょう。捩率は、曲線が平面に収まっているか否かを判定します。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-4 (平面曲線の特徴づけ)">
                <p>弧長パラメータ付き曲線（<InlineMath math="\kappa > 0" />）について、<InlineMath math="\tau \equiv 0" /> であることは、<InlineMath math="\alpha" /> が、ある平面に含まれることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau \equiv 0" /> ならば、<InlineMath math="B' = 0" /> で、<InlineMath math="B" /> は定ベクトルである。<InlineMath math="\dfrac{d}{ds}\langle \alpha, B \rangle = \langle T, B \rangle = 0" /> であるから、<InlineMath math="\langle \alpha(s), B \rangle" /> は定数 <InlineMath math="d" /> で、<InlineMath math="\alpha" /> は平面 <InlineMath math="\{x : \langle x, B \rangle = d\}" /> に含まれる。</p>
                <p className="mt-4">逆に、<InlineMath math="\alpha" /> が平面 <InlineMath math="\langle x, n \rangle = d" />（<InlineMath math="|n| = 1" />）に含まれるとする。<InlineMath math="\langle \alpha, n \rangle = d" /> を微分して <InlineMath math="\langle T, n \rangle = 0" />、さらに <InlineMath math="\langle T', n \rangle = \kappa\langle N, n \rangle = 0" /> を得る。<InlineMath math="\kappa > 0" /> より <InlineMath math="\langle N, n \rangle = 0" /> で、<InlineMath math="n" /> は <InlineMath math="T, N" /> の両方に直交するから、<InlineMath math="n = \pm B" /> である。したがって <InlineMath math="B = \pm n" /> は定ベクトルで、<InlineMath math="B' = 0" />、すなわち <InlineMath math="\tau = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.3-4 (平面曲線と空間曲線の判別)">
                <p>円（<InlineMath math="\kappa = 1/r" />、<InlineMath math="\tau = 0" />）は平面曲線で、従法線ベクトルは <InlineMath math="B = (0, 0, 1)" /> と一定である。一方、常螺旋は、<InlineMath math="b \ne 0" /> のとき <InlineMath math="\tau = b/c^2 \ne 0" /> であるから、どの平面にも含まれない空間曲線である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="捩率の符号と右手系・左手系">
                <p>捩率の符号は、曲線の巻き方向（右巻きか左巻きか）を表します。常螺旋で <InlineMath math="b" /> の符号を変えると巻き方向が逆になり、捩率の符号が変わります。この符号は、鏡映（座標の向きを逆にする変換）で反転しますが、回転と平行移動では変わりません。曲率が鏡映でも不変であることと対照的です。曲率と捩率は、曲線を決める基本的な不変量で、その 2 つの関数が曲線を一意に定める（合同を除いて）ことを、§1.5 の基本定理で示します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「捩率と従法線ベクトル」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「フルネ＝セレの公式」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>従法線ベクトル <InlineMath math="B = T \times N" /> を加えて、<InlineMath math="\{T, N, B\}" /> は右手系の正規直交基底（フルネ標構）をなす（Definition 1.3-1、Proposition 1.3-1）。</li>
                    <li><InlineMath math="B' = -\tau N" /> で捩率 <InlineMath math="\tau" /> が定まり、<InlineMath math="\tau = \langle \alpha' \times \alpha'', \alpha''' \rangle/\kappa^2" /> である（Definition 1.3-2、Proposition 1.3-3）。</li>
                    <li><InlineMath math="\tau \equiv 0" /> は、曲線が平面曲線であることと同値である（Proposition 1.3-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
