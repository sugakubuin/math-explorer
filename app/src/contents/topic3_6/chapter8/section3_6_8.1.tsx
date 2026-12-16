import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function VariationalProblemsOfMultipleVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                これまでは未知関数が 1 変数 <InlineMath math="x" /> の関数でした。しかし、張った膜の形、温度分布、電位などは平面や空間の領域上の関数で、それらもエネルギーを最小にする形として決まります。この最後の章では、多変数関数についての変分問題を扱い、その E-L 方程式が楕円型偏微分方程式になることを見ます。この節では、多重積分汎関数と許容関数を定め、第一変分を計算します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多重積分汎関数</h2>

            <p className="leading-relaxed">
                以下、<InlineMath math="\Omega \subset \mathbb{R}^n" /> は有界な領域（連結な開集合）とし、<InlineMath math="x = (x_1, \ldots, x_n)" /> と書きます。1 変数の <InlineMath math="u'" /> の役割は、勾配 <InlineMath math="\nabla u = (u_{x_1}, \ldots, u_{x_n})" /> が担います。
            </p>

            <ContentBox type="definition" title="Definition 8.1-1 (多重積分汎関数)">
                <p><InlineMath math="F(x, u, p)" />（<InlineMath math="x \in \bar{\Omega}" />、<InlineMath math="u \in \mathbb{R}" />、<InlineMath math="p \in \mathbb{R}^n" />）を <InlineMath math="C^2" /> 級関数とする。<InlineMath math="C^1(\bar{\Omega})" /> の関数 <InlineMath math="u" /> に対し</p>
                <BlockMath math="J[u] = \int_\Omega F(x, u, \nabla u)\,dx" />
                <p>で定まる汎関数を<b>多重積分汎関数</b>という。特に</p>
                <BlockMath math="D[u] = \frac{1}{2}\int_\Omega|\nabla u|^2\,dx" />
                <p>を<b>ディリクレ積分（Dirichlet integral）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (ディリクレ積分の計算)">
                <p>単位円板 <InlineMath math="\Omega = \{x^2 + y^2 < 1\}" /> 上で <InlineMath math="u = x^2 - y^2" /> とする。<InlineMath math="\nabla u = (2x, -2y)" /> なので <InlineMath math="|\nabla u|^2 = 4r^2" />（<InlineMath math="r^2 = x^2 + y^2" />）で、極座標で積分すると</p>
                <BlockMath math="D[u] = \frac{1}{2}\int_0^{2\pi}\!\!\int_0^14r^2\cdot r\,dr\,d\theta = \frac{1}{2}\cdot 2\pi = \pi" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-2 (面積汎関数)">
                <p>曲面 <InlineMath math="z = u(x, y)" /> の面積は <InlineMath math="\displaystyle A[u] = \int_\Omega\sqrt{1 + |\nabla u|^2}\,dx\,dy" /> で与えられる。単位正方形上の平面 <InlineMath math="u = ax + by" /> では <InlineMath math="|\nabla u|^2 = a^2 + b^2" /> は定数なので</p>
                <BlockMath math="A[u] = \sqrt{1 + a^2 + b^2}" />
                <p>である。<InlineMath math="a = b = 0" /> のときに限り、面積は底面積 1 に等しい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界条件と第一変分</h2>

            <p className="leading-relaxed">
                1 変数では両端の値を指定しました。多変数では、境界 <InlineMath math="\partial\Omega" /> 全体で値を指定します。変分の方向としては、境界の近くで 0 になる滑らかな関数を使います。関数 <InlineMath math="\eta" /> の<b>台</b> <InlineMath math="\mathrm{supp}\,\eta" /> とは、<InlineMath math="\eta \ne 0" /> となる点の集合の閉包のことです。
            </p>

            <ContentBox type="definition" title="Definition 8.1-2 (多変数の許容関数とテスト関数)">
                <p><InlineMath math="g" /> を <InlineMath math="\partial\Omega" /> 上の連続関数とし、</p>
                <BlockMath math="\mathcal{A} = \{u \in C^2(\Omega) \cap C^1(\bar{\Omega}) : u = g \ \text{on}\ \partial\Omega\}" />
                <p>を<b>許容関数</b>の集合という。また、<InlineMath math="\Omega" /> 内にコンパクトな台をもつ無限回微分可能な関数の全体を <InlineMath math="C_c^\infty(\Omega)" /> と書き、その元を<b>テスト関数</b>という。<InlineMath math="u \in \mathcal{A}" />、<InlineMath math="\eta \in C_c^\infty(\Omega)" /> なら <InlineMath math="u + \varepsilon\eta \in \mathcal{A}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-3 (許容関数の例)">
                <p>単位円板で <InlineMath math="g = x" /> とする。<InlineMath math="u = x" /> は明らかに許容関数である。<InlineMath math="v = x + (1 - x^2 - y^2)" /> も多項式なので滑らかで、境界 <InlineMath math="x^2 + y^2 = 1" /> 上では <InlineMath math="v = x" /> なので許容関数である。<InlineMath math="v - u = 1 - x^2 - y^2" /> は境界で 0 だが、境界の近くで 0 ではないので、テスト関数ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                第一変分は、1 変数の場合（Proposition 1.3-1）と同様に計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.1-1 (多重積分汎関数の第一変分)">
                <p><InlineMath math="u \in C^1(\bar{\Omega})" />、<InlineMath math="\eta \in C_c^\infty(\Omega)" /> に対し、<InlineMath math="\varepsilon \mapsto J[u + \varepsilon\eta]" /> は微分可能で</p>
                <BlockMath math="\delta J[u; \eta] = \int_\Omega\Big(F_u\eta + \sum_{i=1}^nF_{p_i}\eta_{x_i}\Big)dx" />
                <p>である。ここで <InlineMath math="F_u" />、<InlineMath math="F_{p_i}" /> は <InlineMath math="(x, u(x), \nabla u(x))" /> で評価する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h(x, \varepsilon) = F(x, u + \varepsilon\eta, \nabla u + \varepsilon\nabla\eta)" /> とおくと、連鎖律から</p>
                <BlockMath math="\partial_\varepsilon h = F_u\eta + \sum_iF_{p_i}\eta_{x_i}" />
                <p>（右辺の <InlineMath math="F" /> の偏導関数は <InlineMath math="(x, u + \varepsilon\eta, \nabla u + \varepsilon\nabla\eta)" /> で評価）である。<InlineMath math="F" /> は <InlineMath math="C^2" /> 級、<InlineMath math="u, \eta" /> は <InlineMath math="C^1(\bar{\Omega})" /> の元なので、<InlineMath math="\partial_\varepsilon h" /> は有界閉集合 <InlineMath math="\bar{\Omega} \times [-1, 1]" /> 上で連続である。よって積分記号下で微分でき、<InlineMath math="\varepsilon = 0" /> とおけば結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ディリクレ積分では <InlineMath math="F = |p|^2/2" /> なので <InlineMath math="\displaystyle \delta D[u; \eta] = \int_\Omega\nabla u \cdot \nabla\eta\,dx" /> です。この最小化の問題には、数学史上の有名な論争があります。
            </p>

            <ContentBox type="remark" title="ディリクレ原理の歴史">
                <p>境界値 <InlineMath math="g" /> をもつ調和関数は、ディリクレ積分の最小点として得られる、という主張を<b>ディリクレ原理</b>といいます。リーマンは 1851 年の学位論文で、ディリクレ積分は 0 以上なので最小点が存在するのは明らかだとみなし、この原理を複素関数論の基礎に使いました。しかしワイエルシュトラスは 1870 年に、下限が最小値として達成されない汎関数の例を示し、この推論を批判しました。ヒルベルトは 1900 年に、適切な条件のもとで最小点が実際に存在することを証明し、ディリクレ原理を正当化しました。この問題意識は、§8.3 の弱定式化と、関数空間を使う現代の直接法につながっています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「多変数の変分問題」の内容を、次にまとめます。続く §8.2 では「多変数オイラー＝ラグランジュ方程式」に進みます。
            </p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多重積分汎関数は <InlineMath math="\displaystyle J[u] = \int_\Omega F(x, u, \nabla u)\,dx" /> の形で、ディリクレ積分や面積汎関数を含む。</li>
                    <li>許容関数は境界で値 <InlineMath math="g" /> をとる関数で、変分の方向にはテスト関数 <InlineMath math="\eta \in C_c^\infty(\Omega)" /> を使う。</li>
                    <li>第一変分は <InlineMath math="\int(F_u\eta + \sum F_{p_i}\eta_{x_i})\,dx" /> である。</li>
                    <li>ディリクレ原理は、最小点の存在をめぐってリーマン、ワイエルシュトラス、ヒルベルトの間で議論された。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
