import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ArcLengthAndAreaComputation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第一基本形式は、曲面上の長さ、角度、面積を、すべて局所座標のパラメータ <InlineMath math="(u, v)" /> だけで計算する方法を与えます。この節では、曲面上の曲線の長さと、曲線どうしのなす角、さらに曲面の領域の面積を、<InlineMath math="E, F, G" /> を用いた公式で表し、座標のとり方によらないことを確かめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線の長さと角度</h2>

            <p className="leading-relaxed">
                曲面上の曲線 <InlineMath math="\gamma(t) = \sigma(u(t), v(t))" /> の速度ベクトルは、<InlineMath math="u'\sigma_u + v'\sigma_v" /> です。その長さの 2 乗が、第一基本形式の値になります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (曲線の長さの公式)">
                <p>曲線 <InlineMath math="\gamma(t) = \sigma(u(t), v(t))" />（<InlineMath math="a \le t \le b" />）の長さは、</p>
                <BlockMath math="L(\gamma) = \int_a^b \sqrt{E\,u'^2 + 2F\,u'v' + G\,v'^2}\;dt" />
                <p>で与えられる。ここで <InlineMath math="E, F, G" /> は <InlineMath math="(u(t), v(t))" /> での値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律により <InlineMath math="\gamma' = u'\sigma_u + v'\sigma_v" /> で、Definition 3.1-1 により <InlineMath math="|\gamma'|^2 = \mathrm{I}(\gamma') = Eu'^2 + 2Fu'v' + Gv'^2" /> である。曲線の長さの定義 <InlineMath math="L = \displaystyle\int_a^b |\gamma'|\,dt" />（Definition 1.1-3）に代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-1 (緯線の長さと円柱上の螺旋)">
                <p>半径 <InlineMath math="r" /> の球面の緯線 <InlineMath math="\theta = \theta_0" />、<InlineMath math="\varphi = t" />（<InlineMath math="0 \le t \le 2\pi" />）では、<InlineMath math="u' = 0" />、<InlineMath math="v' = 1" /> であるから、</p>
                <BlockMath math="L = \int_0^{2\pi} \sqrt{G}\,dt = \int_0^{2\pi} r\sin\theta_0\,dt = 2\pi r\sin\theta_0" />
                <p>である。円柱 <InlineMath math="\sigma(u, v) = (\cos v, \sin v, u)" /> では、<InlineMath math="E = G = 1" />、<InlineMath math="F = 0" /> で、螺旋 <InlineMath math="u = v = t" />（<InlineMath math="0 \le t \le 2\pi" />）の長さは、<InlineMath math="\displaystyle\int_0^{2\pi}\sqrt{2}\,dt = 2\sqrt{2}\,\pi" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                同様に、交わる 2 つの曲線のなす角も、第一基本形式の双線形形式で表されます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (曲線のなす角)">
                <p>点 <InlineMath math="p" /> で交わる 2 つの曲線の接ベクトルを、<InlineMath math="w_1 = a_1\sigma_u + b_1\sigma_v" />、<InlineMath math="w_2 = a_2\sigma_u + b_2\sigma_v" /> とする。なす角を <InlineMath math="\omega" /> とすると、</p>
                <BlockMath math="\cos\omega = \frac{Ea_1a_2 + F(a_1b_2 + a_2b_1) + Gb_1b_2}{\sqrt{\mathrm{I}(w_1)}\,\sqrt{\mathrm{I}(w_2)}}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>なす角は <InlineMath math="\cos\omega = \dfrac{\langle w_1, w_2 \rangle}{|w_1||w_2|}" /> で定まる。<InlineMath math="\langle w_1, w_2 \rangle = a_1a_2E + (a_1b_2 + a_2b_1)F + b_1b_2G" /> は、<InlineMath math="w_1, w_2" /> の展開と内積の双線形性から従い、<InlineMath math="|w_i|^2 = \mathrm{I}(w_i)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (球面上の斜めの曲線)">
                <p>単位球面（<InlineMath math="r = 1" />）上で、曲線 <InlineMath math="\theta = t" />、<InlineMath math="\varphi = t" /> は、<InlineMath math="t = \pi/2" /> で経線 <InlineMath math="\varphi = \text{一定}" /> と交わる。接ベクトルの成分は、それぞれ <InlineMath math="(a_1, b_1) = (1, 1)" />、<InlineMath math="(a_2, b_2) = (1, 0)" /> で、<InlineMath math="\theta = \pi/2" /> では <InlineMath math="E = G = 1" />、<InlineMath math="F = 0" /> であるから、</p>
                <BlockMath math="\cos\omega = \frac{1}{\sqrt{2}\cdot 1}" />
                <p>で、<InlineMath math="\omega = \pi/4" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">面積</h2>

            <p className="leading-relaxed">
                局所座標のパラメータ領域の微小な長方形は、曲面上では、<InlineMath math="\sigma_u\,du" /> と <InlineMath math="\sigma_v\,dv" /> が張る平行四辺形に写ります。その面積は <InlineMath math="|\sigma_u \times \sigma_v|\,du\,dv" /> で、Proposition 3.1-1 により <InlineMath math="\sqrt{EG - F^2}\,du\,dv" /> と書けます。これを積分して、面積を定義します。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (曲面の面積)">
                <p>正則曲面片 <InlineMath math="\sigma: U \to S" /> と、有界な閉領域 <InlineMath math="D \subset U" />（積分可能なもの）に対し、<InlineMath math="\sigma(D)" /> の<b>面積（area）</b>を、</p>
                <BlockMath math="A(\sigma(D)) = \iint_D \sqrt{EG - F^2}\;du\,dv" />
                <p>で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (球面・トーラス・グラフの面積)">
                <p>半径 <InlineMath math="r" /> の球面では、<InlineMath math="\sqrt{EG - F^2} = r^2\sin\theta" /> で、（除いた子午線は面積 <InlineMath math="0" /> であるから）</p>
                <BlockMath math="A = \int_0^{2\pi}\!\!\int_0^{\pi} r^2\sin\theta\,d\theta\,d\varphi = 4\pi r^2" />
                <p>である。トーラスでは <InlineMath math="\sqrt{EG - F^2} = r(R + r\cos u)" /> で、<InlineMath math="A = \displaystyle\int_0^{2\pi}\!\!\int_0^{2\pi} r(R + r\cos u)\,du\,dv = 4\pi^2Rr" /> である。グラフでは、<InlineMath math="A = \displaystyle\iint_D\sqrt{1 + f_u^2 + f_v^2}\,du\,dv" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                面積の定義が、局所座標の選び方に依存しないことを確かめておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (面積の座標不変性)">
                <p><InlineMath math="\rho = \sigma \circ \varphi" /> を、同じ曲面片の別の局所座標とし、<InlineMath math="\varphi" /> が <InlineMath math="\tilde D" /> を <InlineMath math="D" /> に写すとする。このとき、</p>
                <BlockMath math="\iint_{\tilde D}\sqrt{\det\tilde g}\;d\tilde u\,d\tilde v = \iint_D \sqrt{\det g}\;du\,dv" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-1 により、<InlineMath math="\sqrt{\det\tilde g} = |\det J|\,\sqrt{\det g}\circ\varphi" /> である。したがって、左辺は <InlineMath math="\displaystyle\iint_{\tilde D}\sqrt{\det g}(\varphi(\tilde u, \tilde v))\,|\det D\varphi|\,d\tilde u\,d\tilde v" /> で、重積分の変数変換公式により、右辺に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-4 (単位円板の面積)">
                <p>平面の単位円板を、極座標 <InlineMath math="\tilde g = \mathrm{diag}(1, r^2)" /> で計算すると、<InlineMath math="\sqrt{\det\tilde g} = r" /> で、<InlineMath math="A = \displaystyle\int_0^{2\pi}\!\!\int_0^1 r\,dr\,d\theta = \pi" /> である。直交座標での計算（<InlineMath math="\sqrt{\det g} = 1" />、面積 <InlineMath math="\pi" />）と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="長さ・角度・面積と第一基本形式">
                <p>この節で扱った長さ、角度、面積は、いずれも第一基本形式 <InlineMath math="E, F, G" /> だけから計算できます。曲面が空間内でどう曲がっているかを使いません。したがって、曲面を、伸び縮みさせずに変形したとき、これらの量は変わりません。たとえば、平面から円柱を作る（紙を丸める）とき、紙の上の図形の長さ・角度・面積は、すべて保たれます。この考えを一般化したものが、次の節の等長写像です。複数の局所座標にまたがる領域の面積は、領域を、局所座標ごとの小領域に分割して、各部分の面積の和として定めます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「弧長と面積の計算」の内容を、次にまとめます。続く §3.3 では「等長写像と内的幾何」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>曲線の長さは <InlineMath math="\displaystyle\int\sqrt{Eu'^2 + 2Fu'v' + Gv'^2}\,dt" /> で、曲線のなす角も <InlineMath math="E, F, G" /> で表される（Theorem 3.2-1、Proposition 3.2-1）。</li>
                    <li>領域の面積は <InlineMath math="\displaystyle\iint\sqrt{EG - F^2}\,du\,dv" /> で定まる（Definition 3.2-1）。</li>
                    <li>面積は、局所座標のとり方によらない（Proposition 3.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
