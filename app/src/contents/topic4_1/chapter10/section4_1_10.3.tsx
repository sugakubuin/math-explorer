import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SpectralMeasureFunctionalCalculus() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">行列を対角化すると、固有値に関数を適用して <InlineMath math="f(A)" /> が定義できました。無限次元の自己共役作用素でも、多項式の近似を通じて連続関数 <InlineMath math="f(A)" /> が定義できます。そこから、固有値の重みにあたるスペクトル測度が現れます。以下、<InlineMath math="H" /> は複素ヒルベルト空間、<InlineMath math="A \in B(H)" /> は自己共役とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続関数計算</h2>
            <p className="leading-relaxed">多項式 <InlineMath math="p" /> に対する <InlineMath math="p(A)" /> は代数的に定まります。そのノルムはスペクトル上の最大値になります。</p>

            <ContentBox type="lemma" title="Lemma 10.3-1 (多項式のノルム)">
                <p>複素係数の多項式 <InlineMath math="p" /> に対し、次が成り立つ。</p>
                <BlockMath math="\|p(A)\| = \max_{\lambda \in \sigma(A)} |p(\lambda)|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p(A)^\ast = \overline{p}(A)" /> は <InlineMath math="p(A)" /> と可換なので、<InlineMath math="p(A)" /> は正規である。Corollary 10.2-1 より <InlineMath math="\|p(A)\| = r(p(A))" /> である。<InlineMath math="p" /> が定数でなければ Lemma 10.2-1 より <InlineMath math="\sigma(p(A)) = p(\sigma(A))" /> で、定数の場合は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\sigma(A)" /> 上で多項式は一様ノルムについて稠密なので、連続に拡張できます。</p>

            <ContentBox type="theorem" title="Theorem 10.3-1 (連続関数計算)">
                <p>次を満たす写像 <InlineMath math="C(\sigma(A)) \to B(H)" />、<InlineMath math="f \mapsto f(A)" /> がただ1つ存在する。多項式には通常の <InlineMath math="p(A)" /> を対応させ、</p>
                <BlockMath math="\begin{aligned} \|f(A)\| &= \max_{\sigma(A)}|f|, \\ (fg)(A) &= f(A)g(A), \\ f(A)^\ast &= \overline{f}(A) \end{aligned}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ワイエルシュトラスの近似定理（2-3 実解析 の Theorem 8.4-1）より、<InlineMath math="\sigma(A)" /> を含む区間上で、したがって <InlineMath math="\sigma(A)" /> 上で、多項式は連続関数を一様近似できる（<InlineMath math="\sigma(A)" /> 上の連続関数は区間の連続関数に拡張でき、複素の場合は実部と虚部に分ける）。Lemma 10.3-1 より <InlineMath math="p \mapsto p(A)" /> は等長なので、Theorem 2.3-2 により一意に連続拡張される。積と随伴の等式は多項式で成り立ち、極限で保たれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">関数計算を使うと、作用素の平方根が作れます。</p>

            <ContentBox type="example" title="Example 10.3-1 (平方根)">
                <p><InlineMath math="A \ge 0" /> ならば <InlineMath math="\sigma(A) \subset [0,\infty)" /> なので <InlineMath math="B = \sqrt{A}" /> が定義でき、<InlineMath math="B \ge 0" />、<InlineMath math="B^2 = A" /> である。<InlineMath math="B = g(A)^\ast g(A)" />（<InlineMath math="g = t^{1/4}" />）と書けるので正である。</p>
            </ContentBox>
            <p className="leading-relaxed">この例で使ったように、非負の関数には正の作用素が対応します。<InlineMath math="f \ge 0" /> ならば <InlineMath math="g = \sqrt{f}" /> として <InlineMath math="\langle f(A)x,x\rangle = \|g(A)x\|^2 \ge 0" /> だからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトル測度</h2>
            <p className="leading-relaxed"><InlineMath math="x" /> を固定すると、<InlineMath math="f \mapsto \langle f(A)x,x\rangle" /> は連続関数上の正の線形汎関数です。正の汎関数は測度による積分で表せます。</p>

            <ContentBox type="theorem" title="Theorem 10.3-2 (スペクトル測度)">
                <p>各 <InlineMath math="x \in H" /> に対し、<InlineMath math="\sigma(A)" /> 上の有限なボレル測度 <InlineMath math="\mu_x" /> で</p>
                <BlockMath math="\langle f(A)x, x\rangle = \int_{\sigma(A)} f\,d\mu_x" />
                <p>がすべての <InlineMath math="f \in C(\sigma(A))" /> で成り立つものがただ1つ存在し、</p>
                <BlockMath math="\mu_x(\sigma(A)) = \|x\|^2" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi(f) = \langle f(A)x, x\rangle" /> は <InlineMath math="C(\sigma(A))" /> 上の線形汎関数で、上で見たとおり <InlineMath math="f \ge 0" /> ならば <InlineMath math="\varphi(f) \ge 0" /> である。<InlineMath math="\sigma(A)" /> は <InlineMath math="\mathbb{R}" /> のコンパクト集合なので、Theorem 5.2-4 より、条件を満たす有限なボレル測度 <InlineMath math="\mu_x" /> がただ1つ存在する。<InlineMath math="f = 1" /> とすれば <InlineMath math="\mu_x(\sigma(A)) = \|x\|^2" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\mu_x" /> を、<InlineMath math="x" /> に関する<b>スペクトル測度</b>といいます。固有ベクトルの場合が基本です。</p>

            <ContentBox type="example" title="Example 10.3-2 (固有ベクトルと掛け算作用素)">
                <p><InlineMath math="Ax = \lambda x" /> ならば <InlineMath math="f(A)x = f(\lambda)x" /> なので <InlineMath math="\mu_x = \|x\|^2\delta_\lambda" /> である。<InlineMath math="L^2(0,1)" /> の <InlineMath math="(Af)(t) = tf(t)" /> では <InlineMath math="\mu_x" /> は密度 <InlineMath math="|x(t)|^2" /> をもつ測度である。</p>
            </ContentBox>

            <p className="leading-relaxed">連続関数で成り立つ等式を有界ボレル関数に広げるために、次の補題を準備します。</p>

            <ContentBox type="lemma" title="Lemma 10.3-2 (連続関数からボレル関数への拡張)">
                <p><InlineMath math="K" /> を <InlineMath math="\mathbb{R}^n" /> のコンパクト集合とする。</p>
                <p>(1) <InlineMath math="K" /> 上の有界関数の線形空間 <InlineMath math="\mathcal{F}" /> が <InlineMath math="C(K)" /> を含み、一様有界な各点収束で閉じるならば、<InlineMath math="\mathcal{F}" /> はすべての有界ボレル関数を含む。</p>
                <p>(2) <InlineMath math="K" /> 上の有限な複素ボレル測度は、すべての連続関数の積分の値で決まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="1_B \in \mathcal{F}" /> となるボレル集合 <InlineMath math="B" /> の全体は <InlineMath math="\lambda" /> 系である。開集合 <InlineMath math="U \ne K" /> の指示関数は連続関数 <InlineMath math="\min(1, m\,d(t, K \setminus U))" /> の各点極限なので、この全体は開集合をすべて含む。開集合の全体は <InlineMath math="\pi" /> 系だから、<InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理（3-3 測度論 の Theorem 1.1-1）によりすべてのボレル集合を含む。有界ボレル関数は単関数の一様極限なので、<InlineMath math="\mathcal{F}" /> に属する。</p>
                <p>(2) 2つの測度による積分が一致する有界ボレル関数の全体は、有界収束定理により (1) の条件を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界ボレル関数への拡張</h2>
            <p className="leading-relaxed">測度を使うと、不連続な関数にも <InlineMath math="f(A)" /> が定義できます。偏極して</p>
            <BlockMath math="\mu_{x,y} = \frac14\sum_{k=0}^3 i^k \mu_{x + i^ky}" />
            <p className="leading-relaxed">とおくと、連続な <InlineMath math="f" /> では <InlineMath math="\langle f(A)x,y\rangle = \int f\,d\mu_{x,y}" /> です。</p>

            <ContentBox type="theorem" title="Theorem 10.3-3 (有界ボレル関数計算)">
                <p><InlineMath math="\sigma(A)" /> 上の有界ボレル関数 <InlineMath math="f" /> に対し、</p>
                <BlockMath math="\langle f(A)x,y\rangle = \int f\,d\mu_{x,y}" />
                <p>を満たす <InlineMath math="f(A) \in B(H)" /> がただ1つ定まり、<InlineMath math="f \mapsto f(A)" /> は積と随伴を保つ。さらに <InlineMath math="f_n" /> が一様有界で <InlineMath math="f_n \to f" />（各点）ならば、<InlineMath math="f_n(A) \to f(A)" /> は強収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有界ボレル関数 <InlineMath math="f" /> で「<InlineMath math="(x,y) \mapsto \int f\,d\mu_{x,y}" /> が準双線形」となるものの全体は、連続関数を含み、一様有界な各点収束で閉じる（有界収束定理）。よって Lemma 10.3-2 より、すべての有界ボレル関数を含む。<InlineMath math="|\int f\,d\mu_x| \le \sup|f|\,\|x\|^2" /> より形式は有界なので、リースの定理から <InlineMath math="f(A)" /> が定まる。</p>
                <p>積について、<InlineMath math="g" /> を連続関数に固定すると <InlineMath math="(fg)(A) = f(A)g(A)" /> は連続な <InlineMath math="f" /> で成り立ち、同じ閉包の議論で有界ボレルの <InlineMath math="f" /> に広がる。次に <InlineMath math="f" /> を固定して <InlineMath math="g" /> についてくり返す。随伴も同様である。強収束は</p>
                <BlockMath math="\|(f_n - f)(A)x\|^2 = \int |f_n - f|^2\,d\mu_x" />
                <p>と有界収束定理による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに重要なのは、指示関数を代入した場合です。</p>

            <ContentBox type="example" title="Example 10.3-3 (指示関数)">
                <p><InlineMath math="f = 1_B" />（<InlineMath math="B" /> はボレル集合）では <InlineMath math="f = f^2 = \overline{f}" /> なので、<InlineMath math="E(B) = 1_B(A)" /> は直交射影である。<InlineMath math="(Af)(t) = tf(t)" /> では <InlineMath math="E(B)" /> は <InlineMath math="1_B" /> の掛け算である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="測定の確率">
                <p>量子力学では、状態 <InlineMath math="x" />（<InlineMath math="\|x\| = 1" />）で観測量 <InlineMath math="A" /> を測定したとき、値がボレル集合 <InlineMath math="B" /> に入る確率が <InlineMath math="\mu_x(B) = \|E(B)x\|^2" /> です。<InlineMath math="\mu_x" /> は確率測度であり、期待値は <InlineMath math="\int \lambda\,d\mu_x = \langle Ax,x\rangle" /> になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§10.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続関数計算 <InlineMath math="f \mapsto f(A)" /> は、<InlineMath math="\sigma(A)" /> 上の一様ノルムについて等長である（Theorem 10.3-1）。</li>
                    <li><InlineMath math="\langle f(A)x,x\rangle = \int f\,d\mu_x" /> となるスペクトル測度がある（Theorem 10.3-2）。</li>
                    <li>関数計算は有界ボレル関数へ拡張でき、指示関数は直交射影を与える（Theorem 10.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
