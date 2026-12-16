import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ChernWeilTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、ベクトル束の接続の曲率形式から、閉形式を作り、そのコホモロジー類が、接続の選び方によらないことを示します。これがチャーン＝ウェイユ理論で、第8.3節以降の、チャーン類・ポントリャーギン類・オイラー類は、すべてこの構成の例です。以下、<InlineMath math="E \to M" /> は、階数 <InlineMath math="r" /> の複素ベクトル束とします（実ベクトル束は、複素化して扱います）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不変多項式とチャーン＝ウェイユ形式</h2>
            <p className="leading-relaxed">フレーム束 <InlineMath math="\mathrm{Fr}(E)" /> の接続は、局所標構ごとの行列値1次形式 <InlineMath math="A_\alpha" /> の族で、Proposition 7.3-2 のゲージ変換則 <InlineMath math="A_\beta = g_{\alpha\beta}^{-1}A_\alpha g_{\alpha\beta} + g_{\alpha\beta}^{-1}dg_{\alpha\beta}" /> を満たすものとして表されます。ここで <InlineMath math="g_{\alpha\beta}" /> は <InlineMath math="E" /> の変換関数です。</p>

            <ContentBox type="definition" title="Definition 8.2-1 (ベクトル束の接続と曲率)">
                <p>ベクトル束 <InlineMath math="E" /> の<b>接続</b>とは、各局所標構に対する <InlineMath math="\mathfrak{gl}(r,\mathbb{C})" /> 値1次形式 <InlineMath math="A_\alpha" /> の族で、上のゲージ変換則を満たすものである。その<b>曲率</b>は、次の2次形式の族 <InlineMath math="F_\alpha" /> で、<InlineMath math="F_\beta = g_{\alpha\beta}^{-1}F_\alpha g_{\alpha\beta}" /> を満たす。</p>
                <BlockMath math="F_\alpha = dA_\alpha + A_\alpha\wedge A_\alpha" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (直線束の接続)">
                <p>直線束では、<InlineMath math="A_\alpha" /> は、通常の1次形式（<InlineMath math="1\times1" /> 行列）で、<InlineMath math="A_\alpha\wedge A_\alpha = 0" /> なので、<InlineMath math="F_\alpha = dA_\alpha" /> である。変換則は <InlineMath math="A_\beta = A_\alpha + g_{\alpha\beta}^{-1}dg_{\alpha\beta}" /> で、<InlineMath math="F_\beta = F_\alpha" /> なので、曲率は <InlineMath math="M" /> 上の2次形式として定まる。ホップ束に付随する直線束 <InlineMath math="\gamma" /> では、Example 7.3-4 の <InlineMath math="F = d\bar w\wedge dw/(1+|w|^2)^2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、曲率から、不変な量を取り出します。</p>

            <ContentBox type="definition" title="Definition 8.2-2 (不変多項式とチャーン＝ウェイユ形式)">
                <p><InlineMath math="\mathfrak{gl}(r,\mathbb{C})" /> 上の <InlineMath math="k" /> 次多項式 <InlineMath math="P" /> が、次を満たすとき、<b>不変多項式</b>という。</p>
                <BlockMath math="P(gXg^{-1}) = P(X) \quad (g \in GL(r,\mathbb{C}))" />
                <p><InlineMath math="P" /> の偏極（対称な <InlineMath math="k" /> 重線形形式）を用いて、<InlineMath math="P(F_\alpha) = P(F_\alpha,\ldots,F_\alpha)" /> を、<InlineMath math="2k" /> 次形式として定める。<InlineMath math="F_\beta = g^{-1}F_\alpha g" /> と <InlineMath math="P" /> の不変性により、<InlineMath math="P(F_\alpha)" /> は標構によらず、<InlineMath math="M" /> 上の大域的な <InlineMath math="2k" /> 次形式 <InlineMath math="P(\nabla)" /> を定める。これを、<b>チャーン＝ウェイユ形式</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-2 (トレースと行列式)">
                <p><InlineMath math="P(X) = \mathrm{tr}(X^j)" /> は不変多項式で、<InlineMath math="P(\nabla) = \mathrm{tr}(F^j)" /> である。<InlineMath math="P(X) = \det(I + X)" /> の各次数の成分も、不変多項式である（<InlineMath math="\det(I + g^{-1}Xg) = \det(g^{-1}(I+X)g)" />）。<InlineMath math="r = 1" /> では <InlineMath math="P(X) = X" /> で、<InlineMath math="P(\nabla) = F" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">不変多項式は、トレースの多項式として、書き表せます。</p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (不変多項式の構造)">
                <p><InlineMath math="\mathfrak{gl}(r,\mathbb{C})" /> 上の任意の不変多項式 <InlineMath math="P" /> は、<InlineMath math="\mathrm{tr}(X),\mathrm{tr}(X^2),\ldots,\mathrm{tr}(X^r)" /> の多項式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対角行列 <InlineMath math="D = \mathrm{diag}(\lambda_1,\ldots,\lambda_r)" /> に制限すると、置換行列による共役で、<InlineMath math="P(D)" /> は <InlineMath math="\lambda_i" /> の対称多項式である。対称多項式の基本定理により、<InlineMath math="P(D) = Q(\sigma_1,\ldots,\sigma_r)" />（<InlineMath math="\sigma_j" /> は基本対称式）となる。<InlineMath math="\sigma_j" /> は、<InlineMath math="p_i = \sum\lambda^i = \mathrm{tr}(D^i)" /> の多項式として書ける（ニュートンの公式）。<InlineMath math="P" /> と、トレースの多項式 <InlineMath math="\tilde Q(X)" /> は、すべての対角化可能な行列で一致する。対角化可能な行列は、<InlineMath math="\mathfrak{gl}(r,\mathbb{C})" /> で稠密（固有値が相異なる行列が稠密）なので、一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チャーン＝ウェイユ形式の閉性</h2>
            <p className="leading-relaxed">曲率は、局所的にビアンキ恒等式 <InlineMath math="dF = F\wedge A - A\wedge F" /> を満たします（Proposition 7.3-2 (3)）。これを使って、チャーン＝ウェイユ形式が閉形式であることを示します。</p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (チャーン＝ウェイユ形式は閉形式)">
                <p>任意の不変多項式 <InlineMath math="P" /> に対し、<InlineMath math="P(\nabla)" /> は、閉形式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 8.2-1 により、<InlineMath math="P" /> は <InlineMath math="\mathrm{tr}(X^j)" /> の多項式で、閉形式の積は閉形式なので、<InlineMath math="\mathrm{tr}(F^j)" /> が閉形式であることを示せばよい。局所的に、<InlineMath math="F" /> は偶数次なので、トレースの中で、<InlineMath math="F" /> の移動に符号は現れない。したがって、次が成り立つ。</p>
                <BlockMath math="d\,\mathrm{tr}(F^j) = j\,\mathrm{tr}(dF\,F^{j-1})" />
                <p>ビアンキ恒等式 <InlineMath math="dF = FA - AF" /> を代入して、次を得る。</p>
                <BlockMath math="\begin{aligned} d\,\mathrm{tr}(F^j) &= j\,\mathrm{tr}(FAF^{j-1}) - j\,\mathrm{tr}(AF^{j}) \\ &= j\,\mathrm{tr}(AF^{j}) - j\,\mathrm{tr}(AF^{j}) = 0 \end{aligned}" />
                <p>（<InlineMath math="\mathrm{tr}(F\cdot AF^{j-1}) = \mathrm{tr}(AF^{j-1}\cdot F)" /> を用いた。）</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">接続の選び方を変えたときの変化を調べます。2つの接続の差は、テンソルになります。</p>

            <ContentBox type="proposition" title="Proposition 8.2-2 (接続の空間)">
                <p>(1) ベクトル束には、接続が存在する。</p>
                <p>(2) 2つの接続 <InlineMath math="\nabla_0,\nabla_1" /> に対し、<InlineMath math="\alpha_\alpha = A^1_\alpha - A^0_\alpha" /> は、<InlineMath math="\alpha_\beta = g_{\alpha\beta}^{-1}\alpha_\alpha g_{\alpha\beta}" /> を満たす。つまり、<InlineMath math="\alpha \in \Omega^1(M;\mathrm{End}\,E)" /> を定める。</p>
                <p>(3) <InlineMath math="\nabla_0" /> と <InlineMath math="\alpha" /> に対し、<InlineMath math="A^t_\alpha = A^0_\alpha + t\alpha_\alpha" /> は、各 <InlineMath math="t" /> で接続を定める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 7.3-1 を、フレーム束に適用する。</p>
                <p>(2) 2つの接続のゲージ変換則の差をとると、<InlineMath math="g^{-1}dg" /> の項が打ち消し合う。</p>
                <p>(3) <InlineMath math="A^t_\beta = g^{-1}A^0_\alpha g + g^{-1}dg + t\,g^{-1}\alpha_\alpha g = g^{-1}A^t_\alpha g + g^{-1}dg" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">いよいよ、コホモロジー類が接続によらないことを示します。</p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (接続によらないこと)">
                <p>任意の不変多項式 <InlineMath math="P" /> と、2つの接続 <InlineMath math="\nabla_0,\nabla_1" /> に対し、次が成り立つ。</p>
                <BlockMath math="[P(\nabla_1)] = [P(\nabla_0)] \in H^{2k}_{\mathrm{dR}}(M;\mathbb{C})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.2-1 の証明と同様に、<InlineMath math="\mathrm{tr}(F^j)" /> について示せば十分である（閉形式の積の差は、<InlineMath math="ab - a'b' = (a-a')b + a'(b-b')" /> で、差が完全形式なら完全形式である）。<InlineMath math="A_t = A_0 + t\alpha" /> とし、<InlineMath math="F_t = dA_t + A_t\wedge A_t" /> を <InlineMath math="t" /> で微分すると、次を得る。</p>
                <BlockMath math="\dot F_t = d\alpha + A_t\wedge\alpha + \alpha\wedge A_t" />
                <p>よって <InlineMath math="\dfrac{d}{dt}\mathrm{tr}(F_t^j) = j\,\mathrm{tr}(\dot F_tF_t^{j-1})" /> である。一方、<InlineMath math="\alpha" /> は1次形式、<InlineMath math="F" /> は偶数次なので、次が成り立つ。</p>
                <BlockMath math="d\,\mathrm{tr}(\alpha F^{j-1}) = \mathrm{tr}(d\alpha\,F^{j-1}) - \mathrm{tr}(\alpha\,d(F^{j-1}))" />
                <p>ビアンキ恒等式から <InlineMath math="d(F^{j-1}) = F^{j-1}A - AF^{j-1}" />（和が望遠鏡状に打ち消し合う）で、奇数次形式どうしのトレースの交換には符号 <InlineMath math="-1" /> がつくので、<InlineMath math="\mathrm{tr}(\alpha F^{j-1}A) = -\mathrm{tr}(A\alpha F^{j-1})" /> である。したがって、次を得る。</p>
                <BlockMath math="\begin{aligned} d\,\mathrm{tr}(\alpha F^{j-1}) &= \mathrm{tr}\big((d\alpha + A\alpha + \alpha A)F^{j-1}\big) \\ &= \mathrm{tr}(\dot F F^{j-1}) \end{aligned}" />
                <p><InlineMath math="\mathrm{tr}(\alpha F_t^{j-1})" /> は、標構によらず定まる <InlineMath math="M" /> 上の大域的な形式で、<InlineMath math="t" /> で積分して、次を得る。</p>
                <BlockMath math="\mathrm{tr}(F_1^j) - \mathrm{tr}(F_0^j) = d\Big(j\int_0^1\mathrm{tr}(\alpha F_t^{j-1})\,dt\Big)" />
                <p>右辺は完全形式なので、コホモロジー類は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">コホモロジー類は、写像による引き戻しとも、整合します。接続 <InlineMath math="\nabla" /> の、<InlineMath math="f : N \to M" /> による引き戻し <InlineMath math="f^*\nabla" /> を、<InlineMath math="f^*E" /> の標構 <InlineMath math="f^*e_\alpha" /> に対する <InlineMath math="f^*A_\alpha" /> の族として定義します。</p>

            <ContentBox type="corollary" title="Corollary 8.2-1 (チャーン＝ウェイユ類は特性類)">
                <p>不変多項式 <InlineMath math="P" /> に対し、<InlineMath math="c_P(E) = [P(\nabla)]" /> は、接続の選び方によらず定まり、Definition 8.1-1 の意味の特性類である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>独立性は Theorem 8.2-2 である。<InlineMath math="f^*F_\alpha = d(f^*A_\alpha) + f^*A_\alpha\wedge f^*A_\alpha" /> なので、引き戻し接続の曲率は <InlineMath math="f^*F_\alpha" /> で、<InlineMath math="P(f^*\nabla) = f^*P(\nabla)" /> である。よって <InlineMath math="c_P(f^*E) = f^*c_P(E)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、ホップ束の直線束の類を見ます。</p>

            <ContentBox type="example" title="Example 8.2-3 (ホップ束の直線束の類)">
                <p>直線束 <InlineMath math="\gamma" /> で、<InlineMath math="P(X) = X" /> とすると、<InlineMath math="c_P(\gamma) = [F]" /> で、Example 7.3-4 から、<InlineMath math="\displaystyle\int_{S^2}F = 2\pi i" /> である（<InlineMath math="S^2" /> から1点を除いた <InlineMath math="\mathbb{C}" /> 上の積分と等しい）。<InlineMath math="[F] \ne 0" /> なので、Proposition 8.1-1 (3) により、<InlineMath math="\gamma" /> は自明でない。</p>
            </ContentBox>
            <p className="leading-relaxed">補足を述べます。</p>

            <ContentBox type="remark" title="接続の自由度と位相的な量">
                <p>曲率形式 <InlineMath math="F" /> そのものは、接続の取り方で変わる、幾何的な量です。しかし、不変多項式で作った閉形式のコホモロジー類は、接続によらず、束だけで決まります。Theorem 8.2-2 の証明に現れた形式 <InlineMath math="\displaystyle j\int_0^1\mathrm{tr}(\alpha F_t^{j-1})\,dt" /> は、<b>チャーン＝サイモンズ形式</b>の原型で、局所的な量と大域的な量の差を表します。ここでは、この形式の名前のみ挙げ、これ以上は扱いません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>不変多項式は、トレースの多項式で、曲率に代入して、<InlineMath math="M" /> 上の大域的な形式を得る（Definition 8.2-2、Proposition 8.2-1）。</li>
                    <li>チャーン＝ウェイユ形式は、ビアンキ恒等式から閉形式で、接続を変えても、完全形式しか変わらない（Theorem 8.2-1、Theorem 8.2-2）。</li>
                    <li>したがって、そのコホモロジー類は、引き戻しと可換な特性類になる（Corollary 8.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
