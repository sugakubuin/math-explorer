import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function LatticeDefinitionAndProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 4 章と第 5 章で学んだ RSA、ディフィー＝ヘルマン、楕円曲線の暗号は、素因数分解や離散対数の困難性に頼っていました。これらの問題は、量子計算機では、効率よく解けることが知られています。そこで、量子計算機に対しても安全だと考えられる暗号を作るために、まったく別の数学的な問題が必要になります。その有力な候補が、格子（lattice）にもとづく問題です。</p>

            <p className="leading-relaxed">この章では、格子暗号の基礎を学びます。この節では、格子の定義と、格子上の 2 つの基本問題（最短ベクトル問題と最近ベクトル問題）を導入し、2 次元の場合に、最短ベクトルを見つけるアルゴリズムを調べます。次元が高くなると、この問題が急に難しくなることが、格子暗号の安全性の源です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">格子と基底</h2>

            <ContentBox type="definition" title="Definition 7.1-1 (格子)">
                <p><InlineMath math="\mathbb{R}^n" /> の線形独立なベクトル <InlineMath math="b_1, \ldots, b_n" /> に対して、それらの整数係数の線形結合の全体</p>
                <BlockMath math="L = \left\{ \sum_{i=1}^{n} x_i b_i \ \middle|\ x_i \in \mathbb{Z} \right\}" />
                <p>を<b>格子（lattice）</b>という。<InlineMath math="\{b_1, \ldots, b_n\}" /> を、<b>基底（basis）</b>という。基底を行（または列）に並べた行列を <InlineMath math="B" /> とするとき、<InlineMath math="|\det B|" /> を、格子の<b>行列式</b> <InlineMath math="\det L" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (2 次元の格子の行列式)">
                <p><InlineMath math="\mathbb{R}^2" /> の基底 <InlineMath math="b_1 = (2, 1)" />、<InlineMath math="b_2 = (1, 3)" /> が生成する格子の行列式は、</p>
                <BlockMath math="\left| \det \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix} \right| = |2 \cdot 3 - 1 \cdot 1| = 5" />
                <p>である。これは、<InlineMath math="b_1, b_2" /> が張る平行四辺形の面積であり、格子点 1 個あたりが占める面積に当たる。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ格子には、異なる基底が、無数にあります。基底の取り替えは、整数係数で、可逆な変換で表されます。そのとき、行列式の値は、変わりません。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (基底の取り替えと行列式)">
                <p>2 つの基底 <InlineMath math="B, B'" />（行に並べた <InlineMath math="n \times n" /> 行列）が、同じ格子を生成することは、<InlineMath math="B' = UB" /> を満たす整数行列 <InlineMath math="U" /> で、<InlineMath math="\det U = \pm 1" /> となるものが存在することと、同値である。特に、格子の行列式は、基底の選び方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同じ格子を生成するなら、<InlineMath math="B'" /> の各行は、<InlineMath math="B" /> の行の整数係数の線形結合なので、整数行列 <InlineMath math="U" /> で <InlineMath math="B' = UB" /> と書ける。同様に、<InlineMath math="B = U' B'" /> となる整数行列 <InlineMath math="U'" /> がある。すると、<InlineMath math="B = U' U B" /> で、<InlineMath math="B" /> は正則なので <InlineMath math="U' U = I" /> である。<InlineMath math="\det U \cdot \det U' = 1" /> で、どちらも整数なので、<InlineMath math="\det U = \pm 1" /> である。</p>
                <p className="mt-2">逆に、<InlineMath math="B' = UB" />、<InlineMath math="\det U = \pm 1" /> の整数行列 <InlineMath math="U" /> なら、<InlineMath math="U^{-1}" /> も整数行列（余因子行列から）で、<InlineMath math="B = U^{-1} B'" /> となる。互いに他方の整数係数の線形結合で書けるので、同じ格子である。行列式については、<InlineMath math="|\det B'| = |\det U| \cdot |\det B| = |\det B|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基底の取り替えの、簡単な例を見ます。整数格子 <InlineMath math="\mathbb{Z}^2" /> は、標準的な基底以外にも、さまざまな基底をもちます。</p>

            <ContentBox type="example" title="Example 7.1-2 (Z^2 を生成する 2 つの基底)">
                <p><InlineMath math="(1, 0), (0, 1)" /> と、<InlineMath math="(1, 0), (7, 1)" /> は、どちらも <InlineMath math="\mathbb{Z}^2" /> を生成する。後者の基底は、前者を使って、<InlineMath math="(1, 0) = 1 \cdot (1, 0) + 0 \cdot (0, 1)" />、<InlineMath math="(7, 1) = 7 \cdot (1, 0) + 1 \cdot (0, 1)" /> と表せる。変換行列は、</p>
                <BlockMath math="U = \begin{pmatrix} 1 & 0 \\ 7 & 1 \end{pmatrix}, \qquad \det U = 1" />
                <p>で、整数行列で行列式が 1 である。逆に、<InlineMath math="(0, 1) = (7, 1) - 7 \cdot (1, 0)" /> と書けるので、標準的な基底も、後者で表せる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最短ベクトル問題と最近ベクトル問題</h2>

            <p className="leading-relaxed">格子の基底が与えられたとき、格子の、短いベクトルや、ある点に近いベクトルを見つける問題が、格子暗号の安全性の根拠となります。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (SVP と CVP)">
                <p>格子 <InlineMath math="L" /> の基底が与えられているとする。</p>
                <p>(1) <b>最短ベクトル問題（SVP, shortest vector problem）</b>：<InlineMath math="L" /> の 0 でないベクトルのうち、ノルムが最小のもの <InlineMath math="v" /> を求める。その長さを <InlineMath math="\lambda_1(L)" /> と書く。</p>
                <p>(2) <b>最近ベクトル問題（CVP, closest vector problem）</b>：点 <InlineMath math="t \in \mathbb{R}^n" /> が与えられたとき、<InlineMath math="L" /> のベクトルのうち、<InlineMath math="t" /> に最も近いものを求める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (Z^2 での SVP と CVP)">
                <p>基底 <InlineMath math="(1, 0), (7, 1)" /> が与えられた格子 <InlineMath math="\mathbb{Z}^2" /> を考える。この基底のベクトルは、長さが <InlineMath math="1" /> と <InlineMath math="\sqrt{50}" /> で、2 つ目が長い。しかし、格子そのものは <InlineMath math="\mathbb{Z}^2" /> なので、最短ベクトルは、<InlineMath math="\pm(1, 0)" /> と <InlineMath math="\pm(0, 1)" />（長さ 1）である。<InlineMath math="(0, 1) = (7, 1) - 7(1, 0)" /> として、基底から作れる。</p>
                <p className="mt-2">点 <InlineMath math="t = (3.4, 2.2)" /> に最も近い格子点は、座標を丸めた <InlineMath math="(3, 2)" /> で、距離は <InlineMath math="\sqrt{0.4^2 + 0.2^2} = \sqrt{0.2} \approx 0.447" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、悪い基底（長くて、互いに平行に近いベクトル）だと、短いベクトルがどこにあるか、見つけにくくなります。2 次元の場合は、基底を整理して、短いベクトルを見つける、簡単なアルゴリズムがあります。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (ラグランジュ＝ガウスの簡約)">
                <p>整数係数の 2 次元の格子 <InlineMath math="L" /> の基底 <InlineMath math="b_1, b_2" /> に対して、次のアルゴリズムは、有限回で終了する。</p>
                <p>(1) <InlineMath math="|b_1| \le |b_2|" /> となるように、必要なら入れ替える。</p>
                <p>(2) <InlineMath math="\mu = \langle b_1, b_2 \rangle / \langle b_1, b_1 \rangle" /> を、最も近い整数に丸めて <InlineMath math="m" /> とし、<InlineMath math="b_2 \leftarrow b_2 - m b_1" /> とする。</p>
                <p>(3) <InlineMath math="|b_2| < |b_1|" /> なら、<InlineMath math="b_1, b_2" /> を入れ替えて (2) に戻る。そうでなければ、終了する。</p>
                <p>終了時の <InlineMath math="b_1" /> は、<InlineMath math="L" /> の最短ベクトルで、</p>
                <BlockMath math="|b_1| \le \sqrt{\frac{2}{\sqrt{3}}} \sqrt{\det L}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>終了すること：(2) の操作で、格子は変わらない。(3) で入れ替えるのは、<InlineMath math="|b_2| < |b_1|" /> のときで、新しい <InlineMath math="b_1" /> の長さの 2 乗は、真に小さくなる。整数係数の格子では、長さの 2 乗は正の整数なので、無限に減少し続けられない。したがって、入れ替えは有限回で止まり、アルゴリズムは終了する。</p>
                <p className="mt-2">終了時の性質：(2) の丸めで、<InlineMath math="|\langle b_1, b_2 \rangle| \le |b_1|^2 / 2" /> が成り立ち、(3) で入れ替えなかったので <InlineMath math="|b_1| \le |b_2|" /> である。任意の 0 でない格子点 <InlineMath math="v = x b_1 + y b_2" />（<InlineMath math="x, y \in \mathbb{Z}" />）について、</p>
                <BlockMath math="\begin{aligned} |v|^2 &= x^2 |b_1|^2 + 2xy \langle b_1, b_2 \rangle + y^2 |b_2|^2 \\ &\ge (x^2 - |xy| + y^2)\, |b_1|^2 \end{aligned}" />
                <p>である。<InlineMath math="x^2 - |xy| + y^2" /> は、<InlineMath math="(x, y) \ne (0, 0)" /> のとき、正の整数なので、1 以上である。したがって、<InlineMath math="|v| \ge |b_1|" /> で、<InlineMath math="b_1" /> は最短ベクトルである。</p>
                <p className="mt-2">長さの評価：<InlineMath math="b_2" /> の、<InlineMath math="b_1" /> に垂直な成分の長さを <InlineMath math="h" /> とすると、<InlineMath math="h^2 = |b_2|^2 - \langle b_1, b_2 \rangle^2 / |b_1|^2 \ge |b_1|^2 - |b_1|^2/4 = 3|b_1|^2/4" /> である。<InlineMath math="\det L = |b_1| h \ge \frac{\sqrt{3}}{2} |b_1|^2" /> から、<InlineMath math="|b_1|^2 \le \frac{2}{\sqrt{3}} \det L" /> が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このアルゴリズムを、ユークリッドの互除法のように、実際に実行してみます。</p>

            <ContentBox type="example" title="Example 7.1-4 (基底 (5, 1), (13, 3) の簡約)">
                <p>基底 <InlineMath math="b_1 = (5, 1)" />、<InlineMath math="b_2 = (13, 3)" /> の格子の行列式は、<InlineMath math="|5 \cdot 3 - 1 \cdot 13| = 2" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="\mu = (65 + 3)/26 \approx 2.62" /> で、丸めると <InlineMath math="m = 3" />。<InlineMath math="b_2 \leftarrow (13, 3) - 3(5, 1) = (-2, 0)" /> で、長さの 2 乗は 4 で、<InlineMath math="|b_1|^2 = 26" /> より小さい。入れ替えて、<InlineMath math="b_1 = (-2, 0)" />、<InlineMath math="b_2 = (5, 1)" /> となる。</p>
                <p>(2) <InlineMath math="\mu = -10/4 = -2.5" /> で、<InlineMath math="m = -2" /> に丸める。<InlineMath math="b_2 \leftarrow (5, 1) + 2(-2, 0) = (1, 1)" /> で、長さの 2 乗は 2 で、<InlineMath math="4" /> より小さい。入れ替えて、<InlineMath math="b_1 = (1, 1)" />、<InlineMath math="b_2 = (-2, 0)" />。</p>
                <p>(3) <InlineMath math="\mu = -2/2 = -1" /> で、<InlineMath math="m = -1" />。<InlineMath math="b_2 \leftarrow (-2, 0) + (1, 1) = (-1, 1)" /> で、長さの 2 乗は 2。<InlineMath math="|b_2|^2 = 2" /> は <InlineMath math="|b_1|^2 = 2" /> より小さくないので、終了する。</p>
                <p className="mt-2">結果は、基底 <InlineMath math="(1, 1), (-1, 1)" /> で、最短ベクトルの長さは <InlineMath math="\sqrt{2} \approx 1.414" /> である。上界は <InlineMath math="\sqrt{2/\sqrt{3}} \cdot \sqrt{2} \approx 1.52" /> で、満たされている。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>Example 7.1-4 の格子。基底 <InlineMath math="(5, 1), (13, 3)" /> は、長くて、ほぼ平行で、格子点の並びが見えにくい。簡約した基底 <InlineMath math="(1, 1), (-1, 1)" /> は、短くて、ほぼ直交している。</>}>
                <Fig7_1_1 />
            </Figure>

            <ContentBox type="remark" title="次元が高いときの難しさ">
                <p>2 次元の簡約は、基底が短く、直交に近くなるまで、整理する操作でした。次元が高くなると、同じ発想の LLL アルゴリズム（レンストラ、レンストラ、ロヴァース）があり、多項式時間で動きます。しかし、LLL が保証するのは、最短ベクトルの長さの、次元の指数関数倍までの近似にすぎません。</p>
                <p className="mt-2">近似の精度を上げると、計算時間が急激に増えます。次元が数百になると、最短ベクトルを、効率よく見つける方法は、知られていません。量子計算機でも、決定的に速い方法は、見つかっていません。この難しさが、格子暗号の安全性の根拠です。次の節では、この難しさを、暗号に使いやすい形に整理した LWE 問題を導入します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、格子の定義と、基底の取り替え、SVP と CVP、2 次元の簡約アルゴリズムを学びました。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>格子は、線形独立なベクトルの整数係数の線形結合の全体で、行列式は基底によらない（Definition 7.1-1、Proposition 7.1-1）。</li>
                    <li>SVP は最短ベクトルを、CVP は与えられた点に最も近い格子点を求める問題である（Definition 7.1-2）。</li>
                    <li>ラグランジュ＝ガウスの簡約は、2 次元の最短ベクトルを、ユークリッドの互除法のように求める（Theorem 7.1-1）。</li>
                    <li>次元が高くなると、短いベクトルを見つけることは、急に難しくなる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
