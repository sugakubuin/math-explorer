import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AsymptoticCurvesAndCurvatureLines() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲面上の各点には、法曲率が特別な値をとる方向があります。本節では、その方向をたどる曲線である漸近曲線と曲率線を調べます。記号は、第一基本形式の係数を <InlineMath math="E, F, G" />、第二基本形式の係数を <InlineMath math="\ell, m, n" />、単位法ベクトルを <InlineMath math="N" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸近曲線</h2>
            <p className="leading-relaxed">法曲率が <InlineMath math="0" /> になる方向は、曲面が接平面を横切る方向の限界です。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (漸近方向と漸近曲線)">
                <p><InlineMath math="\mathrm{II}_p(w) = 0" /> を満たす接ベクトル <InlineMath math="w \neq 0" /> の方向を<b>漸近方向（asymptotic direction）</b>という。接ベクトルがいたるところ漸近方向である曲面上の曲線を<b>漸近曲線（asymptotic curve）</b>という。座標では次の方程式で表される。</p>
                <BlockMath math="\ell\, (u')^2 + 2m\, u' v' + n\, (v')^2 = 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (鞍点型の曲面)">
                <p><InlineMath math="z = xy" /> をグラフ表示すると <InlineMath math="\ell = n = 0" />、<InlineMath math="m \neq 0" /> である。漸近曲線の方程式は <InlineMath math="u' v' = 0" /> なので、漸近曲線は <InlineMath math="x = " /> 一定と <InlineMath math="y = " /> 一定の直線である。</p>
            </ContentBox>
            <p className="leading-relaxed">双曲点（<InlineMath math="K < 0" />）では漸近方向が2つ、楕円点では <InlineMath math="0" /> 個です。空間曲線としての漸近曲線には、次のきれいな性質があります。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (ベルトラミ＝エンネパーの定理)">
                <p>曲率が <InlineMath math="0" /> でない漸近曲線の捩率 <InlineMath math="\tau" /> は、その点のガウス曲率 <InlineMath math="K" /> と次の関係にある。</p>
                <BlockMath math="\tau^2 = -K" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>弧長パラメータをとる。漸近曲線の法曲率は <InlineMath math="\kappa \langle n_c, N \rangle = 0" />（<InlineMath math="n_c" /> は曲線の主法線）なので、<InlineMath math="n_c" /> は接平面に含まれる。<InlineMath math="T" /> も接平面にあるので、従法線は <InlineMath math="B = \pm N" /> である。フルネ＝セレの公式より <InlineMath math="|B'| = |\tau|" />、したがって <InlineMath math="|\tau| = |dN(T)| = |S_p T|" /> である。</p>
                <p>接平面の正規直交基底 <InlineMath math="T, T^{\perp}" /> をとる。<InlineMath math="\langle S_p T, T \rangle = \mathrm{II}_p(T) = 0" /> と対称性より、<InlineMath math="S_p" /> の行列は対角成分が <InlineMath math="0" /> と <InlineMath math="c" />、非対角成分が <InlineMath math="b" /> となる。このとき <InlineMath math="K = \det S_p = -b^2" />、<InlineMath math="|S_p T| = |b|" /> である。よって <InlineMath math="\tau^2 = b^2 = -K" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">直線は常に漸近曲線なので、線織面（§4.6）の母線は漸近曲線の例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲率線とロドリーグの公式</h2>
            <p className="leading-relaxed">次に、法曲率が最大・最小になる方向をたどります。</p>

            <ContentBox type="definition" title="Definition 4.5-2 (曲率線)">
                <p>接ベクトルがいたるところ主方向である曲面上の曲線を<b>曲率線（line of curvature）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (回転面の曲率線)">
                <p>回転面では、子午線（母線の回転した曲線）と平行円の方向が主方向である。よって子午線と平行円は曲率線である。球面や平面では、すべての方向が主方向なので、どの曲線も曲率線である。</p>
            </ContentBox>
            <p className="leading-relaxed">曲率線は、法ベクトルの変化の仕方で特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (ロドリーグの公式)">
                <p>正則な曲面上の曲線 <InlineMath math="\alpha(t)" /> が曲率線であるための必要十分条件は、ある関数 <InlineMath math="\lambda(t)" /> で次が成り立つことである。このとき <InlineMath math="\lambda" /> は主曲率である。</p>
                <BlockMath math="\frac{d}{dt} N(\alpha(t)) = - \lambda(t)\, \alpha'(t)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S_p = -dN_p" /> なので、左辺は <InlineMath math="-S_p \alpha'(t)" /> である。したがって式は <InlineMath math="S_p \alpha' = \lambda \alpha'" />、すなわち <InlineMath math="\alpha'" /> が固有値 <InlineMath math="\lambda" /> の固有ベクトルであることを述べている。形状作用素の固有ベクトルの方向が主方向で、固有値が主曲率である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">座標で曲率線を求めるには、次の方程式を使います。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (曲率線の方程式)">
                <p>接方向 <InlineMath math="(a, b)" /> が主方向であることは、次の式と同値である。</p>
                <BlockMath math="\begin{aligned} &(\ell F - mE) a^2 + (\ell G - nE) ab \\ &\quad + (mG - nF) b^2 = 0 \end{aligned}" />
                <p>臍点のない領域では、座標曲線が曲率線であることは <InlineMath math="F = m = 0" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>主方向は <InlineMath math="(h - \lambda g) w = 0" /> となる <InlineMath math="\lambda" /> がある方向である。ここで <InlineMath math="g, h" /> は基本形式の行列である。これは <InlineMath math="h w" /> と <InlineMath math="g w" /> が一次従属であること、つまり <InlineMath math="(\ell a + mb)(Fa + Gb) - (ma + nb)(Ea + Fb) = 0" /> と同じである。展開すると主張の式になる。</p>
                <p>臍点でない点の主方向は直交する2つである。座標方向が主方向なら直交するので <InlineMath math="F = 0" /> である。このとき <InlineMath math="(1, 0)" /> を代入すると <InlineMath math="mE = 0" /> より <InlineMath math="m = 0" /> となる。逆は式に代入すればわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">曲率線を座標にとると、<InlineMath math="\kappa_1 = \ell/E" />、<InlineMath math="\kappa_2 = n/G" /> と主曲率が直接読み取れます。</p>

            <ContentBox type="example" title="Example 4.5-3 (円柱の曲率線)">
                <p>円柱 <InlineMath math="(r \cos u, r \sin u, v)" /> では <InlineMath math="E = r^2" />、<InlineMath math="F = 0" />、<InlineMath math="G = 1" />、<InlineMath math="m = 0" /> である。曲率線は円と母線である。母線は漸近曲線でもある。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="曲面の描画と臍点">
                <p>曲率線は、曲面の形を描くときの自然な網目になります。例外は2つの主曲率が一致する臍点で、そこでは曲率線の模様が特異になります。楕円体の臍点は4個です。閉曲面の曲率線の特異点の指数の和は、オイラー標数に等しくなります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>漸近曲線は法曲率が <InlineMath math="0" /> の方向をたどる曲線で、<InlineMath math="\tau^2 = -K" /> が成り立つ。</li>
                    <li>曲率線は主方向をたどる曲線である。</li>
                    <li>ロドリーグの公式 <InlineMath math="N' = -\lambda \alpha'" /> が曲率線を特徴づける。</li>
                    <li>臍点がなければ、座標曲線が曲率線である条件は <InlineMath math="F = m = 0" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
