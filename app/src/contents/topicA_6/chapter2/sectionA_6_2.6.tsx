import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DualCodeAndMacWilliams() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">線形空間には、内積があれば、直交補空間を考えられます。有限体上でも、成分ごとの積の和を内積として、符号 <InlineMath math="C" /> と直交する語全体が、新しい符号をなします。これが双対符号です。生成行列と検査行列の役割を入れ替えたものが、双対符号の生成行列と検査行列になる、という美しい対応があります。</p>

            <p className="leading-relaxed">この節では、まず双対符号を定め、その次元と、二重双対が元の符号に戻ることを示します。次に、符号の重みの分布を、多項式 <InlineMath math="W_C(x, y)" /> にまとめ、符号と双対符号の重みの分布が、マクウィリアムス恒等式で結ばれることを証明します。これを使うと、一方の重み分布から、他方の重み分布が計算できます。最後に、ハミング符号の双対であるシンプレックス符号の重みが、すべて等しいことを見ます。以下、符号は 2 元とします（<InlineMath math="q" /> 元の一般化は、証明の指標を取りかえれば同様にできます）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対符号</h2>

            <p className="leading-relaxed">有限体上の内積は、実数の内積と違って、<InlineMath math="x \cdot x = 0" /> となる零でない <InlineMath math="x" /> が存在します（たとえば 2 元の <InlineMath math="x = 11" />）。そのため、符号と、その双対符号が、重なることもあります。</p>

            <ContentBox type="definition" title="Definition 2.6-1 (内積と双対符号)">
                <p><InlineMath math="x, y \in \mathbb{F}_q^n" /> の<b>内積（inner product）</b>を、<InlineMath math="\displaystyle x \cdot y = \sum_{i=1}^{n} x_i y_i \in \mathbb{F}_q" /> と定める。線形符号 <InlineMath math="C" /> に対して、</p>
                <BlockMath math="C^\perp = \{ y \in \mathbb{F}_q^n : x \cdot y = 0 \ (\forall x \in C) \}" />
                <p>を、<InlineMath math="C" /> の<b>双対符号（dual code）</b>という。<InlineMath math="C = C^\perp" /> のとき、<InlineMath math="C" /> を<b>自己双対符号（self-dual code）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-1 (双対符号の例)">
                <p>(1) 3 回繰り返し符号 <InlineMath math="\{000, 111\}" /> の双対符号は、<InlineMath math="111 \cdot y = y_1 + y_2 + y_3 = 0" /> を満たす <InlineMath math="y" /> の全体、すなわち、長さ 3 の偶数重み符号である。</p>
                <p className="mt-2">(2) <InlineMath math="C = \{0000, 1100, 0011, 1111\}" /> は、2 次元の部分空間で、<InlineMath math="1100 \cdot 1100 = 0" />、<InlineMath math="1100 \cdot 0011 = 0" />、<InlineMath math="0011 \cdot 0011 = 0" /> から、<InlineMath math="C \subseteq C^\perp" /> である。<InlineMath math="C^\perp" /> の次元は、次の定理から <InlineMath math="4 - 2 = 2" /> なので、<InlineMath math="C = C^\perp" /> で、<InlineMath math="C" /> は自己双対符号である。</p>
            </ContentBox>

            <p className="leading-relaxed">双対符号の次元と、二重双対を求めます。証明のカギは、符号 <InlineMath math="C" /> が、生成行列の零空間として、双対符号 <InlineMath math="C^\perp" /> が、検査行列の行空間として、書けることです。</p>

            <ContentBox type="theorem" title="Theorem 2.6-1 (双対符号の次元と二重双対)">
                <p><InlineMath math="[n, k]_q" /> 線形符号 <InlineMath math="C" /> が、生成行列 <InlineMath math="G" />、検査行列 <InlineMath math="H" /> をもつとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="C^\perp" /> は <InlineMath math="[n, n - k]_q" /> 線形符号で、<InlineMath math="H" /> を生成行列、<InlineMath math="G" /> を検査行列にもつ。</p>
                <p>(2) <InlineMath math="(C^\perp)^\perp = C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="y \in C^\perp" /> は、<InlineMath math="G" /> のすべての行との内積が 0、つまり <InlineMath math="G y^T = 0" /> と同値である。したがって <InlineMath math="C^\perp" /> は <InlineMath math="G" />（階数 <InlineMath math="k" />）の零空間で、次元は <InlineMath math="n - k" /> であり、<InlineMath math="G" /> を検査行列にもつ。</p>
                <p className="mt-2"><InlineMath math="H" /> の各行 <InlineMath math="h" /> は、<InlineMath math="C" /> の符号語 <InlineMath math="x" /> すべてについて <InlineMath math="h \cdot x = 0" /> を満たすので、<InlineMath math="h \in C^\perp" /> である。<InlineMath math="H" /> の <InlineMath math="n - k" /> 本の行は一次独立で、<InlineMath math="\dim C^\perp = n - k" /> なので、<InlineMath math="H" /> の行は <InlineMath math="C^\perp" /> の基底であり、<InlineMath math="H" /> は <InlineMath math="C^\perp" /> の生成行列である。</p>
                <p className="mt-2">(2) <InlineMath math="C^\perp" /> の定義から、<InlineMath math="C" /> の任意の元は <InlineMath math="C^\perp" /> の元と直交するので、<InlineMath math="C \subseteq (C^\perp)^\perp" /> である。(1) を <InlineMath math="C^\perp" /> に使うと、<InlineMath math="\dim (C^\perp)^\perp = n - (n - k) = k = \dim C" /> であり、一方が他方に含まれて次元が等しいので、一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、生成行列と検査行列が、符号と双対符号で入れ替わることを述べています。ハミング符号で確かめてみましょう。</p>

            <ContentBox type="example" title="Example 2.6-2 (ハミング符号の双対)">
                <p>Example 2.5-1 の <InlineMath math="\mathrm{Ham}(3)" /> の検査行列 <InlineMath math="H" /> は <InlineMath math="3 \times 7" /> 行列である。Theorem 2.6-1 により、<InlineMath math="H" /> の 3 本の行が、双対符号 <InlineMath math="\mathrm{Ham}(3)^\perp" /> の基底で、これは <InlineMath math="[7, 3]" /> 符号である。<InlineMath math="H" /> の行の和をとって得られる 8 つの語を調べると、零語のほかは、すべて重み 4 であることがわかる（Example 2.6-5）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">重み計数多項式とマクウィリアムス恒等式</h2>

            <p className="leading-relaxed">符号の性質を、重みごとに符号語を数えた表（重み分布）で調べることがよくあります。この表を、多項式の係数として、1 つの式にまとめたものが、重み計数多項式です。</p>

            <ContentBox type="definition" title="Definition 2.6-2 (重み分布と重み計数多項式)">
                <p>長さ <InlineMath math="n" /> の符号 <InlineMath math="C" /> の重み <InlineMath math="i" /> の符号語の個数を <InlineMath math="A_i" /> とする。数列 <InlineMath math="(A_0, A_1, \ldots, A_n)" /> を<b>重み分布（weight distribution）</b>、次の 2 変数多項式を<b>重み計数多項式（weight enumerator）</b>という。</p>
                <BlockMath math="W_C(x, y) = \sum_{i=0}^{n} A_i\, x^{n-i} y^i" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-3 (重み計数多項式の例)">
                <p>3 回繰り返し符号は <InlineMath math="A_0 = 1" />、<InlineMath math="A_3 = 1" /> なので、<InlineMath math="W = x^3 + y^3" /> である。長さ 3 の偶数重み符号は、<InlineMath math="A_0 = 1" />、<InlineMath math="A_2 = 3" /> なので、<InlineMath math="W = x^3 + 3xy^2" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathrm{Ham}(3)" /> の 16 個の符号語を調べると、重みが 0 のものが 1 個、3 のものが 7 個、4 のものが 7 個、7 のものが 1 個ある。重み計数多項式は次のとおりである。</p>
                <BlockMath math="W = x^7 + 7x^4y^3 + 7x^3y^4 + y^7" />
            </ContentBox>

            <p className="leading-relaxed">符号と双対符号の重み計数多項式は、一見無関係に見えますが、実は、変数に変換をほどこしただけの関係にあります。これが、マクウィリアムス（MacWilliams）が 1963 年に示した恒等式です。</p>

            <ContentBox type="theorem" title="Theorem 2.6-2 (マクウィリアムス恒等式)">
                <p>2 元線形符号 <InlineMath math="C" /> と、その双対符号 <InlineMath math="C^\perp" /> の重み計数多項式について、次が成り立つ。</p>
                <BlockMath math="W_{C^\perp}(x, y) = \frac{1}{|C|}\, W_C(x + y,\ x - y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、各 <InlineMath math="v \in \mathbb{F}_2^n" /> に対し、<InlineMath math="\displaystyle S(v) = \sum_{u \in C} (-1)^{u \cdot v}" /> を考える。<InlineMath math="v \in C^\perp" /> ならば、すべての <InlineMath math="u \in C" /> で <InlineMath math="u \cdot v = 0" /> なので <InlineMath math="S(v) = |C|" /> である。<InlineMath math="v \notin C^\perp" /> ならば、<InlineMath math="u \mapsto u \cdot v" /> は、<InlineMath math="C" /> から <InlineMath math="\mathbb{F}_2" /> への零でない線形写像で、値が 0 の <InlineMath math="u" /> と値が 1 の <InlineMath math="u" /> が、ちょうど半分ずつあるので、<InlineMath math="S(v) = 0" /> である。</p>
                <p className="mt-2">次の量 <InlineMath math="T" /> を、2 通りに計算する。</p>
                <BlockMath math="T = \sum_{u \in C} \sum_{v \in \mathbb{F}_2^n} (-1)^{u \cdot v}\, x^{n - \mathrm{wt}(v)} y^{\mathrm{wt}(v)}" />
                <p>先に <InlineMath math="u" /> について足すと、上の考察から、<InlineMath math="\displaystyle T = |C| \sum_{v \in C^\perp} x^{n - \mathrm{wt}(v)} y^{\mathrm{wt}(v)} = |C|\, W_{C^\perp}(x, y)" /> である。</p>
                <p className="mt-2">先に <InlineMath math="v" /> について足すと、<InlineMath math="v" /> の各成分 <InlineMath math="v_i \in \{0, 1\}" /> ごとに因数分解できて、固定した <InlineMath math="u" /> について次のようになる。</p>
                <BlockMath math="\begin{aligned} &\sum_{v} \prod_{i=1}^{n} (-1)^{u_i v_i} (\cdot)_i \\ &= \prod_{i=1}^{n} \bigl( x + (-1)^{u_i} y \bigr) \\ &= (x + y)^{n - \mathrm{wt}(u)} (x - y)^{\mathrm{wt}(u)} \end{aligned}" />
                <p>ここで <InlineMath math="(\cdot)_i" /> は、<InlineMath math="v_i = 0" /> のとき <InlineMath math="x" />、<InlineMath math="v_i = 1" /> のとき <InlineMath math="y" /> である。これを <InlineMath math="u \in C" /> について足すと、<InlineMath math="T = W_C(x + y, x - y)" /> である。2 つの結果を等しいとおくと、恒等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この恒等式の使い方を、繰り返し符号で見てみましょう。繰り返し符号の重み計数多項式から、双対符号の偶数重み符号の重み分布が、計算だけで求まります。</p>

            <ContentBox type="example" title="Example 2.6-4 (マクウィリアムス恒等式の計算)">
                <p>3 回繰り返し符号 <InlineMath math="C" /> は <InlineMath math="|C| = 2" />、<InlineMath math="W_C = x^3 + y^3" /> である。恒等式から、次を得る。</p>
                <BlockMath math="\begin{aligned} W_{C^\perp} &= \frac{1}{2} \bigl( (x + y)^3 + (x - y)^3 \bigr) \\ &= x^3 + 3xy^2 \end{aligned}" />
                <p>これは Example 2.6-3 の偶数重み符号の重み計数多項式と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">ハミング符号の双対は、<b>シンプレックス符号（simplex code）</b>とよばれ、重みの分布が非常に単純です。零でない符号語の重みが、すべて等しくなります。</p>

            <ContentBox type="proposition" title="Proposition 2.6-1 (シンプレックス符号)">
                <p><InlineMath math="\mathrm{Ham}(m)^\perp" /> は <InlineMath math="[2^m - 1, m, 2^{m-1}]" /> 符号で、零でない符号語の重みは、すべて <InlineMath math="2^{m-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.6-1 により、<InlineMath math="\mathrm{Ham}(m)^\perp" /> は <InlineMath math="H" /> の行で生成される <InlineMath math="m" /> 次元の符号で、符号語は <InlineMath math="uH" />（<InlineMath math="u \in \mathbb{F}_2^m" />）と書ける。<InlineMath math="u \ne 0" /> のとき、<InlineMath math="uH" /> の第 <InlineMath math="j" /> 成分は <InlineMath math="u \cdot h_j" /> で、<InlineMath math="h_j" /> は零でないベクトル全体を動く。<InlineMath math="u \cdot h = 1" /> となる <InlineMath math="h \in \mathbb{F}_2^m" /> は、零でない線形写像 <InlineMath math="h \mapsto u \cdot h" /> の値が 1 の元で、全体 <InlineMath math="2^m" /> 個のうちちょうど <InlineMath math="2^{m-1}" /> 個であり、<InlineMath math="h = 0" /> は値が 0 なので、この <InlineMath math="2^{m-1}" /> 個はすべて零でないベクトルである。したがって <InlineMath math="uH" /> の重みは <InlineMath math="2^{m-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="m = 3" /> の場合に、シンプレックス符号の重み計数多項式を書き出し、恒等式で、ハミング符号の重み分布の一部を確かめてみましょう。</p>

            <ContentBox type="example" title="Example 2.6-5 (m = 3 のシンプレックス符号)">
                <p><InlineMath math="m = 3" /> のシンプレックス符号は、<InlineMath math="[7, 3, 4]" /> 符号で、零でない 7 個の符号語の重みがすべて 4 なので、重み計数多項式は次のとおりである。</p>
                <BlockMath math="W_C = x^7 + 7x^3y^4" />
                <p><InlineMath math="|C| = 8" /> として、双対符号 <InlineMath math="\mathrm{Ham}(3)" /> の重み計数多項式を、<InlineMath math="W_C(x + y, x - y)/8" /> から求める。たとえば、<InlineMath math="y^0" /> の係数は <InlineMath math="(1 + 7)/8 = 1" /> で、重み 0 の語が 1 個あること、<InlineMath math="y^1" /> の係数は <InlineMath math="(7 + 7 \cdot (3 - 4))/8 = 0" /> で、重み 1 の語がないこと、<InlineMath math="x^4 y^3" /> の係数は <InlineMath math="(35 + 7 \cdot 3)/8 = 7" /> で、重み 3 の語が 7 個あることがわかり、Example 2.6-3 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="マクウィリアムス恒等式の応用">
                <p>マクウィリアムス恒等式は、検査記号の個数が多い符号（<InlineMath math="k" /> が大きく、重み分布を直接数えにくい符号）でも、双対符号（<InlineMath math="n - k" /> が小さく、符号語が少ない）の重み分布を数えれば、元の符号の重み分布が計算できる、という便利な道具です。また、重み分布の非負性と整数性から、符号の最小距離の限界（デルサルト限界）が得られ、第 3 章の限界の理論の、強い武器になります（この科目では扱いません）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、双対符号を定め、次元と二重双対を調べ、マクウィリアムス恒等式を証明しました。これで、第 2 章の線形符号の基礎が完成しました。次の章では、符号のパラメータ <InlineMath math="n, k, d" /> が満たす不等式を、いくつかの限界として調べます。</p>

            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双対符号 <InlineMath math="C^\perp" /> は <InlineMath math="C" /> と直交する語の全体で、<InlineMath math="\dim C^\perp = n - k" />、<InlineMath math="(C^\perp)^\perp = C" /> である（Theorem 2.6-1）。</li>
                    <li>生成行列と検査行列は、符号と双対符号で役割が入れ替わる（Theorem 2.6-1）。</li>
                    <li>マクウィリアムス恒等式 <InlineMath math="W_{C^\perp}(x, y) = W_C(x + y, x - y)/|C|" /> が成り立つ（Theorem 2.6-2）。</li>
                    <li>ハミング符号の双対のシンプレックス符号は、非零符号語の重みがすべて <InlineMath math="2^{m-1}" /> である（Proposition 2.6-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
