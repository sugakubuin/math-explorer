import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH63 } from '../figures/Figures';

export default function DaubechiesWavelets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ハールのウェーブレットは、構成が簡単で、台がコンパクトですが、不連続で、滑らかな関数の近似には向きません。シャノンのウェーブレットは滑らかですが、台がコンパクトでなく、減衰が遅い（<InlineMath math="1/|x|" />）ことが欠点です。滑らかさと台のコンパクト性を両立する正規直交ウェーブレットを作れるか、というのが、この節の問題です。</p>

            <p className="leading-relaxed">答えは、ダウベシー（Daubechies、1988）による、有限個の係数 <InlineMath math="h_0, \dots, h_{2N - 1}" /> をもつ族の構成です。鍵は、ウェーブレットが多項式を打ち消す性質（消滅モーメント）が、フィルター <InlineMath math="m_0" /> の <InlineMath math="\xi = \pi" /> での零点の位数で決まることと、QMF 条件が、ベズーの等式で解けることです。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">消滅モーメントとフィルター</h2>

            <ContentBox type="definition" title="Definition 6.3-1 (消滅モーメント)">
                <p>ウェーブレット <InlineMath math="\psi" />（コンパクトな台をもつ）が <b><InlineMath math="N" /> 次の消滅モーメント</b>（vanishing moments）をもつとは、次が成り立つことをいう。</p>
                <BlockMath math="\int_{\mathbb{R}}x^k\psi(x)\, dx = 0 \qquad (k = 0, 1, \dots, N - 1)" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (ハールの消滅モーメント)">
                <p>ハールのウェーブレット <InlineMath math="\psi = \mathbf{1}_{[0, 1/2)} - \mathbf{1}_{[1/2, 1)}" /> では、<InlineMath math="\displaystyle \int\psi = 0" /> である。一方、<InlineMath math="\displaystyle \int x\psi(x)\, dx = \dfrac{1}{8} - \dfrac{3}{8} = -\dfrac{1}{4} \neq 0" /> なので、ハールの消滅モーメントは <InlineMath math="N = 1" /> 次である。</p>
            </ContentBox>

            <p className="leading-relaxed">ウェーブレットの消滅モーメントの個数は、スケーリング関数のフィルターの零点の位数で決まります。次の命題が、その対応を述べます。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (消滅モーメントとゼロ点)">
                <p><InlineMath math="\varphi" /> がコンパクトな台をもち、<InlineMath math="\hat{\varphi}(0) = 1" /> とする。このとき、<InlineMath math="\psi" /> が <InlineMath math="N" /> 次の消滅モーメントをもつための必要十分条件は、次の形に書けることである。</p>
                <BlockMath math="m_0(\xi) = \left(\frac{1 + e^{-i\xi}}{2}\right)^NL(\xi)" />
                <p>ここで <InlineMath math="L" /> は、<InlineMath math="2\pi" /> 周期の滑らかな関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi" /> の台がコンパクトなので、<InlineMath math="m_0" /> は三角多項式で、<InlineMath math="\hat{\varphi}" />、<InlineMath math="\hat{\psi}" /> は <InlineMath math="\mathbb{R}" /> 上の整関数である。<InlineMath math="\hat{\psi}(\xi) = -e^{-i\xi/2}\overline{m_0(\xi/2 + \pi)}\hat{\varphi}(\xi/2)" /> で、<InlineMath math="\hat{\varphi}(0) = 1" /> より、<InlineMath math="\hat{\varphi}" /> は <InlineMath math="0" /> の近傍で零点をもたない。よって、<InlineMath math="\hat{\psi}" /> の <InlineMath math="\xi = 0" /> での零点の位数は、<InlineMath math="m_0" /> の <InlineMath math="\xi = \pi" /> での零点の位数に等しい。一方、<InlineMath math="\displaystyle \int x^k\psi\, dx = i^k\hat{\psi}^{(k)}(0)" /> なので、消滅モーメントが <InlineMath math="N" /> 次であることは、<InlineMath math="\hat{\psi}" /> が <InlineMath math="0" /> で <InlineMath math="N" /> 位の零点をもつことと同値である。三角多項式 <InlineMath math="m_0(\xi)" /> が <InlineMath math="\xi = \pi" /> で <InlineMath math="N" /> 位の零点をもつことは、<InlineMath math="(1 + e^{-i\xi})^N" /> で割り切れることと同値で、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 6.3-1 の形のフィルターを、ハールと <InlineMath math="N = 2" /> の場合に、書き下します。</p>

            <ContentBox type="example" title={<span>Example 6.3-2 (ハールと <InlineMath math="N = 2" /> のフィルター)</span>}>
                <p>ハールでは <InlineMath math="m_0 = \dfrac{1 + e^{-i\xi}}{2}" />（<InlineMath math="N = 1" />、<InlineMath math="L = 1" />）である。<InlineMath math="N = 2" /> の場合は、次のダウベシーのフィルターで、これは後の Example 6.3-4 で求める。</p>
                <BlockMath math="m_0(\xi) = \left(\frac{1 + e^{-i\xi}}{2}\right)^2\cdot\frac{(1 + \sqrt{3}) + (1 - \sqrt{3})e^{-i\xi}}{2}" />
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベズーの等式とフェイェール・リースの補題</h2>

            <p className="leading-relaxed"><InlineMath math="|m_0|^2" /> は、<InlineMath math="\sin^2(\xi/2)" /> の多項式で書けます。<InlineMath math="y = \sin^2(\xi/2)" /> とおくと、<InlineMath math="|1 + e^{-i\xi}|^2/4 = \cos^2(\xi/2) = 1 - y" /> なので、<InlineMath math="|m_0(\xi)|^2 = (1 - y)^NP(y)" /> の形です。このとき、QMF 条件は、次の多項式の方程式になります。</p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (ベズーの等式)">
                <p>自然数 <InlineMath math="N" /> に対し、次を満たす次数 <InlineMath math="N - 1" /> 以下の多項式 <InlineMath math="P" /> が、ただ 1 つ存在する。</p>
                <BlockMath math="(1 - y)^NP(y) + y^NP(1 - y) = 1" />
                <p>この多項式は、次で与えられる。</p>
                <BlockMath math="P_N(y) = \sum_{k=0}^{N - 1}\binom{N - 1 + k}{k}y^k" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(1 - y)^N" /> と <InlineMath math="y^N" /> は互いに素なので、<InlineMath math="(1 - y)^NP(y) \equiv 1 \pmod{y^N}" /> をみたす次数 <InlineMath math="N - 1" /> 以下の <InlineMath math="P" /> が、ただ 1 つ存在する。これは、<InlineMath math="\displaystyle (1 - y)^{-N} = \sum_{k \ge 0}\binom{N - 1 + k}{k}y^k" /> の、<InlineMath math="y^{N - 1}" /> までの切り捨て <InlineMath math="P_N" /> である。左辺を <InlineMath math="A(y)" /> とおくと、<InlineMath math="A" /> の次数は <InlineMath math="2N - 1" /> 以下で、<InlineMath math="A(y) - 1" /> は <InlineMath math="y^N" /> で割り切れる（第 2 項は <InlineMath math="y^N" /> の倍数で、第 1 項は 1 と <InlineMath math="y^N" /> を法として合同）。また、<InlineMath math="A(y) = A(1 - y)" /> なので、<InlineMath math="A - 1" /> は <InlineMath math="(1 - y)^N" /> でも割り切れる。よって <InlineMath math="A - 1" /> は、次数 <InlineMath math="2N" /> の <InlineMath math="y^N(1 - y)^N" /> で割り切れるが、次数が <InlineMath math="2N - 1" /> 以下なので <InlineMath math="A - 1 = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 6.3-1（ベズーの等式）を、<InlineMath math="N = 2" /> の場合に、実際に確かめます。</p>

            <ContentBox type="example" title="Example 6.3-3 (ベズーの等式の確認)">
                <p><InlineMath math="N = 2" /> では、<InlineMath math="P_2(y) = 1 + 2y" /> で、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}(1 - y)^2(1 + 2y) &+ y^2\bigl(1 + 2(1 - y)\bigr) \\ &= (1 + 2y - 2y - 4y^2 + y^2 + 2y^3) + (3y^2 - 2y^3) = 1\end{aligned}" />
                <p><InlineMath math="N = 3" /> では <InlineMath math="P_3(y) = 1 + 3y + 6y^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ベズーの等式で <InlineMath math="|m_0|^2" /> が決まるので、次に、<InlineMath math="m_0" /> そのものを求めます。</p>

            <ContentBox type="lemma" title="Lemma 6.3-2 (フェイェール・リース)">
                <p>三角多項式 <InlineMath math="\displaystyle t(\xi) = \sum_{|k| \le M}c_ke^{ik\xi}" /> が、すべての <InlineMath math="\xi" /> で <InlineMath math="t(\xi) \ge 0" /> ならば、次を満たす多項式 <InlineMath math="\displaystyle q(z) = \sum_{k=0}^Mb_kz^k" /> が存在する。</p>
                <BlockMath math="t(\xi) = |q(e^{-i\xi})|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t" /> は実数値なので、<InlineMath math="c_{-k} = \overline{c_k}" /> である。<InlineMath math="c_M \neq 0" /> としてよい。<InlineMath math="\displaystyle T(z) = z^M\sum_kc_kz^{k}" />（<InlineMath math="z = e^{i\xi}" />）は、次数 <InlineMath math="2M" /> の多項式で、<InlineMath math="c_{-k} = \overline{c_k}" /> により、零点は、<InlineMath math="z_j" /> と <InlineMath math="1/\overline{z_j}" /> の対で現れる（重複度も同じ）。単位円上の零点は、<InlineMath math="t \ge 0" /> から、<InlineMath math="t" /> が符号を変えないので、偶数位である。単位円の内部の零点 <InlineMath math="z_j" /> すべてと、単位円上の零点の半分（重複度の半分）を選んで、<InlineMath math="q" /> の零点とする。残りは <InlineMath math="1/\overline{z_j}" /> と、単位円上の残りで、<InlineMath math="T(z) = c\,q(z)\,z^M\overline{q(1/\overline{z})}" /> の形になる。<InlineMath math="|z| = 1" /> で、<InlineMath math="z^M\overline{q(1/\overline{z})}\cdot q(z)" /> は <InlineMath math="|q(z)|^2" /> の定数倍で、<InlineMath math="t \ge 0" /> から、<InlineMath math="c > 0" /> としてよい。定数を <InlineMath math="q" /> に吸収する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 6.3-2（フェイェール＝リース）の使い方を、<InlineMath math="N = 2" /> で見ます。</p>

            <ContentBox type="example" title="Example 6.3-4 (N = 2 の場合)">
                <p><InlineMath math="t(\xi) = 2 - \cos\xi" /> は、<InlineMath math="P_2(\sin^2(\xi/2)) = 1 + 2\sin^2(\xi/2) = 2 - \cos\xi" /> である。<InlineMath math="a = \dfrac{1 + \sqrt{3}}{2}" />、<InlineMath math="b = \dfrac{1 - \sqrt{3}}{2}" /> とおくと、<InlineMath math="a^2 + b^2 = 2" />、<InlineMath math="ab = -\dfrac{1}{2}" /> なので、次が成り立つ。</p>
                <BlockMath math="|a + be^{-i\xi}|^2 = a^2 + b^2 + 2ab\cos\xi = 2 - \cos\xi" />
                <p>よって、<InlineMath math="L(\xi) = a + be^{-i\xi}" /> とすると、<InlineMath math="m_0(\xi) = \left(\dfrac{1 + e^{-i\xi}}{2}\right)^2L(\xi)" /> が、ダウベシーの <InlineMath math="N = 2" /> のフィルターで、<InlineMath math="L(0) = a + b = 1" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ダウベシーのウェーブレット</h2>

            <ContentBox type="theorem" title="Theorem 6.3-1 (ダウベシーの構成)">
                <p>各 <InlineMath math="N \ge 1" /> に対し、次を満たす、実数係数の三角多項式 <InlineMath math="m_0" /> が存在する。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\displaystyle m_0(\xi) = \dfrac{1}{\sqrt{2}}\sum_{k=0}^{2N - 1}h_ke^{-ik\xi}" />（<InlineMath math="2N" /> 個の係数）で、<InlineMath math="m_0(0) = 1" /> である。</li>
                    <li><InlineMath math="|m_0(\xi)|^2 + |m_0(\xi + \pi)|^2 = 1" /> である。</li>
                    <li><InlineMath math="m_0" /> は <InlineMath math="\xi = \pi" /> で <InlineMath math="N" /> 位の零点をもつ。</li>
                </ul>
                <p>さらに、このフィルターから Theorem 6.1-2 で作ったスケーリング関数 <InlineMath math="\varphi_N" /> は、台が <InlineMath math="[0, 2N - 1]" /> に含まれ、<InlineMath math="\{\varphi_N(\cdot - k)\}" /> は正規直交系である。対応するウェーブレット <InlineMath math="\psi_N" /> は、<InlineMath math="N" /> 次の消滅モーメントをもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P_N" /> の係数はすべて正で、<InlineMath math="P_N(0) = 1" /> なので、<InlineMath math="[0, 1]" /> で <InlineMath math="P_N(y) \ge 1" /> である。<InlineMath math="t(\xi) = P_N(\sin^2(\xi/2))" /> は、<InlineMath math="e^{i\xi}" /> の次数 <InlineMath math="N - 1" /> の三角多項式（<InlineMath math="\sin^2(\xi/2) = (2 - e^{i\xi} - e^{-i\xi})/4" />）で、<InlineMath math="t \ge 1" /> である。Lemma 6.3-2 により、<InlineMath math="t(\xi) = |L(\xi)|^2" />（<InlineMath math="L" /> は <InlineMath math="e^{-i\xi}" /> の次数 <InlineMath math="N - 1" /> の多項式）と書ける。<InlineMath math="|L(0)|^2 = t(0) = P_N(0) = 1" /> なので、位相を選んで <InlineMath math="L(0) = 1" /> とできる。次のようにおく。</p>
                <BlockMath math="m_0(\xi) = \left(\frac{1 + e^{-i\xi}}{2}\right)^NL(\xi)" />
                <p>係数は、<InlineMath math="N + (N - 1) + 1 = 2N" /> 個で、<InlineMath math="m_0(0) = 1" /> で、<InlineMath math="\xi = \pi" /> で <InlineMath math="N" /> 位の零点をもつ。<InlineMath math="|m_0|^2 = \cos^{2N}(\xi/2)P_N(\sin^2(\xi/2)) = (1 - y)^NP_N(y)" /> なので、Lemma 6.3-1 により、QMF 条件が成り立つ。係数が実数であることは、<InlineMath math="L" /> の零点を共役で閉じて選べることによる。</p>
                <p>次に、<InlineMath math="|\xi| < \pi" /> で <InlineMath math="|m_0(\xi)|^2 \ge \cos^{2N}(\xi/2) > 0" /> である（<InlineMath math="P_N \ge 1" />）。特に、<InlineMath math="[-\pi/3, \pi/3]" /> に零点がなく、コーエンの条件が成り立つので、Theorem 6.1-2 により、<InlineMath math="\varphi_N" /> は <InlineMath math="L^2" /> の関数で、整数平行移動が正規直交である。<InlineMath math="m_0" /> の係数が <InlineMath math="k = 0, \dots, 2N - 1" /> なので、<InlineMath math="\displaystyle \varphi_N(x) = \sqrt{2}\sum_kh_k\varphi_N(2x - k)" /> の台は、<InlineMath math="[0, 2N - 1]" /> に含まれる。消滅モーメントは、Proposition 6.3-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="N = 2" /> のダウベシーのフィルター D4 を、具体的に求めます。</p>

            <ContentBox type="example" title="Example 6.3-5 (D4 のフィルター)">
                <p><InlineMath math="N = 2" />（D4）では、<InlineMath math="m_0(\xi) = \dfrac{1}{8}\bigl[(1 + \sqrt{3}) + (3 + \sqrt{3})z + (3 - \sqrt{3})z^2 + (1 - \sqrt{3})z^3\bigr]" />（<InlineMath math="z = e^{-i\xi}" />）なので、<InlineMath math="h_k = \sqrt{2}\times" />（係数）から、次を得る。</p>
                <BlockMath math="h = \frac{1}{4\sqrt{2}}\bigl(1 + \sqrt{3},\; 3 + \sqrt{3},\; 3 - \sqrt{3},\; 1 - \sqrt{3}\bigr)" />
                <p>検算として、<InlineMath math="\sum h_k = \dfrac{8}{4\sqrt{2}} = \sqrt{2}" /> で、<InlineMath math="\sum h_k^2 = \dfrac{(4 + 2\sqrt{3}) + (12 + 6\sqrt{3}) + (12 - 6\sqrt{3}) + (4 - 2\sqrt{3})}{32} = 1" /> である。消滅モーメントについて、<InlineMath math="\sum(-1)^kh_k = 0" />、<InlineMath math="\sum k(-1)^kh_k = 0" /> が、実際に成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-6 (D4 のスケーリング関数の整数点での値)">
                <p><InlineMath math="\displaystyle \varphi(n) = \sqrt{2}\sum_kh_k\varphi(2n - k)" /> に、<InlineMath math="n = 1, 2" /> を代入し、台が <InlineMath math="[0, 3]" /> なので <InlineMath math="\varphi(0) = \varphi(3) = 0" /> を使うと、<InlineMath math="a = \varphi(1)" />、<InlineMath math="b = \varphi(2)" /> について、次を得る。</p>
                <BlockMath math="a = \frac{(3 + \sqrt{3})a + (1 + \sqrt{3})b}{4}" />
                <p>整数点での和が <InlineMath math="\displaystyle \sum_n\varphi(n) = 1" /> なので、<InlineMath math="a + b = 1" /> である。これを解いて、<InlineMath math="a = \dfrac{1 + \sqrt{3}}{2} \approx 1.366" />、<InlineMath math="b = \dfrac{1 - \sqrt{3}}{2} \approx -0.366" /> を得る。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>D4 のスケーリング関数 <InlineMath math="\varphi" />（実線）とウェーブレット <InlineMath math="\psi" />（破線）。台は <InlineMath math="[0, 3]" /> と <InlineMath math="[-1, 2]" /> で、<InlineMath math="\varphi(1) = (1 + \sqrt{3})/2" />、<InlineMath math="\varphi(2) = (1 - \sqrt{3})/2" />（Example 6.3-6）。</>}>
                <FigH63 />
            </Figure>

            <p className="leading-relaxed">D4 のスケーリング関数は、数式では書けず、次のカスケードアルゴリズムで近似します。<InlineMath math="\varphi^{(0)} = \mathbf{1}_{[0, 1)}" /> から出発し、<InlineMath math="\displaystyle \varphi^{(m + 1)}(x) = \sqrt{2}\sum_kh_k\varphi^{(m)}(2x - k)" /> をくり返すと、<InlineMath math="\varphi^{(m)}" /> は、<InlineMath math="m \to \infty" /> で <InlineMath math="\varphi" /> に近づきます（係数の和が <InlineMath math="\sqrt{2}" /> で、Theorem 6.1-2 の無限積と対応します）。</p>

            <ContentBox type="remark" title="ダウベシーのウェーブレットの性質">
                <p>D<InlineMath math="N" /> の台の長さは <InlineMath math="2N - 1" /> で、消滅モーメントの次数 <InlineMath math="N" /> とともに、滑らかさも増えます（D4 の滑らかさは、ヘルダー指数で約 <InlineMath math="0.55" />）。ただし、対称性は得られません。ダウベシーは、ハール以外の、コンパクトな台をもつ実数値の直交ウェーブレットは、対称（または反対称）にならないことを示しました。対称性が必要なときは、双直交ウェーブレットを使います。</p>
                <p>次の節では、離散的な基底でなく、連続パラメーターで表す変換を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、消滅モーメントの条件、ベズーの等式、フェイェール・リースの補題を組み合わせて、ダウベシーのウェーブレットを構成しました。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\psi" /> の <InlineMath math="N" /> 次の消滅モーメントは、<InlineMath math="m_0" /> の <InlineMath math="\xi = \pi" /> での <InlineMath math="N" /> 位の零点と同値である（Proposition 6.3-1）。</li>
                    <li>QMF 条件は、<InlineMath math="(1 - y)^NP(y) + y^NP(1 - y) = 1" /> に帰着し、<InlineMath math="\displaystyle P_N(y) = \sum_{k < N}\binom{N - 1 + k}{k}y^k" /> が唯一の解である（Lemma 6.3-1）。</li>
                    <li>フェイェール・リースの補題で、<InlineMath math="\sqrt{P_N}" /> を多項式として取り出し、<InlineMath math="2N" /> 個の係数をもつフィルターが得られる（Theorem 6.3-1）。</li>
                    <li><InlineMath math="N = 2" /> では、<InlineMath math="h = \dfrac{1}{4\sqrt{2}}(1 + \sqrt{3}, 3 + \sqrt{3}, 3 - \sqrt{3}, 1 - \sqrt{3})" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
