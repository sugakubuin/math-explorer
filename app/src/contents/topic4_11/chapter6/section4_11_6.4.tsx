import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertSeventeenthProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">どの実数の値でも非負である多項式は、平方の和で書けるでしょうか。平方の和が非負なのは明らかですが、逆は微妙な問題です。</p>

            <p className="leading-relaxed">ヒルベルトは 1900 年の第17問題として、有理関数の平方和でなら書けるかを問いました。この節では、アルティンによる肯定的な解決を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">問題と反例</h2>

            <p className="leading-relaxed">1 変数の場合、非負の多項式は多項式の 2 個の平方の和になります。2 変数以上では、多項式の平方和では足りません。具体的な反例があります。</p>

            <ContentBox type="example" title="Example 6.4-1 (モツキン多項式)">
                <p><InlineMath math="M = x^4 y^2 + x^2 y^4 - 3 x^2 y^2 + 1" /> は、相加相乗平均の不等式により非負である。<InlineMath math="\displaystyle M = \sum g_i^2" /> とすると <InlineMath math="\deg g_i \leq 3" /> で、<InlineMath math="M(x, 0) = M(0, y) = 1" /> から <InlineMath math="g_i" /> は <InlineMath math="1, xy, x^2 y, x y^2" /> の一次結合になる。このとき右辺の <InlineMath math="x^2 y^2" /> の係数は <InlineMath math="xy" /> の係数の平方和で非負だが、左辺では <InlineMath math="-3" /> なので矛盾する。</p>
            </ContentBox>

            <p className="leading-relaxed">反例があるので、多項式の平方和という形には限界があります。それでも分母を許せば、平方和で書けます。証明には、順序体の理論から準備が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準同型定理とヒルベルトの第17問題</h2>

            <p className="leading-relaxed">鍵となるのは、形式的実体の元の間の関係式は、基礎体の値でも実現できるという定理です。零点定理の実数版ともいえます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (アルティン・ラングの準同型定理)">
                <p><InlineMath math="R" /> を実閉体、<InlineMath math="A" /> を <InlineMath math="R" /> 上有限生成な整域で、商体 <InlineMath math="K" /> が形式的実体であるものとする。このとき、<InlineMath math="R" /> 代数の準同型 <InlineMath math="A \to R" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \mathrm{trdeg}_R K" /> とする。<InlineMath math="d = 0" /> なら <InlineMath math="K" /> は <InlineMath math="R" /> 上代数的で形式的実体なので <InlineMath math="K = R" /> である。</p>
                <p className="mt-2">次に <InlineMath math="d = 1" /> とする。<InlineMath math="t \in A" /> を超越元とし、<InlineMath math="K = R(t, y)" /> となる原始元 <InlineMath math="y" /> をとる。<InlineMath math="A" /> の生成元と <InlineMath math="y" /> の最小多項式 <InlineMath math="f(Y)" /> の係数の分母をまとめた <InlineMath math="q \in R[t]" /> により、<InlineMath math="A \subset R[t, 1/q, y]" /> としてよい。</p>
                <p className="mt-2"><InlineMath math="K" /> の順序 <InlineMath math="P" /> をとる。<InlineMath math="y" /> は実閉包の中の <InlineMath math="f" /> の根なので、<InlineMath math="R(t)" /> 上の <InlineMath math="f" /> のスツルム列の最高次の係数の符号から計算した根の個数は <InlineMath math="1" /> 以上である。係数に現れる有限個の有理関数は、<InlineMath math="R" /> 上で 1 次式と常に正の 2 次式の積に分かれる。<InlineMath math="P" /> で <InlineMath math="t" /> より小さい零点 <InlineMath math="a" /> と大きい零点の間に <InlineMath math="c \in R" /> をとれば、これらの有理関数の <InlineMath math="c" /> での符号は <InlineMath math="P" /> での符号と一致する。そのような <InlineMath math="c" /> は無限にあるので、<InlineMath math="q(c) \neq 0" /> で分母も消えないようにできる。このとき <InlineMath math="f(c, Y)" /> のスツルム列は <InlineMath math="f" /> のものの特殊化で、根の個数も同じである。よって <InlineMath math="f(c, e) = 0" /> となる <InlineMath math="e \in R" /> があり、<InlineMath math="t \mapsto c" />、<InlineMath math="y \mapsto e" /> が求める準同型を与える。</p>
                <p className="mt-2">最後に <InlineMath math="d \geq 2" /> とする。<InlineMath math="\mathrm{trdeg}" /> が <InlineMath math="d - 1" /> の中間体 <InlineMath math="k" /> をとり、<InlineMath math="K" /> のある順序に関する実閉包 <InlineMath math="S" /> の中で、<InlineMath math="k" /> の代数閉包 <InlineMath math="\tilde{k}" /> を考える。<InlineMath math="\tilde{k}" /> は実閉体で、<InlineMath math="\tilde{k}[A] \subset S" /> の商体は形式的実体で <InlineMath math="\tilde{k}" /> 上の超越次数は <InlineMath math="1" /> 以下である。よって上の場合から準同型 <InlineMath math="\psi : \tilde{k}[A] \to \tilde{k}" /> がある。<InlineMath math="\psi(A)" /> の商体は形式的実体で超越次数が <InlineMath math="d - 1" /> 以下なので、帰納法の仮定により準同型 <InlineMath math="\psi(A) \to R" /> があり、合成すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">背理法の筋道はこうです。平方和でなければ、その元が負になる順序があります。準同型定理により、実際の点で値が負になり、非負という仮定に反します。符号の条件は、平方根を添加することで準同型の存在に置き換えられます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (ヒルベルトの第17問題)">
                <p><InlineMath math="R" /> を実閉体とし、<InlineMath math="f \in R[x_1, \ldots, x_n]" /> がすべての <InlineMath math="a \in R^n" /> で <InlineMath math="f(a) \geq 0" /> を満たすとする。このとき、<InlineMath math="f" /> は <InlineMath math="R(x_1, \ldots, x_n)" /> の元の平方の有限和である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が平方和でないとする。<InlineMath math="F = R(x_1, \ldots, x_n)" /> は形式的実体なので、Corollary 6.1-1 により <InlineMath math="f < 0" /> となる順序がある。<InlineMath math="z^2 = -f" /> とすると、この順序は <InlineMath math="F(z)" /> に延長できる（Theorem 6.1-2）。</p>
                <p className="mt-2"><InlineMath math="A = R[x_1, \ldots, x_n, z, 1/z]" /> は有限生成整域で、商体 <InlineMath math="F(z)" /> は形式的実体である。Theorem 6.4-1 により準同型 <InlineMath math="\varphi : A \to R" /> がある。<InlineMath math="a_i = \varphi(x_i)" />、<InlineMath math="b = \varphi(z)" /> とおくと、<InlineMath math="z" /> は可逆なので <InlineMath math="b \neq 0" /> で、<InlineMath math="f(a) = -b^2 < 0" /> となる。これは仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は存在を保証します。多項式の平方和にならなかったモツキン多項式も、分母を使えば平方和になります。</p>

            <ContentBox type="example" title="Example 6.4-2 (分母を使った平方和)">
                <p><InlineMath math="s = x^2 + y^2 + 1" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} s M = {} & (x^2 y - y)^2 + (x y^2 - x)^2 \\ & + (x^2 y^2 - 1)^2 + \frac{1}{4} (x y^3 - x^3 y)^2 \\ & + \frac{3}{4} (x^3 y + x y^3 - 2 x y)^2 \end{aligned}" />
                <p className="mt-2"><InlineMath math="s" /> も平方和なので、<InlineMath math="M = s \cdot (s M) / s^2" /> と書けば、<InlineMath math="M" /> は有理関数の平方和になる。</p>
            </ContentBox>

            <p className="leading-relaxed">平方の個数についても、変数の個数だけで決まる上限があることが知られています。</p>

            <ContentBox type="remark" title="プフィスターの定理">
                <p>実閉体上の <InlineMath math="n" /> 変数の非負有理関数は、<InlineMath math="2^n" /> 個の平方の和で書けることをプフィスターが示しました。この証明には二次形式の理論を使います。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、順序体と実閉体の理論を展開し、第17問題を解きました。次の章では、超越拡大の応用に戻ります。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非負の多項式は、多項式の平方和とは限らない。</li>
                    <li>商体が形式的実体である有限生成整域には、実閉体への準同型がある。</li>
                    <li>非負の多項式は、有理関数の平方和である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
