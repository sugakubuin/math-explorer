import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PositiveMassTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一般相対論では、時空の空間的な断面は、3 次元のリーマン多様体で、スカラー曲率が、その断面での物質のエネルギー密度（の定数倍）を与えます。孤立した物理系（星や銀河）の外側では、時空は平坦な空間に近づくので、遠方で平坦な空間に漸近する計量を考えるのが自然です。このような計量について、系全体のエネルギー（ADM 質量）を定義することができます。物質のエネルギー密度が非負なら、全エネルギーも非負であるはずです。この物理的な直観を数学の定理として述べたものが、正質量定理です。</p>

            <p className="leading-relaxed">この節では、漸近的に平坦な計量と、その ADM 質量を定義し、シュワルツシルト計量で質量を計算します。次に、共形平坦な場合に、正質量定理を、前の節のスカラー曲率の変換公式と最大値原理で、完全に証明します。一般の場合は、シェーン＝ヤウによる極小曲面を使った証明の要点を、第 3 章の安定性の不等式と関連づけて述べます。最後に、この定理が、前の節のヤマベ問題の解決に使われる仕組みを説明します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸近的に平坦な計量と質量</h2>

            <p className="leading-relaxed">計量が、遠方で、ユークリッド空間の標準的な計量に、十分速く近づくことを、漸近的平坦性として定めます。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (漸近的に平坦な計量と ADM 質量)">
                <p>完備な <InlineMath math="n" /> 次元リーマン多様体 <InlineMath math="(M, g)" />（<InlineMath math="n \ge 3" />）が<b>漸近的に平坦（asymptotically flat）</b>であるとは、コンパクト集合 <InlineMath math="K" /> と微分同相 <InlineMath math="M \setminus K \cong \mathbb{R}^n \setminus \overline{B_R}" /> が存在して、この座標で、ある <InlineMath math="q > (n-2)/2" /> に対し、<InlineMath math="g_{ij} - \delta_{ij} = O(|x|^{-q})" />、<InlineMath math="\partial g = O(|x|^{-q-1})" />、<InlineMath math="\partial^2g = O(|x|^{-q-2})" /> が成り立ち、スカラー曲率が可積分であることをいう。このとき、<b>ADM 質量（ADM mass）</b>を、次で定める。</p>
                <BlockMath math="m = \frac{1}{2(n-1)\omega_{n-1}}\lim_{r\to\infty}\int_{S_r}\bigl(\partial_jg_{ij} - \partial_ig_{jj}\bigr)\frac{x^i}{r}\,d\sigma" />
                <p>ここで、<InlineMath math="\omega_{n-1}" /> は <InlineMath math="S^{n-1}" /> の面積、<InlineMath math="S_r" /> は半径 <InlineMath math="r" /> の球面である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (シュワルツシルト計量)">
                <p><InlineMath math="\mathbb{R}^3 \setminus \{0\}" /> 上で、<InlineMath math="g = u^4\delta" />、<InlineMath math="u = 1 + \dfrac{m}{2r}" />（<InlineMath math="m > 0" />）をシュワルツシルト計量という。<InlineMath math="u" /> は調和（<InlineMath math="\Delta\dfrac1r = 0" />）なので、Corollary 5.1-1 により <InlineMath math="s = -8u^{-5}\Delta u = 0" /> である。質量を計算すると、<InlineMath math="g_{ij} = u^4\delta_{ij}" /> で、<InlineMath math="\partial_jg_{ij} - \partial_ig_{jj} = \partial_iu^4 - 3\partial_iu^4 = -2\partial_iu^4" /> である。<InlineMath math="u^4 = 1 + \dfrac{2m}{r} + O(r^{-2})" /> なので、<InlineMath math="\partial_iu^4 = -\dfrac{2mx_i}{r^3} + O(r^{-3})" /> で、積分は <InlineMath math="\displaystyle\int_{S_r}(-2)\cdot\bigl(-\tfrac{2m}{r^2}\bigr)d\sigma = \dfrac{4m}{r^2}\cdot4\pi r^2 = 16\pi m" /> である。<InlineMath math="2(n-1)\omega_{n-1} = 4\cdot4\pi = 16\pi" /> で、質量は <InlineMath math="m" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">シュワルツシルト計量は、<InlineMath math="r = m/2" /> に、極小曲面（ブラックホールの地平面）をもちます。</p>

            <ContentBox type="example" title="Example 5.4-2 (シュワルツシルトの地平面)">
                <p>球面 <InlineMath math="\{|x| = r\}" /> の面積は、<InlineMath math="A(r) = 4\pi u^4r^2 = 4\pi\Bigl(1 + \dfrac{m}{2r}\Bigr)^4r^2" /> で、<InlineMath math="\dfrac{d}{dr}\bigl(u^2r\bigr) = \dfrac{(r + m/2)(r - m/2)}{r^2}" /> なので、<InlineMath math="r = m/2" /> で極値をとり、そこで <InlineMath math="u = 2" /> である。球面 <InlineMath math="\{|x| = m/2\}" /> は極小曲面で、面積は <InlineMath math="A = 4\pi\cdot16\cdot\dfrac{m^2}{4} = 16\pi m^2" /> で、半径は <InlineMath math="2m" /> の球面（ガウス曲率 <InlineMath math="K = 1/(4m^2)" />）である。<InlineMath math="m = 1" /> では、<InlineMath math="A = 50.27" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正質量定理</h2>

            <p className="leading-relaxed">まず、計量が、ユークリッド計量に共形的な場合を証明します。計量が <InlineMath math="g = u^{4/(n-2)}\delta" /> のとき、スカラー曲率の条件 <InlineMath math="s \ge 0" /> は、<InlineMath math="u" /> が優調和であることを意味し、質量は、<InlineMath math="u" /> の無限遠での係数で決まります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (共形平坦な場合の正質量定理)">
                <p><InlineMath math="u > 0" /> を <InlineMath math="\mathbb{R}^n" /> 上の滑らかな関数とし、<InlineMath math="g = u^{4/(n-2)}\delta" /> が、スカラー曲率 <InlineMath math="s \ge 0" /> をもち、<InlineMath math="|x| \to \infty" /> で <InlineMath math="u = 1 + A|x|^{2-n} + O(|x|^{1-n})" />、<InlineMath math="\partial u = \partial(A|x|^{2-n}) + O(|x|^{-n})" /> を満たすとする。このとき、ADM 質量は <InlineMath math="m = 2A \ge 0" /> で、<InlineMath math="m = 0" /> となるのは、<InlineMath math="u \equiv 1" />（すなわち、<InlineMath math="g" /> が平坦）のときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g_{ij} = u^{4/(n-2)}\delta_{ij} = (1 + h)\delta_{ij}" /> とおくと、<InlineMath math="h = \dfrac{4A}{n-2}|x|^{2-n} + O(|x|^{1-n})" /> である。<InlineMath math="\partial_jg_{ij} - \partial_ig_{jj} = \partial_ih - n\partial_ih = -(n-1)\partial_ih" /> で、<InlineMath math="\partial_ih \cdot\dfrac{x^i}{r} = -4Ar^{1-n} + O(r^{-n})" /> なので、被積分関数は <InlineMath math="4(n-1)Ar^{1-n} + O(r^{-n})" /> で、<InlineMath math="S_r" /> 上の積分は <InlineMath math="4(n-1)A\omega_{n-1} + O(1/r)" /> である。したがって、<InlineMath math="m = \dfrac{4(n-1)A\omega_{n-1}}{2(n-1)\omega_{n-1}} = 2A" /> である。</p>
                <p>次に、<InlineMath math="A \ge 0" /> を示す。Corollary 5.1-1 により、<InlineMath math="s \ge 0" /> は、<InlineMath math="-a_n\Delta u = s\,u^{(n+2)/(n-2)} \ge 0" />、すなわち <InlineMath math="\Delta u \le 0" />（<InlineMath math="u" /> は優調和）と同値である。発散定理で、<InlineMath math="\displaystyle\int_{B_r}\Delta u = \int_{S_r}\partial_ru" /> である。<InlineMath math="u" /> の展開から、<InlineMath math="\partial_ru = -(n-2)Ar^{1-n} + O(r^{-n})" /> なので、<InlineMath math="r \to \infty" /> で右辺は <InlineMath math="-(n-2)\omega_{n-1}A" /> に収束する。したがって、<InlineMath math="\displaystyle A = -\dfrac{1}{(n-2)\omega_{n-1}}\displaystyle\int_{\mathbb{R}^n}\Delta u \ge 0" /> である。</p>
                <p><InlineMath math="m = 0" /> とすると、<InlineMath math="A = 0" /> で、<InlineMath math="\displaystyle\int\Delta u = 0" /> かつ <InlineMath math="\Delta u \le 0" /> なので、<InlineMath math="\Delta u \equiv 0" /> である。<InlineMath math="u" /> は、<InlineMath math="\mathbb{R}^n" /> 上の調和関数で、<InlineMath math="|x| \to \infty" /> で <InlineMath math="1" /> に収束し、有界である。リウヴィルの定理（調和関数の最大値原理）により、<InlineMath math="u" /> は定数で、<InlineMath math="u \equiv 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正の質量をもつ、共形平坦な漸近的に平坦な計量の例を作り、質量と、スカラー曲率の積分の関係を確かめます。</p>

            <ContentBox type="example" title="Example 5.4-3 (滑らかな共形平坦な計量)">
                <p><InlineMath math="\mathbb{R}^3" /> 上で、<InlineMath math="u(x) = 1 + \varepsilon(1 + |x|^2)^{-1/2}" />（<InlineMath math="\varepsilon > 0" />）をとる。<InlineMath math="\Delta(1 + r^2)^{-1/2} = -3(1 + r^2)^{-5/2}" /> なので、<InlineMath math="-\Delta u = 3\varepsilon(1 + r^2)^{-5/2} > 0" /> で、<InlineMath math="s = -8u^{-5}\Delta u = 24\varepsilon u^{-5}(1 + r^2)^{-5/2} > 0" /> である。<InlineMath math="u = 1 + \varepsilon/r + O(r^{-3})" /> なので、<InlineMath math="A = \varepsilon" />、<InlineMath math="m = 2\varepsilon" /> である。<InlineMath math="\displaystyle\int_{\mathbb{R}^3}(-\Delta u) = 3\varepsilon\cdot4\pi\int_0^\infty\frac{r^2}{(1 + r^2)^{5/2}}dr = 12\pi\varepsilon\cdot\frac13 = 4\pi\varepsilon" /> で、Theorem 5.4-1 の証明の公式 <InlineMath math="A = \dfrac{1}{(n-2)\omega_{n-1}}\int(-\Delta u) = \dfrac{4\pi\varepsilon}{4\pi} = \varepsilon" /> に一致する。<InlineMath math="\varepsilon = 0.5" /> では、<InlineMath math="m = 1" /> で、原点でのスカラー曲率は <InlineMath math="s(0) = 24 \cdot 0.5 \cdot 1.5^{-5} = 1.580" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般の漸近的に平坦な計量には、共形平坦性は仮定できません。そこで、シェーン＝ヤウの証明は、極小曲面を使います。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (正質量定理)">
                <p><InlineMath math="(M^n, g)" /> を、漸近的に平坦で、スカラー曲率が <InlineMath math="s \ge 0" /> の完備なリーマン多様体とする（<InlineMath math="n \le 7" />、またはスピン多様体）。このとき、ADM 質量は <InlineMath math="m \ge 0" /> で、<InlineMath math="m = 0" /> となるのは、<InlineMath math="(M, g)" /> が <InlineMath math="\mathbb{R}^n" /> に等長なときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を、<InlineMath math="n = 3" /> の場合（シェーン＝ヤウ、1979）で述べる。<InlineMath math="m < 0" /> と仮定する。まず、遠方で、<InlineMath math="g" /> をシュワルツシルトの形（共形平坦、<InlineMath math="s = 0" />）に変形して、<InlineMath math="m < 0" /> のままにできる（共形変換で <InlineMath math="s \ge 0" /> を保つ）。このとき、遠方で、負の質量により、平面 <InlineMath math="\{x_3 = c\}" /> のまわりの面積が、平らな平面より小さくなる。ここで、第 3 章の方法（プラトー問題、Corollary 3.4-1）により、遠方で平面に漸近する、面積最小の曲面 <InlineMath math="\Sigma" /> が構成される。<InlineMath math="\Sigma" /> は安定で、次の Proposition 5.4-1 の不等式が成り立つ。第 3.5 節と同様の、対数カットオフの議論で、この不等式から、<InlineMath math="\Sigma" /> が全測地的で平らになり、そのため <InlineMath math="s = 0" />、<InlineMath math="m" /> の寄与が <InlineMath math="0" /> になるという矛盾を得る。</p>
                <p>一般の <InlineMath math="n" /> では、スピン構造を使うウィッテンの証明（1981）があり、ディラック作用素のワイツェンベック公式（第 1 章の公式の類似）から、<InlineMath math="m \ge 0" /> が導かれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の鍵となる不等式は、第二変分公式（Theorem 3.2-1）とガウス方程式を組み合わせたものです。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (安定な極小曲面とスカラー曲率)">
                <p><InlineMath math="(M^3, g)" /> 内の、安定な極小曲面 <InlineMath math="\Sigma" /> と、コンパクトな台をもつ関数 <InlineMath math="f" /> に対し、次が成り立つ。</p>
                <BlockMath math="\int_\Sigma\bigl(|\nabla f|^2 + K_\Sigma f^2\bigr) \ge \frac{1}{2}\int_\Sigma\bigl(s_M + |A|^2\bigr)f^2" />
                <p>ここで、<InlineMath math="K_\Sigma" /> は <InlineMath math="\Sigma" /> のガウス曲率である。したがって、<InlineMath math="s_M \ge 0" /> なら、<InlineMath math="\displaystyle\int(|\nabla f|^2 + K_\Sigma f^2) \ge 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>安定性は、第二変分公式の拡張（一般のリーマン多様体では、<InlineMath math="|A|^2" /> に <InlineMath math="\mathrm{Ric}(\nu, \nu)" /> が加わる）により、<InlineMath math="\displaystyle\int|\nabla f|^2 \ge \int\bigl(\mathrm{Ric}(\nu, \nu) + |A|^2\bigr)f^2" /> である。<InlineMath math="\Sigma" /> は極小（<InlineMath math="H = 0" />）で、ガウス方程式（4-7 微分幾何II の Theorem 6.2-1）から、<InlineMath math="s_\Sigma = s_M - 2\mathrm{Ric}(\nu, \nu) - |A|^2" /> で、<InlineMath math="s_\Sigma = 2K_\Sigma" />（曲面）である。したがって、<InlineMath math="\mathrm{Ric}(\nu, \nu) + |A|^2 = \dfrac12\bigl(s_M - 2K_\Sigma + |A|^2\bigr)" /> である。これを安定性の不等式に代入すると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平面とシュワルツシルトの地平面で、不等式を確かめましょう。</p>

            <ContentBox type="example" title="Example 5.4-4 (地平面での不等式)">
                <p>ユークリッド空間 <InlineMath math="\mathbb{R}^3" />（<InlineMath math="s_M = 0" />）の平面では、<InlineMath math="K = 0" />、<InlineMath math="|A| = 0" /> で、不等式は <InlineMath math="\displaystyle\int|\nabla f|^2 \ge 0" /> である。シュワルツシルトの地平面（Example 5.4-2、半径 <InlineMath math="2m" /> の球面）では、<InlineMath math="s_M = 0" />、<InlineMath math="|A| = 0" />（全測地的）、<InlineMath math="K = 1/(4m^2)" /> で、左辺は <InlineMath math="\displaystyle\int|\nabla f|^2 + \dfrac{1}{4m^2}\int f^2 \ge 0" /> で、右辺は <InlineMath math="0" /> なので、成り立つ。<InlineMath math="f \equiv 1" /> では、左辺は <InlineMath math="\dfrac{16\pi m^2}{4m^2} = 4\pi" />（ガウス＝ボンネの定理で <InlineMath math="\int K = 4\pi" />）である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤマベ問題との関係</h2>

            <p className="leading-relaxed">正質量定理は、前の節で残された、<InlineMath math="Y(M, [g]) < Y(S^n)" /> を示すために使われます。</p>

            <ContentBox type="remark" title="正質量定理とヤマベ問題（シェーンの議論）">
                <p><InlineMath math="(M^n, g)" /> を、閉じていて、球面の共形類でないものとし、<InlineMath math="\mu_1(L_g) > 0" />（<InlineMath math="Y > 0" />）とします。点 <InlineMath math="p \in M" /> に極をもつ、共形ラプラシアン <InlineMath math="L_g" /> のグリーン関数 <InlineMath math="G" />（<InlineMath math="L_gG = \delta_p" />）をとり、<InlineMath math="\hat g = G^{4/(n-2)}g" /> を <InlineMath math="M \setminus \{p\}" /> 上の計量とします。<InlineMath math="\hat g" /> のスカラー曲率は <InlineMath math="0" />（<InlineMath math="L_gG = 0" /> が <InlineMath math="p" /> 以外で成り立つため）で、<InlineMath math="p" /> を無限遠にとる座標で、<InlineMath math="\hat g" /> は漸近的に平坦です。<InlineMath math="G" /> の <InlineMath math="p" /> の近くでの展開の定数項 <InlineMath math="A" /> が、<InlineMath math="\hat g" /> の質量の定数倍（<InlineMath math="m = 2A" />）になります。</p>
                <p>正質量定理により、<InlineMath math="A \ge 0" /> で、等号は <InlineMath math="(M, [g])" /> が球面のときに限る。球面でないとき <InlineMath math="A > 0" /> となり、この符号が、泡の試験関数の計算で、<InlineMath math="Q_g(u_\varepsilon) < Y(S^n)" /> を保証します。シェーン（1984）は、これにより、オーバンが残した、<InlineMath math="n = 3, 4, 5" /> と、局所共形平坦な場合のヤマベ問題を解決しました。</p>
                <p>ペンローズ不等式（リーマン版）は、地平面の面積 <InlineMath math="A" /> と質量 <InlineMath math="m" /> について <InlineMath math="A \le 16\pi m^2" /> を主張し、シュワルツシルト（Example 5.4-2）で等号です。ハイスケンとイルマネン（2001）、ブレイ（2001）が証明しました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、スカラー曲率が非負という幾何的な条件が、無限遠での質量という大域的な量の符号を決めることを見ました。この定理は、ヤマベ問題や、スカラー曲率が正の計量の存在問題などに応用されます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>漸近的に平坦な計量には、ADM 質量 <InlineMath math="m" /> が定義される。シュワルツシルト計量 <InlineMath math="(1 + m/2r)^4\delta" /> では、スカラー曲率が <InlineMath math="0" />、質量が <InlineMath math="m" />、地平面の面積が <InlineMath math="16\pi m^2" /> である。</li>
                    <li>共形平坦な場合は、<InlineMath math="s \ge 0" /> から <InlineMath math="u" /> が優調和になり、質量 <InlineMath math="m = 2A \ge 0" />（<InlineMath math="A" /> は <InlineMath math="u" /> の <InlineMath math="|x|^{2-n}" /> の係数）で、<InlineMath math="m = 0" /> ならば平坦である。</li>
                    <li>一般の場合の正質量定理は、極小曲面を使うシェーン＝ヤウと、スピノルを使うウィッテンの方法で示される。安定な極小曲面については、<InlineMath math="\int(|\nabla f|^2 + K_\Sigma f^2) \ge \frac12\int(s_M + |A|^2)f^2" /> が成り立つ。</li>
                    <li>正質量定理から、<InlineMath math="Y(M, [g]) < Y(S^n)" />（球面を除く）が示され、ヤマベ問題が完全に解決される。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
