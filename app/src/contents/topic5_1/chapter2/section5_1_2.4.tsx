import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PlancherelPontryaginPoisson() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed"><InlineMath math="\mathbb{R}^n" /> では、フーリエ変換は、反転公式とプランシュレルの等式を満たし、<InlineMath math="L^2" /> のユニタリ作用素になりました。この節では、一般の LCA 群で、同様の定理が成り立つことを見ます。一般の場合の証明は長いので、ここでは、まず、有限アーベル群の場合に、完全な証明を与え、そのあとで、LCA 群の場合の主張と証明の方針を述べます。最後に、<InlineMath math="\mathbb{R}" /> と <InlineMath math="\mathbb{Z}" /> の双対性が生む、ポアソンの和公式を証明します。</p>

            <p className="leading-relaxed">有限アーベル群では、すべての積分が有限和になり、測度の問題がなくなります。それでも、結果は、<InlineMath math="\mathbb{R}" /> の理論の本質を、すべて含んでいます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限アーベル群のフーリエ変換</h2>

            <ContentBox type="lemma" title="Lemma 2.4-1 (指標の延長)">
                <p><InlineMath math="G" /> を有限アーベル群、<InlineMath math="H" /> をその部分群とする。<InlineMath math="H" /> の指標は、ちょうど <InlineMath math="[G : H]" /> 個の方法で、<InlineMath math="G" /> の指標に延長される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H \subsetneq G" /> の場合を考え、<InlineMath math="g \in G \setminus H" /> をとる。<InlineMath math="m \ge 2" /> を、<InlineMath math="mg \in H" /> となる最小の正整数とし、<InlineMath math="H' = H + \mathbb{Z}g" /> とおく。<InlineMath math="H'" /> の元は、<InlineMath math="h + jg" />（<InlineMath math="h \in H" />、<InlineMath math="0 \le j < m" />）の形に一意に書け、<InlineMath math="[H' : H] = m" /> である。<InlineMath math="\chi" /> を <InlineMath math="H" /> の指標とする。<InlineMath math="H'" /> への延長 <InlineMath math="\chi'" /> は、<InlineMath math="w = \chi'(g)" /> で決まり、<InlineMath math="w^m = \chi'(mg) = \chi(mg)" /> を満たす。逆に、<InlineMath math="w^m = \chi(mg)" /> となる <InlineMath math="w" /> をとり <InlineMath math="\chi'(h + jg) = \chi(h)w^j" /> と定めると、これが指標になる。<InlineMath math="w" /> は <InlineMath math="m" /> 通りある。有限個の部分群の列 <InlineMath math="H = H_0 \subsetneq H_1 \subsetneq \cdots \subsetneq H_r = G" /> を、この方法でつくれば、延長の個数は <InlineMath math="\prod [H_{i+1} : H_i] = [G : H]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここまでの一般論を、最も具体的な場合である有限アーベル群に当てはめます。この場合、積分はすべて有限和になり、フーリエ変換は有限次元の行列で表されます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (有限アーベル群のフーリエ解析)">
                <p><InlineMath math="G" /> を有限アーベル群とし、数え上げ測度を考える。次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="|\hat{G}| = |G|" /> である。</li>
                    <li><InlineMath math="\displaystyle \sum_{x \in G} \chi(x) = |G|\,\delta_{\chi, 1}" /> である。</li>
                    <li>反転公式 <InlineMath math="\displaystyle f(x) = \dfrac{1}{|G|} \displaystyle \sum_{\chi \in \hat{G}} \hat{f}(\chi)\chi(x)" /> が成り立つ。</li>
                    <li>プランシュレルの等式 <InlineMath math="\displaystyle \sum_{\chi} |\hat{f}(\chi)|^2 = |G| \sum_x |f(x)|^2" /> が成り立つ。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 2.4-1 を <InlineMath math="H = \{0\}" /> に使うと、<InlineMath math="|\hat{G}| = [G : \{0\}] = |G|" /> である。<InlineMath math="\chi \ne 1" /> なら、<InlineMath math="\chi(y) \ne 1" /> となる <InlineMath math="y" /> がある。<InlineMath math="\displaystyle S = \displaystyle \sum_x \chi(x)" /> とおくと、<InlineMath math="\displaystyle S = \sum_x \chi(x + y) = \chi(y)S" /> から <InlineMath math="S = 0" /> である。したがって、<InlineMath math="\chi, \chi'" /> の内積について、<InlineMath math="\displaystyle \sum_x \chi(x)\overline{\chi'(x)} = |G|\delta_{\chi, \chi'}" /> で、<InlineMath math="\hat{G}" /> は、<InlineMath math="\ell^2(G)" />（次元 <InlineMath math="|G|" />）の直交基底（<InlineMath math="|\hat{G}| = |G|" /> による）である。基底による展開が、反転公式で、ノルムの等式がプランシュレルの等式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.4-1 の反転公式を、巡回群 <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> 上の具体的な関数で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-1 (反転公式の確認)">
                <p>Example 2.3-3 の <InlineMath math="G = \mathbb{Z}/4\mathbb{Z}" />、<InlineMath math="f = (1, 2, 3, 4)" /> で、<InlineMath math="f(1)" /> を反転公式から計算する。<InlineMath math="\chi_k(1) = i^k" /> なので、次のようになる。</p>
                <BlockMath math="\begin{aligned} f(1) &= \frac{1}{4}\bigl(10 + (-2 + 2i)i - 2\,i^2 + (-2 - 2i)i^3 \bigr) \\ &= \frac{1}{4}\bigl(10 - 2i - 2 + 2 + 2i - 2\bigr) = 2 \end{aligned}" />
                <p>これは、<InlineMath math="f(1) = 2" /> と一致する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">LCA 群のプランシュレルの定理とポントリャーギン双対性</h2>

            <p className="leading-relaxed">一般の LCA 群の定理を、次に述べます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (LCA 群のプランシュレルの定理)">
                <p><InlineMath math="G" /> を第二可算な LCA 群とする。<InlineMath math="\hat{G}" /> のハール測度 <InlineMath math="d\chi" /> を適切に正規化すると、<InlineMath math="f \in L^1(G) \cap L^2(G)" /> について <InlineMath math="\|\hat{f}\|_{L^2(\hat{G})} = \|f\|_{L^2(G)}" /> が成り立ち、変換は、<InlineMath math="L^2(G)" /> から <InlineMath math="L^2(\hat{G})" /> へのユニタリ作用素に拡張される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <InlineMath math="\{\hat{f}: f \in L^1(G)\}" /> は、<InlineMath math="C_0(\hat{G})" /> で稠密である。実際、これは、Theorem 2.3-2 により、<InlineMath math="C_0(\hat{G})" /> の部分環で、点を分離し（Theorem 2.3-1 の単射性）、複素共役で閉じ、どの点でも値が 0 でない（<InlineMath math="\varphi_\chi \ne 0" />）ので、ストーン＝ワイエルシュトラスの定理が使える。<InlineMath math="f \in L^1 \cap L^2" /> に対し、<InlineMath math="f * \tilde{f}" />（<InlineMath math="\tilde{f}(x) = \overline{f(-x)}" />）は、連続で、<InlineMath math="(f * \tilde{f})(0) = \|f\|_2^2" /> であり、正定値である。ボッホナーの定理（正定値関数は、<InlineMath math="\hat{G}" /> 上の有限正測度のフーリエ変換）により、<InlineMath math="\hat{G}" /> 上の測度 <InlineMath math="\nu" /> で <InlineMath math="\|f\|_2^2 = \displaystyle \int |\hat{f}|^2\, d\nu" /> となるものが得られる。この <InlineMath math="\nu" /> が <InlineMath math="\hat{G}" /> のハール測度であることは、平行移動不変性（<InlineMath math="f" /> に指標をかける操作）から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実数全体 <InlineMath math="\mathbb{R}" /> の場合に、Theorem 2.4-2 の等式が、ハール測度の正規化によってどう書き換わるかを見ます。</p>

            <ContentBox type="example" title="Example 2.4-2 (プランシュレルの等式の正規化)">
                <p><InlineMath math="G = \mathbb{R}" /> では、ハール測度を <InlineMath math="d\xi/(2\pi)" /> と正規化すると、<InlineMath math="\displaystyle \int |\hat{f}|^2 \frac{d\xi}{2\pi} = \int |f|^2\, dx" /> である。第 1 章のプランシュレルの等式 <InlineMath math="\|\hat{f}\|_2 = (2\pi)^{1/2}\|f\|_2" /> と同じである。<InlineMath math="G = \mathbb{Z}" />（数え上げ測度）では、<InlineMath math="\hat{G} = \mathbb{T}" /> のハール測度が <InlineMath math="dt/(2\pi)" /> で、パーセヴァルの等式 <InlineMath math="\displaystyle \sum_m |f(m)|^2 = \frac{1}{2\pi} \int_0^{2\pi} |\hat{f}(t)|^2\, dt" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでは、群 <InlineMath math="G" /> から双対群 <InlineMath math="\hat{G}" /> を作る向きだけを見てきました。次の定理は、この操作をもう一度行うと元の群に戻ることを主張します。</p>

            <ContentBox type="theorem" title="Theorem 2.4-3 (ポントリャーギンの双対定理)">
                <p><InlineMath math="G" /> を第二可算な LCA 群とする。評価写像 <InlineMath math="x \mapsto \mathrm{ev}_x" />、<InlineMath math="\mathrm{ev}_x(\chi) = \chi(x)" /> は、<InlineMath math="G" /> から <InlineMath math="\hat{\hat{G}}" /> への、位相群としての同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(概略) <InlineMath math="\mathrm{ev}_x" /> が <InlineMath math="\hat{G}" /> の指標であることと、<InlineMath math="x \mapsto \mathrm{ev}_x" /> が連続な準同型であることは、定義から従う。単射性は、<InlineMath math="G" /> の指標が点を分離すること（Theorem 2.4-2 から、<InlineMath math="L^2(G) \cong L^2(\hat{G})" /> が <InlineMath math="x" /> ごとの指標 <InlineMath math="e^{ix\cdot}" /> で生成されること）による。全射性は、像が <InlineMath math="\hat{\hat{G}}" /> で稠密かつ閉であることを、<InlineMath math="G" /> と <InlineMath math="\hat{\hat{G}}" /> にプランシュレルの定理を 2 回使って示す。開写像であることも、ここから得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\mathbb{R}" />、<InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{T}" /> について、双対を順にたどり、Theorem 2.4-3 の主張を確かめます。</p>

            <ContentBox type="example" title="Example 2.4-3 (双対の連鎖)">
                <p><InlineMath math="\hat{\mathbb{R}} = \mathbb{R}" />、<InlineMath math="\hat{\mathbb{Z}} = \mathbb{T}" />、<InlineMath math="\hat{\mathbb{T}} = \mathbb{Z}" /> である。ポントリャーギン双対性により、<InlineMath math="\hat{\hat{\mathbb{Z}}} = \hat{\mathbb{T}} = \mathbb{Z}" /> で、元の群に戻る。コンパクト群の双対は離散群、離散群の双対はコンパクト群になる（<InlineMath math="\mathbb{T}" /> と <InlineMath math="\mathbb{Z}" /> の関係がその例である）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアソンの和公式</h2>

            <p className="leading-relaxed"><InlineMath math="\mathbb{R}" /> と <InlineMath math="\mathbb{Z}" /> の双対性（つまり <InlineMath math="\hat{\mathbb{R}} = \mathbb{R}" /> と <InlineMath math="\hat{\mathbb{Z}} = \mathbb{T}" />）から、次の和公式が導かれます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-4 (ポアソンの和公式)">
                <p><InlineMath math="f \in \mathcal{S}(\mathbb{R}^n)" /> に対して、次が成り立つ。</p>
                <BlockMath math="\sum_{m \in \mathbb{Z}^n} f(m) = \sum_{k \in \mathbb{Z}^n} \hat{f}(2\pi k)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle F(x) = \displaystyle \sum_{m \in \mathbb{Z}^n} f(x + m)" /> とおく。<InlineMath math="f" /> の急減少性から、和は広義一様に収束し、<InlineMath math="F" /> は、<InlineMath math="\mathbb{Z}^n" /> を周期とする滑らかな関数である。<InlineMath math="F" /> のフーリエ係数は、<InlineMath math="[0, 1]^n" /> 上で積分して、次のようになる。</p>
                <BlockMath math="\begin{aligned} c_k &= \int_{[0, 1]^n} F(x) e^{-2\pi i k \cdot x}\, dx \\ &= \sum_m \int_{[0, 1]^n + m} f(y) e^{-2\pi i k \cdot y}\, dy = \hat{f}(2\pi k) \end{aligned}" />
                <p className="mt-2"><InlineMath math="\hat{f} \in \mathcal{S}" /> なので、<InlineMath math="\displaystyle \sum_k |c_k| < \infty" /> で、<InlineMath math="\displaystyle G(x) = \sum_k c_k e^{2\pi i k \cdot x}" /> は連続関数である。<InlineMath math="F" /> と <InlineMath math="G" /> は同じフーリエ係数をもち、三角多項式は <InlineMath math="C(\mathbb{T}^n)" /> で一様に稠密（ストーン＝ワイエルシュトラスの定理）なので、<InlineMath math="F = G" /> である。<InlineMath math="x = 0" /> を代入すると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.4-4（ポアソンの和公式）を、ガウス関数 <InlineMath math="e^{-x^2}" /> に適用します。結果は、ヤコビのテータ関数の変換則になります。</p>

            <ContentBox type="example" title="Example 2.4-4 (ヤコビのテータ関数の変換)">
                <p><InlineMath math="n = 1" />、<InlineMath math="f(x) = e^{-x^2}" /> とする。<InlineMath math="\hat{f}(\xi) = \sqrt{\pi}\, e^{-\xi^2/4}" /> なので、<InlineMath math="\hat{f}(2\pi k) = \sqrt{\pi}\, e^{-\pi^2 k^2}" /> で、次が成り立つ。</p>
                <BlockMath math="\sum_{m \in \mathbb{Z}} e^{-m^2} = \sqrt{\pi} \sum_{k \in \mathbb{Z}} e^{-\pi^2 k^2}" />
                <p>数値で確かめる。左辺は <InlineMath math="1 + 2(e^{-1} + e^{-4} + e^{-9} + \cdots) \approx 1.77264" /> で、右辺は <InlineMath math="\sqrt{\pi}\,(1 + 2e^{-\pi^2} + \cdots) \approx 1.77264" /> で一致する。左辺は <InlineMath math="|m| \le 3" /> の 7 項、右辺は <InlineMath math="|k| \le 1" /> の 3 項で、小数第 5 位まで一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">一般の <InlineMath math="t > 0" /> では、<InlineMath math="f(x) = e^{-tx^2}" /> に Theorem 2.4-4 を適用して、次の系を得ます。</p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (テータ関数の保型性)">
                <p><InlineMath math="t > 0" /> に対し、次が成り立つ。</p>
                <BlockMath math="\sum_{m \in \mathbb{Z}} e^{-t m^2} = \sqrt{\frac{\pi}{t}} \sum_{k \in \mathbb{Z}} e^{-\pi^2 k^2/t}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x) = e^{-tx^2}" /> の変換は、<InlineMath math="\hat{f}(\xi) = \sqrt{\pi/t}\, e^{-\xi^2/(4t)}" /> で、<InlineMath math="\hat{f}(2\pi k) = \sqrt{\pi/t}\, e^{-\pi^2 k^2/t}" /> である。Theorem 2.4-4 に代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 2.4-1 の保型性が、実際の計算でどれだけ役に立つかを、小さい <InlineMath math="t" /> での数値で見ます。</p>

            <ContentBox type="example" title={<span>Example 2.4-5 (小さい <InlineMath math="t" /> での評価)</span>}>
                <p><InlineMath math="t = 0.01" /> のとき、左辺の和は、<InlineMath math="|m| \le 30" /> ほどの 61 項を足さないと精度が出ないが、右辺は <InlineMath math="\sqrt{100\pi}\,(1 + 2e^{-\pi^2 \cdot 100} + \cdots) = 10\sqrt{\pi} \approx 17.7245" /> で、第 1 項だけで十分な精度になる。つまり <InlineMath math="\displaystyle \sum_m e^{-m^2/100} \approx 17.7245" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ポアソンの和公式は、解析的整数論（ゼータ関数の関数等式、2 次形式の格子点の数え上げ）で、基本的に使われます。</p>

            <ContentBox type="remark" title="和公式の一般化">
                <p>ポアソンの和公式は、LCA 群 <InlineMath math="G" /> とその閉部分群 <InlineMath math="H" /> に対し、<InlineMath math="\displaystyle \sum_{h \in H} f(h) = c \sum_{\chi \in H^\perp} \hat{f}(\chi)" />（<InlineMath math="H^\perp" /> は <InlineMath math="H" /> 上で 1 となる指標の全体）という形に一般化されます。<InlineMath math="G = \mathbb{R}" />、<InlineMath math="H = \mathbb{Z}" /> の場合が、Theorem 2.4-4 です。また、<InlineMath math="G" /> が数体のアデール環で、<InlineMath math="H" /> がその数体のとき、同じ式が、ヘッケによるゼータ関数の関数等式を与えます（テイトの学位論文）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、<InlineMath math="\mathbb{R}^n" /> の調和解析が、LCA 群で自然に一般化されることを確かめました。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限アーベル群では、フーリエ変換が <InlineMath math="|G| = |\hat{G}|" /> の下で反転公式とプランシュレルの等式を満たす（Theorem 2.4-1）。</li>
                    <li>LCA 群でも、プランシュレルの定理とポントリャーギンの双対定理が成り立つ（Theorem 2.4-2、Theorem 2.4-3、証明は概略）。</li>
                    <li>ポアソンの和公式 <InlineMath math="\sum f(m) = \sum \hat{f}(2\pi k)" /> は、<InlineMath math="\mathbb{R}" /> と <InlineMath math="\mathbb{Z}" /> の双対性から従う（Theorem 2.4-4）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
