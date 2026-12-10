import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ChernAndPontryagin() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節のチャーン＝ウェイユ理論を、不変多項式 <InlineMath math="\det(I + X)" /> に適用すると、チャーン類が得られます。実ベクトル束には、複素化を経由して、ポントリャーギン類が定まります。本節では、これらを定義し、基本的な性質を示し、球面上の直線束で値を計算します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チャーン類の定義と性質</h2>
            <p className="leading-relaxed">係数 <InlineMath math="i/2\pi" /> は、整数性を意識して選ばれたものです。</p>

            <ContentBox type="definition" title="Definition 8.3-1 (チャーン類)">
                <p>接続 <InlineMath math="\nabla" /> をもつ複素ベクトル束 <InlineMath math="E" /> に対し、次の形式を<b>全チャーン形式</b>という。</p>
                <BlockMath math="c(\nabla) = \det\Big(I + \frac{i}{2\pi}F\Big) = 1 + c_1(\nabla) + c_2(\nabla) + \cdots" />
                <p><InlineMath math="c_k(\nabla)" /> は <InlineMath math="2k" /> 次形式で、そのコホモロジー類 <InlineMath math="c_k(E) = [c_k(\nabla)] \in H^{2k}_{\mathrm{dR}}(M)" /> を、<b>第 <InlineMath math="k" /> チャーン類（Chern class）</b>という。<InlineMath math="c(E) = 1 + c_1(E) + c_2(E) + \cdots" /> を全チャーン類という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (低次のチャーン形式とホップ束)">
                <p>行列式の展開 <InlineMath math="\det(I + tX) = 1 + t\,\mathrm{tr}X + \tfrac{t^2}{2}((\mathrm{tr}X)^2 - \mathrm{tr}X^2) + \cdots" /> から、次を得る。</p>
                <BlockMath math="c_1(\nabla) = \frac{i}{2\pi}\mathrm{tr}F, \qquad c_2(\nabla) = \frac{1}{8\pi^2}\big(\mathrm{tr}F^2 - (\mathrm{tr}F)^2\big)" />
                <p>ホップ束に付随する直線束 <InlineMath math="\gamma" /> では、<InlineMath math="c_1(\nabla) = \dfrac{i}{2\pi}F" /> で、Example 7.3-4 により、次を得る。</p>
                <BlockMath math="\int_{S^2}c_1(\gamma) = \frac{i}{2\pi}\cdot2\pi i = -1" />
            </ContentBox>
            <p className="leading-relaxed">チャーン類は、直和とテンソル積に関して、次の性質をもちます。</p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (チャーン類の性質)">
                <p>(1) <InlineMath math="c(f^*E) = f^*c(E)" /> で、同型な束のチャーン類は等しい。自明な束では <InlineMath math="c = 1" /> である。</p>
                <p>(2) <InlineMath math="c(E\oplus E') = c(E)\,c(E')" /> である。</p>
                <p>(3) <InlineMath math="k > \mathrm{rank}\,E" /> ならば <InlineMath math="c_k(E) = 0" /> である。</p>
                <p>(4) 直線束 <InlineMath math="L,L'" /> に対し、<InlineMath math="c_1(L\otimes L') = c_1(L) + c_1(L')" /> と <InlineMath math="c_1(L^*) = -c_1(L)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Corollary 8.2-1 と Proposition 8.1-1 による。自明な束には、<InlineMath math="A = 0" /> の接続があり、<InlineMath math="F = 0" /> なので、<InlineMath math="c = \det I = 1" /> である。</p>
                <p>(2) <InlineMath math="E\oplus E'" /> の接続を、<InlineMath math="A\oplus A'" />（ブロック対角）にとると、<InlineMath math="F\oplus F'" /> で、<InlineMath math="\det(I + tX\oplus X') = \det(I + tX)\det(I + tX')" /> である。</p>
                <p>(3) <InlineMath math="\det(I + tX)" /> は <InlineMath math="t" /> の <InlineMath math="r" /> 次多項式である。</p>
                <p>(4) 直線束の接続 <InlineMath math="A,A'" /> に対し、<InlineMath math="L\otimes L'" /> の接続は <InlineMath math="A + A'" />、双対束の接続は <InlineMath math="-A" /> で、曲率は <InlineMath math="F + F'" />、<InlineMath math="-F" /> である。<InlineMath math="c_1 = \frac{i}{2\pi}F" /> に代入する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この性質を使い、球面上の直線束 <InlineMath math="L_k" /> の第1チャーン数を、決定します。</p>

            <ContentBox type="proposition" title={<span>Proposition 8.3-2 (<InlineMath math="L_k" /> の第1チャーン数)</span>}>
                <p>直線束 <InlineMath math="L_k" />（変換関数 <InlineMath math="w^k" />）に対し、次が成り立つ。特に、<InlineMath math="L_k" /> たちは互いに同型でなく、<InlineMath math="k \ne 0" /> のとき自明でない。</p>
                <BlockMath math="\int_{S^2}c_1(L_k) = k" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 7.1-3 により、<InlineMath math="L_1 = L_{-1}^* = \gamma^*" /> で、<InlineMath math="L_k = L_1^{\otimes k}" /> である（<InlineMath math="k < 0" /> では <InlineMath math="L_k = (L_1^*)^{\otimes|k|}" />）。Example 8.3-1 により <InlineMath math="\int c_1(\gamma) = -1" /> で、Proposition 8.3-1 (4) により <InlineMath math="\int c_1(L_1) = 1" /> であり、<InlineMath math="\int c_1(L_k) = k" /> である。同型な束のチャーン数は等しいので、<InlineMath math="k \ne l" /> ならば、<InlineMath math="L_k \not\cong L_l" /> である。<InlineMath math="L_0" /> は自明な束なので、<InlineMath math="k \ne 0" /> の <InlineMath math="L_k" /> は、自明でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、S^2 の接束を見ます。</p>

            <ContentBox type="example" title={<span>Example 8.3-2 (<InlineMath math="S^2" /> の接束)</span>}>
                <p>Example 8.1-3 により <InlineMath math="TS^2 \cong L_2" /> なので、<InlineMath math="\displaystyle\int_{S^2}c_1(TS^2) = 2 = \chi(S^2)" /> である。したがって、<InlineMath math="TS^2" /> は自明でない。また、Proposition 8.1-2 と合わせると、<InlineMath math="S^2" /> 上の直線束は、<InlineMath math="c_1" /> の積分値（整数）で、完全に分類される。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポントリャーギン類</h2>
            <p className="leading-relaxed">実ベクトル束 <InlineMath math="E" /> には、計量をとり、その計量と両立する接続を考えます。このとき、曲率 <InlineMath math="F" /> は、実の歪対称行列に値をとります。</p>

            <ContentBox type="definition" title="Definition 8.3-2 (ポントリャーギン類)">
                <p>実ベクトル束 <InlineMath math="E" /> の複素化 <InlineMath math="E\otimes\mathbb{C}" /> のチャーン類を用いて、次の <InlineMath math="H^{4k}_{\mathrm{dR}}(M)" /> の元を、<b>第 <InlineMath math="k" /> ポントリャーギン類（Pontryagin class）</b>という。</p>
                <BlockMath math="p_k(E) = (-1)^k\,c_{2k}(E\otimes\mathbb{C})" />
                <p><InlineMath math="p(E) = 1 + p_1(E) + p_2(E) + \cdots" /> を、全ポントリャーギン類という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 8.3-3 (<InlineMath math="p_1" /> の曲率形式による表示)</span>}>
                <p>計量と両立する接続で、<InlineMath math="\mathrm{tr}F = 0" />（<InlineMath math="F" /> は歪対称）なので、<InlineMath math="c_2(\nabla) = \dfrac{1}{8\pi^2}\mathrm{tr}F^2" /> から、次を得る。</p>
                <BlockMath math="p_1(\nabla) = -\frac{1}{8\pi^2}\mathrm{tr}(F^2)" />
                <p>自明な束では、<InlineMath math="F = 0" /> なので <InlineMath math="p = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">実ベクトル束では、奇数次のチャーン類が消えるため、<InlineMath math="p_k" /> は、次数 <InlineMath math="4k" /> だけを取り出す形になります。</p>

            <ContentBox type="proposition" title="Proposition 8.3-3 (ポントリャーギン類の性質)">
                <p>(1) 実ベクトル束 <InlineMath math="E" /> の複素化の奇数次のチャーン形式 <InlineMath math="c_{2k+1}(\nabla)" /> は <InlineMath math="0" /> である。</p>
                <p>(2) <InlineMath math="p(E\oplus E') = p(E)\,p(E')" /> である。</p>
                <p>(3) <InlineMath math="2k > \mathrm{rank}\,E" /> ならば <InlineMath math="p_k(E) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="X = \frac{i}{2\pi}F" /> は、<InlineMath math="X^T = -X" /> を満たす。<InlineMath math="\det(I + tX) = \det((I + tX)^T) = \det(I - tX)" /> なので、<InlineMath math="t" /> の多項式として偶関数で、奇数次の係数は <InlineMath math="0" /> である。</p>
                <p>(2) Proposition 8.3-1 (2) と (1) により、<InlineMath math="c(E_{\mathbb{C}}\oplus E'_{\mathbb{C}})" /> の偶数次の成分は、偶数次の成分の積になる。<InlineMath math="(-1)^k" /> の符号を割り当てると、<InlineMath math="p" /> の積となる。</p>
                <p>(3) <InlineMath math="c_{2k}(E_{\mathbb{C}}) = 0" />（<InlineMath math="2k > \mathrm{rank}\,E_{\mathbb{C}} = \mathrm{rank}\,E" />）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面のポントリャーギン類を見ます。</p>

            <ContentBox type="example" title="Example 8.3-4 (球面のポントリャーギン類)">
                <p><InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> では、<InlineMath math="TS^n\oplus\mathbb{R}\nu = T\mathbb{R}^{n+1}|_{S^n}" />（<InlineMath math="\nu" /> は位置ベクトル）が自明束なので、Proposition 8.3-3 (2) と、自明な束での <InlineMath math="p = 1" /> により、<InlineMath math="p(TS^n) = 1" /> である。つまり、球面のポントリャーギン類は、すべて <InlineMath math="0" /> で、接束の位相的な非自明性は、ポントリャーギン類では見えない。</p>
            </ContentBox>
            <p className="leading-relaxed">補足を述べます。</p>

            <ContentBox type="remark" title="整数性と係数">
                <p>チャーン形式の係数 <InlineMath math="i/2\pi" /> は、チャーン類が、整数係数のコホモロジーの類の像になるように選ばれています（Proposition 8.3-2 は、<InlineMath math="S^2" /> の場合の確認です）。ここでは、実係数のド・ラーム類として、扱っています。また、ポントリャーギン類は、実ベクトル束が、複素ベクトル束の実部として現れるとき、チャーン類で表せます。球面 <InlineMath math="S^2" /> では、<InlineMath math="TS^2" /> のポントリャーギン類は、次数 <InlineMath math="4" /> のコホモロジーが <InlineMath math="0" /> のため、情報を持たず、チャーン類（または次節のオイラー類）が、必要になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>チャーン類は <InlineMath math="\det(I + \tfrac{i}{2\pi}F)" /> の各次数で、直和に関して積、直線束のテンソル積に関して <InlineMath math="c_1" /> が加法的である（Definition 8.3-1、Proposition 8.3-1）。</li>
                    <li><InlineMath math="\displaystyle \int_{S^2}c_1(L_k) = k" /> で、<InlineMath math="TS^2" /> では <InlineMath math="2 = \chi(S^2)" /> である（Proposition 8.3-2、Example 8.3-2）。</li>
                    <li>ポントリャーギン類は、複素化のチャーン類 <InlineMath math="p_k = (-1)^kc_{2k}(E\otimes\mathbb{C})" /> で、<InlineMath math="p_1 = -\frac{1}{8\pi^2}\mathrm{tr}F^2" /> である（Definition 8.3-2、Example 8.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
