import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_3 } from '../figures/Figures';

export default function ChainComplexesAndBoundaryOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">単体的複体の「穴」を代数的にとらえる出発点は、単体に向きを与えて、単体の形式的な和を考えることです。線分は端点の差、三角形は3辺の和、というように、境界をとる操作を代数的に表します。本節では、チェイン群と境界作用素を定義し、境界の境界は0になるという基本的な性質を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">向き付き単体とチェイン群</h2>

            <p className="leading-relaxed">線分には、2つの向きがあり、三角形には、時計回りと反時計回りの2つの向きがあります。頂点の並べ方によって、向きを表します。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (向き付き単体)">
                <p><InlineMath math="n \ge 1" /> のとき、<InlineMath math="n" /> 次元単体の頂点の順序づけ <InlineMath math="(v_0, \ldots, v_n)" /> の全体を、偶置換で移り合うものを同一視して、2つのクラスに分ける。各クラスを、<b>向き（orientation）</b>といい、単体と向きの組を、<b>向き付き単体（oriented simplex）</b>という。向きを定めた単体を、<InlineMath math="[v_0, \ldots, v_n]" /> と書く。奇置換で並べ替えた向きを、<InlineMath math="-" /> をつけて表す。</p>
                <BlockMath math="[v_{\pi(0)}, \ldots, v_{\pi(n)}] = \mathrm{sgn}(\pi)\, [v_0, \ldots, v_n]" />
                <p>0次元単体には、1つの向きだけを考える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (向き付き単体の例)">
                <p>線分の向き付き単体として、<InlineMath math="[v_0, v_1]" /> と <InlineMath math="[v_1, v_0] = -[v_0, v_1]" /> がある。三角形では、<InlineMath math="[v_0, v_1, v_2] = [v_1, v_2, v_0] = [v_2, v_0, v_1]" /> が1つの向き（反時計回りとする）、<InlineMath math="[v_0, v_2, v_1] = -[v_0, v_1, v_2]" /> が逆向き（時計回り）である。</p>
            </ContentBox>

            <p className="leading-relaxed">向き付き単体の整数係数の形式和を考えて、チェイン群を定義します。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (チェイン群)">
                <p>単体的複体 <InlineMath math="K" /> に対し、<InlineMath math="K" /> の <InlineMath math="n" /> 次元単体の向き付き単体で生成され、関係式 <InlineMath math="[v_{\pi(0)}, \ldots, v_{\pi(n)}] = \mathrm{sgn}(\pi)[v_0, \ldots, v_n]" /> をもつアーベル群を、<b><InlineMath math="n" /> チェイン群（<InlineMath math="n" />-chain group）</b>といい、<InlineMath math="C_n(K)" /> と書く。その元を <b><InlineMath math="n" /> チェイン</b>という。<InlineMath math="n < 0" /> または <InlineMath math="n > \dim K" /> では、<InlineMath math="C_n(K) = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (チェイン群の例)">
                <p>三角形の周 <InlineMath math="K" />（頂点 <InlineMath math="v_0, v_1, v_2" />、辺3本）では、<InlineMath math="C_0(K) = \mathbb{Z}^3" />（基底 <InlineMath math="v_0, v_1, v_2" />）、<InlineMath math="C_1(K) = \mathbb{Z}^3" />（基底 <InlineMath math="[v_0, v_1], [v_1, v_2], [v_0, v_2]" />）、<InlineMath math="C_n(K) = 0" />（<InlineMath math="n \ge 2" />）である。1チェイン <InlineMath math="[v_0, v_1] + [v_1, v_2] - [v_0, v_2]" /> は、頂点 <InlineMath math="v_0" /> から <InlineMath math="v_1" />、<InlineMath math="v_2" /> と進み、<InlineMath math="v_0" /> から <InlineMath math="v_2" /> への辺を逆にたどるものとみなせる。</p>
            </ContentBox>

            <p className="leading-relaxed">各 <InlineMath math="n" /> 次元単体に、向きを1つ選んでおくと、チェイン群の構造がわかります。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (チェイン群は自由アーベル群)">
                <p><InlineMath math="C_n(K)" /> は、<InlineMath math="n" /> 次元単体の個数 <InlineMath math="s_n" /> を階数とする自由アーベル群で、各単体に向きを1つずつ選んだものが、基底になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="n" /> 次元単体 <InlineMath math="\sigma" /> に、向き <InlineMath math="[\sigma]" /> を1つ選ぶ。関係式により、<InlineMath math="\sigma" /> の逆の向きは <InlineMath math="-[\sigma]" /> に等しい。したがって、<InlineMath math="C_n(K)" /> は、<InlineMath math="\{[\sigma]\}" /> で生成される。生成元の間の関係は、向きを取り替える関係式だけなので、<InlineMath math="\{[\sigma]\}" /> の間には、自明でない一次関係がなく、基底になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界作用素</h2>

            <p className="leading-relaxed">単体の境界は、各面を、向きをそろえて足し合わせたものです。たとえば、線分 <InlineMath math="[v_0, v_1]" /> の境界は、終点から始点を引いた <InlineMath math="v_1 - v_0" /> で、三角形の境界は、3辺を反時計回りにたどる和です。</p>

            <ContentBox type="definition" title="Definition 2.2-3 (境界作用素)">
                <p><InlineMath math="n \ge 1" /> について、<InlineMath math="\partial_n : C_n(K) \to C_{n-1}(K)" /> を、向き付き単体 <InlineMath math="[v_0, \ldots, v_n]" /> に対し、次で定める準同型とする。</p>
                <BlockMath math="\partial_n [v_0, \ldots, v_n] = \sum_{i=0}^n (-1)^i [v_0, \ldots, \hat{v}_i, \ldots, v_n]" />
                <p>ここで、<InlineMath math="\hat{v}_i" /> は、<InlineMath math="v_i" /> を除くことを表す。<InlineMath math="\partial_n" /> を、<b>境界作用素（boundary operator）</b>という。<InlineMath math="n \le 0" /> では、<InlineMath math="\partial_n = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (境界作用素の計算)">
                <p><InlineMath math="\partial_1[v_0, v_1] = v_1 - v_0" />、<InlineMath math="\partial_2[v_0, v_1, v_2] = [v_1, v_2] - [v_0, v_2] + [v_0, v_1]" /> である。Example 2.2-2 の1チェイン <InlineMath math="z = [v_0, v_1] + [v_1, v_2] - [v_0, v_2]" /> では、<InlineMath math="\partial_1 z = (v_1 - v_0) + (v_2 - v_1) - (v_2 - v_0) = 0" /> となり、<InlineMath math="z" /> は、境界のない閉じた道を表す。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>2 単体の境界とサイクル。</>}>
                <Fig2_2_3 />
            </Figure>

            <p className="leading-relaxed">境界作用素が、向きの取り方によらず定まること（すなわち、チェイン群の関係式と整合すること）を、確認しておきます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-2 (境界作用素の well-definedness)">
                <p>Definition 2.2-3 の式は、<InlineMath math="C_n(K)" /> の定義の関係式と整合する。すなわち、頂点の順序を並べ替えると、右辺は符号 <InlineMath math="\mathrm{sgn}(\pi)" /> だけ変わる。したがって <InlineMath math="\partial_n" /> は、<InlineMath math="C_n(K)" /> 上の準同型として、<b>well-defined</b> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>隣り合う2頂点の互換が、置換群を生成するので、<InlineMath math="v_j" /> と <InlineMath math="v_{j+1}" /> の入れ替えについて確かめれば十分である。入れ替えると、定義式の項のうち、<InlineMath math="i \ne j, j+1" /> の項は、隣り合う頂点が入れ替わるので、符号が反転する。<InlineMath math="i = j" /> の項 <InlineMath math="(-1)^j[\ldots, \hat{v}_j, \ldots]" /> と、<InlineMath math="i = j + 1" /> の項 <InlineMath math="(-1)^{j+1}[\ldots, \hat{v}_{j+1}, \ldots]" /> は、入れ替え後、互いの項になり、符号は逆になる。したがって、全体の符号が反転する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">境界作用素の最も重要な性質は、境界の境界が0になることです。この性質が、次の節でのホモロジー群の定義を可能にします。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (境界の境界は0)">
                <p>任意の <InlineMath math="n \ge 2" /> について、次が成り立つ。</p>
                <BlockMath math="\partial_{n-1} \circ \partial_n = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>生成元 <InlineMath math="[v_0, \ldots, v_n]" /> について計算する。<InlineMath math="v_i" /> を除いたあとで、さらに <InlineMath math="v_j" /> を除く操作を考える。</p>
                <BlockMath math="\begin{aligned} &\partial_{n-1}\partial_n [v_0, \ldots, v_n] \\ &\quad = \sum_{i} \sum_{j} (-1)^i \varepsilon_{ij}\, [\ldots, \hat{v}_i, \ldots, \hat{v}_j, \ldots] \end{aligned}" />
                <p>ここで、<InlineMath math="j < i" /> のとき、<InlineMath math="v_i" /> を除いた列で、<InlineMath math="v_j" /> の位置は <InlineMath math="j" /> のままなので <InlineMath math="\varepsilon_{ij} = (-1)^j" />、<InlineMath math="j > i" /> のとき、位置は <InlineMath math="j - 1" /> になるので <InlineMath math="\varepsilon_{ij} = (-1)^{j-1}" /> である。2つの頂点 <InlineMath math="v_a, v_b" />（<InlineMath math="a < b" />）を除いた単体 <InlineMath math="[\ldots, \hat{v}_a, \ldots, \hat{v}_b, \ldots]" /> の係数は、<InlineMath math="(i, j) = (b, a)" /> の項で <InlineMath math="(-1)^{b + a}" />、<InlineMath math="(i, j) = (a, b)" /> の項で <InlineMath math="(-1)^{a + b - 1}" /> となり、和は0になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チェイン複体と鎖写像</h2>

            <p className="leading-relaxed">境界作用素のこの性質だけを抜き出して、抽象的な枠組みにします。この枠組みは、特異ホモロジーなどでも、そのまま使われます。</p>

            <ContentBox type="definition" title="Definition 2.2-4 (チェイン複体と鎖写像)">
                <p>アーベル群の列 <InlineMath math="(C_n)_{n \in \mathbb{Z}}" /> と準同型 <InlineMath math="\partial_n : C_n \to C_{n-1}" /> で、次を満たすものを、<b>チェイン複体（chain complex）</b>といい、<InlineMath math="(C_*, \partial)" /> と書く。</p>
                <BlockMath math="\partial_{n-1} \circ \partial_n = 0 \qquad (n \in \mathbb{Z})" />
                <p>2つのチェイン複体の間の準同型の族 <InlineMath math="\varphi_n : C_n \to D_n" /> が、次を満たすとき、<b>鎖写像（chain map）</b>という。</p>
                <BlockMath math="\partial^D_n \circ \varphi_n = \varphi_{n-1} \circ \partial^C_n" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-4 (チェイン複体の例)">
                <p>単体的複体 <InlineMath math="K" /> の <InlineMath math="(C_n(K), \partial_n)" /> は、Theorem 2.2-1 により、チェイン複体で、<b>単体チェイン複体</b>とよばれる。三角形の周では、<InlineMath math="0 \to C_1 = \mathbb{Z}^3 \xrightarrow{\partial_1} C_0 = \mathbb{Z}^3 \to 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">単体的複体の間の写像のうち、頂点を頂点に写し、単体を単体に写すものは、チェイン複体の間の鎖写像を導きます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-3 (単体写像が導く鎖写像)">
                <p>単体的複体 <InlineMath math="K, L" /> の頂点の間の写像 <InlineMath math="f" /> が、<InlineMath math="K" /> の各単体の頂点の像が、<InlineMath math="L" /> の単体を張るという条件を満たすとき（<b>単体写像（simplicial map）</b>という）、次の式で定まる準同型は、鎖写像 <InlineMath math="f_\# : C_*(K) \to C_*(L)" /> を与える。</p>
                <BlockMath math="f_\#[v_0, \ldots, v_n] = [f(v_0), \ldots, f(v_n)]" />
                <p>ただし、<InlineMath math="f(v_0), \ldots, f(v_n)" /> に重複があるときは、<InlineMath math="f_\#[v_0, \ldots, v_n] = 0" /> と定める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>関係式との整合性は、置換で符号が変わることから従う。<InlineMath math="\partial f_\# = f_\# \partial" /> を、生成元 <InlineMath math="\sigma = [v_0, \ldots, v_n]" /> で確かめる。<InlineMath math="f(v_i)" /> が相異なるときは、定義から明らかである。</p>
                <p><InlineMath math="f(v_j) = f(v_k)" />（<InlineMath math="j < k" />）となる組が、ちょうど1つで、ほかに重複がないとき、<InlineMath math="f_\# \sigma = 0" /> である。一方、<InlineMath math="\partial\sigma" /> の項のうち、<InlineMath math="f_\#" /> で消えないのは、<InlineMath math="v_j" /> を除く項 <InlineMath math="A" /> と、<InlineMath math="v_k" /> を除く項 <InlineMath math="B" /> だけである。2つの像の頂点の列は、<InlineMath math="f(v_j) = f(v_k)" /> を、位置 <InlineMath math="j" /> から位置 <InlineMath math="k - 1" /> まで動かしたもので、この巡回置換の符号は <InlineMath math="(-1)^{k-j-1}" /> である。よって、次のようになる。</p>
                <BlockMath math="(-1)^j A + (-1)^k B = (-1)^j A + (-1)^{k + k - j - 1} A = 0" />
                <p>重複が2組以上あるときは、<InlineMath math="\partial\sigma" /> のどの項の像にも、重複が残るので、両辺とも0である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">符号の約束について、補足します。</p>

            <ContentBox type="remark" title="向きの選び方と符号の約束">
                <p>チェイン群の基底を具体的に取るときは、頂点に番号をつけて、番号が増える順に向きを決めるのが普通です。この約束で書くと、境界作用素は、各項に、面の位置に応じた符号 <InlineMath math="(-1)^i" /> をつけるだけの形になります。符号 <InlineMath math="(-1)^i" /> は、Theorem 2.2-1 の証明が示すように、境界の境界が打ち消し合うために必要です。この符号の約束は、第3章の特異ホモロジーや、第6章のカップ積でも、同じ形で使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>向き付き単体は、頂点の並べ方の偶奇で、向きが決まる（Definition 2.2-1）。</li>
                    <li><InlineMath math="C_n(K)" /> は、<InlineMath math="n" /> 次元単体を基底とする自由アーベル群である（Proposition 2.2-1）。</li>
                    <li>境界作用素は、交代和で定義され、<InlineMath math="\partial\partial = 0" /> を満たす（Theorem 2.2-1）。</li>
                    <li>この性質をもつ列がチェイン複体で、単体写像は鎖写像を導く（Proposition 2.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
