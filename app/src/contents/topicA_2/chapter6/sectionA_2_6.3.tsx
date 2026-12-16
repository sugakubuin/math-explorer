import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1, Fig6_3_2 } from '../figures/Figures';

export default function TopologicalCombinatorics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">地球上には、ちょうど裏側にある2地点で、気温も気圧も等しいような組が必ずあります。これは、ボルスク＝ウラムの定理という位相幾何学の定理の帰結です。一見、組合せ論とは無関係に思えるこの定理が、グラフの彩色数という純粋に組合せ論的な問題を解く鍵になったことから、位相的組合せ論という分野が生まれました。</p>

            <p className="leading-relaxed">この節では、球面とその上の連続写像を準備して、ボルスク＝ウラムの定理を述べます。1次元の場合は中間値の定理で証明し、一般の場合は証明の方針だけを述べます。そのうえで、この定理から、クネーザーが1955年に予想し、ロヴァースが1978年に解決したクネーザーグラフの彩色数を、グリーンによる短い証明で決定します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボルスク＝ウラムの定理</h2>

            <p className="leading-relaxed">平面のベクトルや空間のベクトルと同じく、<InlineMath math="d" /> 個の実数の組 <InlineMath math="x = (x_1, \ldots, x_d)" /> の全体 <InlineMath math="\mathbb{R}^d" /> を考えます。長さは <InlineMath math="|x| = \sqrt{x_1^2 + \cdots + x_d^2}" />、内積は <InlineMath math="\displaystyle\langle x, y \rangle = \sum_i x_iy_i" /> で定めます。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (球面、対蹠点、連続写像、開集合と閉集合)">
                <p><InlineMath math="n \ge 1" /> に対して、次の集合を <InlineMath math="n" /> 次元の <b>球面（sphere）</b>という。<InlineMath math="S^1" /> は円周、<InlineMath math="S^2" /> はふつうの球面である。</p>
                <BlockMath math="S^n = \{x \in \mathbb{R}^{n+1} : |x| = 1\}" />
                <p><InlineMath math="x \in S^n" /> に対して、<InlineMath math="-x" /> を <InlineMath math="x" /> の <b>対蹠点（たいせきてん、antipodal point）</b>という。</p>
                <p className="mt-2">写像 <InlineMath math="f \colon S^n \to \mathbb{R}^m" /> が <b>連続</b>であるとは、各 <InlineMath math="a \in S^n" /> と各 <InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="|x - a| < \delta" /> をみたすすべての <InlineMath math="x \in S^n" /> で <InlineMath math="|f(x) - f(a)| < \varepsilon" /> となる <InlineMath math="\delta > 0" /> があることをいう。</p>
                <p className="mt-2"><InlineMath math="U \subset S^n" /> が <b>開集合（open set）</b>であるとは、各 <InlineMath math="a \in U" /> に対して、<InlineMath math="|x - a| < \delta" /> をみたす <InlineMath math="x \in S^n" /> がすべて <InlineMath math="U" /> に属するような <InlineMath math="\delta > 0" /> があることをいう。補集合 <InlineMath math="S^n \setminus F" /> が開集合であるような <InlineMath math="F" /> を <b>閉集合（closed set）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (円周上の気温)">
                <p>赤道を円周 <InlineMath math="S^1" /> とみなし、各地点 <InlineMath math="x" /> の気温を <InlineMath math="T(x)" /> とすると、<InlineMath math="T \colon S^1 \to \mathbb{R}" /> は連続写像と考えられる。近い地点の気温は近いからである。<InlineMath math="x" /> と <InlineMath math="-x" /> は、赤道上で地球の中心をはさんで向かい合う2地点である。また、<InlineMath math="\{x \in S^1 : T(x) > 20\}" /> は開集合、<InlineMath math="\{x \in S^1 : T(x) \ge 20\}" /> は閉集合である。</p>
            </ContentBox>

            <p className="leading-relaxed">円周上の気温について、向かい合う2地点で気温が等しい組が必ずある、というのがボルスク＝ウラムの定理の1次元の場合です。一般の次元では、次のように述べられます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (ボルスク＝ウラムの定理)">
                <p>連続写像 <InlineMath math="f \colon S^n \to \mathbb{R}^n" /> に対して、次をみたす <InlineMath math="x \in S^n" /> が存在する。</p>
                <BlockMath math="f(x) = f(-x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 1" /> の場合を示す。<InlineMath math="g(x) = f(x) - f(-x)" /> とおくと、<InlineMath math="g" /> は連続で <InlineMath math="g(-x) = -g(x)" /> をみたす。<InlineMath math="h(\theta) = g(\cos\theta, \sin\theta)" /> とおくと、<InlineMath math="h" /> は実数の連続関数で、<InlineMath math="(\cos(\theta + \pi), \sin(\theta + \pi)) = -(\cos\theta, \sin\theta)" /> より <InlineMath math="h(\pi) = -h(0)" /> である。<InlineMath math="h(0) = 0" /> なら <InlineMath math="x = (1, 0)" /> でよい。そうでなければ <InlineMath math="h(0)" /> と <InlineMath math="h(\pi)" /> は符号が異なるので、中間値の定理より <InlineMath math="h(\theta) = 0" /> となる <InlineMath math="\theta \in (0, \pi)" /> があり、<InlineMath math="x = (\cos\theta, \sin\theta)" /> が求めるものである。</p>
                <p className="mt-2">一般の <InlineMath math="n" /> については方針だけを述べる。<InlineMath math="f(x) \ne f(-x)" /> がすべての <InlineMath math="x" /> で成り立つと仮定すると、<InlineMath math="(f(x) - f(-x))/|f(x) - f(-x)|" /> は、<InlineMath math="S^n" /> から <InlineMath math="S^{n-1}" /> への連続写像で、対蹠点を対蹠点に写す。位相幾何学の「写像度」を使うと、そのような写像は存在しないことが示せる（<InlineMath math="n = 1" /> では、<InlineMath math="S^0" /> が2点からなるので、中間値の定理がこれにあたる）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>Theorem 6.3-1 の <InlineMath math="n = 1" /> の場合。円周上の関数 <InlineMath math="g(x) = f(x) - f(-x)" /> は、<InlineMath math="x" /> と <InlineMath math="-x" /> で符号が逆になる。半周する間に符号が変わるので、途中に <InlineMath math="g = 0" /> の点がある</>}>
                <Fig6_3_1 />
            </Figure>

            <p className="leading-relaxed">図の議論は、半周の間に符号が変わる連続関数が0になる、という中間値の定理そのものです。組合せ論に応用するときは、次の、球面を覆う集合についての形が使いやすくなります。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (球面の被覆)">
                <p><InlineMath math="S^d" /> が、<InlineMath math="d" /> 個の開集合 <InlineMath math="U_1, \ldots, U_d" /> と1個の閉集合 <InlineMath math="F" /> の和集合であるとする。このとき、ある1つの集合が対蹠点の組 <InlineMath math="x, -x" /> をともに含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ある <InlineMath math="U_i" /> が <InlineMath math="S^d" /> 全体なら明らかなので、どの <InlineMath math="U_i" /> も <InlineMath math="S^d" /> 全体ではないとする。<InlineMath math="x \in S^d" /> と補集合 <InlineMath math="S^d \setminus U_i" /> の距離 <InlineMath math="f_i(x)" /> を、<InlineMath math="|x - y|" />（<InlineMath math="y \notin U_i" />）の下限（どの値以下でもある数のうち最大のもの）とする。</p>
                <p className="mt-2">任意の <InlineMath math="y \notin U_i" /> に対して <InlineMath math="|x - y| \le |x - x'| + |x' - y|" /> なので、<InlineMath math="f_i(x) \le |x - x'| + f_i(x')" /> であり、<InlineMath math="x, x'" /> を入れ替えて <InlineMath math="|f_i(x) - f_i(x')| \le |x - x'|" /> を得る。よって <InlineMath math="f_i" /> は連続である。<InlineMath math="x \in U_i" /> なら、<InlineMath math="U_i" /> が開集合なので <InlineMath math="f_i(x) \ge \delta > 0" /> であり、<InlineMath math="x \notin U_i" /> なら <InlineMath math="f_i(x) = 0" /> である。</p>
                <p className="mt-2"><InlineMath math="f = (f_1, \ldots, f_d) \colon S^d \to \mathbb{R}^d" /> に Theorem 6.3-1 を使うと、<InlineMath math="f(x) = f(-x)" /> となる <InlineMath math="x" /> がある。ある <InlineMath math="i" /> で <InlineMath math="f_i(x) > 0" /> なら <InlineMath math="f_i(-x) > 0" /> でもあり、<InlineMath math="x, -x \in U_i" /> である。すべての <InlineMath math="i" /> で <InlineMath math="f_i(x) = f_i(-x) = 0" /> なら、<InlineMath math="x, -x" /> はどの <InlineMath math="U_i" /> にも属さないので、ともに <InlineMath math="F" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系は、球面を開集合で覆うときの制約でした。Theorem 6.3-1 そのものの身近な帰結も見ておきます。</p>

            <ContentBox type="example" title="Example 6.3-2 (気温と気圧)">
                <p>地球の表面を <InlineMath math="S^2" /> とみなし、地点 <InlineMath math="x" /> の気温を <InlineMath math="T(x)" />、気圧を <InlineMath math="p(x)" /> とする。<InlineMath math="f(x) = (T(x), p(x))" /> は <InlineMath math="S^2" /> から <InlineMath math="\mathbb{R}^2" /> への連続写像と考えられるので、Theorem 6.3-1 より、<InlineMath math="T(x) = T(-x)" /> かつ <InlineMath math="p(x) = p(-x)" /> となる地点 <InlineMath math="x" /> がある。地球の裏側どうしで、気温も気圧も等しい2地点が存在する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クネーザー予想の解決</h2>

            <p className="leading-relaxed">クネーザーは1955年に、集合の部分集合を頂点とする、次のグラフの彩色数を予想しました。グラフと彩色数の定義は、Definition 5.1-1 と Definition 6.1-3 です。</p>

            <ContentBox type="definition" title={<span>Definition 6.3-2 (クネーザーグラフ <InlineMath math="KG(n, k)" />)</span>}>
                <p>正の整数 <InlineMath math="n, k" />（<InlineMath math="n \ge 2k - 1" />）に対して、<InlineMath math="[n]" /> の <InlineMath math="k" /> 元部分集合を頂点とし、共通部分が空である2つの部分集合を辺で結んだグラフを、<b>クネーザーグラフ（Kneser graph）</b>といい、<InlineMath math="KG(n, k)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.3-3 (<InlineMath math="KG(5, 2)" />)</span>}>
                <p><InlineMath math="KG(5, 2)" /> は、<InlineMath math="[5]" /> の2元部分集合10個を頂点とする。各頂点 <InlineMath math="\{a, b\}" /> は、残りの3元から2元を選んだ <InlineMath math="\binom{3}{2} = 3" /> 個の頂点と隣接し、辺は <InlineMath math="10 \cdot 3/2 = 15" /> 本である。このグラフは <b>ペテルセングラフ（Petersen graph）</b>と呼ばれ、外側の五角形 <InlineMath math="12, 34, 15, 23, 45" /> と内側の星形からなる図に描ける。</p>
            </ContentBox>

            <p className="leading-relaxed">彩色の上界は、各部分集合の最小の元を色にするという、素朴な塗り方から得られます。ただし、大きな元だけからなる部分集合はまとめて1色にします。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (彩色数の上界)">
                <p><InlineMath math="n \ge 2k - 1" /> のとき、次が成り立つ。</p>
                <BlockMath math="\chi(KG(n, k)) \le n - 2k + 2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = n - 2k + 2" /> とする。<InlineMath math="k" /> 元部分集合 <InlineMath math="S" /> の最小の元が <InlineMath math="m - 1" /> 以下ならその最小の元を色とし、そうでなければ色 <InlineMath math="m" /> とする。色 <InlineMath math="i \le m - 1" /> の2頂点はともに <InlineMath math="i" /> を含むので、共通部分が空でなく隣接しない。色 <InlineMath math="m" /> の頂点は <InlineMath math="\{m, m+1, \ldots, n\}" />（<InlineMath math="2k - 1" /> 個の元）の部分集合で、共通部分が空な2つの <InlineMath math="k" /> 元部分集合は <InlineMath math="2k" /> 個の元を必要とするので、やはり隣接しない。よって <InlineMath math="m" /> 彩色である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.3-2" caption={<>Example 6.3-3 のペテルセングラフ <InlineMath math="KG(5, 2)" /> と、Proposition 6.3-1 の3彩色。色1は1を含む集合、色2は最小の元が2の集合、色3は <InlineMath math="\{3, 4, 5\}" /> の部分集合</>}>
                <Fig6_3_2 />
            </Figure>

            <p className="leading-relaxed">図のペテルセングラフでは、3色が必要です。外側の五角形が奇数個の頂点の閉路なので、Example 6.1-4 と同じく2色では塗れないからです。クネーザーは、一般に上界 <InlineMath math="n - 2k + 2" /> が正確な値だと予想しました。下界の証明は、組合せ論の方法では20年以上できませんでした。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ロヴァースの定理)">
                <p><InlineMath math="n \ge 2k - 1" /> のとき、次が成り立つ。</p>
                <BlockMath math="\chi(KG(n, k)) = n - 2k + 2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 6.3-1 より、<InlineMath math="d = n - 2k + 1" /> 色の彩色がないことを示せばよい。<InlineMath math="d = 0" /> なら頂点が存在するので明らかである。<InlineMath math="d \ge 1" /> とし、<InlineMath math="d" /> 彩色があると仮定する。</p>
                <p className="mt-2">相異なる正の実数 <InlineMath math="t_1, \ldots, t_n" /> をとり、<InlineMath math="v_j = (1, t_j, t_j^2, \ldots, t_j^d)" /> を長さ1に縮めた点を <InlineMath math="S^d" /> 上に置く。原点を通る超平面 <InlineMath math="\{y : \langle a, y \rangle = 0\}" />（<InlineMath math="a \ne 0" />）に <InlineMath math="v_j" /> がのることは、<InlineMath math="t_j" /> が0でない多項式 <InlineMath math="a_0 + a_1t + \cdots + a_dt^d" /> の根であることなので、どの超平面にも高々 <InlineMath math="d" /> 個の点しかのらない。点 <InlineMath math="v_j" /> を <InlineMath math="[n]" /> の元 <InlineMath math="j" /> と同一視する。</p>
                <p className="mt-2"><InlineMath math="x \in S^d" /> に対して、開いた半球 <InlineMath math="H(x) = \{y \in S^d : \langle x, y \rangle > 0\}" /> を考える。色 <InlineMath math="i" /> の <InlineMath math="k" /> 元部分集合で、点がすべて <InlineMath math="H(x)" /> に入るものがあるような <InlineMath math="x" /> の集合を <InlineMath math="U_i" /> とし、<InlineMath math="F = S^d \setminus (U_1 \cup \cdots \cup U_d)" /> とする。不等式 <InlineMath math="\langle x, v_j \rangle > 0" /> は <InlineMath math="x" /> を少し動かしても保たれるので、<InlineMath math="U_i" /> は開集合で、<InlineMath math="F" /> は閉集合である。Corollary 6.3-1 より、ある集合が <InlineMath math="x, -x" /> をともに含む。</p>
                <p className="mt-2"><InlineMath math="x, -x \in U_i" /> なら、<InlineMath math="H(x)" /> と <InlineMath math="H(-x)" /> は共通部分をもたないので、色 <InlineMath math="i" /> の共通部分が空な2つの <InlineMath math="k" /> 元部分集合があり、それらは隣接していて彩色に反する。<InlineMath math="x, -x \in F" /> なら、<InlineMath math="H(x)" /> に <InlineMath math="k" /> 個以上の点があればそのうち <InlineMath math="k" /> 個の色で <InlineMath math="x" /> がある <InlineMath math="U_i" /> に入るので、<InlineMath math="H(x)" /> にも <InlineMath math="H(-x)" /> にも点は <InlineMath math="k - 1" /> 個以下である。残りの <InlineMath math="n - 2(k - 1) = d + 1" /> 個以上の点は超平面 <InlineMath math="\{y : \langle x, y \rangle = 0\}" /> 上にあり、点の置き方に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ペテルセングラフ（<InlineMath math="n = 5" />、<InlineMath math="k = 2" />）では <InlineMath math="d = 2" /> で、点を普通の球面 <InlineMath math="S^2" /> 上に置いて議論していることになります。証明のどこにも、色の塗り方の具体的な分析は現れません。彩色の存在を仮定すると、球面の被覆ができて、ボルスク＝ウラムの定理に矛盾するのです。</p>

            <ContentBox type="remark" title="位相的組合せ論の誕生">
                <p>ロヴァースの1978年の証明は、グラフから位相空間を作り、その空間の「連結性」の高さから彩色数の下界を得るというものでした。これは、組合せ論の問題を位相幾何学の道具で解いた最初の本格的な例で、位相的組合せ論という分野の出発点になりました。その後バーラニが短い証明を与え、2002年には当時学生だったグリーンが、この節で紹介した、さらに短い証明を見つけました。位相的な方法は、ネックレスを公平に分ける問題や、点集合の分割の問題など、多くの組合せ論の問題に応用されています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ボルスク＝ウラムの定理を述べ、1次元の場合を中間値の定理で証明しました。そこから球面の被覆についての系を導き、クネーザーグラフの彩色数が <InlineMath math="n - 2k + 2" /> であることを証明しました。これで組合せ論の学習を終えます。数え上げ、母関数、包除原理、群の作用、ラムゼー理論で学んだ考え方は、この章で眺めたように、グラフ理論、代数学、位相幾何学など、数学の多くの分野とつながっています。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ボルスク＝ウラムの定理：連続写像 <InlineMath math="f \colon S^n \to \mathbb{R}^n" /> には <InlineMath math="f(x) = f(-x)" /> となる <InlineMath math="x" /> がある</li>
                    <li><InlineMath math="n = 1" /> の場合は、<InlineMath math="g(x) = f(x) - f(-x)" /> に中間値の定理を使って示せる</li>
                    <li><InlineMath math="S^d" /> を <InlineMath math="d" /> 個の開集合と1個の閉集合で覆うと、どれかが対蹠点の組を含む</li>
                    <li>ロヴァースの定理：<InlineMath math="\chi(KG(n, k)) = n - 2k + 2" /> で、点を一般の位置に置いて系を使うと証明できる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
