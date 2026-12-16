import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeakTopologyAndReflexivity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節の弱収束は点列の言葉でした。本節では対応する位相を定義し、無限次元で失われたコンパクト性が、弱い位相では回復することを示します。これは解の存在を示すための最も強力な道具の1つです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱位相と弱*位相</h2>
            <p className="leading-relaxed">弱位相は、すべての汎関数を連続にする最も弱い位相です。双対空間 <InlineMath math="X^*" /> には、もう1つ、<InlineMath math="X" /> の元による評価だけを連続にする位相があります。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (弱位相と弱*位相)">
                <p><InlineMath math="X" /> 上で、すべての <InlineMath math="f \in X^*" /> を連続にする最も弱い位相を<b>弱位相（weak topology）</b>といい、<InlineMath math="\sigma(X, X^*)" /> で表す。<InlineMath math="X^*" /> 上で、すべての <InlineMath math="x \in X" /> に対する写像 <InlineMath math="f \mapsto f(x)" /> を連続にする最も弱い位相を<b>弱*位相（weak-star topology）</b>といい、<InlineMath math="\sigma(X^*, X)" /> で表す。弱*位相で <InlineMath math="f_n \to f" /> とは、すべての <InlineMath math="x" /> で <InlineMath math="f_n(x) \to f(x)" /> となることである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (弱*収束)">
                <p><InlineMath math="X = c_0" />、<InlineMath math="X^* = \ell^1" /> とする。<InlineMath math="\ell^1" /> の標準単位ベクトル <InlineMath math="e_n" /> は、任意の <InlineMath math="x \in c_0" /> で <InlineMath math="e_n" /> の値が <InlineMath math="x_n \to 0" /> となるので <InlineMath math="0" /> に弱*収束する。しかし <InlineMath math="\ell^1" /> の弱位相（<InlineMath math="\ell^\infty" /> の元で測る）では <InlineMath math="0" /> に収束しない（Example 5.3-1）。</p>
            </ContentBox>
            <p className="leading-relaxed">弱*位相の基本近傍は、有限個の <InlineMath math="x_1, \ldots, x_n" /> と <InlineMath math="\varepsilon > 0" /> による</p>
            <BlockMath math="\{ g \mid |g(x_i) - f(x_i)| < \varepsilon \ (i \le n) \}" />
            <p className="leading-relaxed">という形の集合です。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (バナッハ＝アラオグルの定理)">
                <p>ノルム空間 <InlineMath math="X" /> の双対空間の閉単位球 <InlineMath math="B_{X^*}" /> は、弱*位相でコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="x \in X" /> に対し <InlineMath math="D_x = \{ \lambda \in \mathbb{K} \mid |\lambda| \le \|x\| \}" /> はコンパクトである。直積 <InlineMath math="\displaystyle P = \prod_{x \in X} D_x" /> はチコノフの定理（2-5 位相空間論 の Theorem 7.4-1）によりコンパクトである。<InlineMath math="f \in B_{X^*}" /> を <InlineMath math="(f(x))_{x} \in P" /> とみなすと、弱*位相は直積位相の相対位相に一致する。<InlineMath math="B_{X^*}" /> の像は、<InlineMath math="P" /> の点のうち</p>
                <BlockMath math="\omega(\alpha x + \beta y) = \alpha\,\omega(x) + \beta\,\omega(y)" />
                <p>をすべての <InlineMath math="x, y, \alpha, \beta" /> で満たすもの全体である。各条件は座標の連続性により閉条件なので、像は閉集合である。コンパクト空間の閉部分集合はコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">可分な空間では、点列の形で使えます。証明は対角線論法で直接できます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (点列版（ヘリーの定理）)">
                <p><InlineMath math="X" /> が可分ならば、<InlineMath math="X^*" /> の有界な点列は弱*収束する部分列をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|f_n\| \le M" />、<InlineMath math="\{x_1, x_2, \ldots\}" /> を稠密集合とする。<InlineMath math="(f_n(x_1))" /> は有界なので収束部分列がとれる。その部分列からさらに <InlineMath math="x_2" /> で収束する部分列をとる、という操作をくり返し、対角線の列 <InlineMath math="g_k" /> を作ると、<InlineMath math="(g_k(x_j))" /> はすべての <InlineMath math="j" /> で収束する。<InlineMath math="\|g_k\| \le M" /> なので、Theorem 3.4-1 より <InlineMath math="g_k" /> はある <InlineMath math="g \in X^*" /> に各点収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">反射的空間</h2>
            <p className="leading-relaxed"><InlineMath math="B_{X^*}" /> のコンパクト性を <InlineMath math="X" /> 自身に使うには、<InlineMath math="X" /> が何かの双対になっていると都合がよいです。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (反射的空間)">
                <p>標準埋め込み <InlineMath math="J : X \to X^{\ast\ast}" /> が全射であるとき、<InlineMath math="X" /> は<b>反射的（reflexive）</b>、または回帰的であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (反射的な空間とそうでない空間)">
                <p>有限次元空間は反射的である。<InlineMath math="1 < p < \infty" /> の <InlineMath math="\ell^p" /> は反射的である。一方 <InlineMath math="c_0" /> の第2双対は <InlineMath math="(\ell^1)^* = \ell^\infty" /> で、<InlineMath math="J" /> は包含 <InlineMath math="c_0 \subset \ell^\infty" /> なので、<InlineMath math="c_0" /> は反射的でない。</p>
            </ContentBox>
            <p className="leading-relaxed">反射的空間は完備です。<InlineMath math="X^{\ast\ast}" /> が完備で <InlineMath math="J" /> が等長同型だからです。</p>

            <ContentBox type="theorem" title="Theorem 5.4-3 (ルベーグ空間の反射性)">
                <p><InlineMath math="\mu" /> が <InlineMath math="\sigma" /> 有限で <InlineMath math="1 < p < \infty" /> ならば、<InlineMath math="L^p(\mu)" /> は反射的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q" /> を共役指数とし、<InlineMath math="U : L^q \to (L^p)^*" />、<InlineMath math="(Ug)(f) = \int fg" /> と <InlineMath math="V : L^p \to (L^q)^*" />、<InlineMath math="(Vf)(g) = \int fg" /> は、ともに等長同型である（3-3 測度論 の Theorem 7.5-1）。<InlineMath math="\Phi \in (L^p)^{\ast\ast}" /> に対し <InlineMath math="\Phi \circ U \in (L^q)^*" /> なので、<InlineMath math="\Phi \circ U = Vf" /> となる <InlineMath math="f \in L^p" /> がある。任意の <InlineMath math="\psi = Ug \in (L^p)^*" /> に対して</p>
                <BlockMath math="\Phi(\psi) = (Vf)(g) = \int fg\,d\mu = \psi(f)" />
                <p>なので <InlineMath math="\Phi = Jf" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">反射性は閉部分空間に受け継がれます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (閉部分空間の反射性)">
                <p>反射的空間 <InlineMath math="X" /> の閉部分空間 <InlineMath math="M" /> は反射的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi \in M^{\ast\ast}" /> に対し、<InlineMath math="\Psi(f) = \Phi(f|_M)" />（<InlineMath math="f \in X^*" />）は <InlineMath math="X^{\ast\ast}" /> の元である。<InlineMath math="X" /> の反射性より <InlineMath math="\Psi = Jx" /> となる <InlineMath math="x \in X" /> がある。<InlineMath math="f \in M^\perp" /> ならば <InlineMath math="f(x) = \Phi(0) = 0" /> なので、Proposition 5.1-1 より <InlineMath math="x \in M" /> である。任意の <InlineMath math="g \in M^*" /> を <InlineMath math="f \in X^*" /> に延長すると <InlineMath math="g(x) = f(x) = \Phi(g)" /> なので、<InlineMath math="\Phi" /> は <InlineMath math="x" /> の標準像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">点列の議論を可分な部分空間に移すために、次の補題を用意します。</p>

            <ContentBox type="lemma" title="Lemma 5.4-1 (双対の可分性)">
                <p>ノルム空間 <InlineMath math="X" /> の双対 <InlineMath math="X^*" /> が可分ならば、<InlineMath math="X" /> も可分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X \ne \{0\}" /> としてよい。<InlineMath math="X^*" /> の単位球面の稠密な点列 <InlineMath math="(f_n)" /> をとり、<InlineMath math="\|x_n\| = 1" />、<InlineMath math="|f_n(x_n)| \ge 1/2" /> となる <InlineMath math="x_n" /> を選ぶ。<InlineMath math="(x_n)" /> の張る部分空間の閉包を <InlineMath math="M" /> とする。<InlineMath math="M \ne X" /> ならば、Theorem 4.2-1 より <InlineMath math="\|f\| = 1" /> で <InlineMath math="M" /> 上 <InlineMath math="0" /> の <InlineMath math="f" /> がある。<InlineMath math="\|f - f_n\| < 1/4" /> となる <InlineMath math="n" /> に対して <InlineMath math="1/2 \le |f_n(x_n)| = |(f_n - f)(x_n)| < 1/4" /> となり矛盾する。よって <InlineMath math="M = X" /> であり、有理係数の1次結合が可算な稠密集合になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次の定理の証明では、部分空間に議論を移してから、この補題を使います。</p>
            <p className="leading-relaxed">部分空間の反射性を使うと、本章の目標の定理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-4 (反射的空間の弱点列コンパクト性)">
                <p>反射的バナッハ空間の有界な点列は、弱収束する部分列をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x_n)" /> を有界列とし、その張る部分空間の閉包を <InlineMath math="M" /> とする。<InlineMath math="M" /> は可分で反射的である（Proposition 5.4-1）。<InlineMath math="M^{\ast\ast} \cong M" /> は可分なので、<InlineMath math="M^*" /> も可分である（Lemma 5.4-1）。<InlineMath math="J x_n" /> は <InlineMath math="(M^*)^*" /> の有界列だから、Theorem 5.4-2 より部分列 <InlineMath math="Jx_{n_k}" /> はある <InlineMath math="\Phi \in M^{\ast\ast}" /> に弱*収束する。<InlineMath math="\Phi = Jx" />（<InlineMath math="x \in M" />）なので、すべての <InlineMath math="g \in M^*" /> で <InlineMath math="g(x_{n_k}) \to g(x)" /> となる。<InlineMath math="f \in X^*" /> には <InlineMath math="g = f|_M" /> を使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、最小化問題の解の存在証明に直接使えます。</p>

            <ContentBox type="example" title="Example 5.4-3 (閉凸集合への最近点)">
                <p><InlineMath math="X" /> を反射的バナッハ空間、<InlineMath math="C" /> を空でない閉凸集合、<InlineMath math="x \in X" /> とする。<InlineMath math="\displaystyle \|x - c_n\| \to d = \inf_{c \in C}\|x - c\|" /> となる <InlineMath math="c_n \in C" /> は有界なので、部分列が <InlineMath math="c" /> に弱収束する。Theorem 5.3-2 より <InlineMath math="c \in C" /> であり、Theorem 5.3-1 (3) より <InlineMath math="\|x - c\| \le d" /> となる。よって最近点が存在する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="反射性の特徴づけ">
                <p>角谷の定理によると、バナッハ空間が反射的であることと、閉単位球が弱位相でコンパクトであることは同値です。したがって <InlineMath math="L^1" /> や <InlineMath math="C[a,b]" /> のような反射的でない空間では、弱収束による存在証明がそのままは使えません。偏微分方程式で <InlineMath math="L^1" /> の評価しかないときに難しさが生じるのは、このためです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱位相は汎関数を、弱*位相は評価写像を連続にする最も弱い位相である（Definition 5.4-1）。</li>
                    <li><InlineMath math="X^*" /> の閉単位球は弱*コンパクトである（Theorem 5.4-1）。</li>
                    <li><InlineMath math="L^p" />（<InlineMath math="1<p<\infty" />）は反射的である（Theorem 5.4-3）。</li>
                    <li>反射的空間の有界列は弱収束部分列をもつ（Theorem 5.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
