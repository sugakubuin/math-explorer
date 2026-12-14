import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PicardAndMontel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ピカールの定理は「整関数」の性質、モンテルの基本定理は「関数の族」の性質です。両者は同じ条件、つまり2つの値の除外のもとで成り立ちました。本節ではこの対応を原理として眺め、正規性から得られる定量的な結果を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">1つの関数の大域的な性質と、関数の族の局所的な性質が、同じ条件で成り立つのは偶然ではありません。拡大の手法がこの2つをつないでいます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ブロッホの原理</h2>
            <p className="leading-relaxed">小定理は「<InlineMath math="\mathbb{C}" /> 全体で2値を除外する関数は定数」、基本正規性定理は「領域で2値を除外する族は正規」です。一般に、ある性質をもつ整関数が定数に限るなら、その性質をもつ族は正規になる傾向があります。これは<b>ブロッホの原理</b>と呼ばれる経験則です。</p>

            <ContentBox type="example" title="Example 8.3-1 (原理が現れる対)">
                <p>有界性: リウヴィルの定理（有界な整関数は定数）には、モンテルの定理（一様有界な族は正規）が対応する。右半平面に値をとること: <InlineMath math="\mathrm{Re}\,f > 0" /> の整関数は定数で、そのような族は正規である。</p>
            </ContentBox>
            <p className="leading-relaxed">ザルツマンの補題は、この原理を証明する一般的な道具になります。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (ザルツマン型の正規性定理)">
                <p>有理型関数の性質 <InlineMath math="\mathcal{P}" /> が、定義域の制限、1次式による変数変換、定数でない広義一様極限で保たれるとする。<InlineMath math="\mathcal{P}" /> をもつ <InlineMath math="\mathbb{C}" /> 上の有理型関数が定数に限れば、<InlineMath math="\mathbb{D}" /> 上で <InlineMath math="\mathcal{P}" /> をもつ関数の族は正規である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規でなければ、Theorem 8.1-2 より <InlineMath math="g_n(\zeta) = f_n(z_n + \rho_n\zeta)" /> が定数でない <InlineMath math="g" /> に収束する。仮定より <InlineMath math="g_n" /> は <InlineMath math="\mathcal{P}" /> をもち、極限 <InlineMath math="g" /> も <InlineMath math="\mathcal{P}" /> をもつ。<InlineMath math="g" /> は <InlineMath math="\mathbb{C}" /> 上の定数でない関数なので、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">仮定の「変数変換で保たれる」は欠かせません。原理は万能ではなく、反例もあります。</p>

            <ContentBox type="example" title="Example 8.3-2 (3値を除く有理型関数)">
                <p><InlineMath math="\mathcal{P}" /> を「3つの値 <InlineMath math="a, b, c" /> をとらない」とすると、Theorem 8.3-1 の仮定が満たされる。よって3値を除外する有理型関数の族は正規である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">正規であるという性質は、部分列の存在を保証するだけでなく、族全体に共通の上界があることも意味します。これを具体的な不等式にします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ショットキーの定理</h2>
            <p className="leading-relaxed">正規性は、存在だけでなく一様な評価を与えます。</p>

            <ContentBox type="theorem" title="Theorem 8.3-2 (ショットキーの定理)">
                <p><InlineMath math="\alpha > 0" /> と <InlineMath math="0 < r < 1" /> に対し定数 <InlineMath math="M(\alpha, r)" /> があって、<InlineMath math="\mathbb{D}" /> で <InlineMath math="0, 1" /> をとらず <InlineMath math="|f(0)| \le \alpha" /> である正則関数はすべて、<InlineMath math="|z| \le r" /> で次を満たす。</p>
                <BlockMath math="|f(z)| \le M(\alpha, r)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような定数がないとすると、<InlineMath math="f_n" /> と <InlineMath math="|z_n| \le r" /> で <InlineMath math="|f_n(z_n)| \to \infty" /> となるものがある。Theorem 8.2-1 より部分列は球面距離で収束する。極限が <InlineMath math="\infty" /> なら <InlineMath math="|f_n(0)| \to \infty" /> となり <InlineMath math="|f_n(0)| \le \alpha" /> に反する。極限が正則なら <InlineMath math="|z| \le r" /> で一様に有界となり、<InlineMath math="|f_n(z_n)| \to \infty" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、除外値をもつ関数の定義域の大きさに限界を与えます。</p>

            <ContentBox type="theorem" title="Theorem 8.3-3 (ランダウの定理)">
                <p><InlineMath math="a_0, a_1" />（<InlineMath math="a_1 \ne 0" />）に対し定数 <InlineMath math="L" /> があって、<InlineMath math="|z| < R" /> で <InlineMath math="0, 1" /> をとらない正則関数 <InlineMath math="f(z) = a_0 + a_1z + \cdots" /> が存在すれば、次が成り立つ。</p>
                <BlockMath math="R \le L(a_0, a_1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(z) = f(Rz)" /> は <InlineMath math="\mathbb{D}" /> で <InlineMath math="0, 1" /> をとらず、<InlineMath math="g(0) = a_0" />、<InlineMath math="g'(0) = a_1R" /> である。Theorem 8.3-2 より <InlineMath math="|z| \le 1/2" /> で <InlineMath math="|g| \le M = M(|a_0| + 1, 1/2)" /> である。コーシーの評価より <InlineMath math="|a_1|R \le 2M" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="R" /> をいくらでも大きくとれないことは、小定理の定量版です。</p>

            <ContentBox type="example" title="Example 8.3-3 (小定理の再導出)">
                <p>整関数 <InlineMath math="f" /> が <InlineMath math="0, 1" /> をとらず定数でないとする。<InlineMath math="f'(b) \ne 0" /> となる点 <InlineMath math="b" /> で展開し直すと、すべての <InlineMath math="R" /> で仮定が満たされ、<InlineMath math="R \le L" /> に反する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">一様な評価は、真性特異点の近くの振る舞いを調べるときにも役立ちます。大定理では除外値の個数を述べましたが、どの方向で値が現れるかも問題にできます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ジュリア方向</h2>
            <p className="leading-relaxed">大定理も、正規性の破れる方向として精密化できます。</p>

            <ContentBox type="theorem" title="Theorem 8.3-4 (ジュリアの定理)">
                <p><InlineMath math="f" /> が <InlineMath math="0 < |z| < r" /> で正則で、原点を真性特異点にもつとする。ある <InlineMath math="\theta" /> があって、任意の <InlineMath math="\varepsilon > 0" /> に対し、扇形 <InlineMath math="\{0 < |z| < r, |\arg z - \theta| < \varepsilon\}" /> で <InlineMath math="f" /> は高々1つの値を除くすべての値を無限回とる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f_n(z) = f(z/2^n)" /> を考える。この族が円環 <InlineMath math="r/4 < |z| < r" /> のすべての点の近くで正規なら、Theorem 8.2-2 の証明の議論から原点は除去可能か極となる。よって、ある点 <InlineMath math="z_0 = \rho e^{i\theta}" /> の近傍 <InlineMath math="U" /> で正規でない。<InlineMath math="U" /> を扇形に収まる小円板とする。扇形の原点の近くで2値を高々有限回しかとらないと、大きな <InlineMath math="n" /> で <InlineMath math="f_n" /> は <InlineMath math="U" /> 上その2値をとらず、Theorem 8.2-1 より正規となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この <InlineMath math="\theta" /> の半直線を<b>ジュリア方向</b>といいます。</p>

            <ContentBox type="example" title="Example 8.3-4 (指数関数のジュリア方向)">
                <p><InlineMath math="e^{1/z}" /> では、<InlineMath math="\mathrm{Re}(1/z) \to +\infty" /> の方向では <InlineMath math="\infty" /> へ、<InlineMath math="-\infty" /> の方向では <InlineMath math="0" /> へ向かう。境目の <InlineMath math="\theta = \pm\pi/2" /> がジュリア方向である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="3通りの証明">
                <p>ピカールの定理には、複数の証明があります。ピカール自身はモジュラー関数、つまり <InlineMath math="\mathbb{C} \setminus \{0,1\}" /> の普遍被覆を使いました。ブロッホやショットキーは係数の評価から、本節では正規族のスケーリングから示しました。ザルツマンの補題は1975年のもので、複素力学系や微分幾何でも活躍しています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>整関数の定数性と族の正規性は対応する（Theorem 8.3-1）。</li>
                    <li>2値を除外する関数には、一様な評価と定義域の限界がある（Theorem 8.3-2、Theorem 8.3-3）。</li>
                    <li>真性特異点には、大定理が成り立つ方向がある（Theorem 8.3-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
