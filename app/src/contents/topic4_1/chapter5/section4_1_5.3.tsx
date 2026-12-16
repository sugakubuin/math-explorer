import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_2 } from '../figures/Figures';

export default function WeakAndStrongConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">無限次元では、有界な点列が収束部分列をもつとは限りません（Theorem 1.4-2）。この欠陥を補うのが、収束の条件を弱めることです。すべての汎関数による測定値が収束すれば、収束したとみなします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱収束の定義</h2>
            <p className="leading-relaxed">測定装置である汎関数を通して、点列の極限を定義します。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (弱収束)">
                <p>ノルム空間 <InlineMath math="X" /> の点列 <InlineMath math="(x_n)" /> が <InlineMath math="x \in X" /> に<b>弱収束（weak convergence）</b>するとは、すべての <InlineMath math="f \in X^*" /> で</p>
                <BlockMath math="f(x_n) \to f(x)" />
                <p>となることをいい、<InlineMath math="x_n \rightharpoonup x" />（<InlineMath math="x_n \xrightarrow{w} x" /> とも書く）で表す。これに対し、ノルム収束を強収束という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (正規直交する点列)">
                <p><InlineMath math="1 < p < \infty" /> のとき、<InlineMath math="\ell^p" /> の標準単位ベクトル <InlineMath math="e_n" /> は <InlineMath math="0" /> に弱収束する。実際 <InlineMath math="f = f_a" />（<InlineMath math="a \in \ell^q" />）に対し <InlineMath math="f(e_n) = a_n \to 0" /> である。しかし <InlineMath math="\|e_n\| = 1" /> なので強収束しない。一方 <InlineMath math="\ell^1" /> では、<InlineMath math="a = (1,1,\ldots) \in \ell^\infty" /> に対し <InlineMath math="f_a(e_n) = 1" /> となるので、<InlineMath math="e_n" /> は <InlineMath math="0" /> に弱収束しない。</p>
            </ContentBox>
            <p className="leading-relaxed">弱極限は一意で、弱収束する列は有界です。有界性は一様有界性定理の恩恵です。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (弱収束列の性質)">
                <p><InlineMath math="x_n \rightharpoonup x" /> とする。</p>
                <p>(1) 弱極限はただ1つである。</p>
                <p>(2) <InlineMath math="\displaystyle \sup_n \|x_n\| < \infty" /> である。</p>
                <p>(3) ノルムは次の不等式を満たす。</p>
                <BlockMath math="\|x\| \le \liminf_{n\to\infty} \|x_n\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x_n \rightharpoonup y" /> でもあれば、すべての <InlineMath math="f" /> で <InlineMath math="f(x) = f(y)" /> となり、Corollary 4.2-1 (3) より <InlineMath math="x = y" /> である。</p>
                <p>(2) 各 <InlineMath math="f" /> で <InlineMath math="(f(x_n))" /> は収束するので有界である。Corollary 4.3-2 より <InlineMath math="\{x_n\}" /> は有界である。</p>
                <p>(3) <InlineMath math="x \ne 0" /> とし、<InlineMath math="\|f\| = 1" />、<InlineMath math="f(x) = \|x\|" /> の <InlineMath math="f" /> をとると（Corollary 4.2-1 (1)）、<InlineMath math="\displaystyle \|x\| = \lim f(x_n) \le \liminf \|x_n\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(3) の不等号は真になりえます。<InlineMath math="e_n \rightharpoonup 0" /> では左辺は <InlineMath math="0" />、右辺は <InlineMath math="1" /> です。有界性を仮定すれば、弱収束は一部の汎関数で確かめれば十分です。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (弱収束の判定)">
                <p>有界な点列 <InlineMath math="(x_n)" /> と <InlineMath math="x" /> について、<InlineMath math="X^*" /> の部分集合 <InlineMath math="D" /> の張る部分空間が <InlineMath math="X^*" /> で稠密であり、すべての <InlineMath math="f \in D" /> で <InlineMath math="f(x_n) \to f(x)" /> ならば、<InlineMath math="x_n \rightharpoonup x" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F_n = J(x_n - x) \in X^{\ast\ast}" /> は <InlineMath math="\sup\|F_n\| < \infty" /> を満たし、稠密な部分空間 <InlineMath math="\mathrm{span}\,D" /> の上で <InlineMath math="F_n \to 0" /> となる。Theorem 3.4-1（<InlineMath math="Y = \mathbb{K}" />）より、すべての <InlineMath math="f \in X^*" /> で <InlineMath math="F_n(f) \to 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この判定法は、振動する関数列に使うと便利です。</p>

            <ContentBox type="example" title="Example 5.3-2 (振動による弱収束)">
                <p><InlineMath math="L^2(0,2\pi)" /> で <InlineMath math="f_n(t) = \sin nt" /> とする。<InlineMath math="\|f_n\|_2 = \sqrt{\pi}" /> で有界である。区間の定義関数 <InlineMath math="1_{[c,d]}" /> に対し</p>
                <BlockMath math="\int_c^d \sin nt\,dt = \frac{\cos nc - \cos nd}{n} \to 0" />
                <p>であり、このような定義関数の1次結合は稠密なので、<InlineMath math="f_n \rightharpoonup 0" /> である。ノルムが一定なので強収束はしない。激しい振動は、平均をとると打ち消し合う。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<><InlineMath math="f_n(t)=\sin nt" /> の振動と弱収束。</>}>
                <Fig5_3_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱収束と強収束の関係</h2>
            <p className="leading-relaxed">有限次元では、座標ごとの収束がノルム収束になるので、2つの収束は一致します。無限次元でも、凸性があると弱収束から強収束する近似が作れます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (マズールの定理)">
                <p><InlineMath math="x_n \rightharpoonup x" /> ならば、<InlineMath math="x_n" /> の凸結合からなる点列で <InlineMath math="x" /> に強収束するものがある。とくに、閉凸集合 <InlineMath math="C" /> に属する点列の弱極限は <InlineMath math="C" /> に属する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{x_n, x_{n+1}, \ldots\}" /> の凸結合全体の閉包を <InlineMath math="C_n" /> とする。<InlineMath math="C_n" /> は閉凸集合である。<InlineMath math="x \notin C_n" /> と仮定すると、分離定理（Theorem 4.2-2 (2)、複素の場合は実部で考える）より <InlineMath math="f \in X^*" /> で</p>
                <BlockMath math="\mathrm{Re}\, f(x) < \inf_{y \in C_n} \mathrm{Re}\, f(y)" />
                <p>となるものがある。右辺は <InlineMath math="\displaystyle \inf_{k \ge n}\mathrm{Re}\,f(x_k)" /> 以下なので、<InlineMath math="\mathrm{Re}\,f(x_k)" /> は <InlineMath math="\mathrm{Re}\,f(x)" /> に収束できず矛盾する。よって <InlineMath math="x \in C_n" /> がすべての <InlineMath math="n" /> で成り立ち、<InlineMath math="\|y_n - x\| < 1/n" /> となる凸結合 <InlineMath math="y_n" /> がとれる。後半は、<InlineMath math="C" /> に属する点の凸結合が <InlineMath math="C" /> に属し、<InlineMath math="C" /> が閉であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">標準単位ベクトルで、この定理を確かめます。</p>

            <ContentBox type="example" title="Example 5.3-3 (算術平均)">
                <p><InlineMath math="\ell^2" /> の <InlineMath math="e_n \rightharpoonup 0" /> に対し、凸結合 <InlineMath math="y_N = (e_1 + \cdots + e_N)/N" /> は <InlineMath math="\|y_N\| = 1/\sqrt{N} \to 0" /> となる。もとの列は強収束しないが、平均をとると強収束する。</p>
            </ContentBox>
            <p className="leading-relaxed">作用素との関係も確認します。有界線形作用素は弱収束を保ちます。<InlineMath math="x_n \rightharpoonup x" /> と <InlineMath math="T \in B(X,Y)" /> に対し、<InlineMath math="g \in Y^*" /> は <InlineMath math="g \circ T \in X^*" /> なので <InlineMath math="g(Tx_n) \to g(Tx)" /> となるからです。</p>

            <ContentBox type="remark" title="シューアの性質">
                <p><InlineMath math="\ell^1" /> では、弱収束する点列は必ず強収束します。これをシューアの性質といいます。それでも <InlineMath math="\ell^1" /> の弱位相はノルム位相より真に弱いので、点列の収束だけでは位相を区別できないことがわかります。位相としての弱位相は次節で定義します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての汎関数で値が収束するとき、弱収束という（Definition 5.3-1）。</li>
                    <li>弱収束列は有界で、<InlineMath math="\displaystyle \|x\| \le \liminf\|x_n\|" /> が成り立つ（Theorem 5.3-1）。</li>
                    <li>有界列なら、稠密な汎関数の族で確かめれば十分である（Proposition 5.3-1）。</li>
                    <li>弱収束列の凸結合で、強収束する列が作れる（Theorem 5.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
