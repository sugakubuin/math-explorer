import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GreatPicardTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">カゾラティ＝ワイエルシュトラスの定理は、真性特異点の近くで値が稠密になることを述べていました。ピカールの大定理は、それをはるかに強め、ほとんどすべての値を実際に無限回とることを主張します。</p>

            <p className="leading-relaxed">まず族についての定理を示し、それを使って特異点の近くの性質を導きます。族の正規性が、1つの関数の性質に変わる仕組みに注目してください。最後に、整関数への帰結と、方程式の解への応用を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">真性特異点の近くの振る舞いを詳しく調べます。大定理は、小定理を局所的な形に強めたものです。証明の中心は、値を除外する族が正規になるという事実です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本正規性定理</h2>
            <p className="leading-relaxed">前節の道具で、2つの値を除外する族は正規であることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (モンテルの基本正規性定理)">
                <p><InlineMath math="D" /> 上の正則関数の族で、どの関数も2つの値 <InlineMath math="a \ne b" /> をとらないものは、球面距離に関して正規である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規性は局所的な性質なので <InlineMath math="D = \mathbb{D}" /> としてよく、1次変換で <InlineMath math="a = 0" />、<InlineMath math="b = 1" /> とする。正規でないとすると、Theorem 8.1-2 より <InlineMath math="g_n(\zeta) = f_n(z_n + \rho_n\zeta)" /> が定数でない <InlineMath math="g" /> に収束する。<InlineMath math="g_n" /> は <InlineMath math="0, 1, \infty" /> をとらないので、Proposition 8.1-1 より <InlineMath math="g" /> もとらない。よって <InlineMath math="g" /> は <InlineMath math="0, 1" /> をとらない定数でない整関数となり、Theorem 8.1-3 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで極限は、正則関数か恒等的に <InlineMath math="\infty" /> のいずれかです。</p>

            <ContentBox type="example" title="Example 8.2-1 (極限が無限大の場合)">
                <p>右半平面を値域にもつ族は <InlineMath math="-1, -2" /> をとらないので正規である。<InlineMath math="f_n = n" /> のように <InlineMath math="\infty" /> へ収束する部分列も許される。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">基本正規性定理は、特異点に近づく関数の列を調べるときに使います。特異点の近くを少しずつ拡大して並べると、除外値をもつ族ができるからです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">大定理</h2>

            <ContentBox type="theorem" title="Theorem 8.2-2 (ピカールの大定理)">
                <p><InlineMath math="f" /> が <InlineMath math="0 < |z - a| < r" /> で正則で、<InlineMath math="a" /> を真性特異点にもつとする。このとき <InlineMath math="a" /> の任意の近傍で、<InlineMath math="f" /> は高々1つの値を除くすべての複素数を無限回とる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = 0" /> とする。ある近傍で2つの値を高々有限回しかとらないならば、近傍を小さくして <InlineMath math="0 < |z| < \delta" /> で <InlineMath math="0, 1" /> をとらないとしてよい。<InlineMath math="f_n(z) = f(z/2^n)" /> は <InlineMath math="0 < |z| < \delta" /> で <InlineMath math="0, 1" /> をとらないので、Theorem 8.2-1 より部分列 <InlineMath math="f_{n_k}" /> が収束する。収束は円周 <InlineMath math="|z| = \delta/2" /> 上で一様である。</p>
                <p>極限が正則なら、<InlineMath math="|f| \le M" /> が円周 <InlineMath math="|z| = \delta/2^{n_k+1}" /> 上で <InlineMath math="k" /> によらず成り立つ。隣り合う2つの円周の間の円環に最大値原理を使うと、原点の近くで <InlineMath math="f" /> は有界となり、除去可能特異点である。</p>
                <p>極限が <InlineMath math="\infty" /> なら、<InlineMath math="1/f" /> に同じ議論をする。<InlineMath math="1/f" /> は原点の近くで有界で、円周上で <InlineMath math="0" /> に近づくので、除去可能で値 <InlineMath math="0" /> をとり、<InlineMath math="f" /> は極をもつ。どちらも真性特異点であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">無限回という点まで含めて、鋭い主張です。</p>

            <ContentBox type="example" title="Example 8.2-2 (指数関数の特異点)">
                <p><InlineMath math="e^{1/z}" /> は原点の近傍で <InlineMath math="0" /> をとらない。<InlineMath math="w \ne 0" /> に対しては <InlineMath math="1/z = \mathrm{Log}\,w + 2\pi ik" /> の解 <InlineMath math="z" /> が <InlineMath math="k \to \infty" /> で原点に集積するので、<InlineMath math="w" /> を無限回とる。</p>
            </ContentBox>
            <p className="leading-relaxed">特異点が無限遠にある場合を考えれば、整関数についての主張になります。多項式でない整関数は、無限遠点を真性特異点にもつからです。</p>

            <p className="leading-relaxed">整関数については、次の形になります。</p>

            <ContentBox type="corollary" title="Corollary 8.2-1 (超越整関数の値)">
                <p>多項式でない整関数は、高々1つの値を除くすべての複素数を無限回とる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(z) = f(1/z)" /> は、<InlineMath math="f" /> が多項式でないので原点に真性特異点をもつ。Theorem 8.2-2 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この系は、方程式の解の存在を保証するのに便利です。</p>

            <ContentBox type="example" title="Example 8.2-3 (超越方程式の解)">
                <p>方程式 <InlineMath math="e^z = z" /> は無限個の解をもつ。<InlineMath math="f(z) = e^z - z" /> が <InlineMath math="0" /> を有限回しかとらないとすると、<InlineMath math="f(z + 2\pi i) = f(z) - 2\pi i" /> より、<InlineMath math="f" /> は <InlineMath math="-2\pi i" /> も有限回しかとらない。除外される値が2つとなり、Corollary 8.2-1 に反する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="小定理との関係">
                <p>大定理から小定理は直ちに従います。多項式は代数学の基本定理ですべての値をとり、超越整関数には Corollary 8.2-1 が使えるからです。証明の順序は逆で、小定理から基本正規性定理を作り、大定理に進みました。次節では、この論理の流れを整理します。</p>
            </ContentBox>
            <p className="leading-relaxed">真性特異点のどんなに近くでも、関数はほとんどすべての値を繰り返しとります。特異点の分類で見た激しい振る舞いは、ここで最も精密な形になりました。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2つの値を除外する正則関数の族は正規である（Theorem 8.2-1）。</li>
                    <li>真性特異点の近くで、高々1つの値を除き、すべての値を無限回とる（Theorem 8.2-2）。</li>
                    <li>超越整関数にも同じ性質がある（Corollary 8.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
