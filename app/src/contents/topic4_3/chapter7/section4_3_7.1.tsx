import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function DefinitionOfJacobiFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">第1章では、<InlineMath math="\mathrm{sn}" /> を第一種楕円積分の逆関数として実軸上で定義しました。テータ関数を使うと、複素平面全体の有理型関数として、一度に定義できます。本節では2つの定義が一致することを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実軸上の逆関数としての定義では、複素数の引数を扱うのに解析接続が必要でした。テータ関数の比として定義すれば、最初から平面全体の関数になり、極や周期もテータ関数の性質から読み取れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">テータ関数による定義</h2>
            <p className="leading-relaxed"><InlineMath math="\tau \in \mathbb{H}" /> を固定し、テータ定数から2つの数を作ります。</p>
            <BlockMath math="k = \frac{\theta_2^2}{\theta_3^2}, \quad k' = \frac{\theta_4^2}{\theta_3^2}" />
            <p className="leading-relaxed">ヤコビの恒等式より <InlineMath math="k^2 + k'^2 = 1" /> です。</p>

            <p className="leading-relaxed">母数 <InlineMath math="k" /> と補母数 <InlineMath math="k'" /> がテータ定数の比で表されるので、<InlineMath math="\tau" /> を決めれば両方が定まります。次の定義の変数 <InlineMath math="v" /> は、引数 <InlineMath math="u" /> を定数倍したものです。この定数倍は、原点での <InlineMath math="\mathrm{sn}" /> の微分が <InlineMath math="1" /> になるように選ばれています。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (ヤコビの楕円関数)">
                <p><InlineMath math="v = u/(\pi\theta_3^2)" /> とする。次の3つを母数 <InlineMath math="k" /> の<b>ヤコビの楕円関数</b>という。</p>
                <BlockMath math="\begin{aligned} \mathrm{sn}\,u &= \frac{\theta_3\,\theta_1(v)}{\theta_2\,\theta_4(v)} \\ \mathrm{cn}\,u &= \frac{\theta_4\,\theta_2(v)}{\theta_2\,\theta_4(v)} \\ \mathrm{dn}\,u &= \frac{\theta_4\,\theta_3(v)}{\theta_3\,\theta_4(v)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (原点での値)">
                <p><InlineMath math="\theta_1(0) = 0" /> より <InlineMath math="\mathrm{sn}\,0 = 0" /> で、定義から <InlineMath math="\mathrm{cn}\,0 = \mathrm{dn}\,0 = 1" /> である。<InlineMath math="\mathrm{sn}" /> は奇関数、<InlineMath math="\mathrm{cn}, \mathrm{dn}" /> は偶関数である。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="k=0.8" /> でのヤコビの楕円関数 <InlineMath math="\mathrm{sn},\mathrm{cn},\mathrm{dn}" /> のグラフ。</>}>
                <Fig7_1_1 />
            </Figure>
            <p className="leading-relaxed">テータ関数の恒等式が、そのまま相互関係式になります。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (関係式と微分)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\mathrm{sn}^2u + \mathrm{cn}^2u = 1 \\ &\mathrm{dn}^2u + k^2\,\mathrm{sn}^2u = 1 \\ &\frac{d}{du}\,\mathrm{sn}\,u = \mathrm{cn}\,u\,\mathrm{dn}\,u \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1式は Theorem 6.2-3 の第1式を <InlineMath math="\theta_2^2\theta_4(v)^2" /> で割ったものである。第2式は同定理の第2式から <InlineMath math="\mathrm{dn}^2 - k^2\mathrm{cn}^2 = k'^2" /> を得て、第1式を使う。</p>
                <p>第3式を示す。<InlineMath math="W = \theta_1'\theta_4 - \theta_1\theta_4'" /> とし、<InlineMath math="g = W/(\theta_2(v)\theta_3(v))" /> とおく。準周期性と半周期のずらしを調べると、<InlineMath math="g" /> は周期 <InlineMath math="1" /> と <InlineMath math="\tau/2" /> をもつ。極は <InlineMath math="\theta_2\theta_3" /> の零点にしかなく、この格子を法として高々1個の1位の極である。Corollary 2.4-1 より <InlineMath math="g" /> は定数で、<InlineMath math="v = 0" /> での値は Corollary 6.4-2 より <InlineMath math="\pi\theta_4^2" /> である。これを <InlineMath math="\mathrm{sn}" /> の定義の微分に代入すると第3式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">相互関係式と微分の公式は、三角関数の場合の拡張になっています。これらを組み合わせると、<InlineMath math="\mathrm{sn}" /> が第1章の微分方程式を満たすことがわかり、2つの定義を比べる準備が整います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">逆関数との一致</h2>

            <ContentBox type="theorem" title="Theorem 7.1-2 (2つの定義の一致)">
                <p>任意の <InlineMath math="k \in (0, 1)" /> に対し、<InlineMath math="\theta_2^2/\theta_3^2 = k" /> となる <InlineMath math="\tau = it" />（<InlineMath math="t > 0" />）がある。このとき Definition 7.1-1 の <InlineMath math="\mathrm{sn}" /> は、実軸上で第一種楕円積分の逆関数と一致し、次が成り立つ。</p>
                <BlockMath math="K(k) = \frac\pi2\,\theta_3^2, \quad \tau = \frac{iK(k')}{K(k)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau = it" /> では <InlineMath math="q = e^{-\pi t} \in (0, 1)" /> である。<InlineMath math="t \to \infty" /> で <InlineMath math="\theta_2^2/\theta_3^2 \to 0" /> となり、<InlineMath math="t \to 0" /> では変換公式（Corollary 6.3-1）により <InlineMath math="1" /> に近づく。中間値の定理より <InlineMath math="k" /> をとる <InlineMath math="t" /> がある。</p>
                <p>Theorem 7.1-1 より <InlineMath math="y = \mathrm{sn}\,u" /> は <InlineMath math="(y')^2 = (1 - y^2)(1 - k^2y^2)" />、<InlineMath math="y(0) = 0" />、<InlineMath math="y'(0) = 1" /> を満たすので、<InlineMath math="y" /> が単調な範囲で逆関数は第一種積分である。<InlineMath math="v \in (0, 1/2)" /> では無限積（Corollary 6.4-1）より <InlineMath math="\mathrm{cn}, \mathrm{dn}" /> が正なので、<InlineMath math="y" /> は <InlineMath math="0" /> から <InlineMath math="1" /> まで単調に増える。よって、<InlineMath math="K(k)" /> は <InlineMath math="v = 1/2" /> に対応する <InlineMath math="u = \pi\theta_3^2/2" /> である。</p>
                <p><InlineMath math="\tau" /> を <InlineMath math="-1/\tau" /> にすると <InlineMath math="k" /> と <InlineMath math="k'" /> が入れ替わる。よって <InlineMath math="K(k') = (\pi/2)\theta_3(0, -1/\tau)^2 = -i\tau K(k)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">以下では <InlineMath math="K = K(k)" />、<InlineMath math="K' = K(k')" /> と書きます。<InlineMath math="u = 2Kv" /> という簡単な関係があります。</p>

            <ContentBox type="example" title="Example 7.1-2 (自己補的な場合)">
                <p><InlineMath math="\tau = i" /> では <InlineMath math="k = k' = 1/\sqrt2" />、<InlineMath math="K = K'" /> である。このとき <InlineMath math="\theta_3^2 = 2K/\pi \approx 1.1803" /> となり、<InlineMath math="q = e^{-\pi}" /> の級数 <InlineMath math="\theta_3 \approx 1.086435" /> の2乗と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">残る問題は、与えられた母数に対応する <InlineMath math="\tau" /> が本当に存在するかでした。定理は、虚軸上の <InlineMath math="\tau" /> がすべての <InlineMath math="0 < k < 1" /> を実現することを保証します。これによって、第1章の関数は有理型関数に延長されます。</p>
            <p className="leading-relaxed">以後の節では、この2つの見方を自由に行き来して使います。</p>
            <p className="leading-relaxed">母数が <InlineMath math="1" /> に近いほど、対応する虚軸上の点 <InlineMath math="\tau" /> は原点に近づきます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ノーム">
                <p><InlineMath math="q = e^{-\pi K'/K}" /> を、母数 <InlineMath math="k" /> に対するノームといいます。<InlineMath math="k = 1/\sqrt2" /> でも <InlineMath math="q \approx 0.043" /> と小さいので、テータ級数は数項で十分な精度になります。楕円関数の数値計算では、まず <InlineMath math="K, K'" /> を算術幾何平均で求め、次にテータ級数を使うのが効率的です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{sn}, \mathrm{cn}, \mathrm{dn}" /> はテータ関数の比として定まる（Definition 7.1-1）。</li>
                    <li>相互関係式と微分公式はテータ関数の恒等式から従う（Theorem 7.1-1）。</li>
                    <li>逆関数による定義と一致し、<InlineMath math="K = (\pi/2)\theta_3^2" />、<InlineMath math="\tau = iK'/K" /> である（Theorem 7.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
