import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1 } from '../figures/Figures';

export default function CurvatureAndPrincipalNormal() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                曲線が「どれだけ曲がっているか」を数値で表すのが曲率です。車で道路を走るとき、ハンドルを大きく切るほど急なカーブですが、これは、進行方向が単位時間あたりにどれだけ変わるかに対応します。この節では、弧長パラメータ付きの曲線について、進行方向を表す単位接ベクトルの変化率として曲率を定義し、曲がる向きを表す主法線ベクトルを導入します。以下、曲線は弧長パラメータ <InlineMath math="s" /> で表され、<InlineMath math="|\alpha'(s)| = 1" /> を満たすものとします（Theorem 1.1-1）。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単位接ベクトルと曲率</h2>

            <p className="leading-relaxed">
                弧長パラメータ付きの曲線では、速度ベクトルが長さ 1 の単位ベクトルになります。曲線が曲がるとは、この単位ベクトルの向きが変わることです。その変化の速さを測りましょう。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (単位接ベクトルと曲率)">
                <p>弧長パラメータ付き曲線 <InlineMath math="\alpha(s)" /> に対し、<InlineMath math="T(s) = \alpha'(s)" /> を<b>単位接ベクトル（unit tangent vector）</b>という。</p>
                <BlockMath math="\kappa(s) = |T'(s)| = |\alpha''(s)|" />
                <p>を、<InlineMath math="\alpha" /> の点 <InlineMath math="\alpha(s)" /> での<b>曲率（curvature）</b>という。曲率は、非負の実数値関数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (円と直線の曲率)">
                <p>半径 <InlineMath math="r" /> の円の弧長パラメータ表示 <InlineMath math="\alpha(s) = (r\cos(s/r),\ r\sin(s/r),\ 0)" /> について、</p>
                <BlockMath math="\begin{aligned} T(s) &= \Bigl(-\sin\frac{s}{r},\ \cos\frac{s}{r},\ 0\Bigr), \\ T'(s) &= \Bigl(-\frac{1}{r}\cos\frac{s}{r},\ -\frac{1}{r}\sin\frac{s}{r},\ 0\Bigr) \end{aligned}" />
                <p>であるから、<InlineMath math="\kappa(s) = |T'(s)| = 1/r" /> である。円の曲率は、至る所で一定値 <InlineMath math="1/r" /> で、半径が小さいほど大きい。直線 <InlineMath math="\alpha(s) = p + sv" />（<InlineMath math="|v| = 1" />）では、<InlineMath math="T = v" /> が一定であるから <InlineMath math="\kappa = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単位接ベクトルは長さが一定ですから、その導関数は、元のベクトルに直交します。この事実は、次の主法線ベクトルの定義の土台です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.2-1 (<InlineMath math="T'" /> は <InlineMath math="T" /> に直交する)</span>}>
                <p>弧長パラメータ付き曲線で、すべての <InlineMath math="s" /> について次が成り立つ。</p>
                <BlockMath math="\langle T(s), T'(s) \rangle = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|T(s)| = 1" /> であるから、<InlineMath math="\langle T, T \rangle = 1" /> である。両辺を <InlineMath math="s" /> で微分すると、内積の積の微分公式により、</p>
                <BlockMath math="\langle T', T \rangle + \langle T, T' \rangle = 2\langle T, T' \rangle = 0" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.2-2 (常螺旋の曲率)">
                <p>常螺旋の弧長パラメータ表示 <InlineMath math="\alpha(s) = (a\cos(s/c),\ a\sin(s/c),\ bs/c)" />（<InlineMath math="c = \sqrt{a^2 + b^2}" />）について、</p>
                <BlockMath math="\begin{aligned} T(s) &= \frac{1}{c}\Bigl(-a\sin\frac{s}{c},\ a\cos\frac{s}{c},\ b\Bigr), \\ T'(s) &= -\frac{a}{c^2}\Bigl(\cos\frac{s}{c},\ \sin\frac{s}{c},\ 0\Bigr) \end{aligned}" />
                <p>であるから、<InlineMath math="\langle T, T' \rangle = 0" /> が確かめられ、曲率は <InlineMath math="\kappa = a/c^2 = a/(a^2 + b^2)" /> で一定である。<InlineMath math="b = 0" /> のとき <InlineMath math="\kappa = 1/a" /> で、円の値に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                曲率が 0 の曲線は、まっすぐな曲線、つまり直線に限ります。曲率が曲がり具合を表すという意味づけが、数学的に確かめられます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (曲率 0 の曲線)">
                <p>弧長パラメータ付き曲線 <InlineMath math="\alpha : I \to \mathbb{R}^3" /> について、すべての <InlineMath math="s" /> で <InlineMath math="\kappa(s) = 0" /> であることは、<InlineMath math="\alpha" /> が直線の一部であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\kappa = 0" /> ならば、<InlineMath math="T' = \alpha'' = 0" /> であるから、<InlineMath math="T = v" /> は定ベクトルで、<InlineMath math="|v| = 1" /> である。積分して <InlineMath math="\alpha(s) = \alpha(s_0) + (s - s_0)v" /> を得るから、<InlineMath math="\alpha" /> は直線の一部である。</p>
                <p className="mt-4">逆に、<InlineMath math="\alpha" /> が直線の一部ならば、弧長パラメータ表示は <InlineMath math="\alpha(s) = p + (s - s_0)v" />（<InlineMath math="|v| = 1" />）の形で、<InlineMath math="\alpha'' = 0" /> であるから <InlineMath math="\kappa = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">主法線ベクトルと一般のパラメータでの曲率</h2>

            <p className="leading-relaxed">
                <InlineMath math="T'" /> は、進行方向に直交し、曲線が曲がっていく向きを指します。曲率が正の点では、その向きの単位ベクトルがとれます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (主法線ベクトル)">
                <p>弧長パラメータ付き曲線 <InlineMath math="\alpha" /> の点で <InlineMath math="\kappa(s) > 0" /> のとき、</p>
                <BlockMath math="N(s) = \frac{T'(s)}{\kappa(s)}" />
                <p>を、<b>主法線ベクトル（principal normal vector）</b>という。<InlineMath math="N(s)" /> は単位ベクトルで、<InlineMath math="T'(s) = \kappa(s)N(s)" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (円と常螺旋の主法線ベクトル)">
                <p>Example 1.2-1 の円では、<InlineMath math="N(s) = rT'(s) = (-\cos(s/r),\ -\sin(s/r),\ 0)" /> で、これは位置ベクトル <InlineMath math="\alpha(s)" /> の逆向き、つまり中心に向かう方向である。Example 1.2-2 の常螺旋では、<InlineMath math="N(s) = (-\cos(s/c),\ -\sin(s/c),\ 0)" /> で、つねに螺旋の軸（<InlineMath math="z" /> 軸）に向かう水平な単位ベクトルである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                弧長パラメータ表示を具体的に求めるのが難しい曲線でも、曲率を計算したいことがあります。そこで、任意の正則なパラメータ表示から、直接に曲率を計算する公式を導きます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (一般のパラメータでの曲率の公式)">
                <p>正則曲線 <InlineMath math="\alpha(t)" /> の曲率は、次で与えられる。</p>
                <BlockMath math="\kappa(t) = \frac{|\alpha'(t) \times \alpha''(t)|}{|\alpha'(t)|^3}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v(t) = |\alpha'(t)|" /> とおく。弧長パラメータ表示 <InlineMath math="\beta(s) = \alpha(t(s))" /> の単位接ベクトルは、<InlineMath math="T = \alpha'/v" /> で、<InlineMath math="t'(s) = 1/v" /> である。連鎖律により、</p>
                <BlockMath math="\begin{aligned} \frac{dT}{ds} &= \frac{1}{v}\frac{d}{dt}\Bigl(\frac{\alpha'}{v}\Bigr) \\ &= \frac{1}{v^2}\Bigl(\alpha'' - \frac{v'}{v}\alpha'\Bigr), \\ v' &= \frac{\langle \alpha', \alpha'' \rangle}{v} \end{aligned}" />
                <p>である。括弧の中のベクトル <InlineMath math="w = \alpha'' - \dfrac{\langle \alpha', \alpha'' \rangle}{|\alpha'|^2}\alpha'" /> は、<InlineMath math="\alpha''" /> から <InlineMath math="\alpha'" /> 方向の成分を除いたもので、<InlineMath math="\alpha'" /> に直交する。したがって、</p>
                <BlockMath math="\begin{aligned} |w|^2 &= |\alpha''|^2 - \frac{\langle \alpha', \alpha'' \rangle^2}{|\alpha'|^2} \\ &= \frac{|\alpha'|^2|\alpha''|^2 - \langle \alpha', \alpha'' \rangle^2}{|\alpha'|^2} \\ &= \frac{|\alpha' \times \alpha''|^2}{|\alpha'|^2} \end{aligned}" />
                <p>である（最後の等号はラグランジュの恒等式）。よって <InlineMath math="\kappa = |dT/ds| = |w|/v^2 = |\alpha' \times \alpha''|/v^3" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (放物線の曲率)">
                <p>放物線 <InlineMath math="\alpha(t) = (t, t^2, 0)" /> では、<InlineMath math="\alpha' = (1, 2t, 0)" />、<InlineMath math="\alpha'' = (0, 2, 0)" /> で、<InlineMath math="\alpha' \times \alpha'' = (0, 0, 2)" /> である。Theorem 1.2-1 により、</p>
                <BlockMath math="\kappa(t) = \frac{2}{(1 + 4t^2)^{3/2}}" />
                <p>である。曲率は <InlineMath math="t = 0" />（頂点）で最大値 <InlineMath math="2" /> をとり、<InlineMath math="|t| \to \infty" /> のとき <InlineMath math="0" /> に近づく。頂点での曲率半径は <InlineMath math="1/\kappa = 1/2" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>放物線 <InlineMath math="\alpha(t)=(t,t^2)" /> と、頂点での接触円（半径 <InlineMath math="1/2" />）。</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="曲率が 0 になる点と平面曲線の符号つき曲率">
                <p>曲率が 0 になる点では <InlineMath math="T' = 0" /> で、主法線ベクトルは定義できません。本章では、特に断らない限り、<InlineMath math="\kappa > 0" /> である曲線を扱います。なお、平面曲線では、<InlineMath math="T" /> を反時計回りに <InlineMath math="90^\circ" /> 回転したベクトルを法線にとることで、曲がる向きまで含めた符号つき曲率が定義でき、変曲点では符号が変わります。また、曲率 <InlineMath math="\kappa > 0" /> の点で、主法線方向に距離 <InlineMath math="1/\kappa" /> だけ進んだ点を中心とする円を、接触円といい、曲線を局所的に最もよく近似する円です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「曲率と主法線ベクトル」を学びました。大切な点を次に整理します。続く §1.3 では「捩率と従法線ベクトル」に進みます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲率は単位接ベクトルの変化率 <InlineMath math="\kappa = |T'|" /> で、<InlineMath math="T' \perp T" /> である（Definition 1.2-1、Proposition 1.2-1）。</li>
                    <li>曲率が恒等的に 0 であることは、直線の一部であることと同値である（Proposition 1.2-2）。</li>
                    <li><InlineMath math="\kappa > 0" /> のとき、<InlineMath math="N = T'/\kappa" /> が主法線ベクトルで、一般のパラメータでは <InlineMath math="\kappa = |\alpha' \times \alpha''|/|\alpha'|^3" /> である（Definition 1.2-2、Theorem 1.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
