import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function YamabeInvariantSphere() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、ヤマベ問題は、不等式 <InlineMath math="Y(M, [g]) < Y(S^n)" /> のもとで解けることを見ました。この節では、まず、ヤマベ定数が共形類だけで決まることを示し、その符号が、スカラー曲率が正、零、負の計量が共形類に含まれるかどうかを決めることを証明します。次に、すべての共形類で <InlineMath math="Y(M, [g]) \le Y(S^n)" /> が成り立つこと（オーバンの不等式）を、集中する泡を試験関数にして示し、球面が、ヤマベ定数の最大値をとる、特別な共形類であることを見ます。</p>

            <p className="leading-relaxed">さらに、ヤマベ定数の共形類についての上限として、滑らかな多様体の不変量であるヤマベ不変量を定義します。この不変量の符号は、<InlineMath math="M" /> が正のスカラー曲率の計量を許すかどうかという、位相的な問題に結びつきます。以下、<InlineMath math="(M, g)" /> は <InlineMath math="n \ge 3" /> 次元の閉じたリーマン多様体で、<InlineMath math="L_g = -a_n\Delta + s" />、<InlineMath math="Q_g" />、<InlineMath math="Y(M, [g])" /> は、前の節の記号です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共形不変性と符号</h2>

            <p className="leading-relaxed">ヤマベ汎関数は、共形変換で、関数の置き換え <InlineMath math="v \mapsto uv" /> に対応して不変です。これは、共形ラプラシアンの共変性（Proposition 5.1-1）の帰結です。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (ヤマベ定数の共形不変性)">
                <p><InlineMath math="\tilde g = u^{4/(n-2)}g" />（<InlineMath math="u > 0" /> は滑らか）のとき、<InlineMath math="v > 0" /> に対し、<InlineMath math="Q_{\tilde g}(v) = Q_g(uv)" /> である。したがって、<InlineMath math="Y(M, [\tilde g]) = Y(M, [g])" /> で、ヤマベ定数は共形類 <InlineMath math="[g]" /> だけで決まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{vol}_{\tilde g} = u^p\mathrm{vol}_g" /> で、Proposition 5.1-1 から、<InlineMath math="\displaystyle\int vL_{\tilde g}v\,\mathrm{vol}_{\tilde g} = \int vu^{-(n+2)/(n-2)}L_g(uv)u^p\,\mathrm{vol}_g = \int(uv)L_g(uv)\,\mathrm{vol}_g" /> である（<InlineMath math="p - \frac{n+2}{n-2} = 1" />）。分母は、<InlineMath math="\displaystyle\int|v|^p\mathrm{vol}_{\tilde g} = \int|uv|^p\mathrm{vol}_g" /> である。よって、<InlineMath math="Q_{\tilde g}(v) = Q_g(uv)" /> で、<InlineMath math="v \leftrightarrow uv" /> は、<InlineMath math="H^1 \setminus \{0\}" /> の全単射なので、下限も一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共形不変性を、球面と平坦な空間で数値的に確かめてみましょう。</p>

            <ContentBox type="example" title="Example 5.3-1 (球面と平坦な空間)">
                <p><InlineMath math="S^3 \setminus \{N\}" />（<InlineMath math="N" /> は北極）は、ステレオ射影で <InlineMath math="\mathbb{R}^3" /> と共形的で、<InlineMath math="g_{S^3} = u^4\delta" />（<InlineMath math="u = \sqrt{2}\,(1 + |x|^2)^{-1/2}" />、Example 5.1-3）である。Proposition 5.3-1 により、<InlineMath math="Q_{S^3}(1) = Q_\delta(u)" /> で、<InlineMath math="u = \sqrt2\,u_1" />（Example 5.2-4 の <InlineMath math="u_\lambda" /> で <InlineMath math="\lambda = 1" />）なので、ソボレフ比が <InlineMath math="Q_\delta(u_1) = 8 \times 5.478 = 43.823" /> に等しく、<InlineMath math="Q_{S^3}(1) = 43.823" /> に一致する（Example 5.2-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、ヤマベ定数の符号が、共形ラプラシアン <InlineMath math="L_g" /> の第 1 固有値の符号と一致することを示します。</p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (ヤマベ定数の符号)">
                <p><InlineMath math="L_g" /> の最小固有値を <InlineMath math="\mu_1(L_g)" /> とする。このとき、<InlineMath math="Y(M, [g])" /> の符号は、<InlineMath math="\mu_1(L_g)" /> の符号に等しい。すなわち、<InlineMath math="\mu_1 > 0" />、<InlineMath math="= 0" />、<InlineMath math="< 0" /> に応じて、<InlineMath math="Y > 0" />、<InlineMath math="= 0" />、<InlineMath math="< 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L_g" /> は自己共役で、最小固有値は <InlineMath math="\mu_1 = \min\dfrac{\int uL_gu}{\int u^2}" /> である。<InlineMath math="\mu_1 < 0" /> のとき、第 1 固有関数 <InlineMath math="\varphi_1" /> に対し、<InlineMath math="Q(\varphi_1) = \mu_1\dfrac{\|\varphi_1\|_2^2}{\|\varphi_1\|_p^2} < 0" /> で、<InlineMath math="Y < 0" /> である。<InlineMath math="\mu_1 \ge 0" /> のとき、すべての <InlineMath math="u" /> で <InlineMath math="\int uL_gu \ge 0" /> なので、<InlineMath math="Q \ge 0" /> で、<InlineMath math="Y \ge 0" /> である。<InlineMath math="\mu_1 = 0" /> のとき、<InlineMath math="Q(\varphi_1) = 0" /> なので、<InlineMath math="Y = 0" /> である。<InlineMath math="\mu_1 > 0" /> のとき、<InlineMath math="\theta \in (0, 1)" /> に対し、<InlineMath math="\int uL_gu \ge \theta\mu_1\|u\|_2^2 + (1 - \theta)\bigl(a_n\|\nabla u\|_2^2 - \|s\|_\infty\|u\|_2^2\bigr)" /> で、<InlineMath math="\theta" /> を <InlineMath math="1" /> に十分近くとると、<InlineMath math="\theta\mu_1 - (1-\theta)\|s\|_\infty > 0" /> となり、<InlineMath math="\int uL_gu \ge c\|u\|_{H^1}^2" />（<InlineMath math="c > 0" />）を得る。Corollary 2.1-1 により、<InlineMath math="\|u\|_p^2 \le A'\|u\|_{H^1}^2" /> なので、<InlineMath math="Q(u) \ge c/A' > 0" /> で、<InlineMath math="Y > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">符号に応じた、共形類の中のスカラー曲率の符号を決められます。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (スカラー曲率の符号を決める共形変換)">
                <p>共形類 <InlineMath math="[g]" /> には、スカラー曲率が、至る所で正、零、負のいずれか（<InlineMath math="\mu_1(L_g)" /> の符号と同じ）である計量が含まれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi_1" /> を、<InlineMath math="L_g" /> の第 1 固有関数（固有値 <InlineMath math="\mu_1" />）とする。<InlineMath math="|\varphi_1|" /> も、同じレイリー商を与えるので固有関数で、強最大値原理により <InlineMath math="|\varphi_1| > 0" /> である（符号が一定）。<InlineMath math="\varphi_1 > 0" /> としてよい。<InlineMath math="\tilde g = \varphi_1^{4/(n-2)}g" /> のスカラー曲率は、Corollary 5.1-1 から、<InlineMath math="\tilde s = \varphi_1^{-(n+2)/(n-2)}L_g\varphi_1 = \mu_1\varphi_1^{-4/(n-2)}" /> で、符号は <InlineMath math="\mu_1" /> と等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面、トーラス、双曲多様体で、符号を確かめましょう。</p>

            <ContentBox type="example" title="Example 5.3-2 (符号の例)">
                <p>単位球面 <InlineMath math="S^n" /> では、<InlineMath math="L = -a_n\Delta + n(n-1)" /> の固有値は <InlineMath math="a_nl(l+n-1) + n(n-1) > 0" />（Example 5.1-4）で、<InlineMath math="\mu_1 = n(n-1) > 0" /> なので、<InlineMath math="Y > 0" /> である。平坦なトーラスでは <InlineMath math="\mu_1 = 0" /> で、<InlineMath math="Y = 0" /> である（Example 5.2-3）。</p>
                <p>閉じた双曲 3 次元多様体（<InlineMath math="K = -1" />、<InlineMath math="s = -6" />、一定）では、<InlineMath math="L = -8\Delta - 6" /> で、<InlineMath math="\mu_1 = -6 < 0" /> なので、<InlineMath math="Y < 0" /> である。積多様体 <InlineMath math="S^1 \times S^2" />（<InlineMath math="S^1" /> は平坦、<InlineMath math="S^2" /> は単位球面）では、<InlineMath math="s = 2" /> で一定、<InlineMath math="\mu_1 = 2 > 0" /> で、<InlineMath math="Y > 0" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤマベ不変量</h2>

            <p className="leading-relaxed">ヤマベ定数は共形類で決まる量でした。多様体 <InlineMath math="M" /> の、すべての共形類にわたる上限を考えると、<InlineMath math="M" /> の滑らかな構造だけで決まる不変量が得られます。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (ヤマベ不変量)">
                <p>閉じた多様体 <InlineMath math="M" /> に対し、その上のすべての共形類 <InlineMath math="[g]" /> にわたる <InlineMath math="Y(M, [g])" /> の上限を、<b>ヤマベ不変量（Yamabe invariant）</b>といい、<InlineMath math="\sigma(M)" /> で表す。</p>
                <BlockMath math="\sigma(M) = \sup_{[g]}Y(M, [g])" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-3 (ヤマベ不変量の符号)">
                <p>Proposition 5.3-2 と Corollary 5.3-1 により、<InlineMath math="\sigma(M) > 0" /> であることは、<InlineMath math="M" /> が正のスカラー曲率の計量をもつことと同値である。たとえば、<InlineMath math="S^n" />、<InlineMath math="S^1 \times S^{n-1}" /> では <InlineMath math="\sigma > 0" /> である。一方、トーラス <InlineMath math="T^n" /> は、正のスカラー曲率の計量をもたない（シェーン＝ヤウ、グロモフ＝ローソン）ので、<InlineMath math="\sigma(T^n) \le 0" /> で、平坦な共形類があるので <InlineMath math="\sigma(T^n) = 0" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面のヤマベ定数</h2>

            <p className="leading-relaxed">すべての共形類で、ヤマベ定数は、球面のヤマベ定数以下です。証明では、小さな領域に集中する泡を、試験関数にします。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (オーバンの不等式)">
                <p>任意の閉じたリーマン多様体 <InlineMath math="(M, g)" />（<InlineMath math="\dim M = n \ge 3" />）に対し、次が成り立つ。</p>
                <BlockMath math="Y(M, [g]) \le Y(S^n)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="x_0 \in M" /> とし、<InlineMath math="x_0" /> のまわりの法座標で、<InlineMath math="g_{ij} = \delta_{ij} + O(|x|^2)" /> とする。カットオフ関数 <InlineMath math="\eta" />（<InlineMath math="|x| < \delta" /> で <InlineMath math="1" />、<InlineMath math="|x| > 2\delta" /> で <InlineMath math="0" />）と、ユークリッド空間の泡 <InlineMath math="b_\varepsilon(x) = \Bigl(\dfrac{\varepsilon}{\varepsilon^2 + |x|^2}\Bigr)^{(n-2)/2}" /> に対し、<InlineMath math="u_\varepsilon = \eta\,b_\varepsilon" /> を試験関数とする。</p>
                <p>ユークリッド空間では、泡 <InlineMath math="b_\varepsilon" /> は、鋭いソボレフ不等式の等号を成り立たせる（<InlineMath math="\varepsilon" /> によらず、<InlineMath math="a_n\int|\nabla b_\varepsilon|^2/\|b_\varepsilon\|_p^2 = a_nS_n = Y(S^n)" />、<InlineMath math="S_n" /> はソボレフ定数）。<InlineMath math="Q_g(u_\varepsilon)" /> と <InlineMath math="Y(S^n)" /> の差を、次の 3 つの誤差から評価する。(i) カットオフ: <InlineMath math="|x| > \delta" /> の部分の寄与は、<InlineMath math="O(\varepsilon^{n-2})" />。(ii) 計量の誤差: <InlineMath math="g_{ij} - \delta_{ij} = O(|x|^2)" /> により、<InlineMath math="O(\varepsilon^2)" />（<InlineMath math="n \ge 5" />）、<InlineMath math="O(\varepsilon^2|\log\varepsilon|)" />（<InlineMath math="n = 4" />）、<InlineMath math="O(\varepsilon)" />（<InlineMath math="n = 3" />）。(iii) スカラー曲率の項 <InlineMath math="\int su_\varepsilon^2" />: 同じ大きさ。いずれも、<InlineMath math="\varepsilon \to 0" /> で <InlineMath math="0" /> になる。したがって、<InlineMath math="\displaystyle \limsup_{\varepsilon \to 0}Q_g(u_\varepsilon) \le Y(S^n)" /> で、<InlineMath math="Y(M, [g]) \le Y(S^n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">泡の試験関数のエネルギーを、n = 3 で数値的に確かめてみましょう。</p>

            <ContentBox type="example" title="Example 5.3-4 (泡の試験関数のエネルギー)">
                <p><InlineMath math="n = 3" />（<InlineMath math="p = 6" />）で、ユークリッド空間の泡 <InlineMath math="b_\varepsilon = \sqrt\varepsilon/(\varepsilon^2 + |x|^2)^{1/2}" /> では、<InlineMath math="a_3\int|\nabla b_\varepsilon|^2 = 8 \cdot \dfrac{3\pi^2}{4} = 6\pi^2" />、<InlineMath math="\|b_\varepsilon\|_6^2 = (\pi^2/4)^{1/3}" /> で、比は <InlineMath math="\dfrac{6\pi^2}{(\pi^2/4)^{1/3}} = 43.823" />（Example 5.2-4）で、<InlineMath math="\varepsilon" /> によらない。これは、<InlineMath math="Y(S^3) = 43.823" /> と等しい。したがって、<InlineMath math="M" /> の小さな領域に泡を置くと、<InlineMath math="Q_g" /> の値は、<InlineMath math="43.823" /> に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">球面のヤマベ定数は、定数関数が与え、球面の共形類では、この値が実現されます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (球面のヤマベ定数)">
                <p>単位球面 <InlineMath math="S^n" /> について、<InlineMath math="Y(S^n) = n(n-1)\,\mathrm{vol}(S^n)^{2/n}" /> で、最小値は、定数関数 <InlineMath math="u \equiv 1" />（およびその共形変換）で実現される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。ステレオ射影により、<InlineMath math="S^n \setminus \{N\}" /> は <InlineMath math="\mathbb{R}^n" /> と共形的なので、Proposition 5.3-1 により、<InlineMath math="\displaystyle Y(S^n) = \inf_w\dfrac{a_n\int|\nabla w|^2}{\|w\|_p^2}" />（<InlineMath math="w \in C_c^\infty(\mathbb{R}^n)" />）で、これは <InlineMath math="a_nS_n" /> である（<InlineMath math="S_n" /> は、<InlineMath math="\mathbb{R}^n" /> のソボレフ不等式の最良定数）。鋭いソボレフ不等式（オーバン、タレンティ、1976）により、最小値は、泡 <InlineMath math="b_\varepsilon" /> とその平行移動、拡大で実現される。球面に戻すと、<InlineMath math="b_1" /> は <InlineMath math="u \equiv 1" />（の定数倍）に対応する（Example 5.3-1）ので、<InlineMath math="Y(S^n) = Q_{S^n}(1) = n(n-1)\mathrm{vol}(S^n)^{2/n}" />（Example 5.2-2）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面のヤマベ定数の値を、いくつかの次元で書き出して、ほかの共形類と比べてみましょう。</p>

            <ContentBox type="example" title="Example 5.3-5 (球面のヤマベ定数の値)">
                <p>Example 5.2-2 の値から、<InlineMath math="Y(S^3) = 43.823" />、<InlineMath math="Y(S^4) = 61.562" />、<InlineMath math="Y(S^5) = 78.997" /> である。ほかの共形類との比較として、<InlineMath math="S^1 \times S^{n-1}" /> の積計量（長さ <InlineMath math="2\pi T" /> の円周）では、<InlineMath math="Q(1) = s\cdot\mathrm{vol}^{2/n}" />（<InlineMath math="s = (n-1)(n-2)" />）で、たとえば <InlineMath math="n = 3" />、<InlineMath math="T = 1" /> のとき、<InlineMath math="\mathrm{vol} = 2\pi \cdot 4\pi = 8\pi^2 = 78.96" />、<InlineMath math="Q(1) = 2 \cdot 78.96^{2/3} = 36.81 < 43.823" /> で、定理 5.3-1 に整合する（<InlineMath math="Q(1)" /> は上界の 1 つ）。</p>
            </ContentBox>

            <p className="leading-relaxed">等号が成り立つのは、球面の共形類に限る、という結果があります。</p>

            <ContentBox type="remark" title="球面の特別な役割と正質量定理への橋渡し">
                <p><InlineMath math="Y(M, [g]) = Y(S^n)" /> となるのは、<InlineMath math="(M, [g])" /> が球面の標準的な共形類に共形同値である場合に限ります（オーバン、シェーン）。したがって、球面以外の共形類では、<InlineMath math="Y(M, [g]) < Y(S^n)" /> が成り立ち、Theorem 5.2-2 により、ヤマベ問題は解けます。ただし、この厳密な不等式を示すことが、本質的に難しい部分です。</p>
                <p><InlineMath math="n \ge 6" /> で、局所的に共形平坦でない場合には、オーバンは、試験関数の計算で、ワイル・テンソルの寄与から <InlineMath math="Y(M, [g]) < Y(S^n)" /> を示しました。<InlineMath math="n = 3, 4, 5" /> と、局所共形平坦な場合には、グリーン関数の展開の、定数項（質量）の符号が必要になります。この符号を決めるのが、次の節の正質量定理です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ヤマベ定数の共形不変性と符号、オーバンの不等式、球面でのヤマベ定数の値を見ました。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヤマベ定数 <InlineMath math="Y(M, [g]) = \inf Q_g" /> は、共形類だけで決まる。符号は、共形ラプラシアンの最小固有値 <InlineMath math="\mu_1(L_g)" /> の符号と等しく、共形類に、スカラー曲率が正、零、負の計量が含まれるかどうかを決める。</li>
                    <li>ヤマベ不変量 <InlineMath math="\displaystyle \sigma(M) = \sup_{[g]}Y(M, [g])" /> は、正のスカラー曲率の計量が存在するかどうかを検出する。</li>
                    <li>オーバンの不等式: すべての共形類で、<InlineMath math="Y(M, [g]) \le Y(S^n)" /> である。</li>
                    <li><InlineMath math="Y(S^n) = n(n-1)\mathrm{vol}(S^n)^{2/n}" />（<InlineMath math="n = 3" /> で <InlineMath math="43.823" />）で、定数関数（と共形変換）が最小点である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
