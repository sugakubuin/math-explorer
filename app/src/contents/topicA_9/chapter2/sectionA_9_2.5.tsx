import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA9c } from '../figures/Figures';

export default function SimplexComplexity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">単体法は、有限回で必ず停止します。しかし、有限であることと、速いことは別です。頂点の個数は、変数と制約が増えると、指数的に増えます。単体法の反復が、頂点の個数に比例して増えるならば、大きな問題には使えません。</p>

            <p className="leading-relaxed">実際の経験では、単体法は、制約の数の数倍程度の反復で解を見つけ、非常に速い算法として使われてきました。ところが、この経験は、理論的な保証ではありません。この節では、反復の回数が、頂点の個数と同じ指数的な大きさになる例（クリー・ミンティの例）を構成し、単体法の最悪の場合の計算量が、指数的であることを示します。そのうえで、多項式時間の算法という考え方と、単体法の実際の性能について、整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クリー・ミンティの立方体</h2>

            <p className="leading-relaxed">立方体 <InlineMath math="[0, 1]^n" /> は <InlineMath math="2^n" /> 個の頂点をもちます。この立方体を少しゆがめて、すべての頂点を、目的関数が増える向きにたどる道を作ります。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (クリー・ミンティの立方体)">
                <p><InlineMath math="0 < \varepsilon < 1/2" /> とする。次の不等式で定まる <InlineMath math="\mathbb{R}^n" /> の多面体 <InlineMath math="P_n" /> を<b>クリー・ミンティの立方体</b>（Klee–Minty cube）といい、<InlineMath math="x_n" /> を最大化する LP を<b>クリー・ミンティの問題</b>という。</p>
                <BlockMath math="\begin{aligned} 0 &\le x_1 \le 1 \\ \varepsilon x_{i-1} &\le x_i \le 1 - \varepsilon x_{i-1} \\ & \qquad (i = 2, \ldots, n) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (n = 2 の場合)">
                <p><InlineMath math="n = 2" />、<InlineMath math="\varepsilon = 1/4" /> とすると、<InlineMath math="P_2" /> は、<InlineMath math="0 \le x_1 \le 1" /> と <InlineMath math="x_1 / 4 \le x_2 \le 1 - x_1 / 4" /> で定まる四角形である。頂点は <InlineMath math="(0, 0)" />、<InlineMath math="(1, 1/4)" />、<InlineMath math="(1, 3/4)" />、<InlineMath math="(0, 1)" /> の 4 つで、<InlineMath math="x_2" /> は、この順に <InlineMath math="0, 1/4, 3/4, 1" /> と増える。隣り合う頂点は、四角形の辺で結ばれている。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<><InlineMath math="n = 2" />、<InlineMath math="\varepsilon = 1/4" /> のクリー・ミンティの立方体 <InlineMath math="P_2" />。目的関数 <InlineMath math="x_2" /> の増加する順に、4 つの頂点を辺でたどる。</>}>
                <FigA9c />
            </Figure>

            <p className="leading-relaxed">この例で、頂点を <InlineMath math="(0,0) \to (1, 1/4) \to (1, 3/4) \to (0, 1)" /> の順にたどると、3 回の移動で最適解に着きます。ただし、<InlineMath math="(0, 0)" /> から <InlineMath math="(0, 1)" /> は、辺で直接結ばれているので、1 回で済む選び方もあります。したがって、問題の難しさは、どの辺を選ぶかという規則に左右されます。一般の <InlineMath math="n" /> でも、頂点の個数が <InlineMath math="2^n" /> で、すべての頂点を目的関数が増える向きにたどる道があることを証明します。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (クリー・ミンティの立方体の頂点)">
                <p><InlineMath math="0 < \varepsilon < 1/2" /> とする。</p>
                <p>(1) <InlineMath math="P_n" /> の頂点は、ちょうど <InlineMath math="2^n" /> 個である。</p>
                <p className="mt-2">(2) <InlineMath math="P_n" /> のすべての頂点を、辺で隣り合う頂点の列として、<InlineMath math="x_n" /> が真に増える順に並べられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 制約は <InlineMath math="2n" /> 本で、各 <InlineMath math="i" /> について、下側の制約 <InlineMath math="x_i \ge \varepsilon x_{i-1}" />（<InlineMath math="i = 1" /> では <InlineMath math="x_1 \ge 0" />）と、上側の制約 <InlineMath math="x_i \le 1 - \varepsilon x_{i-1}" />（<InlineMath math="i = 1" /> では <InlineMath math="x_1 \le 1" />）がある。<InlineMath math="P_n" /> では <InlineMath math="x_{i-1} \le 1" /> なので、<InlineMath math="\varepsilon x_{i-1} < 1 - \varepsilon x_{i-1}" /> で、同じ <InlineMath math="i" /> の 2 本が同時に等号になることはない。頂点では <InlineMath math="n" /> 本の一次独立な制約が等号になるので、各 <InlineMath math="i" /> について、ちょうど 1 本が等号である。</p>
                <p className="mt-2">逆に、各 <InlineMath math="i" /> で下側（<InlineMath math="L" />）か上側（<InlineMath math="U" />）かを選ぶと、<InlineMath math="x_1, x_2, \ldots, x_n" /> が順に定まる。<InlineMath math="x_{i-1} \in [0, 1]" /> ならば、<InlineMath math="x_i" /> は <InlineMath math="[0, 1]" /> に入るので、この点は <InlineMath math="P_n" /> に入り、選んだ <InlineMath math="n" /> 本の制約は、係数行列が対角成分 1 の下三角行列なので、一次独立である。したがって、選び方 <InlineMath math="2^n" /> 通りが、ちょうど頂点に対応する。</p>
                <p className="mt-2">(2) 頂点を、選び方の列 <InlineMath math="s \in \{L, U\}^n" /> と同一視する。<InlineMath math="s" /> と、1 か所だけ異なる <InlineMath math="s'" /> は、共通の <InlineMath math="n - 1" /> 本の制約が等号になるので、辺で隣り合う。そこで、次の主張を <InlineMath math="n" /> についての帰納法で示す。</p>
                <p className="mt-2">主張：<InlineMath math="P_n" /> のすべての頂点を、隣り合う 2 つが 1 か所だけ異なるような列として、<InlineMath math="x_n" /> が真に増える順に並べられる。</p>
                <p className="mt-2"><InlineMath math="n = 1" /> では、頂点 <InlineMath math="x_1 = 0, 1" /> をこの順に並べればよい。<InlineMath math="n - 1" /> で主張が成り立つとして、<InlineMath math="P_{n-1}" /> の頂点を、<InlineMath math="x_{n-1}" /> が増える順に <InlineMath math="v_0, \ldots, v_{N-1}" />（<InlineMath math="N = 2^{n-1}" />）と並べる。<InlineMath math="P_n" /> の頂点を、次の順に並べる。</p>
                <BlockMath math="(v_0, L), \ldots, (v_{N-1}, L), (v_{N-1}, U), \ldots, (v_0, U)" />
                <p className="mt-2">隣り合う 2 つは、1 か所だけ異なる。<InlineMath math="(v_k, L)" /> での <InlineMath math="x_n" /> は <InlineMath math="\varepsilon x_{n-1}(v_k)" /> で、<InlineMath math="k" /> とともに増える。つなぎ目では、<InlineMath math="t = x_{n-1}(v_{N-1}) \le 1" /> に対し、<InlineMath math="\varepsilon t < 1 - \varepsilon t" /> なので、<InlineMath math="x_n" /> は増える。後半では、<InlineMath math="(v_k, U)" /> の <InlineMath math="x_n = 1 - \varepsilon x_{n-1}(v_k)" /> が、<InlineMath math="k" /> を減らすにつれて増える。したがって、全体で <InlineMath math="x_n" /> は真に増える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明の並べ方は、グレイ符号（隣り合う符号が 1 か所だけ異なる並べ方）と同じ構造です。<InlineMath math="n = 3" /> の場合に、実際の並びを書き下します。</p>

            <ContentBox type="example" title="Example 2.5-2 (n = 3 の頂点の列)">
                <p><InlineMath math="\varepsilon = 1/4" /> とする。Example 2.5-1 の 4 頂点の列を <InlineMath math="v_0, \ldots, v_3" /> とすると、<InlineMath math="P_3" /> の 8 個の頂点は、次の順に並び、<InlineMath math="x_3" /> が真に増える。</p>
                <BlockMath math="\begin{array}{c|cccccccc} (x_1, x_2) & v_0 & v_1 & v_2 & v_3 & v_3 & v_2 & v_1 & v_0 \\ \text{選択} & L & L & L & L & U & U & U & U \\ x_3 & 0 & \tfrac{1}{16} & \tfrac{3}{16} & \tfrac{1}{4} & \tfrac{3}{4} & \tfrac{13}{16} & \tfrac{15}{16} & 1 \end{array}" />
                <p>ここで <InlineMath math="v_0 = (0, 0)" />、<InlineMath math="v_1 = (1, 1/4)" />、<InlineMath math="v_2 = (1, 3/4)" />、<InlineMath math="v_3 = (0, 1)" /> である。たとえば <InlineMath math="(v_3, U)" /> の <InlineMath math="x_3" /> は <InlineMath math="1 - 1/4 \cdot 1 = 3/4" />、<InlineMath math="(v_0, U)" /> の <InlineMath math="x_3" /> は <InlineMath math="1 - 0 = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">頂点のどの隣接ペアも、スラック変数を加えた標準形では、基底が 1 本だけ入れ替わる、単体法の 1 回の反復に当たります（どの頂点も、ちょうど <InlineMath math="n" /> 本の制約が等号なので、非退化です）。したがって、この道をたどる選び方をすれば、単体法は、<InlineMath math="2^n - 1" /> 回の反復を必要とします。クリーとミンティは 1972 年に、もう少し形をゆがめた問題で、通常の「最も負の縮小費用係数を選ぶ規則」（ダンツィークの規則）が、この道をたどってしまうことを示しました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式時間と指数時間</h2>

            <p className="leading-relaxed">Theorem 2.5-1 は、単体法の反復回数が、変数の数 <InlineMath math="n" /> の指数関数になり得ることを示します。算法の速さを、入力の大きさの関数として測る考え方を、ここで導入します。</p>

            <ContentBox type="definition" title="Definition 2.5-2 (多項式時間の算法)">
                <p>入力の大きさを <InlineMath math="L" />（数を表すのに必要なビット数の合計）とする。算法の演算回数が、ある多項式 <InlineMath math="p" /> によって <InlineMath math="p(L)" /> 以下に抑えられるとき、その算法は<b>多項式時間</b>（polynomial time）であるという。ある定数 <InlineMath math="a > 1" /> によって <InlineMath math="a^{L}" /> のように増える場合は、<b>指数時間</b>（exponential time）の算法という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-3 (指数時間と多項式時間の差)">
                <p>演算 1 回に 1 ナノ秒（<InlineMath math="10^{-9}" /> 秒）かかるとする。<InlineMath math="n = 50" /> のとき、<InlineMath math="n^3 = 125000" /> 回は約 0.1 ミリ秒だが、<InlineMath math="2^{50} \approx 1.1 \times 10^{15}" /> 回は約 13 日かかる。<InlineMath math="n = 100" /> では、<InlineMath math="2^{100} \approx 1.3 \times 10^{30}" /> 回で、約 <InlineMath math="4 \times 10^{13}" /> 年かかる。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで挙げた単体法の最悪の場合の反復回数は、指数時間でした。それでも、単体法が実用で使われ続けている理由と、多項式時間の LP の算法について、まとめます。</p>

            <ContentBox type="remark" title="単体法の実際の性能と多項式時間の算法">
                <p>実際の問題で、単体法の反復回数は、制約の数 <InlineMath math="m" /> の 2 倍から 3 倍程度であることが、経験的に知られています。この理由を説明する理論として、ある確率分布に従う入力の平均的な反復回数が、多項式であることの証明（ボルグワルトらの研究）や、最悪の入力にわずかな乱れを加えると、反復回数が多項式になる、というスムーズ解析（スピルマンとテン、2004 年）があります。</p>
                <p className="mt-2">一方、LP が多項式時間で解けることは、1979 年にハチヤンが楕円体法で、1984 年にカーマーカーが内点法で示しました。内点法は、第9章で扱います。単体法のどの選び方の規則でも、最悪の場合の計算量が多項式になるか、という問題は、未解決です。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、LP の解法として、単体法の仕組みと限界が分かりました。次の章では、LP に付随する双対問題を導入し、最適値の下界と上界を結びつける双対理論を調べます。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クリー・ミンティの立方体は <InlineMath math="2^n" /> 個の頂点をもち、すべての頂点を、辺で結ばれた目的関数が増える道でたどれる。</li>
                    <li>この道をたどる規則では、単体法の反復が <InlineMath math="2^n - 1" /> 回かかる。通常の規則でも、ゆがめた問題で、同じことが起こる（クリーとミンティ、1972 年）。</li>
                    <li>多項式時間の算法は、演算回数が入力の大きさの多項式で抑えられる算法である。</li>
                    <li>単体法は、最悪の場合は指数時間だが、実用上は速い。LP を多項式時間で解く算法は、楕円体法と内点法で与えられた。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
