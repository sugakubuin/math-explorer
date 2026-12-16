import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_3_1 } from '../figures/Figures';

export default function ResidueApplicationsDetailed() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                留数定理の最も印象的な応用は、実関数の定積分の計算です。実数の範囲では原始関数が初等関数で表せない積分でも、複素平面上の閉曲線に積分路を広げることで、留数の計算に帰着できます。本節では、三角関数の有理式の積分と、実軸上の広義積分を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実数の積分を複素数の積分に作り替えるには、積分区間を閉曲線にする工夫が必要です。区間が1周分の角度なら単位円周への置き換えが、実数全体なら半円を付け足す方法が有効です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">三角関数の有理式の積分</h2>

            <p>
                <InlineMath math="0" /> から <InlineMath math="2\pi" /> までの積分は、<InlineMath math="z = e^{i\theta}" /> により単位円周上の積分になります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (三角関数の有理式の積分)">
                <p><InlineMath math="R(x, y)" /> を2変数の有理関数とし、その分母は円 <InlineMath math="x^2 + y^2 = 1" /> 上で <InlineMath math="0" /> にならないとする。</p>
                <BlockMath math="F(z) = \frac{1}{iz}R\left(\frac{z + z^{-1}}{2}, \frac{z - z^{-1}}{2i}\right)" />
                <p className="mt-2">とおくと、<InlineMath math="F" /> は有理関数であり</p>
                <BlockMath math="\int_0^{2\pi} R(\cos\theta, \sin\theta)\,d\theta = 2\pi i\sum_{|c| < 1}\mathrm{Res}(F; c)" />
                <p className="mt-2">が成り立つ。和は単位円板の内部にある <InlineMath math="F" /> の極すべてにわたる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z = e^{i\theta}" />（<InlineMath math="0 \le \theta \le 2\pi" />）とおくと、<InlineMath math="z^{-1} = e^{-i\theta}" /> より <InlineMath math="(z + z^{-1})/2 = \cos\theta" />、<InlineMath math="(z - z^{-1})/(2i) = \sin\theta" /> であり、<InlineMath math="dz = ie^{i\theta}\,d\theta" /> より <InlineMath math="d\theta = dz/(iz)" /> である。したがって</p>
                <BlockMath math="\begin{aligned} \oint_{|z| = 1} F(z)\,dz &= \int_0^{2\pi} \frac{1}{ie^{i\theta}}R(\cos\theta, \sin\theta)\,ie^{i\theta}\,d\theta \\ &= \int_0^{2\pi} R(\cos\theta, \sin\theta)\,d\theta \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="F" /> は有理関数なので極は有限個であり、仮定より単位円周上に極はない。<InlineMath math="F" /> は単位円の外にある極を除いた開集合上で、内部の有限個の極を除いて正則なので、Corollary 7.2-1 より左辺は <InlineMath math="\displaystyle 2\pi i\sum_{|c| < 1}\mathrm{Res}(F; c)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体例で計算の手順を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 7.3-1 (<InlineMath math="\int_0^{2\pi} d\theta/(2 + \cos\theta)" />)</span>}>
                <p><InlineMath math="R(x, y) = 1/(2 + x)" /> とすると</p>
                <BlockMath math="F(z) = \frac{1}{iz} \cdot \frac{1}{2 + (z + z^{-1})/2} = \frac{2}{i(z^2 + 4z + 1)}" />
                <p className="mt-2">である。分母の根は <InlineMath math="z = -2 \pm \sqrt{3}" /> で、単位円の内部にあるのは <InlineMath math="c = -2 + \sqrt{3}" /> だけである。Proposition 7.1-1 (2) より <InlineMath math="\mathrm{Res}(F; c) = 2/(i(2c + 4)) = 2/(2\sqrt{3}i) = 1/(\sqrt{3}i)" /> なので</p>
                <BlockMath math="\int_0^{2\pi} \frac{d\theta}{2 + \cos\theta} = 2\pi i \cdot \frac{1}{\sqrt{3}i} = \frac{2\pi}{\sqrt{3}}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.3-2 (<InlineMath math="\int_0^{2\pi} \cos 2\theta/(5 - 4\cos\theta)\,d\theta" />)</span>}>
                <p><InlineMath math="\theta \mapsto 2\pi - \theta" /> の置換により <InlineMath math="\displaystyle \int_0^{2\pi} \sin 2\theta/(5 - 4\cos\theta)\,d\theta = 0" /> なので、求める積分は <InlineMath math="\displaystyle \int_0^{2\pi} e^{2i\theta}/(5 - 4\cos\theta)\,d\theta" /> に等しい。<InlineMath math="z = e^{i\theta}" /> とおくとこれは</p>
                <BlockMath math="\begin{aligned} &\oint_{|z| = 1} \frac{z^2}{5 - 2(z + z^{-1})} \cdot \frac{dz}{iz} \\ &\quad = \oint_{|z| = 1} \frac{-z^2}{i(2z - 1)(z - 2)}\,dz \end{aligned}" />
                <p className="mt-2">である。単位円の内部の極は <InlineMath math="1/2" /> だけで、留数は <InlineMath math="\displaystyle \lim_{z \to 1/2} -z^2/(2i(z - 2)) = -(1/4)/(2i \cdot (-3/2)) = 1/(12i)" /> である。よって積分は <InlineMath math="2\pi i/(12i) = \pi/6" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">三角関数の積分では、付け足す経路は不要で、置き換えだけで閉曲線上の積分になりました。実軸全体の積分では事情が違い、補った円弧の部分が極限で消えることを示さなければなりません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">実軸上の広義積分</h2>

            <p>
                実軸上の積分 <InlineMath math="\displaystyle \int_{-\infty}^{\infty}" /> を計算するには、線分 <InlineMath math="[-R, R]" /> に上半平面の半円弧をつないだ閉曲線を用います。以下、<InlineMath math="\Gamma_R" /> で上半円弧 <InlineMath math="Re^{it}" />（<InlineMath math="0 \le t \le \pi" />）を、<InlineMath math="\gamma_R = [-R, R] + \Gamma_R" /> でこれらをつないだ閉曲線を表します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (有理関数の広義積分)">
                <p><InlineMath math="P" />、<InlineMath math="Q" /> を多項式とし、<InlineMath math="\deg Q \ge \deg P + 2" /> で、<InlineMath math="Q" /> は実数の根をもたないとする。このとき広義積分 <InlineMath math="\displaystyle \int_{-\infty}^{\infty} P(x)/Q(x)\,dx" /> は絶対収束し</p>
                <BlockMath math="\int_{-\infty}^{\infty} \frac{P(x)}{Q(x)}\,dx = 2\pi i\sum_{\mathrm{Im}\, c > 0}\mathrm{Res}\left(\frac{P}{Q}; c\right)" />
                <p className="mt-2">が成り立つ。和は上半平面にある <InlineMath math="Q" /> の根すべてにわたる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-3 の証明と同様に、<InlineMath math="R_0" /> を十分大きくとれば <InlineMath math="|z| \ge R_0" /> で <InlineMath math="|P(z)| \le A|z|^{\deg P}" />、<InlineMath math="|Q(z)| \ge B|z|^{\deg Q}" />（<InlineMath math="A, B > 0" /> は定数）となるので、<InlineMath math="|P(z)/Q(z)| \le (A/B)|z|^{-2}" /> である。とくに <InlineMath math="|x|^{-2}" /> との比較で広義積分は絶対収束し、<InlineMath math="\displaystyle \int_{-\infty}^{\infty} = \lim_{R \to \infty}\int_{-R}^{R}" /> である。</p>
                <p className="mt-2"><InlineMath math="R > R_0" /> を、<InlineMath math="Q" /> のすべての根の絶対値より大きくとる。<InlineMath math="\gamma_R" /> の回転数を調べる。下半円弧 <InlineMath math="Re^{it}" />（<InlineMath math="\pi \le t \le 2\pi" />）に線分 <InlineMath math="[R, -R]" /> をつないだ閉曲線を <InlineMath math="\delta_R" /> とすると、<InlineMath math="\gamma_R" /> と <InlineMath math="\delta_R" /> の積分の和では線分の部分が打ち消し合い、円周 <InlineMath math="|z| = R" /> 上の積分になる。よって <InlineMath math="|c| < R" />、<InlineMath math="c \notin \mathbb{R}" /> なら <InlineMath math="n(\gamma_R, c) + n(\delta_R, c) = 1" /> である（Proposition 4.4-2）。<InlineMath math="\mathrm{Im}\, c > 0" /> なら <InlineMath math="\delta_R" /> は凸集合 <InlineMath math="\{\mathrm{Im}\, z < \mathrm{Im}\, c\}" /> に含まれ、その上で <InlineMath math="1/(z - c)" /> は正則なので、Theorem 4.3-1 より <InlineMath math="n(\delta_R, c) = 0" />、したがって <InlineMath math="n(\gamma_R, c) = 1" /> である。<InlineMath math="\mathrm{Im}\, c < 0" /> なら同様に <InlineMath math="\gamma_R \subset \{\mathrm{Im}\, z > \mathrm{Im}\, c\}" /> より <InlineMath math="n(\gamma_R, c) = 0" /> である。</p>
                <p className="mt-2">留数定理（Theorem 7.2-1、<InlineMath math="U = \mathbb{C}" />）より</p>
                <BlockMath math="\begin{aligned} &\int_{-R}^{R} \frac{P(x)}{Q(x)}\,dx + \int_{\Gamma_R} \frac{P(z)}{Q(z)}\,dz \\ &\quad = 2\pi i\sum_{\mathrm{Im}\, c > 0}\mathrm{Res}\left(\frac{P}{Q}; c\right) \end{aligned}" />
                <p className="mt-2">である。ML 不等式より <InlineMath math="\displaystyle |\int_{\Gamma_R} P/Q\,dz| \le (A/B)R^{-2} \cdot \pi R \to 0" />（<InlineMath math="R \to \infty" />）なので、<InlineMath math="R \to \infty" /> として主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理により、部分分数分解を用いると面倒な積分が、留数の計算だけで求まります。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (有理関数の広義積分の計算)">
                <p><InlineMath math="\displaystyle \int_{-\infty}^{\infty} dx/(1 + x^4)" /> を求める。<InlineMath math="1 + z^4" /> の上半平面の根は <InlineMath math="c_1 = e^{i\pi/4}" />、<InlineMath math="c_2 = e^{3i\pi/4}" /> である。Proposition 7.1-1 (2) より <InlineMath math="\mathrm{Res}(1/(1 + z^4); c) = 1/(4c^3) = c/(4c^4) = -c/4" /> なので、留数の和は <InlineMath math="-(e^{i\pi/4} + e^{3i\pi/4})/4 = -i\sqrt{2}/4" /> である（<InlineMath math="e^{i\pi/4} + e^{3i\pi/4} = i\sqrt{2}" />）。よって</p>
                <BlockMath math="\int_{-\infty}^{\infty} \frac{dx}{1 + x^4} = 2\pi i \cdot \left(-\frac{i\sqrt{2}}{4}\right) = \frac{\pi}{\sqrt{2}}" />
                <p className="mt-2">である。また Example 7.1-3 より <InlineMath math="\mathrm{Res}(1/(z^2 + 1)^2; i) = -i/4" /> なので、<InlineMath math="\displaystyle \int_{-\infty}^{\infty} dx/(x^2 + 1)^2 = 2\pi i \cdot (-i/4) = \pi/2" /> である。</p>

            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>有理関数の広義積分。<InlineMath math="1/(1+z^4)" /> の上半平面の極 <InlineMath math="c_1=e^{i\pi/4}" />、<InlineMath math="c_2=e^{3i\pi/4}" /> を、実軸と上半円で囲む。</>}>
                <Fig7_3_1 />
            </Figure>

            <p>
                被積分関数に <InlineMath math="e^{iax}" /> が掛かっていると、分母の次数の条件を1つ弱めることができます。その鍵が次の補題です。
            </p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (ジョルダンの補題)">
                <p><InlineMath math="a > 0" /> とし、<InlineMath math="g" /> を各 <InlineMath math="\Gamma_R" /> 上で連続な関数として、<InlineMath math="\displaystyle M_R = \max_{\Gamma_R}|g|" /> とおく。<InlineMath math="R \to \infty" /> で <InlineMath math="M_R \to 0" /> ならば</p>
                <BlockMath math="\lim_{R \to \infty}\int_{\Gamma_R} g(z)e^{iaz}\,dz = 0" />
                <p className="mt-2">が成り立つ。これを<b>ジョルダンの補題（Jordan's lemma）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z = Re^{i\theta}" /> なら <InlineMath math="|e^{iaz}| = e^{-aR\sin\theta}" />、<InlineMath math="|dz| = R\,d\theta" /> なので、Proposition 4.1-2 の証明中の不等式より</p>
                <BlockMath math="\begin{aligned} \left|\int_{\Gamma_R} g(z)e^{iaz}\,dz\right| &\le M_R R\int_0^\pi e^{-aR\sin\theta}\,d\theta \\ &= 2M_R R\int_0^{\pi/2} e^{-aR\sin\theta}\,d\theta \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\sin\theta" /> は <InlineMath math="[0, \pi/2]" /> で上に凸なので <InlineMath math="\sin\theta \ge 2\theta/\pi" /> であり</p>
                <BlockMath math="2M_R R\int_0^{\pi/2} e^{-2aR\theta/\pi}\,d\theta = 2M_R R \cdot \frac{\pi}{2aR}\left(1 - e^{-aR}\right) < \frac{\pi M_R}{a}" />
                <p className="mt-2">である。右辺は <InlineMath math="R \to \infty" /> で <InlineMath math="0" /> に近づく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ジョルダンの補題を用いると、フーリエ変換の形の積分が計算できます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (フーリエ型の積分)">
                <p><InlineMath math="P" />、<InlineMath math="Q" /> を多項式とし、<InlineMath math="\deg Q \ge \deg P + 1" /> で、<InlineMath math="Q" /> は実数の根をもたないとする。<InlineMath math="a > 0" /> ならば</p>
                <BlockMath math="\begin{aligned} &\lim_{R \to \infty}\int_{-R}^{R} \frac{P(x)}{Q(x)}e^{iax}\,dx \\ &\quad = 2\pi i\sum_{\mathrm{Im}\, c > 0}\mathrm{Res}\left(\frac{P(z)e^{iaz}}{Q(z)}; c\right) \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 7.3-1 の証明と同じ閉曲線 <InlineMath math="\gamma_R" /> と回転数の計算を用いると、留数定理より</p>
                <BlockMath math="\begin{aligned} &\int_{-R}^{R} \frac{P(x)}{Q(x)}e^{iax}\,dx + \int_{\Gamma_R} \frac{P(z)}{Q(z)}e^{iaz}\,dz \\ &\quad = 2\pi i\sum_{\mathrm{Im}\, c > 0}\mathrm{Res}\left(\frac{P(z)e^{iaz}}{Q(z)}; c\right) \end{aligned}" />
                <p className="mt-2">である。次数の条件より、十分大きな <InlineMath math="R" /> で <InlineMath math="\displaystyle \max_{\Gamma_R}|P/Q| \le A/(BR) \to 0" /> なので、ジョルダンの補題より左辺第2項は <InlineMath math="0" /> に近づく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実部と虚部をとることで、<InlineMath math="\cos ax" /> や <InlineMath math="\sin ax" /> を含む積分が求まります。
            </p>

            <ContentBox type="example" title="Example 7.3-4 (フーリエ型の積分の計算)">
                <p><InlineMath math="a > 0" /> とし、<InlineMath math="e^{iaz}/(1 + z^2)" /> の上半平面の極 <InlineMath math="i" /> での留数は <InlineMath math="e^{-a}/(2i)" /> なので、Theorem 7.3-2 より <InlineMath math="\displaystyle \lim_{R \to \infty}\int_{-R}^{R} e^{iax}/(1 + x^2)\,dx = 2\pi i \cdot e^{-a}/(2i) = \pi e^{-a}" /> である。<InlineMath math="\cos ax/(1 + x^2)" /> の広義積分は絶対収束するので、実部をとって</p>
                <BlockMath math="\int_{-\infty}^{\infty} \frac{\cos ax}{1 + x^2}\,dx = \pi e^{-a}" />
                <p className="mt-2">を得る。次に <InlineMath math="ze^{iz}/(1 + z^2)" /> の <InlineMath math="i" /> での留数は <InlineMath math="ie^{-1}/(2i) = 1/(2e)" /> なので、<InlineMath math="\displaystyle \lim_{R \to \infty}\int_{-R}^{R} xe^{ix}/(1 + x^2)\,dx = 2\pi i/(2e) = \pi i/e" /> である。虚部をとると <InlineMath math="\displaystyle \lim_{R \to \infty}\int_{-R}^{R} x\sin x/(1 + x^2)\,dx = \pi/e" /> である（実部 <InlineMath math="\displaystyle \int_{-R}^{R} x\cos x/(1 + x^2)\,dx" /> は被積分関数が奇関数なので <InlineMath math="0" /> であり、整合している）。</p>

            </ContentBox>

            <p className="leading-relaxed">どの計算でも、閉曲線の選び方と、余分な経路の寄与を評価することが要点です。前者は特異点の配置から、後者は被積分関数の遠方での減り方から判断します。</p>

            <p>
                本節の方法には、さらに多くの変形があります。
            </p>

            <ContentBox type="remark" title="実軸上に極がある場合">
                <p><InlineMath math="\displaystyle \int_{-\infty}^{\infty} \sin x/x\,dx" /> のように、<InlineMath math="e^{iz}/z" /> が実軸上の点 <InlineMath math="0" /> に極をもつ場合は、<InlineMath math="\gamma_R" /> をそのまま使えません。この場合は、<InlineMath math="0" /> を小さな半円 <InlineMath math="|z| = \varepsilon" /> で避ける積分路を用い、小半円上の積分が <InlineMath math="\varepsilon \to 0" /> で <InlineMath math="-\pi i\,\mathrm{Res}(e^{iz}/z; 0) = -\pi i" /> に近づくことを示すと、<InlineMath math="\displaystyle \lim_{R \to \infty}\int_{-R}^{R} \sin x/x\,dx = \pi" /> が得られます。また、<InlineMath math="\log x" /> や <InlineMath math="x^a" /> を含む積分には、分枝切断を避ける鍵穴型の積分路が使われます。積分路の選び方の工夫が、留数計算の腕の見せどころです。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\displaystyle \int_0^{2\pi} R(\cos\theta, \sin\theta)\,d\theta" /> は、<InlineMath math="z = e^{i\theta}" /> により単位円周上の積分になり、単位円内の留数の和で計算できる。</li>
                    <li>分母の次数が分子より2以上高く実根がない有理関数の実軸上の積分は、上半平面の留数の和の <InlineMath math="2\pi i" /> 倍である。</li>
                    <li>ジョルダンの補題により、<InlineMath math="e^{iax}" />（<InlineMath math="a > 0" />）を含む積分では、次数の差が1でも上半円弧上の積分が <InlineMath math="0" /> に近づく。</li>
                    <li>実部・虚部をとることで、<InlineMath math="\cos ax" />、<InlineMath math="\sin ax" /> を含む積分が求まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
