import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function TopologyOfComplexPlane() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                複素関数の微分や積分を論じるには、「近い」「境界」「つながっている」といった位相的な概念が必要です。複素平面は距離 <InlineMath math="|z - w|" /> をもつ平面 <InlineMath math="\mathbb{R}^2" /> そのものなので、実解析の概念がそのまま使えます。本節では、以後頻繁に用いる開集合・閉集合・領域・コンパクト集合を整理します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">開集合と閉集合</h2>

            <p>
                点の近さは、円板を用いて表します。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (円板・開集合・閉集合)">
                <p><InlineMath math="a \in \mathbb{C}" />、<InlineMath math="r > 0" /> に対し、<InlineMath math="D(a, r) = \{z \mid |z - a| < r\}" /> を中心 <InlineMath math="a" />、半径 <InlineMath math="r" /> の<b>開円板（open disk）</b>、<InlineMath math="\overline{D}(a, r) = \{z \mid |z - a| \le r\}" /> を<b>閉円板（closed disk）</b>という。<InlineMath math="D(a, \varepsilon)" /> を <InlineMath math="a" /> の<b><InlineMath math="\varepsilon" /> 近傍（<InlineMath math="\varepsilon" />-neighborhood）</b>ともいう。集合 <InlineMath math="U \subset \mathbb{C}" /> が<b>開集合（open set）</b>であるとは、各点 <InlineMath math="a \in U" /> に対してある <InlineMath math="\varepsilon > 0" /> が存在して <InlineMath math="D(a, \varepsilon) \subset U" /> となることをいう。集合 <InlineMath math="F" /> の補集合 <InlineMath math="\mathbb{C} \setminus F" /> が開集合であるとき、<InlineMath math="F" /> を<b>閉集合（closed set）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (開集合と閉集合の例)">
                <p>開円板 <InlineMath math="D(a, r)" /> は開集合である。実際 <InlineMath math="z \in D(a, r)" /> に対し <InlineMath math="\varepsilon = r - |z - a| > 0" /> とおくと、<InlineMath math="|w - z| < \varepsilon" /> なら三角不等式より <InlineMath math="|w - a| \le |w - z| + |z - a| < r" /> となる。同様に、<InlineMath math="|z - a| > r" /> なる <InlineMath math="z" /> に対して <InlineMath math="\varepsilon = |z - a| - r" /> とおけば <InlineMath math="D(z, \varepsilon)" /> は <InlineMath math="\overline{D}(a, r)" /> と交わらないので、閉円板は閉集合である。上半平面 <InlineMath math="H = \{z \mid \mathrm{Im}\, z > 0\}" /> は、<InlineMath math="z \in H" /> に対し <InlineMath math="\varepsilon = \mathrm{Im}\, z" /> とおけば <InlineMath math="|w - z| < \varepsilon" /> のとき <InlineMath math="\mathrm{Im}\, w \ge \mathrm{Im}\, z - |w - z| > 0" /> となるので開集合である。</p>

            </ContentBox>

            <p>
                集合の「縁」を表す概念も定義しておきます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-2 (境界点・集積点・閉包)">
                <p><InlineMath math="S \subset \mathbb{C}" /> とする。点 <InlineMath math="a" /> が <InlineMath math="S" /> の<b>内点（interior point）</b>であるとは、ある <InlineMath math="\varepsilon > 0" /> で <InlineMath math="D(a, \varepsilon) \subset S" /> となることをいう。点 <InlineMath math="a" /> の任意の <InlineMath math="\varepsilon" /> 近傍が <InlineMath math="S" /> の点と <InlineMath math="S" /> に属さない点の両方を含むとき、<InlineMath math="a" /> を <InlineMath math="S" /> の<b>境界点（boundary point）</b>といい、境界点全体を <InlineMath math="S" /> の<b>境界（boundary）</b> <InlineMath math="\partial S" /> という。<InlineMath math="S \cup \partial S" /> を <InlineMath math="S" /> の<b>閉包（closure）</b>といい <InlineMath math="\overline{S}" /> で表す。点 <InlineMath math="a" /> の任意の <InlineMath math="\varepsilon" /> 近傍が <InlineMath math="a" /> 以外の <InlineMath math="S" /> の点を含むとき、<InlineMath math="a" /> を <InlineMath math="S" /> の<b>集積点（accumulation point）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (境界と集積点)">
                <p><InlineMath math="S = D(0, 1)" /> の境界は単位円周 <InlineMath math="\{|z| = 1\}" /> であり、閉包は閉円板 <InlineMath math="\overline{D}(0, 1)" /> である。実際 <InlineMath math="|a| = 1" /> なら、<InlineMath math="a" /> の任意の近傍は <InlineMath math="(1 - t)a" />（<InlineMath math="t > 0" /> が小さい）という <InlineMath math="S" /> の点と、<InlineMath math="(1 + t)a" /> という <InlineMath math="S" /> 外の点を含む。<InlineMath math="|a| < 1" /> や <InlineMath math="|a| > 1" /> の点は、Example 1.4-1 より境界点でない。集合 <InlineMath math="S = \{1/n \mid n = 1, 2, \ldots\}" /> の集積点は <InlineMath math="0" /> だけである。<InlineMath math="0" /> の任意の近傍は十分大きな <InlineMath math="n" /> に対する <InlineMath math="1/n" /> を含むが、<InlineMath math="0" /> 以外の点 <InlineMath math="a" /> については、<InlineMath math="a" /> の小さな近傍に含まれる <InlineMath math="1/n" /> は高々1つだからである。</p>

            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>境界点と集積点。単位円周上の点 <InlineMath math="a" /> の近傍は、内側の点 <InlineMath math="(1-t)a" /> と外側の点 <InlineMath math="(1+t)a" /> を含む。集合 <InlineMath math="\{1/n\}" /> の集積点は <InlineMath math="0" /> だけである。</>}>
                <Fig1_4_1 />
            </Figure>

            <p>
                閉集合は、点列の極限について閉じている集合として特徴づけられます。この特徴づけは証明の中で頻繁に使います。点列の収束は §2.2 で改めて定義しますが、ここでは <InlineMath math="|z_n - a| \to 0" /> の意味で用います。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (閉集合の点列による特徴づけ)">
                <p><InlineMath math="F \subset \mathbb{C}" /> が閉集合であるための必要十分条件は、<InlineMath math="F" /> の点からなる点列 <InlineMath math="z_n" /> が <InlineMath math="a" /> に収束するとき、常に <InlineMath math="a \in F" /> となることである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> が閉集合で、<InlineMath math="z_n \in F" />、<InlineMath math="z_n \to a" /> とする。<InlineMath math="a \notin F" /> と仮定すると、<InlineMath math="\mathbb{C} \setminus F" /> は開集合なので <InlineMath math="D(a, \varepsilon) \cap F = \emptyset" /> となる <InlineMath math="\varepsilon > 0" /> がある。一方、十分大きな <InlineMath math="n" /> では <InlineMath math="|z_n - a| < \varepsilon" /> となり <InlineMath math="z_n \in D(a, \varepsilon) \cap F" /> なので矛盾する。</p>
                <p className="mt-2">逆に条件が成り立つとし、<InlineMath math="\mathbb{C} \setminus F" /> が開集合でないと仮定する。するとある <InlineMath math="a \notin F" /> があり、どの <InlineMath math="n" /> に対しても <InlineMath math="D(a, 1/n)" /> は <InlineMath math="F" /> の点 <InlineMath math="z_n" /> を含む。このとき <InlineMath math="|z_n - a| < 1/n" /> より <InlineMath math="z_n \to a" /> であり、条件から <InlineMath math="a \in F" /> となって矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでの概念は、点の集合の形を述べるためのものでした。次は、関数を定義する場所として適した集合と、最大値や収束部分列の存在を保証する集合を取り出します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">領域とコンパクト集合</h2>

            <p>
                複素関数を考える舞台は、多くの場合「つながった開集合」です。2点を結ぶ道として、ここでは扱いやすい折れ線を用います。
            </p>

            <ContentBox type="definition" title="Definition 1.4-3 (領域)">
                <p>点 <InlineMath math="z_0, z_1, \ldots, z_m" /> を順に線分 <InlineMath math="[z_{k-1}, z_k] = \{(1 - t)z_{k-1} + tz_k \mid 0 \le t \le 1\}" /> で結んだ図形を、<InlineMath math="z_0" /> と <InlineMath math="z_m" /> を結ぶ<b>折れ線（polygonal path）</b>という。空でない開集合 <InlineMath math="U" /> の任意の2点が、<InlineMath math="U" /> に含まれる折れ線で結べるとき、<InlineMath math="U" /> を<b>領域（domain）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (領域の例)">
                <p>円板 <InlineMath math="D(a, r)" /> と上半平面は、任意の2点を結ぶ線分が含まれるので領域である。円環 <InlineMath math="\{1 < |z| < 2\}" /> は、2点 <InlineMath math="z, w" /> をそれぞれ円周 <InlineMath math="|z| = 3/2" /> 上の点へ半径方向の線分で結び、その円周に内接する正多角形の辺をたどることで折れ線で結べるので、領域である。同様に <InlineMath math="\mathbb{C} \setminus \{0\}" /> も領域である。一方 <InlineMath math="\{z \mid |z| \neq 1\}" /> は開集合だが、<InlineMath math="0" /> と <InlineMath math="2" /> を結ぶ折れ線は、<InlineMath math="|z|" /> が折れ線上で連続に <InlineMath math="0" /> から <InlineMath math="2" /> まで変わるので中間値の定理により <InlineMath math="|z| = 1" /> の点を通り、領域ではない。</p>

            </ContentBox>

            <p>
                領域の「つながっている」という性質は、次の形で使います。この命題により、ある性質が成り立つ点の集合が開かつ閉であることを示せば、領域全体で成り立つことがわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (領域の連結性)">
                <p><InlineMath math="U" /> を領域とし、<InlineMath math="A \subset U" /> が空でないとする。<InlineMath math="A" /> と <InlineMath math="U \setminus A" /> がともに開集合ならば、<InlineMath math="A = U" /> である。とくに、<InlineMath math="U" /> 上の関数 <InlineMath math="f" /> が局所定数（各点の近傍で定数）ならば、<InlineMath math="f" /> は <InlineMath math="U" /> 上で定数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in A" /> をとり、<InlineMath math="b \in U" /> を任意とする。<InlineMath math="a" /> と <InlineMath math="b" /> を結ぶ <InlineMath math="U" /> 内の折れ線をとり、線分を1つずつたどって、線分 <InlineMath math="[p, q] \subset U" /> について <InlineMath math="p \in A" /> なら <InlineMath math="q \in A" /> であることを示せば十分である。<InlineMath math="\gamma(t) = (1 - t)p + tq" /> とし、<InlineMath math="s = \sup\{t \in [0, 1] \mid \gamma([0, t]) \subset A\}" /> とおく。<InlineMath math="A" /> は開集合で <InlineMath math="p \in A" /> なので <InlineMath math="s > 0" /> である。<InlineMath math="\gamma(s) \in U \setminus A" /> と仮定すると、<InlineMath math="U \setminus A" /> が開集合なので <InlineMath math="\gamma(s)" /> のある近傍が <InlineMath math="U \setminus A" /> に含まれ、<InlineMath math="s" /> に近い <InlineMath math="t < s" /> でも <InlineMath math="\gamma(t) \notin A" /> となって上限の定義に反する。よって <InlineMath math="\gamma(s) \in A" /> である。<InlineMath math="s < 1" /> なら、<InlineMath math="A" /> が開集合なので <InlineMath math="\gamma(s)" /> のある近傍が <InlineMath math="A" /> に含まれ、<InlineMath math="s" /> より少し大きな <InlineMath math="t" /> についても <InlineMath math="\gamma([0, t]) \subset A" /> となって矛盾する。したがって <InlineMath math="s = 1" /> で <InlineMath math="q = \gamma(1) \in A" /> である。</p>
                <p className="mt-2">後半について、<InlineMath math="a \in U" /> を固定し <InlineMath math="A = \{z \in U \mid f(z) = f(a)\}" /> とおく。局所定数性より、<InlineMath math="A" /> の点の近傍は <InlineMath math="A" /> に含まれ、<InlineMath math="U \setminus A" /> の点の近傍は <InlineMath math="U \setminus A" /> に含まれる。<InlineMath math="a \in A" /> なので前半より <InlineMath math="A = U" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                次に、解析学の議論の要となるコンパクト性を定義します。
            </p>

            <ContentBox type="definition" title="Definition 1.4-4 (有界集合とコンパクト集合)">
                <p>集合 <InlineMath math="S \subset \mathbb{C}" /> が<b>有界（bounded）</b>であるとは、ある <InlineMath math="M > 0" /> に対して <InlineMath math="S \subset \overline{D}(0, M)" /> となることをいう。有界な閉集合を<b>コンパクト集合（compact set）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (コンパクト集合の例)">
                <p>閉円板 <InlineMath math="\overline{D}(a, r)" /> と円周 <InlineMath math="\{|z - a| = r\}" /> は有界な閉集合なのでコンパクトである（円周が閉集合であることは、補集合が開円板と閉円板の補集合の和であることからわかる）。開円板 <InlineMath math="D(0, 1)" /> は有界だが、<InlineMath math="z_n = 1 - 1/n" /> は <InlineMath math="D(0, 1)" /> の点列で、<InlineMath math="D(0, 1)" /> に属さない <InlineMath math="1" /> に収束するので、Proposition 1.4-1 より閉集合でなく、コンパクトでない。実軸は閉集合だが有界でないので、コンパクトでない。</p>

            </ContentBox>

            <p>
                実解析では、有界閉集合についてハイネ＝ボレルの定理（開被覆による特徴づけ）やボルツァーノ＝ワイエルシュトラスの定理が基本になります。本トピックで使うのは次の形です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ボルツァーノ＝ワイエルシュトラスの定理)">
                <p>(1) 有界な複素数列は収束する部分列をもつ。</p>
                <p className="mt-2">(2) <InlineMath math="K" /> がコンパクト集合なら、<InlineMath math="K" /> の点列は <InlineMath math="K" /> の点に収束する部分列をもつ。</p>
                <p className="mt-2">(3) コンパクト集合 <InlineMath math="K" /> 上の連続な実数値関数は、<InlineMath math="K" /> 上で最大値と最小値をとる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="z_n = x_n + iy_n" /> が有界なら、<InlineMath math="|x_n| \le |z_n|" />、<InlineMath math="|y_n| \le |z_n|" /> より実数列 <InlineMath math="x_n" />、<InlineMath math="y_n" /> も有界である。実数のボルツァーノ＝ワイエルシュトラスの定理（実解析）より、<InlineMath math="x_n" /> の収束部分列 <InlineMath math="x_{n_k} \to a" /> がとれ、さらに <InlineMath math="y_{n_k}" /> の収束部分列 <InlineMath math="y_{n_{k_j}} \to b" /> がとれる。このとき <InlineMath math="|z_{n_{k_j}} - (a + bi)| \le |x_{n_{k_j}} - a| + |y_{n_{k_j}} - b| \to 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="K" /> は有界なので (1) より収束部分列があり、<InlineMath math="K" /> は閉集合なので Proposition 1.4-1 よりその極限は <InlineMath math="K" /> に属する。</p>
                <p className="mt-2">(3) <InlineMath math="f" /> を <InlineMath math="K" /> 上の連続な実数値関数とする。<InlineMath math="f" /> が上に有界でないとすると <InlineMath math="f(z_n) > n" /> となる <InlineMath math="z_n \in K" /> があり、(2) の収束部分列 <InlineMath math="z_{n_k} \to a \in K" /> について連続性から <InlineMath math="f(z_{n_k}) \to f(a)" /> となって、<InlineMath math="f(z_{n_k}) > n_k" /> に矛盾する。よって <InlineMath math="\displaystyle M = \sup_K f" /> は有限であり、<InlineMath math="f(z_n) > M - 1/n" /> となる <InlineMath math="z_n" /> をとって同様に部分列の極限 <InlineMath math="a" /> をとると <InlineMath math="f(a) = M" /> となる。最小値は <InlineMath math="-f" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                コンパクト性のもう1つの重要な帰結として、開集合に含まれるコンパクト集合は、開集合の境界から一定の距離だけ離れています。
            </p>

            <ContentBox type="remark" title="コンパクト集合と開集合の距離">
                <p>コンパクト集合 <InlineMath math="K" /> が開集合 <InlineMath math="U" /> に含まれるとき、ある <InlineMath math="\varepsilon > 0" /> が存在して、<InlineMath math="K" /> のどの点 <InlineMath math="z" /> についても <InlineMath math="D(z, \varepsilon) \subset U" /> となります。実際、そのような <InlineMath math="\varepsilon" /> がなければ、<InlineMath math="D(z_n, 1/n) \not\subset U" /> となる <InlineMath math="z_n \in K" /> がとれます。Theorem 1.4-1 (2) より部分列が <InlineMath math="a \in K" /> に収束し、<InlineMath math="U" /> は開集合なので <InlineMath math="D(a, 2\delta) \subset U" /> となる <InlineMath math="\delta > 0" /> がありますが、<InlineMath math="|z_{n_k} - a| < \delta" /> かつ <InlineMath math="1/n_k < \delta" /> となる <InlineMath math="k" /> では <InlineMath math="D(z_{n_k}, 1/n_k) \subset D(a, 2\delta) \subset U" /> となり矛盾します。たとえば閉円板 <InlineMath math="\overline{D}(c, r)" /> が <InlineMath math="U" /> に含まれれば、少し大きな開円板 <InlineMath math="D(c, r + \varepsilon)" /> も <InlineMath math="U" /> に含まれます。この事実は Chapter 4 以降の証明で繰り返し用います。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>開集合は各点の近傍を含む集合、閉集合は補集合が開集合である集合であり、閉集合は点列の極限について閉じている。</li>
                    <li>領域は任意の2点を折れ線で結べる空でない開集合であり、開かつ閉な空でない部分集合は全体に一致する。</li>
                    <li>コンパクト集合は有界閉集合であり、点列は収束部分列をもち、連続な実数値関数は最大値と最小値をとる。</li>
                    <li>開集合に含まれるコンパクト集合は、開集合の境界から正の距離だけ離れている。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
