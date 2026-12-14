import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RiemannRochApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">リーマン＝ロッホの定理は、「関数が存在する」ことを保証する定理として使えます。本節では、低い種数の面の分類と、リーマン面を射影空間の中の曲線として実現する方法を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">次元の公式が手に入ったので、具体的な関数が確かに存在することがわかります。存在する関数の次数や極の位置から、面の形を特定していきます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">種数と有理型関数</h2>

            <ContentBox type="theorem" title="Theorem 9.5-1 (低次の写像の存在)">
                <p>種数 <InlineMath math="g" /> のコンパクトリーマン面には、次数 <InlineMath math="g + 1" /> 以下の定数でない有理型関数がある。とくに <InlineMath math="g = 0" /> ならば次が成り立つ。</p>
                <BlockMath math="X \cong \hat{\mathbb{C}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p \in X" /> に対し、Corollary 9.4-1 (3) より <InlineMath math="\ell((g+1)p) \ge 2" /> である。定数でない <InlineMath math="f \in L((g+1)p)" /> は <InlineMath math="p" /> にだけ位数 <InlineMath math="g+1" /> 以下の極をもつので、<InlineMath math="\deg f \le g+1" /> である。<InlineMath math="g = 0" /> では次数 <InlineMath math="1" /> となり、Theorem 3.5-2 より双正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">種数 <InlineMath math="0" /> の面はただ1つであることがわかりました。次に種数 <InlineMath math="1" /> を調べます。</p>

            <ContentBox type="theorem" title="Theorem 9.5-2 (種数1の面と3次曲線)">
                <p><InlineMath math="g = 1" /> の面 <InlineMath math="X" /> と <InlineMath math="p \in X" /> に対し、<InlineMath math="p" /> にだけ極をもつ <InlineMath math="x \in L(2p)" />、<InlineMath math="y \in L(3p)" /> があって、次の形の関係式を満たす。</p>
                <BlockMath math="y^2 = x^3 + ax + b" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 9.4-1 (2) より <InlineMath math="\ell(np) = n" />（<InlineMath math="n \ge 1" />）である。定数でない <InlineMath math="x \in L(2p)" /> と、<InlineMath math="y \in L(3p) \setminus L(2p)" /> をとる。<InlineMath math="x" /> の極は <InlineMath math="2" /> 位、<InlineMath math="y" /> は <InlineMath math="3" /> 位である。<InlineMath math="L(6p)" /> は <InlineMath math="6" /> 次元だが、<InlineMath math="1, x, y, x^2, xy, x^3, y^2" /> の7個がここに属する。よって1次関係がある。極の位数が異なるものは1次独立なので、<InlineMath math="x^3" /> と <InlineMath math="y^2" /> の係数はともに <InlineMath math="0" /> でない。定数倍と平方完成 <InlineMath math="y \to y + \alpha x + \beta" />、平行移動 <InlineMath math="x \to x + \gamma" /> により上の形にできる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実は右辺の3次式は重根をもたず、<InlineMath math="X" /> はこの3次曲線に無限遠点を加えたものに双正則です（Proposition 9.5-1）。これを<b>楕円曲線</b>といいます。</p>

            <ContentBox type="example" title="Example 9.5-1 (3次曲線の面)">
                <p><InlineMath math="w^2 = z^3 - z" /> をコンパクト化した面は、4点で分岐する球面の2重被覆なので種数 <InlineMath math="1" /> である。無限遠の点を <InlineMath math="p" /> とすると、<InlineMath math="x = z" /> は <InlineMath math="p" /> に2位の極、<InlineMath math="y = w" /> は3位の極をもち、次を満たす。</p>
                <BlockMath math="y^2 = x^3 - x" />
            </ContentBox>

            <p className="leading-relaxed">複素トーラスの場合に <InlineMath math="x, y" /> を具体的に与えるのがワイエルシュトラスの <InlineMath math="\wp" /> 関数で、楕円関数論で扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">低い種数の面の分類ができました。次に、任意の面を方程式で定まる図形として実現できるかを考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">射影的埋め込み</h2>
            <p className="leading-relaxed">次に、<InlineMath math="X" /> を射影空間に写します。<InlineMath math="f_0, \ldots, f_n" /> を <InlineMath math="L(D)" /> の基底として</p>
            <BlockMath math="\varphi_D(p) = [f_0(p) : \cdots : f_n(p)]" />
            <p className="leading-relaxed">と定めます。極では、局所座標の適当なべきを全成分に掛けて値を定めます。</p>

            <ContentBox type="definition" title="Definition 9.5-1 (基点をもたない除数)">
                <p>すべての点 <InlineMath math="p" /> で</p>
                <BlockMath math="\ell(D - p) = \ell(D) - 1" />
                <p>となるとき、<InlineMath math="|D|" /> は<b>基点をもたない（base point free）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.5-2 (球面の有理正規曲線)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> の <InlineMath math="D = n[\infty]" /> は基点をもたず、<InlineMath math="\varphi_D(z) = [1 : z : \cdots : z^n]" /> である。<InlineMath math="n = 2" /> では像は円錐曲線、<InlineMath math="n = 3" /> ではねじれ3次曲線になる。</p>
            </ContentBox>
            <p className="leading-relaxed">単射でしかも微分が消えないための条件も、次元の言葉で書けます。</p>

            <ContentBox type="theorem" title="Theorem 9.5-3 (埋め込みの判定)">
                <p><InlineMath math="\deg D \ge 2g + 1" /> ならば、<InlineMath math="\varphi_D" /> は <InlineMath math="X" /> から射影空間への正則な埋め込みである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の2点 <InlineMath math="p, q" />（<InlineMath math="p = q" /> も許す）に対し、<InlineMath math="\deg(D - p - q) \ge 2g - 1" /> なので、Corollary 9.4-1 (2) より</p>
                <BlockMath math="\ell(D - p - q) = \ell(D) - 2" />
                <p>である。<InlineMath math="\ell(D-p) = \ell(D) - 1" /> だから基点はなく、<InlineMath math="\varphi_D" /> は定義される。<InlineMath math="p \ne q" /> のとき、<InlineMath math="L(D-p) \setminus L(D-p-q)" /> の元は、<InlineMath math="p" /> で消えて <InlineMath math="q" /> で消えない超平面を与えるので、<InlineMath math="\varphi_D(p) \ne \varphi_D(q)" /> である。<InlineMath math="p = q" /> のときは、<InlineMath math="p" /> で1位だけ消える元があるので、微分は <InlineMath math="0" /> でない。コンパクト空間からの単射なはめ込みは埋め込みである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、すべてのコンパクトリーマン面は射影代数曲線です。</p>

            <ContentBox type="example" title="Example 9.5-3 (楕円曲線の平面への埋め込み)">
                <p><InlineMath math="g = 1" /> では <InlineMath math="\deg D = 3" /> で埋め込める。<InlineMath math="D = 3p" />、基底 <InlineMath math="1, x, y" /> により <InlineMath math="\varphi_D" /> の像は平面3次曲線で、Theorem 9.5-2 の方程式を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">この埋め込みを使うと、Theorem 9.5-2 の3次曲線と <InlineMath math="X" /> が正確に一致することが確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 9.5-1 (種数1の面は非特異3次曲線)">
                <p>Theorem 9.5-2 の3次式 <InlineMath math="h(x) = x^3 + ax + b" /> は重根をもたない。また <InlineMath math="\varphi_{3p}" /> は、<InlineMath math="X" /> から曲線 <InlineMath math="y^2 = h(x)" /> に無限遠点を加えたものへの双正則写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>重根があって <InlineMath math="h(x) = (x - \alpha)^2(x - \beta)" /> と書けるとする。<InlineMath math="t = y/(x - \alpha)" /> は <InlineMath math="t^2 = x - \beta" /> を満たす。<InlineMath math="t^2" /> は <InlineMath math="p" /> にだけ2位の極をもつので、<InlineMath math="t" /> は <InlineMath math="p" /> にだけ1位の極をもつ。このとき <InlineMath math="X \cong \hat{\mathbb{C}}" /> となり（Corollary 9.2-1）、<InlineMath math="g = 1" /> に反する。</p>
                <p>次に、重根のない曲線 <InlineMath math="y^2 = h(x)" /> に無限遠点を加えたものを <InlineMath math="C" /> とする。<InlineMath math="C" /> は非特異で、根のまわりを1周すると <InlineMath math="y" /> の符号が変わるので連結である。Theorem 9.5-3 より <InlineMath math="\varphi_{3p}" /> は埋め込みで、像は <InlineMath math="C" /> に含まれる。像はコンパクトだから閉集合であり、定数でない正則写像は開写像だから開集合でもある。よって像は <InlineMath math="C" /> 全体で、<InlineMath math="\varphi_{3p}" /> は双正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワイエルシュトラスの空隙定理</h2>
            <p className="leading-relaxed">1点にだけ極をもつ関数の位数には、規則があります。</p>

            <ContentBox type="theorem" title="Theorem 9.5-4 (空隙定理)">
                <p><InlineMath math="g \ge 1" /> とし <InlineMath math="p \in X" /> とする。<InlineMath math="p" /> にだけ位数がちょうど <InlineMath math="n" /> の極をもつ関数が存在しないような正の整数 <InlineMath math="n" /> は、ちょうど <InlineMath math="g" /> 個あり、すべて <InlineMath math="2g - 1" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような <InlineMath math="n" /> は <InlineMath math="\ell(np) = \ell((n-1)p)" /> となる <InlineMath math="n" /> である。<InlineMath math="\ell(0) = 1" />、<InlineMath math="\ell((2g-1)p) = g" />（Corollary 9.4-1 (2)）なので、<InlineMath math="n = 1, \ldots, 2g-1" /> の <InlineMath math="2g-1" /> 回のうち増加は <InlineMath math="g - 1" /> 回で、増加しない回数は <InlineMath math="g" /> である。<InlineMath math="n \ge 2g" /> では常に1増える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この <InlineMath math="n" /> を空隙値といいます。</p>

            <ContentBox type="example" title="Example 9.5-4 (超楕円曲線の分岐点)">
                <p>超楕円曲線の分岐点では、位数 <InlineMath math="2" /> の極をもつ関数 <InlineMath math="1/(z - a)" /> がある。空隙値は <InlineMath math="1, 3, 5, \ldots, 2g-1" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="標準埋め込み">
                <p>超楕円でない種数 <InlineMath math="g \ge 3" /> の面では、正則形式の基底による写像 <InlineMath math="\varphi_K" /> が埋め込みになり、<InlineMath math="\mathbb{P}^{g-1}" /> の中の次数 <InlineMath math="2g - 2" /> の曲線が得られます。種数 <InlineMath math="3" /> なら平面4次曲線です。面の内在的な構造だけから、座標系の選び方を除いて一意な射影的実現が決まるのです。また Example 9.5-4 に関して、有限個の例外の点を除けば、空隙値は <InlineMath math="1, 2, \ldots, g" /> であることが知られています。</p>
            </ContentBox>
            <p className="leading-relaxed">リーマン＝ロッホの定理から、低い種数の面の形と、射影空間への埋め込みが導かれました。抽象的なリーマン面は、代数曲線として実現できるのです。</p>

            <ContentBox type="note" title="§9.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>種数 <InlineMath math="0" /> の面はリーマン球面に限る（Theorem 9.5-1）。</li>
                    <li>種数 <InlineMath math="1" /> の面は3次曲線で表される（Theorem 9.5-2）。</li>
                    <li><InlineMath math="\deg D \ge 2g+1" /> の除数は射影空間への埋め込みを与える（Theorem 9.5-3）。</li>
                    <li>1点の空隙値はちょうど <InlineMath math="g" /> 個である（Theorem 9.5-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
