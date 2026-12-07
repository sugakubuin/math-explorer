import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RieszSchauderTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">有限次元では、正方行列 <InlineMath math="I - A" /> について「解の一意性」と「解の存在」は同値です。無限次元の一般の作用素では成り立ちませんが、コンパクト作用素 <InlineMath math="T" /> による <InlineMath math="I - T" /> では成り立ちます。これがリース＝シャウダー理論です。以下、<InlineMath math="X" /> はバナッハ空間、<InlineMath math="T \in K(X)" />、<InlineMath math="S = I - T" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">核と値域</h2>
            <p className="leading-relaxed">最初に、核が有限次元で、値域が閉であることを示します。</p>

            <ContentBox type="theorem" title="Theorem 9.5-1 (核の有限次元性と値域の閉性)">
                <p><InlineMath math="\mathrm{Ker}\,S" /> は有限次元であり、<InlineMath math="\mathrm{Ran}\,S" /> は閉部分空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Ker}\,S" /> 上では <InlineMath math="T = I" /> なので、<InlineMath math="\mathrm{Ker}\,S" /> の恒等作用素はコンパクトであり、有限次元である（Theorem 1.4-2）。</p>
                <p>値域について、<InlineMath math="Sx_n \to y" /> とする。<InlineMath math="d_n = d(x_n, \mathrm{Ker}\,S)" /> とおき、<InlineMath math="\|x_n - z_n\| = d_n" /> となる <InlineMath math="z_n \in \mathrm{Ker}\,S" /> をとる（有限次元なので存在する）。<InlineMath math="w_n = x_n - z_n" /> は <InlineMath math="Sw_n = Sx_n" /> を満たす。<InlineMath math="(w_n)" /> が有界でないとすると、部分列で <InlineMath math="\|w_n\| \to \infty" /> となる。<InlineMath math="u_n = w_n/\|w_n\|" /> は <InlineMath math="Su_n \to 0" /> を満たし、<InlineMath math="Tu_n" /> の収束部分列から <InlineMath math="u_n = Su_n + Tu_n \to u" /> となる。<InlineMath math="Su = 0" /> だが <InlineMath math="d(u_n,\mathrm{Ker}\,S) = 1" /> なので矛盾する。よって <InlineMath math="(w_n)" /> は有界で、部分列で <InlineMath math="Tw_n" /> が収束し、<InlineMath math="w_n = Sw_n + Tw_n" /> はある <InlineMath math="w" /> に収束する。<InlineMath math="y = Sw" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、単射性から全射性が出ることを示します。鍵はリースの補題です。</p>

            <ContentBox type="theorem" title="Theorem 9.5-2 (単射と全射の同値性)">
                <p><InlineMath math="S" /> が単射ならば全射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> が単射で全射でないとする。<InlineMath math="X_n = S^n(X)" /> とおく。<InlineMath math="S^n = I - T_n" />（<InlineMath math="T_n" /> はコンパクト）なので、Theorem 9.5-1 より <InlineMath math="X_n" /> は閉である。<InlineMath math="S" /> は単射で <InlineMath math="X_1 \ne X" /> だから、<InlineMath math="X_0 \supsetneq X_1 \supsetneq X_2 \supsetneq \cdots" /> となる。リースの補題（Lemma 1.4-1）より、<InlineMath math="x_n \in X_n" />、<InlineMath math="\|x_n\| = 1" />、<InlineMath math="d(x_n, X_{n+1}) \ge 1/2" /> がとれる。<InlineMath math="m > n" /> に対し</p>
                <BlockMath math="Tx_n - Tx_m = x_n - (Sx_n + x_m - Sx_m)" />
                <p>で、括弧内は <InlineMath math="X_{n+1}" /> に属する。よって <InlineMath math="\|Tx_n - Tx_m\| \ge 1/2" /> となり、<InlineMath math="T" /> のコンパクト性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆も、双対作用素を使って示せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フレドホルムの交代定理</h2>
            <p className="leading-relaxed">双対作用素 <InlineMath math="S^\ast = I - T^\ast" /> も同じ形をしています。</p>

            <ContentBox type="theorem" title="Theorem 9.5-3 (フレドホルムの交代定理)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="S" /> が全射であることと単射であることは同値である。</p>
                <p>(2) <InlineMath math="Sx = y" /> が解をもつことは、すべての <InlineMath math="f \in \mathrm{Ker}\,S^\ast" /> で <InlineMath math="f(y) = 0" /> となることと同値である。</p>
                <p>(3) 次の次元の等式が成り立つ。</p>
                <BlockMath math="\dim \mathrm{Ker}\,S = \dim \mathrm{Ker}\,S^\ast" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) <InlineMath math="\mathrm{Ran}\,S" /> は閉なので、閉値域定理（Theorem 5.5-2）より <InlineMath math="\mathrm{Ran}\,S" /> は <InlineMath math="\mathrm{Ker}\,S^\ast" /> を零化する元の全体である。</p>
                <p>(1) <InlineMath math="S" /> が全射とする。(2) より <InlineMath math="\mathrm{Ker}\,S^\ast = \{0\}" />、すなわち <InlineMath math="S^\ast" /> は単射である。<InlineMath math="T^\ast" /> はコンパクト（Theorem 9.2-4）なので、Theorem 9.5-2 より <InlineMath math="S^\ast" /> は全射である。閉値域定理より <InlineMath math="\mathrm{Ran}\,S^\ast" /> は <InlineMath math="\mathrm{Ker}\,S" /> の零化域なので <InlineMath math="\mathrm{Ker}\,S = \{0\}" /> となる。逆向きは Theorem 9.5-2 である。</p>
                <p>(3) <InlineMath math="n = \dim\mathrm{Ker}\,S" />、<InlineMath math="m = \dim\mathrm{Ker}\,S^\ast" /> とする。(2) より <InlineMath math="\mathrm{Ran}\,S" /> の余次元は <InlineMath math="m" /> である。<InlineMath math="n < m" /> と仮定する。<InlineMath math="\mathrm{Ker}\,S" /> の閉補空間への射影を考え、有限階作用素 <InlineMath math="F" /> で、<InlineMath math="\mathrm{Ker}\,S" /> を <InlineMath math="\mathrm{Ran}\,S" /> の補空間の中へ単射に写し、補空間上では <InlineMath math="0" /> となるものを作る。<InlineMath math="S + F = I - (T - F)" /> は単射なので (1) より全射である。しかし値域は <InlineMath math="\mathrm{Ran}\,S" /> と高々 <InlineMath math="n" /> 次元の空間の和で、余次元 <InlineMath math="m > n" /> に反する。よって <InlineMath math="n \ge m" /> である。同じ議論を <InlineMath math="S^\ast" /> に適用すると <InlineMath math="m \ge \dim\mathrm{Ker}\,S^{\ast\ast} \ge n" /> となり、<InlineMath math="n = m" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">「交代」という名前は、次の二者択一に由来します。すべての <InlineMath math="y" /> に対して <InlineMath math="x - Tx = y" /> がただ1つの解をもつか、または斉次方程式 <InlineMath math="x - Tx = 0" /> が <InlineMath math="0" /> でない解をもつか、のどちらか一方が起こります。</p>

            <ContentBox type="example" title="Example 9.5-1 (退化核の積分方程式)">
                <p><InlineMath math="C[0,1]" /> で <InlineMath math="\displaystyle x(s) - \mu\int_0^1 st\,x(t)\,dt = y(s)" /> を考える。解は <InlineMath math="x = y + \mu cs" />（<InlineMath math="\displaystyle c = \int_0^1 tx" />）の形で、<InlineMath math="\displaystyle c(1 - \mu/3) = \int_0^1 ty" /> を得る。<InlineMath math="\mu \ne 3" /> なら解はただ1つである。<InlineMath math="\mu = 3" /> では斉次方程式が解 <InlineMath math="x = s" /> をもち、非斉次方程式が解ける条件は <InlineMath math="\displaystyle \int_0^1 ty = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト作用素のスペクトル</h2>
            <p className="leading-relaxed">交代定理から、<InlineMath math="0" /> でないスペクトルはすべて固有値であることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 9.5-4 (リース＝シャウダーの定理)">
                <p><InlineMath math="T \in K(X)" /> とし、<InlineMath math="\lambda \ne 0" /> とする。<InlineMath math="T - \lambda I" /> が可逆でなければ <InlineMath math="\lambda" /> は固有値で、固有空間は有限次元である。また固有値の集合は <InlineMath math="0" /> 以外に集積点をもたない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T - \lambda I = -\lambda(I - T/\lambda)" /> なので、前半は Theorem 9.5-3 (1)、有界逆定理（Theorem 4.5-1）と Theorem 9.5-1 による。後半を示す。異なる固有値 <InlineMath math="\lambda_n" />（<InlineMath math="|\lambda_n| \ge \varepsilon" />）と固有ベクトル <InlineMath math="v_n" /> があるとし、<InlineMath math="M_n = \mathrm{span}(v_1,\ldots,v_n)" /> とする。固有ベクトルは1次独立なので <InlineMath math="M_{n-1} \subsetneq M_n" /> であり、リースの補題より <InlineMath math="x_n \in M_n" />、<InlineMath math="\|x_n\| = 1" />、<InlineMath math="d(x_n, M_{n-1}) \ge 1/2" /> がとれる。<InlineMath math="(T - \lambda_n)x_n \in M_{n-1}" /> なので、<InlineMath math="m < n" /> で</p>
                <BlockMath math="\|Tx_n - Tx_m\| \ge \frac{|\lambda_n|}{2} \ge \frac{\varepsilon}{2}" />
                <p>となり、コンパクト性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">固有値をもたないコンパクト作用素に適用してみます。</p>

            <ContentBox type="example" title="Example 9.5-2 (ヴォルテラ作用素)">
                <p>ヴォルテラ作用素は固有値をもたないので、すべての <InlineMath math="\lambda \ne 0" /> で <InlineMath math="V - \lambda I" /> は可逆である。したがって <InlineMath math="x - \mu Vx = y" /> は、どんな <InlineMath math="\mu" /> と <InlineMath math="y" /> に対してもただ1つの解をもつ。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="フレドホルムの研究">
                <p>フレドホルムは1900年代初めに、積分方程式 <InlineMath math="x - Kx = y" /> を連立1次方程式の極限として調べ、この二者択一を発見しました。ヒルベルトの研究を経て、リースが1918年にコンパクト作用素の抽象論として整理し、シャウダーが双対作用素との関係を完成させました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="I - T" />（<InlineMath math="T" /> コンパクト）の核は有限次元で、値域は閉である（Theorem 9.5-1）。</li>
                    <li>単射と全射は同値で、可解条件は <InlineMath math="\mathrm{Ker}\,S^\ast" /> で与えられる（Theorem 9.5-3）。</li>
                    <li><InlineMath math="0" /> でないスペクトルは有限重複度の固有値で、<InlineMath math="0" /> にのみ集積する（Theorem 9.5-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
