import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_2 } from '../figures/Figures';

export default function SimplicialComplexesAndRealization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">胞体は柔軟な部品ですが、ホモロジー群を機械的に計算するには、部品の貼り合わせ方が、有限個のデータで完全に記述できると便利です。三角形、四面体などの単体を、辺や面で貼り合わせた単体的複体は、そのための最も基本的な枠組みです。本章では、単体的複体のホモロジー群を定義し、計算します。本節では、その舞台となる単体的複体を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単体と単体的複体</h2>

            <p className="leading-relaxed">点、線分、三角形、四面体を、一般の次元に拡張したものが単体です。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (単体)">
                <p><InlineMath math="\mathbb{R}^N" /> の点 <InlineMath math="v_0, \ldots, v_n" /> が、<b>アフィン独立（affinely independent）</b>である、すなわち、<InlineMath math="v_1 - v_0, \ldots, v_n - v_0" /> が一次独立であるとき、次の集合を、<b><InlineMath math="n" /> 次元単体（<InlineMath math="n" />-simplex）</b>という。</p>
                <BlockMath math="\sigma = [v_0, \ldots, v_n] = \Bigl\{ \sum_{i=0}^n t_i v_i : t_i \ge 0,\ \sum_{i=0}^n t_i = 1 \Bigr\}" />
                <p><InlineMath math="v_i" /> を<b>頂点（vertex）</b>、頂点の空でない部分集合が張る単体を<b>面（face）</b>という。<InlineMath math="t_i" /> の中に <InlineMath math="0" /> がないもの（全部の <InlineMath math="t_i > 0" />）の集合を、<b>開単体（open simplex）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (低次元の単体)">
                <p>0次元単体は点、1次元単体は線分、2次元単体は三角形（周と内部）、3次元単体は四面体である。<InlineMath math="\mathbb{R}^3" /> の点 <InlineMath math="e_1 = (1,0,0)" />、<InlineMath math="e_2 = (0,1,0)" />、<InlineMath math="e_3 = (0,0,1)" /> は、アフィン独立で、2次元単体（三角形）を張る。この三角形の面は、3つの頂点、3つの辺、それ自身の計7個である。</p>
            </ContentBox>

            <p className="leading-relaxed">単体は、球体と同相で、面の和集合が境界にあたります。この性質で、単体を、CW 複体の胞体として扱えます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (単体は球体と同相)">
                <p><InlineMath math="n" /> 次元単体 <InlineMath math="\sigma" /> は、閉球体 <InlineMath math="D^n" /> と同相で、同相写像は、<InlineMath math="\sigma" /> の真の面の和集合 <InlineMath math="\partial \sigma" /> を、<InlineMath math="S^{n-1}" /> に写す。また、開単体は <InlineMath math="\mathrm{int}\, D^n" /> に写る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma" /> の重心 <InlineMath math="b = \frac{1}{n+1}\sum v_i" /> を原点に平行移動し、<InlineMath math="\sigma" /> が張るアフィン空間を <InlineMath math="\mathbb{R}^n" /> と同一視する。<InlineMath math="\sigma" /> は、原点を内点にもつコンパクトな凸集合である。ミンコフスキー汎関数 <InlineMath math="\mu(x) = \inf\{ \lambda > 0 : x \in \lambda \sigma \}" /> は連続で、<InlineMath math="\mu(x) \le 1" /> と <InlineMath math="x \in \sigma" /> は同値、<InlineMath math="\mu(x) = 1" /> と <InlineMath math="x \in \partial \sigma" /> は同値である。写像 <InlineMath math="x \mapsto \mu(x)\, x / |x|" />（<InlineMath math="x \ne 0" />）、<InlineMath math="0 \mapsto 0" /> は、<InlineMath math="\sigma" /> から <InlineMath math="D^n" /> への同相写像で、<InlineMath math="\partial \sigma" /> を <InlineMath math="S^{n-1}" /> に写す。重心座標で、<InlineMath math="\partial \sigma" /> は、ある <InlineMath math="t_i = 0" /> となる点の集合、すなわち真の面の和集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単体を、面で貼り合わせた集まりが、単体的複体です。貼り合わせの条件として、2つの単体が交わるなら、共通の面で交わることを要請します。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (単体的複体)">
                <p><InlineMath math="\mathbb{R}^N" /> の有限個の単体の集合 <InlineMath math="K" /> が、次の2条件を満たすとき、<InlineMath math="K" /> を<b>単体的複体（simplicial complex）</b>という。</p>
                <p>(1) <InlineMath math="\sigma \in K" /> ならば、<InlineMath math="\sigma" /> の任意の面も <InlineMath math="K" /> に属する。</p>
                <p>(2) <InlineMath math="\sigma, \tau \in K" /> ならば、<InlineMath math="\sigma \cap \tau" /> は、空集合であるか、<InlineMath math="\sigma" /> と <InlineMath math="\tau" /> の共通の面である。</p>
                <p><InlineMath math="K" /> の <InlineMath math="n" /> 次元単体の個数を、<InlineMath math="s_n" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (単体的複体の例と反例)">
                <p>(1) Example 2.1-1 の三角形 <InlineMath math="[e_1, e_2, e_3]" /> と、そのすべての面（7個）は、単体的複体で、<InlineMath math="s_0 = 3,\ s_1 = 3,\ s_2 = 1" /> である。</p>
                <p>(2) 三角形の3つの辺と3つの頂点（6個）だけからなる集合は、単体的複体で、円周の形をしている。<InlineMath math="s_0 = 3,\ s_1 = 3" /> である。</p>
                <p>(3) 平面上の2つの三角形が、辺の一部分だけで重なる場合は、共通部分が、どちらの面でもないので、条件 (2) を満たさず、単体的複体ではない。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>単体的複体の例と反例。</>}>
                <Fig2_1_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">幾何的実現と多面体</h2>

            <p className="leading-relaxed">単体的複体の単体を、すべて合わせた集合が、位相空間としての実体です。</p>

            <ContentBox type="definition" title="Definition 2.1-3 (幾何的実現・多面体)">
                <p>単体的複体 <InlineMath math="K" /> に属する単体の和集合を、<InlineMath math="K" /> の<b>幾何的実現（geometric realization）</b>といい、<InlineMath math="|K|" /> と書く。<InlineMath math="\mathbb{R}^N" /> の部分空間としての位相を入れる。このような空間を、<b>多面体（polyhedron）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (幾何的実現の例)">
                <p>Example 2.1-2 (1) の複体の幾何的実現は、塗りつぶした三角形で、<InlineMath math="D^2" /> と同相である。(2) の複体の幾何的実現は、三角形の周で、<InlineMath math="S^1" /> と同相である。また、<InlineMath math="\mathbb{R}^4" /> の標準基底 <InlineMath math="e_1, \ldots, e_4" /> が張る3次元単体 <InlineMath math="\Delta^3" /> の、真の面の全体（4個の三角形、6個の辺、4個の頂点）の幾何的実現は、四面体の表面で、<InlineMath math="S^2" /> と同相である。</p>
            </ContentBox>

            <p className="leading-relaxed">幾何的実現は、第1章で扱った有限 CW 複体の例になります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (多面体の胞体構造)">
                <p>単体的複体 <InlineMath math="K" /> の幾何的実現 <InlineMath math="|K|" /> は、<InlineMath math="K" /> の各単体の開単体を開胞体とする有限 CW 複体である。<InlineMath math="n" /> 骨格は、次元が <InlineMath math="n" /> 以下の単体の和集合で、特に次が成り立つ。</p>
                <BlockMath math="\chi(|K|) = \sum_{n \ge 0} (-1)^n s_n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|K|" /> は、<InlineMath math="\mathbb{R}^N" /> のコンパクトな部分空間で、ハウスドルフである。異なる単体 <InlineMath math="\sigma \ne \tau" /> の開単体は、交わらない。実際、交われば、条件 (2) より <InlineMath math="\sigma \cap \tau" /> は、両方の面で、開単体の点を含むので、どちらとも一致して <InlineMath math="\sigma = \tau" /> となり、矛盾する。したがって、<InlineMath math="|K|^n" />（次元が <InlineMath math="n" /> 以下の単体の和集合）について、<InlineMath math="|K|^n \setminus |K|^{n-1}" /> は、<InlineMath math="n" /> 次元の開単体の非交和である。Proposition 2.1-1 により、各 <InlineMath math="n" /> 次元単体は <InlineMath math="D^n" /> と同相で、境界は <InlineMath math="|K|^{n-1}" /> に含まれる。Proposition 1.1-3 より、<InlineMath math="|K|^n" /> は、<InlineMath math="|K|^{n-1}" /> に <InlineMath math="n" /> 次元胞体を接着して得られる。オイラー標数は、定義より従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三角形分割と抽象単体複体</h2>

            <p className="leading-relaxed">与えられた空間が、多面体と同相であるとき、その空間の、単体による記述が得られます。</p>

            <ContentBox type="definition" title="Definition 2.1-4 (三角形分割)">
                <p>位相空間 <InlineMath math="X" /> と、単体的複体 <InlineMath math="K" /> に対し、同相写像 <InlineMath math="h : |K| \to X" /> があるとき、組 <InlineMath math="(K, h)" /> を、<InlineMath math="X" /> の<b>三角形分割（triangulation）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 (三角形分割の例)">
                <p>三角形の周は、円周 <InlineMath math="S^1" /> の三角形分割で、四面体の表面は、<InlineMath math="S^2" /> の三角形分割である。一般に、<InlineMath math="n + 1" /> 次元単体の境界（真の面の全体）は、<InlineMath math="S^n" /> の三角形分割を与える（Proposition 2.1-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">単体的複体を、ユークリッド空間の中に実際に書き込まなくても、どの頂点の集まりが単体を張るかという、組合せ的なデータだけで記述できます。</p>

            <ContentBox type="definition" title="Definition 2.1-5 (抽象単体的複体)">
                <p>有限集合 <InlineMath math="V" />（頂点集合）と、<InlineMath math="V" /> の空でない部分集合の族 <InlineMath math="\Sigma" /> で、次を満たすものの組を、<b>抽象単体的複体（abstract simplicial complex）</b>という。</p>
                <p>(1) <InlineMath math="v \in V" /> ならば、<InlineMath math="\{v\} \in \Sigma" /> である。</p>
                <p>(2) <InlineMath math="S \in \Sigma" /> で、空でない <InlineMath math="T \subset S" /> ならば、<InlineMath math="T \in \Sigma" /> である。</p>
                <p><InlineMath math="\Sigma" /> の元 <InlineMath math="S" /> を、<InlineMath math="(|S| - 1)" /> 次元単体という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-5 (抽象単体的複体の例)">
                <p><InlineMath math="V = \{1, 2, 3\}" />、<InlineMath math="\Sigma = \{\{1\}, \{2\}, \{3\}, \{1,2\}, \{1,3\}, \{2,3\}\}" /> は、三角形の周（円周）を表す抽象単体的複体である。これに <InlineMath math="\{1,2,3\}" /> を加えると、塗りつぶした三角形を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">どの抽象単体的複体も、標準基底を頂点とすれば、実際の単体的複体として実現できます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-3 (抽象単体的複体の実現)">
                <p><InlineMath math="(V, \Sigma)" /> を抽象単体的複体とし、<InlineMath math="V = \{1, \ldots, m\}" /> とする。<InlineMath math="\mathbb{R}^m" /> の標準基底 <InlineMath math="e_1, \ldots, e_m" /> について、<InlineMath math="S \in \Sigma" /> に単体 <InlineMath math="[e_i : i \in S]" /> を対応させた集合 <InlineMath math="K_\Sigma" /> は、単体的複体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>標準基底はアフィン独立なので、各 <InlineMath math="[e_i : i \in S]" /> は単体である。条件 (1) は、Definition 2.1-5 の (2) から従う。2つの単体の交わりは、次のように計算できる。</p>
                <BlockMath math="[e_i : i \in S] \cap [e_j : j \in T] = [e_k : k \in S \cap T]" />
                <p>実際、点 <InlineMath math="x = (x_1, \ldots, x_m)" /> が <InlineMath math="[e_i : i \in S]" /> に入る必要十分条件は、すべての成分が <InlineMath math="x_k \ge 0" />、<InlineMath math="\sum x_k = 1" /> で、<InlineMath math="S" /> の外で <InlineMath math="x_k = 0" /> となることである。したがって、2つの単体の両方に入る条件は、<InlineMath math="S \cap T" /> の外で <InlineMath math="x_k = 0" /> となることで、これは <InlineMath math="[e_k : k \in S \cap T]" /> に属することと同値である。<InlineMath math="S \cap T = \emptyset" /> ならば、<InlineMath math="\sum x_k = 1" /> が成り立たないので、交わりは空である。右辺は、<InlineMath math="S \cap T \ne \emptyset" /> なら、両者の共通の面である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単体的複体を使うことの利点と限界について、補足します。</p>

            <ContentBox type="remark" title="単体的複体の限界と一般化">
                <p>単体的複体は、記述が厳密で計算しやすい反面、必要な単体の個数が多くなる傾向があります。たとえば、トーラスを単体的複体として表すには、最低7個の頂点が必要です。一方、CW 複体では、頂点1個、辺2個、面1個で足ります。この差を埋めるために、辺や面の貼り合わせを緩めた <InlineMath math="\Delta" /> 複体や、単体的集合が使われます。本章では、まず単体的複体で、ホモロジーの基本的な考え方をつかみます。第5章で CW 複体のホモロジーを定義すると、計算は大幅に簡単になります。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単体は、アフィン独立な点の凸包で、球体と同相である（Definition 2.1-1, Proposition 2.1-1）。</li>
                    <li>単体的複体は、面について閉じ、交わりが共通の面になる単体の有限集合である（Definition 2.1-2）。</li>
                    <li>幾何的実現 <InlineMath math="|K|" /> は、開単体を胞体とする有限 CW 複体である（Proposition 2.1-2）。</li>
                    <li>抽象単体的複体は、頂点の組合せだけで記述され、標準基底で実現できる（Proposition 2.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
