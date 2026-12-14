import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_5_1 } from '../figures/Figures';

export default function BesselBoundaryValueProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">これまでに調べた性質を使って、円板、円柱、球の上の熱方程式と波動方程式を解きます。変数分離すると、半径方向にベッセル関数が現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">手順は共通しています。まず領域の形に合った座標を選び、固有関数を求めます。次に、初期条件を固有関数の和に展開し、各成分の時間発展を解きます。最後に、それらを足し合わせます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">円板の固有関数</h2>
            <p className="leading-relaxed">熱方程式も波動方程式も、ラプラシアンの固有値問題 <InlineMath math="-\Delta u = \lambda u" /> に帰着します。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (円板のディリクレ固有関数)">
                <p>半径 <InlineMath math="a" /> の円板で、境界で <InlineMath math="0" /> となる <InlineMath math="-\Delta" /> の固有関数は、次の関数で尽くされる。ここで <InlineMath math="m \ge 0" />、<InlineMath math="k \ge 1" /> である。</p>
                <BlockMath math="J_m\left(\frac{j_{m,k}}{a}\,r\right)e^{\pm im\theta}" />
                <p>固有値は <InlineMath math="(j_{m,k}/a)^2" /> で、この系は円板上の <InlineMath math="L^2" /> で完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u = R(r)e^{im\theta}" /> とおくと、半径方向の方程式は</p>
                <BlockMath math="R'' + \frac1rR' + \left(\lambda - \frac{m^2}{r^2}\right)R = 0" />
                <p>である。原点で有界な解は <InlineMath math="J_{|m|}(\sqrt{\lambda}\,r)" /> の定数倍で（<InlineMath math="Y_m" /> は発散する）、境界条件から <InlineMath math="\sqrt{\lambda}\,a = j_{|m|,k}" /> となる。角度方向のフーリエ級数の完全性と、各 <InlineMath math="m" /> でのフーリエ＝ベッセル系の完全性（Theorem 5.3-4）から、全体の完全性が従う。完全な固有関数系があるので、ほかに固有関数はない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">波動方程式では、固有値が振動数を定めます。</p>

            <ContentBox type="example" title="Example 5.5-1 (円形の膜の固有振動数)">
                <p>波動方程式 <InlineMath math="u_{tt} = c^2\Delta u" /> の固有角振動数は <InlineMath math="cj_{m,k}/a" /> である。<InlineMath math="j_{0,1} \approx 2.4048" />、<InlineMath math="j_{1,1} \approx 3.8317" />、<InlineMath math="j_{2,1} \approx 5.1356" />、<InlineMath math="j_{0,2} \approx 5.5201" /> より、基本振動に対する比は <InlineMath math="1" />、<InlineMath math="1.59" />、<InlineMath math="2.14" />、<InlineMath math="2.30" /> となる。整数比にはならない。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>円形の膜の固有モード。</>}>
                <Fig5_5_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">角度の方向の周期性から、角度の依存は三角関数に限られ、その番号がベッセル関数の次数になります。半径の方向の境界条件が零点を選び出し、固有値が2つの番号で指定されます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">円柱の熱伝導</h2>
            <p className="leading-relaxed">長い円柱で、温度が中心軸からの距離 <InlineMath math="r" /> と時刻 <InlineMath math="t" /> だけによる場合を考えます。</p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (軸対称な熱伝導)">
                <p><InlineMath math="u_t = \kappa(u_{rr} + u_r/r)" />、<InlineMath math="u(a,t) = 0" />、<InlineMath math="u(r,0) = f(r)" /> の解は、<InlineMath math="j_k = j_{0,k}" /> として次の級数で与えられる。</p>
                <BlockMath math="u = \sum_{k=1}^\infty c_k\, J_0\left(\frac{j_kr}{a}\right) e^{-\kappa j_k^2t/a^2}" />
                <p>係数は次の通りである。</p>
                <BlockMath math="\begin{aligned} c_k &= \frac{2}{a^2\,J_1(j_k)^2} \\ &\quad\times\int_0^af(r)\,J_0\left(\frac{j_kr}{a}\right)r\,dr \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各項は方程式と境界条件を満たす。<InlineMath math="f \in L^2(r\,dr)" /> ならば係数は高々 <InlineMath math="k" /> の多項式の程度で、<InlineMath math="t > 0" /> では指数因子により級数を項別に何回でも微分できる。初期条件は <InlineMath math="L^2" /> の意味で成り立ち、係数は <InlineMath math="r = ax" /> とおいて Theorem 5.3-4 から得られる。解の一意性は、<InlineMath math="\displaystyle \int_0^au^2r\,dr" /> が時間とともに増えないことによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な初期条件で、解の様子を調べます。</p>

            <ContentBox type="example" title="Example 5.5-2 (一様な初期温度)">
                <p><InlineMath math="f = 1" /> のとき、Example 5.3-2 より <InlineMath math="c_k = 2/(j_kJ_1(j_k))" /> である。時間がたつと第1項が支配的になり、温度はおよそ <InlineMath math="e^{-\kappa j_1^2t/a^2}" /> の速さで減衰する。</p>
            </ContentBox>
            <p className="leading-relaxed">波動方程式でも、時間の部分が指数関数から三角関数に変わるだけです。軸対称な膜の振動は、<InlineMath math="J_0(j_kr/a)\bigl(A_k\cos(cj_kt/a) + B_k\sin(cj_kt/a)\bigr)" /> の重ね合わせになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">熱方程式の解では、大きい固有値の成分ほど速く減衰します。そのため、十分に時間がたつと、最小の固有値の成分だけが目立つようになります。初期の細かい凹凸はすぐに消えるのです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">球の固有関数</h2>

            <ContentBox type="theorem" title="Theorem 5.5-3 (球のディリクレ固有関数)">
                <p>半径 <InlineMath math="a" /> の球で、境界で <InlineMath math="0" /> となる <InlineMath math="-\Delta" /> の固有関数系として、次の関数がとれる。<InlineMath math="\beta_{n,k}" /> は <InlineMath math="j_n" /> の第 <InlineMath math="k" /> 番目の正の零点である。</p>
                <BlockMath math="j_n\left(\frac{\beta_{n,k}}{a}\,r\right)Y_n^m(\theta,\varphi)" />
                <p>固有値は <InlineMath math="(\beta_{n,k}/a)^2" /> で、この系は完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u = R(r)Y_n^m" /> とおくと、Theorem 4.6-1 より</p>
                <BlockMath math="R'' + \frac2rR' + \left(\lambda - \frac{n(n+1)}{r^2}\right)R = 0" />
                <p>となる。<InlineMath math="R = r^{-1/2}w" /> とおくと、<InlineMath math="w" /> は次数 <InlineMath math="n+1/2" /> のベッセル方程式を満たす。原点で有界な解は <InlineMath math="j_n(\sqrt{\lambda}\,r)" /> である。完全性は、球面調和関数の完全性（Theorem 4.6-2）と、次数 <InlineMath math="n+1/2" /> のフーリエ＝ベッセル系の完全性から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">球対称な場合は、初等関数だけで書けます。</p>

            <ContentBox type="example" title="Example 5.5-3 (球対称な冷却)">
                <p><InlineMath math="n = 0" /> では <InlineMath math="j_0(x) = \sin x/x" /> なので <InlineMath math="\beta_{0,k} = k\pi" /> である。球対称な熱伝導の解は次の形になる。</p>
                <BlockMath math="u = \sum_{k=1}^\infty c_k\, \frac{\sin(k\pi r/a)}{r}\, e^{-\kappa(k\pi/a)^2t}" />
            </ContentBox>
            <p className="leading-relaxed">このように、領域の形が変わると、現れる特殊関数も変わります。円板と円柱ではベッセル関数、球ではその半整数次のものと球面調和関数が、固有関数の部品になります。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="太鼓の形は聞こえるか">
                <p>固有値の全体から領域の形が決まるか、という問いは、カッツが1966年に提起しました。円板は、固有値から形が定まります。しかし一般の平面領域では、形が異なるのに固有値がすべて一致する例が、1992年にゴードンらによって作られました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円板の固有関数は、ベッセル関数と三角関数の積である（Theorem 5.5-1）。</li>
                    <li>軸対称な熱伝導は、フーリエ＝ベッセル級数で解ける（Theorem 5.5-2）。</li>
                    <li>球では、球ベッセル関数と球面調和関数の積になる（Theorem 5.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
