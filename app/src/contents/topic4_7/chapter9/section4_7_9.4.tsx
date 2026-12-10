import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ApplicationsOfIndexTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">アティヤ＝シンガーの指数定理は、ガウス＝ボンネの定理、ヒルツェブルフの符号数定理、リーマン＝ロッホの定理を、すべて特別な場合として含みます。本節では、前節の定理（Theorem 9.3-2）に、3つの作用素を代入して、この3つの定理を導き、球面などで、値を確かめます。ただし、Theorem 9.3-2 の証明は概略なので、本節の導出も、その範囲での結論になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス＝ボンネ＝チャーンの定理</h2>
            <p className="leading-relaxed">ド・ラーム作用素に、指数定理を適用します。</p>

            <ContentBox type="corollary" title="Corollary 9.4-1 (ガウス＝ボンネ＝チャーンの定理)">
                <p>向き付けられた閉リーマン多様体 <InlineMath math="M^{2m}" /> に対し、次が成り立つ。</p>
                <BlockMath math="\int_Me(TM) = \chi(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.3-2 により、<InlineMath math="\displaystyle \mathrm{ind}(D) = \mathrm{ind}_{\mathrm{top}}(D) = \int_Me(TM)" /> で、Theorem 9.2-1 により、<InlineMath math="\mathrm{ind}(D) = \chi(M)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、S^2 と平坦トーラスを見ます。</p>

            <ContentBox type="example" title={<span>Example 9.4-1 (<InlineMath math="S^2" /> と平坦トーラス)</span>}>
                <p><InlineMath math="S^2" /> では、<InlineMath math="e = K\,dA/2\pi = dA/2\pi" /> で、<InlineMath math="\int e = 4\pi/2\pi = 2 = \chi(S^2)" /> である。平坦トーラス <InlineMath math="T^2 = \mathbb{R}^2/\mathbb{Z}^2" /> では、<InlineMath math="F = 0" /> なので <InlineMath math="e = 0" /> で、<InlineMath math="\chi(T^2) = 0" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルツェブルフの符号数定理</h2>
            <p className="leading-relaxed">4次元の閉多様体は、2次のコホモロジー上に、交叉形式をもちます。</p>

            <ContentBox type="definition" title="Definition 9.4-1 (符号数)">
                <p>向き付けられた閉4次元多様体 <InlineMath math="M" /> に対し、<InlineMath math="H^2_{\mathrm{dR}}(M)" /> 上の対称双線形形式 <InlineMath math="\displaystyle Q(a,b) = \int_Ma\wedge b" /> は、ポアンカレ双対性により非退化である。<InlineMath math="Q" /> の正の固有値の個数 <InlineMath math="b^+" /> と、負の固有値の個数 <InlineMath math="b^-" /> により、<InlineMath math="M" /> の<b>符号数（signature）</b>を <InlineMath math="\tau(M) = b^+ - b^-" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 9.4-2 (<InlineMath math="S^4" /> と <InlineMath math="S^2\times S^2" />)</span>}>
                <p><InlineMath math="S^4" /> では <InlineMath math="H^2 = 0" /> なので、<InlineMath math="\tau = 0" /> である。<InlineMath math="S^2\times S^2" /> では、<InlineMath math="H^2" /> は、各因子の面積形式のクラス <InlineMath math="a,b" /> で張られ、<InlineMath math="Q(a,a) = Q(b,b) = 0" />、<InlineMath math="Q(a,b) = 1" /> なので、行列 <InlineMath math="\begin{pmatrix}0&1\\1&0\end{pmatrix}" /> は、固有値 <InlineMath math="\pm1" /> をもち、<InlineMath math="\tau = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">符号数は、符号数作用素 <InlineMath math="D_{\mathrm{sig}}" /> の指数として、実現されます。<InlineMath math="D_{\mathrm{sig}}" /> は、ホッジ作用素 <InlineMath math="*" /> から作られる対合 <InlineMath math="\tau_*" /> による、<InlineMath math="\Omega^* = \Omega^+\oplus\Omega^-" />（<InlineMath math="\pm1" /> 固有空間）への分解に関する、<InlineMath math="d + d^* : \Omega^+ \to \Omega^-" /> です。</p>

            <ContentBox type="proposition" title="Proposition 9.4-1 (符号数作用素の指数)">
                <p>向き付けられた閉4次元リーマン多様体では、<InlineMath math="\mathrm{ind}(D_{\mathrm{sig}}) = \tau(M)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>Theorem 9.2-1 の証明と同様に、<InlineMath math="\ker D_{\mathrm{sig}}" /> は <InlineMath math="\mathcal{H}^*\cap\Omega^+" />、余核は <InlineMath math="\mathcal{H}^*\cap\Omega^-" /> である。<InlineMath math="\tau_*" /> は、調和形式の空間に作用し、<InlineMath math="\mathcal{H}^k" /> と <InlineMath math="\mathcal{H}^{4-k}" /> を入れ替える。<InlineMath math="k \ne 2" /> の部分では、<InlineMath math="\pm1" /> 固有空間の次元が等しく、指数への寄与が打ち消し合う。<InlineMath math="k = 2" /> の部分では、<InlineMath math="\mathcal{H}^2" /> 上で <InlineMath math="\tau_*" /> は <InlineMath math="*" /> に等しく、<InlineMath math="Q(\alpha,\alpha) = \pm\|\alpha\|^2" />（<InlineMath math="*\alpha = \pm\alpha" />）なので、<InlineMath math="\dim(\mathcal{H}^2\cap\Omega^+) - \dim(\mathcal{H}^2\cap\Omega^-) = b^+ - b^- = \tau" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">指数定理を適用すると、符号数が、ポントリャーギン類の積分で表されます。</p>

            <ContentBox type="theorem" title="Theorem 9.4-1 (ヒルツェブルフの符号数定理)">
                <p>向き付けられた閉4次元多様体 <InlineMath math="M" /> に対し、次が成り立つ。</p>
                <BlockMath math="\tau(M) = \frac13\int_Mp_1(TM)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.3-2 により <InlineMath math="\displaystyle \mathrm{ind}(D_{\mathrm{sig}}) = \int_ML(TM)" /> で、<InlineMath math="L(V) = 1 + \tfrac13p_1 + \cdots" /> の4次の部分は <InlineMath math="\tfrac13p_1" /> である。Proposition 9.4-1 により、左辺は <InlineMath math="\tau(M)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、複素射影平面を見ます。</p>

            <ContentBox type="example" title="Example 9.4-3 (複素射影平面)">
                <p><InlineMath math="H^2_{\mathrm{dR}}(\mathbb{C}P^2)" /> は1次元で、生成元 <InlineMath math="x" /> を、<InlineMath math="\int x\wedge x = 1" /> となるようにとれる（ポアンカレ双対性による）。したがって <InlineMath math="\tau(\mathbb{C}P^2) = 1" /> である。一方、オイラー完全系列 <InlineMath math="T\mathbb{C}P^2\oplus\mathbb{C} \cong \gamma^*\oplus\gamma^*\oplus\gamma^*" /> から、<InlineMath math="c(T\mathbb{C}P^2) = (1+x)^3" /> で、<InlineMath math="p_1 = c_1^2 - 2c_2 = 9x^2 - 6x^2 = 3x^2" /> なので、<InlineMath math="\tfrac13\int p_1 = 1" /> となり、定理と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン＝ロッホの定理</h2>
            <p className="leading-relaxed">コンパクトなリーマン面 <InlineMath math="\Sigma" /> には、向きと計量から定まる複素構造（90度回転 <InlineMath math="J" />）があり、<InlineMath math="T\Sigma" /> は複素直線束です。まず、その第1チャーン数を求めます。</p>

            <ContentBox type="lemma" title="Lemma 9.4-1 (接束の第1チャーン数)">
                <p>向き付けられた閉曲面 <InlineMath math="\Sigma" /> に対し、<InlineMath math="T\Sigma" /> を複素直線束とみなすと、次が成り立つ。ここで <InlineMath math="g" /> は種数である。</p>
                <BlockMath math="\int_\Sigma c_1(T\Sigma) = \chi(\Sigma) = 2 - 2g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>向きと両立する正規直交標構 <InlineMath math="(e_1,e_2)" /> に対し、<InlineMath math="u = e_1" /> は、複素直線束 <InlineMath math="T\Sigma" /> の単位長さの局所切断で、<InlineMath math="Ju = e_2" /> である。レビ＝チビタ接続は <InlineMath math="J" /> と可換なので、<InlineMath math="\nabla u = u\cdot(i\alpha)" /> と書ける。Proposition 7.3-3 の記号で、<InlineMath math="\nabla e_1 = e_2\alpha" /> なので、<InlineMath math="A^2{}_1 = \alpha" />、<InlineMath math="A^1{}_2 = -\alpha" /> で、<InlineMath math="F^1{}_2 = -d\alpha" /> である。複素の曲率は <InlineMath math="F_{\mathbb{C}} = d(i\alpha) = i\,d\alpha" /> で、<InlineMath math="c_1 = \frac{i}{2\pi}F_{\mathbb{C}} = -\frac{d\alpha}{2\pi}" /> である。これは <InlineMath math="e(\nabla) = F^1{}_2/2\pi" /> に等しい。Theorem 8.4-1 の <InlineMath math="m = 1" /> の場合（3-14 微分幾何I の Theorem 7.3-1）により、<InlineMath math="\int c_1(T\Sigma) = \chi(\Sigma) = 2 - 2g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">直線束 <InlineMath math="L" /> の次数を <InlineMath math="\displaystyle \deg L = \int_\Sigma c_1(L)" /> と書きます。ドルボー作用素 <InlineMath math="\bar\partial_L" /> の核は、<InlineMath math="L" /> の正則切断の空間 <InlineMath math="H^0(\Sigma,L)" /> で、余核の次元を <InlineMath math="h^{0,1}(L)" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 9.4-2 (リーマン＝ロッホの定理)">
                <p>種数 <InlineMath math="g" /> の閉リーマン面 <InlineMath math="\Sigma" /> 上の複素直線束 <InlineMath math="L" /> に対し、次が成り立つ。</p>
                <BlockMath math="\dim H^0(\Sigma,L) - h^{0,1}(L) = \deg L + 1 - g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺は <InlineMath math="\mathrm{ind}(\bar\partial_L)" /> である。Theorem 9.3-2 により、これは <InlineMath math="\displaystyle \int_\Sigma\mathrm{ch}(L)\mathrm{Td}(T\Sigma)" /> に等しい。<InlineMath math="\mathrm{ch}(L) = 1 + c_1(L)" />、<InlineMath math="\mathrm{Td}(T\Sigma) = 1 + \tfrac12c_1(T\Sigma)" /> の2次の部分を取り出して、Lemma 9.4-1 を使うと、次を得る。</p>
                <BlockMath math="\begin{aligned} \int_\Sigma\Big(c_1(L) + \tfrac12c_1(T\Sigma)\Big) &= \deg L + \tfrac12(2-2g) \\ &= \deg L + 1 - g \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、球面とトーラスを見ます。</p>

            <ContentBox type="example" title="Example 9.4-4 (球面とトーラス)">
                <p><InlineMath math="\Sigma = S^2" />（<InlineMath math="g = 0" />）、<InlineMath math="L = L_k" /> では、右辺は <InlineMath math="k + 1" /> で、Example 9.2-3 と一致する。トーラス（<InlineMath math="g = 1" />）では、右辺は <InlineMath math="\deg L" /> で、自明な直線束（<InlineMath math="\deg = 0" />）に対し、<InlineMath math="H^0 = \mathbb{C}" />（定数）なので、<InlineMath math="h^{0,1} = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">補足を述べます。</p>

            <ContentBox type="remark" title="3つの定理の統一と高次元への一般化">
                <p>ガウス＝ボンネ＝チャーンの定理、ヒルツェブルフの符号数定理、リーマン＝ロッホの定理は、それぞれ、ド・ラーム作用素、符号数作用素、ドルボー作用素に、指数定理を適用して得られます。高次元の複素多様体には、ヒルツェブルフ＝リーマン＝ロッホの定理（<InlineMath math="\displaystyle \chi(M,E) = \int_M\mathrm{ch}(E)\mathrm{Td}(TM)" />）が、スピン多様体のディラック作用素には、<InlineMath math="\hat A" /> 種数の積分による指数公式が成り立ちます。これらは、同じ指数定理の特別な場合で、リヒネロヴィッツの公式と合わせると、正のスカラー曲率をもつスピン多様体では、<InlineMath math="\hat A" /> 種数が <InlineMath math="0" /> になる、という幾何的な帰結が得られます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ド・ラーム作用素の指数定理は、ガウス＝ボンネ＝チャーンの定理 <InlineMath math="\int e = \chi" /> である（Corollary 9.4-1）。</li>
                    <li>符号数作用素の指数定理は、4次元で <InlineMath math="\tau = \tfrac13\int p_1" /> である（Theorem 9.4-1）。</li>
                    <li>ドルボー作用素の指数定理は、<InlineMath math="\dim H^0 - h^{0,1} = \deg L + 1 - g" /> である（Theorem 9.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
