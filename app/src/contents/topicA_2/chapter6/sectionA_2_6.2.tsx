import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function AlgebraicCombinatorics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">代数的組合せ論は、代数学の対象に現れる数を組合せ論的に解釈し、逆に組合せ論の問題を代数の道具で解く分野です。その中心にあるのが、§1.5 で導入したヤング図形に数を書き込んだ「ヤング盤」です。ヤング盤は、対称多項式の理論や、対称群の表現論で、基本的な役割を果たします。</p>

            <p className="leading-relaxed">この節では、対称多項式とヤング盤を定義し、ヤング盤を使って定義されるシューア多項式を紹介します。後半では、置換を同じ形の標準ヤング盤の組に1対1に対応させるロビンソン＝シェンステッド対応を証明します。この対応から、標準ヤング盤の個数についての美しい等式が従い、§5.6 で学んだ増加部分列ともつながります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称多項式とヤング盤</h2>

            <p className="leading-relaxed">変数を入れ替えても変わらない多項式を、対称多項式といいます。§4.4 のポリアの計数定理で代入した <InlineMath math="p_k" /> は、その代表的な例です。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (対称多項式)">
                <p>変数 <InlineMath math="x_1, \ldots, x_m" /> の多項式 <InlineMath math="f" /> が、変数のどのような入れ替えでも変わらないとき、<b>対称多項式（symmetric polynomial）</b>という。<InlineMath math="k = 1, \ldots, m" /> に対して、次の多項式をそれぞれ <b>基本対称多項式（elementary symmetric polynomial）</b>、<b>冪和（べきわ、power sum）</b>という。</p>
                <BlockMath math="\begin{aligned} e_k &= \sum_{i_1 < i_2 < \cdots < i_k}x_{i_1}x_{i_2}\cdots x_{i_k}, \\ p_k &= x_1^k + x_2^k + \cdots + x_m^k \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (3変数の場合)">
                <p>変数 <InlineMath math="x, y, z" /> では、<InlineMath math="e_1 = x + y + z" />、<InlineMath math="e_2 = xy + yz + zx" />、<InlineMath math="e_3 = xyz" /> である。<InlineMath math="e_1^2" /> を展開すると次のようになる。</p>
                <BlockMath math="\begin{aligned} e_1^2 &= x^2 + y^2 + z^2 + 2(xy + yz + zx) \\ &= p_2 + 2e_2 \end{aligned}" />
                <p>よって <InlineMath math="p_2 = x^2 + y^2 + z^2 = e_1^2 - 2e_2" /> である。高校数学の <InlineMath math="\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta" /> は、この2変数版である。</p>
            </ContentBox>

            <p className="leading-relaxed">対称多項式はすべて基本対称多項式の多項式として書けることが知られています（対称式の基本定理）。対称多項式を組合せ論的に表す別の方法が、ヤング図形の箱に数を書き込むことです。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (ヤング盤と標準ヤング盤)">
                <p>分割 <InlineMath math="\lambda" /> のヤング図形（Definition 1.5-2）の各箱に数を1つずつ書き込んだものを、形 <InlineMath math="\lambda" /> の <b>ヤング盤（Young tableau）</b>という。<InlineMath math="\lambda \vdash n" /> のとき、<InlineMath math="1, \ldots, n" /> を1回ずつ書き込み、各行で左から右へ、各列で上から下へ増加するものを、<b>標準ヤング盤（standard Young tableau）</b>という。形 <InlineMath math="\lambda" /> の標準ヤング盤の個数を <InlineMath math="f^\lambda" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (標準ヤング盤の個数)">
                <p>行を縦線で区切って上から書く。</p>
                <p className="mt-2">(1) 形 <InlineMath math="(2, 1)" /> の標準ヤング盤は <InlineMath math="12|3" /> と <InlineMath math="13|2" /> で、<InlineMath math="f^{(2,1)} = 2" /> である。</p>
                <p className="mt-2">(2) 形 <InlineMath math="(2, 2)" /> では、<InlineMath math="1" /> は左上、<InlineMath math="4" /> は右下に決まり、<InlineMath math="12|34" /> と <InlineMath math="13|24" /> の2個で、<InlineMath math="f^{(2,2)} = 2" /> である。</p>
                <p className="mt-2">(3) 形 <InlineMath math="(3, 1)" /> では、<InlineMath math="1" /> は左上に決まり、第2行の数を <InlineMath math="2, 3, 4" /> から選べば残りは決まるので、<InlineMath math="f^{(3,1)} = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ数を何回も使ってよいことにすると、ヤング盤から多項式を作れます。行では等号を許し、列では許さないのが、この定義の要です。</p>

            <ContentBox type="definition" title="Definition 6.2-3 (半標準ヤング盤とシューア多項式)">
                <p>形 <InlineMath math="\lambda" /> のヤング盤で、<InlineMath math="1, \ldots, m" /> の数を（くり返しを許して）書き込み、各行で左から右へ広義に増加し、各列で上から下へ狭義に増加するものを、<b>半標準ヤング盤（semistandard Young tableau）</b>という。半標準ヤング盤 <InlineMath math="T" /> に、<InlineMath math="T" /> に現れる <InlineMath math="i" /> の個数を <InlineMath math="t_i" /> として単項式 <InlineMath math="x^T = x_1^{t_1}\cdots x_m^{t_m}" /> を対応させる。次の多項式を <b>シューア多項式（Schur polynomial）</b>という。</p>
                <BlockMath math="s_\lambda(x_1, \ldots, x_m) = \sum_{T}x^T" />
                <p>ここで和は、形 <InlineMath math="\lambda" /> で数 <InlineMath math="1, \ldots, m" /> を使う半標準ヤング盤すべてにわたる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.2-3 (<InlineMath math="s_{(2,1)}(x_1, x_2)" />)</span>}>
                <p>形 <InlineMath math="(2, 1)" /> に <InlineMath math="1, 2" /> を書き込む半標準ヤング盤を求める。第1行を <InlineMath math="a \le b" />、第2行を <InlineMath math="c" /> とすると、<InlineMath math="a < c \le 2" /> より <InlineMath math="a = 1" />、<InlineMath math="c = 2" /> で、<InlineMath math="b" /> は <InlineMath math="1" /> か <InlineMath math="2" /> である。よって <InlineMath math="11|2" /> と <InlineMath math="12|2" /> の2つで、次を得る。</p>
                <BlockMath math="s_{(2,1)}(x_1, x_2) = x_1^2x_2 + x_1x_2^2" />
                <p>これは <InlineMath math="x_1" /> と <InlineMath math="x_2" /> を入れ替えても変わらない。</p>
            </ContentBox>

            <p className="leading-relaxed">定義からはわかりにくいのですが、シューア多項式はいつも対称多項式になることが知られています。シューア多項式は対称多項式全体の「基底」をなし、対称群や行列の群の表現論と深く結びついています。ここでは深入りせず、標準ヤング盤の組合せ論に進みます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロビンソン＝シェンステッド対応</h2>

            <p className="leading-relaxed">置換から標準ヤング盤を作る手順の基本は、ヤング盤に数を1つ挿入する操作です。挿入する数は、各行で自分より大きい数を押し出しながら、下の行へ進んでいきます。以下、相異なる数を書き込み、各行で左から右へ、各列で上から下へ増加するヤング盤を、単に <b>盤</b>と呼びます。</p>

            <ContentBox type="definition" title="Definition 6.2-4 (行挿入)">
                <p>盤 <InlineMath math="P" /> と、<InlineMath math="P" /> に現れない数 <InlineMath math="x" /> に対して、新しい盤 <InlineMath math="P \leftarrow x" /> を次の手順で作る。これを <b>行挿入（row insertion）</b>または <b>シェンステッドの挿入</b>という。</p>
                <p className="mt-2">(1) 第1行に <InlineMath math="x" /> を挿入する。</p>
                <p>(2) 行に <InlineMath math="x" /> を挿入するとき、<InlineMath math="x" /> がその行のどの数よりも大きければ（または行が空なら）、行の右端に <InlineMath math="x" /> を置いて終わる。そうでなければ、その行で <InlineMath math="x" /> より大きい最小の数 <InlineMath math="y" /> を <InlineMath math="x" /> で置き換え（<InlineMath math="y" /> を <b>押し出す</b>）、<InlineMath math="y" /> を次の行に挿入する。</p>
                <p className="mt-2">最後に置いた箱を、挿入で <b>新しくできた箱</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.2-4 (<InlineMath math="3, 1, 4, 2" /> の挿入)</span>}>
                <p>空の盤に <InlineMath math="3, 1, 4, 2" /> を順に挿入する。各段階の盤を <InlineMath math="P_i" /> とし、行を縦線で区切って書く。</p>
                <p className="mt-2">(1) <InlineMath math="3" /> を挿入：<InlineMath math="P_1 = 3" />。</p>
                <p>(2) <InlineMath math="1" /> を挿入：<InlineMath math="1" /> が <InlineMath math="3" /> を押し出し、<InlineMath math="3" /> は第2行へ。<InlineMath math="P_2 = 1|3" />。</p>
                <p>(3) <InlineMath math="4" /> を挿入：第1行の右端へ。<InlineMath math="P_3 = 14|3" />。</p>
                <p>(4) <InlineMath math="2" /> を挿入：<InlineMath math="2" /> が <InlineMath math="4" /> を押し出し、<InlineMath math="4" /> は第2行の右端へ。<InlineMath math="P_4 = 12|34" />。</p>
                <p className="mt-2">第 <InlineMath math="i" /> 段階で新しくできた箱に <InlineMath math="i" /> を書くと、<InlineMath math="Q = 13|24" /> を得る。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>Example 6.2-4 の挿入の過程。上段は盤 <InlineMath math="P_1, \ldots, P_4" />（色つきの箱が新しくできた箱）、右下は記録の盤 <InlineMath math="Q" /></>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">図の各段階で、盤の形はいつもヤング図形で、行と列の増加も保たれています。押し出された数が入る位置が、だんだん左に寄っていくことが、その理由です。また、新しくできた箱の位置がわかれば、挿入を逆にたどれます。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (行挿入の性質)">
                <p>(1) <InlineMath math="P \leftarrow x" /> は盤で、その形は <InlineMath math="P" /> の形に箱を1つ加えたヤング図形である。</p>
                <p>(2) <InlineMath math="P \leftarrow x" /> と新しくできた箱の位置から、<InlineMath math="P" /> と <InlineMath math="x" /> がただ1通りに復元できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 第 <InlineMath math="i" /> 行に挿入される数を <InlineMath math="x_i" /> とし（<InlineMath math="x_1 = x" />）、<InlineMath math="x_i" /> が置かれる列を <InlineMath math="c_i" /> とする。<InlineMath math="x_i" /> が <InlineMath math="y" /> を押し出したとき、<InlineMath math="P" /> で <InlineMath math="y" /> の真下にある数は <InlineMath math="y" /> より大きいので、次の行で <InlineMath math="y" /> が置かれる列は <InlineMath math="c_i" /> 以下である。真下に数がなければ、次の行の長さは <InlineMath math="c_i" /> 未満なので、やはり列は <InlineMath math="c_i" /> 以下である。よって <InlineMath math="c_1 \ge c_2 \ge \cdots" /> である。</p>
                <p className="mt-2">行の増加：<InlineMath math="y" /> を <InlineMath math="x_i" /> で置き換えるとき、<InlineMath math="y" /> の左の数は <InlineMath math="y" /> より小さく、<InlineMath math="y" /> が <InlineMath math="x_i" /> より大きい最小の数なので、<InlineMath math="x_i" /> より小さい。右の数は <InlineMath math="y" /> より大きい。列の増加：<InlineMath math="x_i" />（<InlineMath math="i \ge 2" />）の真上の数は、<InlineMath math="c_i \le c_{i-1}" /> より、第 <InlineMath math="i-1" /> 行の <InlineMath math="c_{i-1}" /> 列の新しい数 <InlineMath math="x_{i-1}" /> 以下で、<InlineMath math="x_{i-1} < x_i" /> である。<InlineMath math="x_i" /> の真下の数は、押し出された <InlineMath math="y" /> より大きいか、<InlineMath math="c_{i+1} = c_i" /> のとき <InlineMath math="y" /> 自身である。最後に置かれる箱は、ある行の右端で、その列 <InlineMath math="c_i" /> は上の行の長さ以下なので、形はヤング図形である。</p>
                <p className="mt-2">(2) 新しくできた箱の数 <InlineMath math="y" /> を取り除く。その箱が第1行になければ、1つ上の行で <InlineMath math="y" /> より小さい最大の数 <InlineMath math="z" /> を <InlineMath math="y" /> で置き換え、<InlineMath math="z" /> を持って上の行へ進む（真上の数が <InlineMath math="y" /> より小さいので <InlineMath math="z" /> は存在する）。第1行から取り出された数が <InlineMath math="x" /> である。各行の押し出しは「より大きい最小の数」で決まり、逆の操作は「より小さい最大の数」で決まるので、この手順は挿入をちょうど逆にたどる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">置換 <InlineMath math="w = w_1w_2\cdots w_n" />（<InlineMath math="1, \ldots, n" /> を並べた列）の各項を順に挿入し、新しくできた箱の位置を記録すると、同じ形の盤の組ができます。これが置換と盤の組の1対1対応であることが、この節の主定理です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ロビンソン＝シェンステッド対応)">
                <p>置換 <InlineMath math="w = w_1\cdots w_n" /> に対して、<InlineMath math="P(w) = (\cdots((\emptyset \leftarrow w_1) \leftarrow w_2)\cdots) \leftarrow w_n" /> とし、<InlineMath math="Q(w)" /> を、第 <InlineMath math="i" /> 段階で新しくできた箱に <InlineMath math="i" /> を書いた盤とする。このとき、<InlineMath math="w \mapsto (P(w), Q(w))" /> は、<InlineMath math="S_n" /> から、同じ形の標準ヤング盤の組全体への全単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 6.2-1 (1) より、<InlineMath math="P(w)" /> は <InlineMath math="1, \ldots, n" /> を書き込んだ盤、すなわち標準ヤング盤である。<InlineMath math="Q(w)" /> は、各段階で箱を加えてもヤング図形のままで、加えた箱に書く数は段階ごとに大きくなるので、行と列で増加し、<InlineMath math="P(w)" /> と同じ形の標準ヤング盤である。</p>
                <p className="mt-2">逆写像を作る。同じ形の標準ヤング盤の組 <InlineMath math="(P, Q)" /> が与えられたとき、<InlineMath math="Q" /> で <InlineMath math="n" /> が書かれた箱は行の右端かつ列の下端にある。Lemma 6.2-1 (2) の手順をその箱から行えば、<InlineMath math="P" /> から数 <InlineMath math="w_n" /> と盤 <InlineMath math="P'" /> が得られ、<InlineMath math="P' \leftarrow w_n = P" /> となる。<InlineMath math="Q" /> から <InlineMath math="n" /> を除いた <InlineMath math="Q'" /> とともに、<InlineMath math="(P', Q')" /> に同じ操作をくり返すと <InlineMath math="w_{n-1}, \ldots, w_1" /> が順に得られる。この手順は各段階で挿入をちょうど逆にたどるので、<InlineMath math="(P, Q)" /> から得られる置換は、<InlineMath math="(P, Q)" /> に写るただ1つの置換である。よって全単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">全単射の両側の個数を数えると、標準ヤング盤の個数についての等式が得られます。左側は置換の個数 <InlineMath math="n!" /> です。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (標準ヤング盤の個数の平方和)">
                <p>正の整数 <InlineMath math="n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\sum_{\lambda \vdash n}(f^\lambda)^2 = n!" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>形 <InlineMath math="\lambda" /> の標準ヤング盤の組 <InlineMath math="(P, Q)" /> は <InlineMath math="(f^\lambda)^2" /> 個ある。和の法則より、同じ形の組の総数は左辺に等しい。Theorem 6.2-1 より、これは <InlineMath math="|S_n| = n!" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">小さな <InlineMath math="n" /> で、標準ヤング盤の個数を数えて等式を確かめます。</p>

            <ContentBox type="example" title="Example 6.2-5 (小さな場合の確認)">
                <p>(1) <InlineMath math="n = 3" /> の分割は <InlineMath math="(3), (2,1), (1,1,1)" /> で、<InlineMath math="f^\lambda" /> は <InlineMath math="1, 2, 1" /> である。<InlineMath math="1 + 4 + 1 = 6 = 3!" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="n = 4" /> の分割は <InlineMath math="(4), (3,1), (2,2), (2,1,1), (1,1,1,1)" /> で、Example 6.2-2 と、行と列を入れ替えた形での同じ個数から、<InlineMath math="f^\lambda" /> は <InlineMath math="1, 3, 2, 3, 1" /> である。<InlineMath math="1 + 9 + 4 + 9 + 1 = 24 = 4!" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">盤 <InlineMath math="P(w)" /> の形は、置換 <InlineMath math="w" /> の性質を記録しています。最も簡単なのが第1行の長さで、§5.6 で学んだ最長の増加部分列の長さに一致します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (シェンステッドの定理)">
                <p>置換 <InlineMath math="w" /> に対して、<InlineMath math="P(w)" /> の第1行の長さは、<InlineMath math="w" /> の最長の増加部分列の長さに等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最初の <InlineMath math="i" /> 項 <InlineMath math="w_1, \ldots, w_i" /> の長さ <InlineMath math="j" /> の増加部分列の末尾の最小値を <InlineMath math="L_j" /> とする（なければ <InlineMath math="L_j = \infty" />）。長さ <InlineMath math="j + 1" /> の増加部分列の最初の <InlineMath math="j" /> 項は長さ <InlineMath math="j" /> の増加部分列なので、<InlineMath math="L_1 < L_2 < \cdots" /> である。<InlineMath math="i" /> についての帰納法で、「<InlineMath math="P_i" /> の第1行は、有限な <InlineMath math="L_j" /> を小さいほうから並べたもの」であることを示す。</p>
                <p className="mt-2">次の項 <InlineMath math="x = w_{i+1}" /> を加える。<InlineMath math="x" /> で終わる長さ <InlineMath math="j" /> の増加部分列があるのは、<InlineMath math="j = 1" /> か <InlineMath math="L_{j-1} < x" /> のときである。よって変化するのは、<InlineMath math="L_j > x" /> となる最小の <InlineMath math="j" /> の <InlineMath math="L_j" /> だけで、それが <InlineMath math="x" /> に変わる（<InlineMath math="L_j = \infty" /> なら新しい長さが加わる）。これは第1行への挿入の規則（<InlineMath math="x" /> より大きい最小の数を置き換えるか、右端に置く）とまったく同じである。第2行以降への押し出しは第1行に影響しないので、主張が保たれる。第1行の長さは有限な <InlineMath math="L_j" /> の個数で、最長の増加部分列の長さに等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 6.2-4 の置換 <InlineMath math="3, 1, 4, 2" /> では、<InlineMath math="P = 12|34" /> の第1行の長さは2で、最長の増加部分列 <InlineMath math="3, 4" /> や <InlineMath math="1, 4" /> の長さと一致します。シェンステッドは、第1列の長さが最長の減少部分列の長さに等しいことも示しました。これを認めると、<InlineMath math="rs + 1" /> 個の箱をもつヤング図形は、第1行が <InlineMath math="r" /> より長いか第1列が <InlineMath math="s" /> より長いので、エルデシュ＝セケレシュの定理が再び得られます。</p>

            <ContentBox type="remark" title="表現論との接続">
                <p>標準ヤング盤の個数 <InlineMath math="f^\lambda" /> は、表現論では、対称群 <InlineMath math="S_n" /> の既約表現の次元として現れます。有限群の既約表現の次元の平方和は群の位数に等しいという一般的な定理があり、Corollary 6.2-1 はその対称群の場合を、組合せ論的な全単射で証明したものと見ることができます。<InlineMath math="f^\lambda" /> には、箱ごとの「フック長」の積で割る、フック長公式と呼ばれる明示的な公式も知られています。ロビンソン＝シェンステッド対応は、クヌースによって行列への対応（RSK対応）に拡張され、シューア多項式の性質の証明にも使われています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、対称多項式、標準ヤング盤、シューア多項式を定義し、行挿入によって置換と同じ形の標準ヤング盤の組が1対1に対応することを証明しました。そこから標準ヤング盤の個数の平方和の公式と、第1行の長さが最長の増加部分列の長さに等しいことが従いました。次の節では、位相幾何学の定理を組合せ論の問題に応用する、位相的組合せ論を学びます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対称多項式は変数の入れ替えで変わらない多項式で、基本対称多項式と冪和が代表例である</li>
                    <li>標準ヤング盤は、行と列で増加するように <InlineMath math="1, \ldots, n" /> を書き込んだヤング図形である</li>
                    <li>ロビンソン＝シェンステッド対応は、置換と同じ形の標準ヤング盤の組の全単射で、<InlineMath math="\displaystyle\sum_\lambda (f^\lambda)^2 = n!" /> が従う</li>
                    <li>シェンステッドの定理：<InlineMath math="P(w)" /> の第1行の長さは最長の増加部分列の長さである</li>
                </ul>
            </ContentBox>
        </section>
    );
}
