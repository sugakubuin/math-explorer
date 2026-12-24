import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH44 } from '../figures/Figures';

export default function BoundednessOfCalderonZygmundOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この節では、カルデロン＝ジグムント作用素の <InlineMath math="L^p" /> 有界性を証明します。仮定は、作用素が <InlineMath math="L^2" /> で有界であることと、積分核がヘルマンダー条件を満たすことだけです。証明の鍵は、Theorem 4.1-3 のカルデロン＝ジグムント分解です。<InlineMath math="L^1" /> の関数を、有界な部分と、小さな立方体の上の平均 0 の部分に分け、前者は <InlineMath math="L^2" /> の有界性で、後者はヘルマンダー条件で評価します。こうして、弱 <InlineMath math="(1, 1)" /> 型評価を得ます。最後に、マルチンキェヴィッチの補間定理（Theorem 1.4-1）と双対性で、<InlineMath math="1 < p < \infty" /> の <InlineMath math="L^p" /> 有界性が従います。</p>

            <p className="leading-relaxed">この結果は、ヒルベルト変換とリース変換を、まとめて扱います。<InlineMath math="L^2" /> 有界性は、フーリエ乗数から（§4.2、§4.3）得られているので、新しく必要なのは、<InlineMath math="L^1" /> 側の評価です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱 <InlineMath math="(1, 1)" /> 型有界性</h2>

            <ContentBox type="definition" title="Definition 4.4-1 (カルデロン＝ジグムント作用素)">
                <p><InlineMath math="K" /> を、Definition 4.3-1 の条件（定数 <InlineMath math="A" />、<InlineMath math="B" />）を満たす核とする。線形作用素 <InlineMath math="T" /> が、<InlineMath math="K" /> に付随する<b>カルデロン＝ジグムント作用素</b>であるとは、次の 2 条件を満たすことをいう。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="T" /> は <InlineMath math="L^2(\mathbb{R}^n)" /> 上の有界作用素で、<InlineMath math="\|Tf\|_2 \le C_0\|f\|_2" /> である。</li>
                    <li>コンパクトな台をもつ <InlineMath math="f \in L^2" /> と、<InlineMath math="x \notin \operatorname{supp}f" /> に対し、<InlineMath math="Tf(x) = \displaystyle \int K(x - y)f(y)\, dy" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (ヒルベルト変換とリース変換)">
                <p>ヒルベルト変換 <InlineMath math="H" /> は、核 <InlineMath math="K(x) = \dfrac{1}{\pi x}" />（Example 4.3-1）に付随し、<InlineMath math="C_0 = 1" />（Corollary 4.2-1）である。リース変換 <InlineMath math="R_j" /> は、核 <InlineMath math="c_nx_j/|x|^{n+1}" />（Example 4.3-2）に付随し、<InlineMath math="C_0 = 1" />（Corollary 4.3-1）である。どちらも、<InlineMath math="f" /> の台の外では、積分が通常の意味で収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">ヒルベルト変換とリース変換は、どちらも <InlineMath math="L^2" /> で有界で、核が同じ種類の条件を満たします。この共通の構造を、カルデロン＝ジグムント作用素として一般化し、弱 <InlineMath math="(1, 1)" /> 型評価を示します。</p>

            <ContentBox type="theorem" title={<span>Theorem 4.4-1 (弱 <InlineMath math="(1, 1)" /> 型有界性)</span>}>
                <p><InlineMath math="T" /> をカルデロン＝ジグムント作用素とする。ある定数 <InlineMath math="C_1 = C_1(n, A, B, C_0)" /> が存在して、<InlineMath math="f \in L^1 \cap L^2" />、<InlineMath math="\alpha > 0" /> のとき、次が成り立つ。</p>
                <BlockMath math="\bigl|\{x : |Tf(x)| > \alpha\}\bigr| \le \frac{C_1}{\alpha}\|f\|_1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.1-3 により、<InlineMath math="f = g + b" />、<InlineMath math="\displaystyle b = \sum_jb_j" /> と分解する。<InlineMath math="Q_j" /> の中心を <InlineMath math="y_j" />、辺の長さを <InlineMath math="\ell_j" /> とし、<InlineMath math="B_j^* = B(y_j, \sqrt{n}\,\ell_j)" />、<InlineMath math="\displaystyle \Omega^* = \bigcup_jB_j^*" /> とおく。<InlineMath math="|\Omega^*| \le C_n\sum|Q_j| \le C_n\|f\|_1/\alpha" /> である。</p>
                <p className="mt-2"><b>良い部分</b>：<InlineMath math="\|g\|_\infty \le 2^n\alpha" />、<InlineMath math="\|g\|_1 \le \|f\|_1" /> なので、<InlineMath math="\|g\|_2^2 \le 2^n\alpha\|f\|_1" /> である。<InlineMath math="L^2" /> 有界性とチェビシェフの不等式から、次を得る。</p>
                <BlockMath math="|\{|Tg| > \alpha/2\}| \le \frac{4}{\alpha^2}\|Tg\|_2^2 \le \frac{4C_0^2\,2^n}{\alpha}\|f\|_1" />
                <p className="mt-2"><b>悪い部分</b>：<InlineMath math="b_j" /> の台は <InlineMath math="Q_j \subset B_j^*" /> で、<InlineMath math="x \notin B_j^*" /> のとき、<InlineMath math="\displaystyle \int b_j = 0" /> を使うと、次が成り立つ。</p>
                <BlockMath math="Tb_j(x) = \int_{Q_j}\bigl(K(x - y) - K(x - y_j)\bigr)b_j(y)\, dy" />
                <p className="mt-2"><InlineMath math="y \in Q_j" /> なら <InlineMath math="|y - y_j| \le \sqrt{n}\ell_j/2" /> で、<InlineMath math="|x - y_j| > \sqrt{n}\ell_j" /> なら <InlineMath math="|x - y_j| > 2|y - y_j|" /> である。変数 <InlineMath math="z = x - y_j" /> とおき、ヘルマンダー条件を使うと、次を得る。</p>
                <BlockMath math="\begin{aligned} &\int_{\mathbb{R}^n \setminus B_j^*}|Tb_j|\, dx \\ &\le \int_{Q_j}|b_j(y)|\, I(y)\, dy \le B\|b_j\|_1 \end{aligned}" />
                <p className="mt-2">ここで <InlineMath math="\displaystyle I(y) = \displaystyle \int_{|z| > 2|y - y_j|}|K(z - (y - y_j)) - K(z)|\, dz \le B" /> である。</p>
                <p className="mt-2"><InlineMath math="\displaystyle \|b_j\|_1 \le 2\displaystyle \int_{Q_j}|f|" /> から、<InlineMath math="\displaystyle \int_{\mathbb{R}^n \setminus \Omega^*}|Tb| \le 2B\|f\|_1" /> で、チェビシェフの不等式により <InlineMath math="|\{x \notin \Omega^* : |Tb| > \alpha/2\}| \le 4B\|f\|_1/\alpha" /> である。<InlineMath math="b \in L^2" /> なので <InlineMath math="\displaystyle Tb = \sum_jTb_j" /> は <InlineMath math="L^2" /> の意味で成り立つ。3 つの評価を合わせると、定理を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.4-1 の評価を、指示関数 <InlineMath math="\mathbf{1}_{[0, 1]}" /> のヒルベルト変換の分布関数で確かめます。</p>

            <ContentBox type="example" title="Example 4.4-2 (ヒルベルト変換の分布関数)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1]}" />（<InlineMath math="\|f\|_1 = 1" />）に対し、<InlineMath math="Hf = \pi^{-1}\log|x/(x - 1)|" /> である。<InlineMath math="|Hf| > t" /> は、<InlineMath math="u = \pi t" /> として、<InlineMath math="|x - 1| < e^{-u}|x|" /> または <InlineMath math="|x| < e^{-u}|x - 1|" /> と同値である。各々は、長さ <InlineMath math="\dfrac{2e^{-u}}{1 - e^{-2u}} = \dfrac{1}{\sinh u}" /> の区間で、次を得る。</p>
                <BlockMath math="|\{|Hf| > t\}| = \frac{2}{\sinh(\pi t)}" />
                <p><InlineMath math="t\cdot\dfrac{2}{\sinh(\pi t)}" /> は、<InlineMath math="t \to 0" /> で <InlineMath math="\dfrac{2}{\pi}" /> に近づき、<InlineMath math="t > 0" /> で <InlineMath math="\dfrac{2}{\pi}" /> 以下なので、弱 <InlineMath math="(1, 1)" /> のノルムは <InlineMath math="2/\pi \approx 0.637" /> である。<InlineMath math="\|f\|_1 = 1" /> との比は <InlineMath math="1" /> 未満である。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<><InlineMath math="f = \mathbf{1}_{[0, 1]}" /> のヒルベルト変換の分布関数 <InlineMath math="\lambda(t) = 2/\sinh(\pi t)" />。<InlineMath math="t \to 0" /> で <InlineMath math="2/(\pi t)" /> のように発散し、<InlineMath math="t\lambda(t) \le 2/\pi" /> である（弱 <InlineMath math="(1, 1)" /> 型）。</>}>
                <FigH44 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^p" /> 有界性</h2>

            <ContentBox type="theorem" title={<span>Theorem 4.4-2 (カルデロン＝ジグムント作用素の <InlineMath math="L^p" /> 有界性)</span>}>
                <p><InlineMath math="T" /> をカルデロン＝ジグムント作用素とする。<InlineMath math="1 < p < \infty" /> に対し、<InlineMath math="\|Tf\|_p \le C_p\|f\|_p" />（<InlineMath math="f \in L^p \cap L^2" />）が成り立つ。したがって、<InlineMath math="T" /> は、<InlineMath math="L^p" /> 上の有界作用素に拡張される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b><InlineMath math="1 < p < 2" /></b>：<InlineMath math="T" /> は劣線形（線形）で、弱 <InlineMath math="(1, 1)" /> 型（Theorem 4.4-1）かつ強 <InlineMath math="(2, 2)" /> 型である。Theorem 1.4-1 の <InlineMath math="p_0 = 1" />、<InlineMath math="p_1 = 2" /> により、<InlineMath math="1 < p < 2" /> で強 <InlineMath math="(p, p)" /> 型である。</p>
                <p className="mt-2"><b><InlineMath math="2 < p < \infty" /></b>：<InlineMath math="T" /> の随伴 <InlineMath math="T^*" /> は、<InlineMath math="L^2" /> で有界で、核 <InlineMath math="K^*(x) = \overline{K(-x)}" /> に付随する。<InlineMath math="|K^*(x - y) - K^*(x)| = |K(y - x) - K(-x)|" /> で、変数 <InlineMath math="u = -x" /> に変えると、<InlineMath math="K" /> のヘルマンダー条件（<InlineMath math="y" /> の符号の違いのみ）と同じ評価になる。したがって、<InlineMath math="T^*" /> も、カルデロン＝ジグムント作用素で、<InlineMath math="p' < 2" /> のとき <InlineMath math="\|T^*f\|_{p'} \le C_{p'}\|f\|_{p'}" /> である。双対性により、<InlineMath math="\|Tf\|_p \le C_{p'}\|f\|_p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.4-2 の応用として、リース変換が <InlineMath math="L^p" /> で有界であることを確かめます。</p>

            <ContentBox type="example" title={<span>Example 4.4-3 (リース変換の <InlineMath math="L^p" /> 有界性)</span>}>
                <p>リース変換 <InlineMath math="R_j" /> は、Theorem 4.4-2 により、すべての <InlineMath math="1 < p < \infty" /> で <InlineMath math="\|R_jf\|_p \le C_{n, p}\|f\|_p" /> である。ベクトル値の評価として、<InlineMath math="\displaystyle \Bigl\|\bigl(\sum_j|R_jf|^2\bigr)^{1/2}\Bigr\|_p \le C_{n, p}'\|f\|_p" /> も成り立つ（ベクトル値の拡張、§4.6 参照）。<InlineMath math="n = 1" /> で <InlineMath math="p = 2" /> では <InlineMath math="C = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">リース変換の <InlineMath math="L^p" /> 有界性から、勾配のノルムが <InlineMath math="(-\Delta)^{1/2}f" /> のノルムと同値になります。これが次の系です。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (ソボレフ空間での同値)">
                <p><InlineMath math="1 < p < \infty" />、<InlineMath math="f \in \mathcal{S}(\mathbb{R}^n)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|\nabla f\|_p \simeq \bigl\|(-\Delta)^{1/2}f\bigr\|_p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial_jf = -R_j(-\Delta)^{1/2}f" /> で、乗数は、<InlineMath math="i\xi_j = -(-i\xi_j/|\xi|)|\xi|" /> である。したがって、<InlineMath math="\|\partial_jf\|_p \le C\|(-\Delta)^{1/2}f\|_p" /> である。逆に、<InlineMath math="\displaystyle (-\Delta)^{1/2}f = \sum_jR_j\partial_jf" />（乗数 <InlineMath math="\displaystyle |\xi| = \sum_j(-i\xi_j/|\xi|)(i\xi_j)" />）から、<InlineMath math="\displaystyle \|(-\Delta)^{1/2}f\|_p \le C\sum_j\|\partial_jf\|_p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Corollary 4.4-1 の同値を、<InlineMath math="n = 1" />、<InlineMath math="p = 2" /> のガウス関数で、両辺を計算して確かめます。</p>

            <ContentBox type="example" title="Example 4.4-4 (ガウス関数での確認)">
                <p><InlineMath math="n = 1" />、<InlineMath math="p = 2" />、<InlineMath math="f = e^{-x^2/2}" /> とする。<InlineMath math="\|f'\|_2^2 = \displaystyle \int x^2e^{-x^2}dx = \dfrac{\sqrt{\pi}}{2}" /> で、<InlineMath math="\|(-\Delta)^{1/2}f\|_2^2 = \dfrac{1}{2\pi}\displaystyle \int|\xi|^2\cdot 2\pi e^{-\xi^2}d\xi = \dfrac{\sqrt{\pi}}{2}" /> である。プランシュレルの等式から、<InlineMath math="p = 2" /> では等号が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、カルデロン＝ジグムントの理論が、どこまで広がるかを述べます。</p>

            <ContentBox type="remark" title="特異積分論の広がり">
                <p>カルデロン＝ジグムントの理論は、核が <InlineMath math="\Omega(x/|x|)|x|^{-n}" />（<InlineMath math="\Omega" /> は球面上で平均 0）の形の斉次な特異積分や、非畳み込み型の核 <InlineMath math="K(x, y)" /> をもつ作用素へ拡張されます。非畳み込み型では、<InlineMath math="L^2" /> 有界性が自明でなく、ダヴィッド＝ジュルネの <InlineMath math="T(1)" /> 定理が、その判定条件を与えます。カルデロンの交換子やコーシー積分の有界性は、この理論の成果です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、特異積分作用素の <InlineMath math="L^p" /> 有界性を、弱型評価と補間の方法で示しました。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>カルデロン＝ジグムント作用素は、<InlineMath math="L^2" /> 有界で、核がヘルマンダー条件を満たす作用素である（Definition 4.4-1）。</li>
                    <li>カルデロン＝ジグムント分解により、弱 <InlineMath math="(1, 1)" /> 型有界性が従う（Theorem 4.4-1）。</li>
                    <li>補間と双対性により、<InlineMath math="1 < p < \infty" /> で <InlineMath math="L^p" /> 有界である（Theorem 4.4-2）。</li>
                    <li>リース変換は、<InlineMath math="L^p" /> 有界で、<InlineMath math="\|\nabla f\|_p \simeq \|(-\Delta)^{1/2}f\|_p" /> が成り立つ（Corollary 4.4-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
