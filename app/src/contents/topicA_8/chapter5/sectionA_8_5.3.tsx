import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function LatticesAndBasisReduction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">格子とは、平面や空間に規則正しく並んだ点の集まりで、整数の組全体を、一次変換でゆがめたものです。同じ格子でも、それを生み出す基底の取り方は無数にあり、基底のベクトルが長く、ほぼ平行に並ぶと、格子の性質が読み取りにくくなります。「短くて、ほぼ直交する基底」を見つける操作が、基底簡約です。</p>

            <p className="leading-relaxed">この節では、格子とその基底、グラム・シュミットの直交化を定義し、格子の最短ベクトルの長さの下からの評価を示します。そして、レンストラ兄弟とロヴァースによる LLL アルゴリズムと、その簡約基底の性質を調べ、停止することを証明します。以下、ベクトルは実数ベクトルとし、<InlineMath math="u \cdot v" /> は内積、<InlineMath math="\lVert v \rVert" /> は長さを表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">格子</h2>

            <p className="leading-relaxed">一次独立な実ベクトルの、整数係数の一次結合の全体を、格子といいます。格子には、「基底」の取り方によらない量として、行列式があります。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (格子)">
                <p>一次独立な <InlineMath math="b_1, \ldots, b_n \in \mathbb{R}^m" /> に対し、次の集合を<b>格子（lattice）</b>といい、<InlineMath math="b_1, \ldots, b_n" /> をその<b>基底（basis）</b>という。</p>
                <BlockMath math="L = \left\{ \sum_{i=1}^{n} z_i b_i : z_i \in \mathbb{Z} \right\}" />
                <p>内積の行列（グラム行列）<InlineMath math="G = (b_i \cdot b_j)" /> を使って、<InlineMath math="L" /> の<b>行列式（determinant）</b>を <InlineMath math="\det L = \sqrt{\det G}" /> と定める。<InlineMath math="n = m" /> のときは、基底を並べた行列の行列式の絶対値に等しい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (平面の格子)">
                <p><InlineMath math="b_1 = (19, 2)" />、<InlineMath math="b_2 = (15, 1)" /> が生成する格子 <InlineMath math="L \subset \mathbb{R}^2" /> の行列式は、</p>
                <BlockMath math="\det L = \left| \det \begin{pmatrix} 19 & 2 \\ 15 & 1 \end{pmatrix} \right| = |19 - 30| = 11" />
                <p>である。<InlineMath math="b_1, b_2" /> は長さがそれぞれ約 19.1、15.0 の長いベクトルで、互いにほぼ平行である。</p>
            </ContentBox>

            <p className="leading-relaxed">格子の基底は、1 つに決まりません。2 つの基底の関係を調べると、行列式が、基底の取り方によらないことがわかります。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (基底の変換と行列式)">
                <p><InlineMath math="b_1, \ldots, b_n" /> と <InlineMath math="b_1', \ldots, b_n'" /> が、同じ格子 <InlineMath math="L" /> の基底であるとき、<InlineMath math="\displaystyle b_i' = \sum_j u_{ij} b_j" /> となる整数行列 <InlineMath math="U = (u_{ij})" /> は、<InlineMath math="\det U = \pm 1" /> を満たす。また、<InlineMath math="\det L" /> は基底の取り方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b_i' \in L" /> なので、整数係数で <InlineMath math="\displaystyle b_i' = \sum_j u_{ij} b_j" /> と書ける。同様に <InlineMath math="\displaystyle b_j = \sum_k v_{jk} b_k'" />（<InlineMath math="V = (v_{jk})" /> は整数行列）である。<InlineMath math="b_1, \ldots, b_n" /> が一次独立なので、<InlineMath math="UV = I" /> で、<InlineMath math="\det U \cdot \det V = 1" /> となり、2 つの整数の積が 1 なので <InlineMath math="\det U = \pm 1" /> である。</p>
                <p className="mt-2">グラム行列は、<InlineMath math="G' = U G U^{T}" /> と変わるので、<InlineMath math="\det G' = (\det U)^2 \det G = \det G" /> で、<InlineMath math="\det L" /> は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 5.3-1 の格子には、もっと短い基底があります。変換行列で、実際に確かめてみます。</p>

            <ContentBox type="example" title="Example 5.3-2 (短い基底への変換)">
                <p>Example 5.3-1 の格子 <InlineMath math="L" /> で、<InlineMath math="b_1' = (-1, -3)" />、<InlineMath math="b_2' = (-3, 2)" /> を考える。<InlineMath math="b_1' = -4 b_1 + 5 b_2" />、<InlineMath math="b_2' = 3 b_1 - 4 b_2" /> が成り立つ（たとえば第 2 成分は <InlineMath math="-4 \cdot 2 + 5 \cdot 1 = -3" />、第 1 成分は <InlineMath math="-4 \cdot 19 + 5 \cdot 15 = -1" />）。変換行列は、次のようになる。</p>
                <BlockMath math="U = \begin{pmatrix} -4 & 5 \\ 3 & -4 \end{pmatrix}, \qquad \det U = 16 - 15 = 1" />
                <p><InlineMath math="U" /> の逆行列 <InlineMath math="\begin{pmatrix} -4 & -5 \\ -3 & -4 \end{pmatrix}" /> も整数行列なので、<InlineMath math="b_1, b_2" /> も <InlineMath math="b_1', b_2'" /> の整数係数の一次結合で、<InlineMath math="b_1', b_2'" /> は同じ格子の基底である。長さは、それぞれ <InlineMath math="\sqrt{10} \approx 3.2" />、<InlineMath math="\sqrt{13} \approx 3.6" /> で、元の基底よりずっと短い。</p>
            </ContentBox>

            <p className="leading-relaxed">この格子の点と、短い基底を、図で確かめます。</p>

            <Figure label="Figure 5.3-1" caption={<>Example 5.3-1 の格子の点（黒丸）と、短い基底 <InlineMath math="b_1' = (-1, -3)" />、<InlineMath math="b_2' = (-3, 2)" />（矢印）。元の基底 <InlineMath math="(19, 2)" />、<InlineMath math="(15, 1)" /> は、図の外に出るほど長い（Example 5.3-2）。</>}>
                <Fig5_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グラム・シュミットの直交化と最短ベクトル</h2>

            <p className="leading-relaxed">基底を、互いに直交するベクトルに直す、グラム・シュミットの直交化は、格子の性質を調べる基本的な道具です。ただし、直交化したベクトルは、一般には格子の元になりません。</p>

            <ContentBox type="definition" title="Definition 5.3-2 (グラム・シュミットの直交化)">
                <p>基底 <InlineMath math="b_1, \ldots, b_n" /> に対し、<InlineMath math="b_i^*" /> と係数 <InlineMath math="\mu_{ij}" /> を、次で定める。</p>
                <BlockMath math="b_i^* = b_i - \sum_{j < i} \mu_{ij} b_j^*, \qquad \mu_{ij} = \frac{b_i \cdot b_j^*}{b_j^* \cdot b_j^*} \quad (j < i)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-3 (3 次元の直交化)">
                <p><InlineMath math="b_1 = (1, 1, 1)" />、<InlineMath math="b_2 = (-1, 0, 2)" />、<InlineMath math="b_3 = (3, 5, 6)" /> とする。</p>
                <p className="mt-2"><InlineMath math="b_1^* = b_1" />（<InlineMath math="\lVert b_1^* \rVert^2 = 3" />）。<InlineMath math="\mu_{21} = (b_2 \cdot b_1^*) / 3 = 1/3" /> で、<InlineMath math="b_2^* = b_2 - \tfrac{1}{3} b_1^* = (-4/3,\ -1/3,\ 5/3)" />、<InlineMath math="\lVert b_2^* \rVert^2 = 14/3" /> である。</p>
                <p className="mt-2"><InlineMath math="\mu_{31} = 14/3" />、<InlineMath math="\mu_{32} = (b_3 \cdot b_2^*) / (14/3) = 13/14" /> で、<InlineMath math="b_3^* = b_3 - \tfrac{14}{3} b_1^* - \tfrac{13}{14} b_2^* = (-3/7,\ 9/14,\ -3/14)" />、<InlineMath math="\lVert b_3^* \rVert^2 = 9/14" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">直交化した長さの積は、格子の行列式に等しくなります。この関係は、Example 5.3-3 でも確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (行列式と直交化)">
                <p>基底 <InlineMath math="b_1, \ldots, b_n" /> について、次が成り立つ。</p>
                <BlockMath math="\det L = \prod_{i=1}^{n} \lVert b_i^* \rVert" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義から <InlineMath math="\displaystyle b_i = b_i^* + \sum_{j < i} \mu_{ij} b_j^*" /> で、基底の行列 <InlineMath math="B" /> と、直交化した行列 <InlineMath math="B^*" /> は、対角成分が 1 の下三角行列 <InlineMath math="M" /> で、<InlineMath math="B = M B^*" /> と結ばれる。グラム行列は、<InlineMath math="G = M (B^* B^{*T}) M^T" /> で、<InlineMath math="B^* B^{*T}" /> は、<InlineMath math="b_i^*" /> が互いに直交するので、対角成分 <InlineMath math="\lVert b_i^* \rVert^2" /> の対角行列である。<InlineMath math="\det M = 1" /> なので、<InlineMath math="\det G = \prod \lVert b_i^* \rVert^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 5.3-3 では、<InlineMath math="3 \cdot (14/3) \cdot (9/14) = 9 = (\det L)^2" /> で、<InlineMath math="\det L = 3" /> です。次に、格子の最短ベクトルの長さを、直交化の長さで、下から押さえます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (最短ベクトルの下界)">
                <p>格子 <InlineMath math="L" /> の 0 でない元 <InlineMath math="v" /> は、次を満たす。</p>
                <BlockMath math="\lVert v \rVert \ge \min_{1 \le i \le n} \lVert b_i^* \rVert" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v = \sum z_i b_i \ne 0" /> とし、<InlineMath math="z_k \ne 0" /> となる最大の <InlineMath math="k" /> を取る。<InlineMath math="b_1, \ldots, b_{k-1}" /> が張る空間は、<InlineMath math="b_1^*, \ldots, b_{k-1}^*" /> が張る空間に等しい。<InlineMath math="v = z_k b_k + (\text{その空間の元})" /> で、<InlineMath math="b_k = b_k^* + (\text{その空間の元})" /> なので、<InlineMath math="v" /> の <InlineMath math="b_k^*" /> 方向の成分は <InlineMath math="z_k b_k^*" /> である。<InlineMath math="b_k^*" /> は、<InlineMath math="b_1^*, \ldots, b_{k-1}^*" /> と直交するので、<InlineMath math="\lVert v \rVert \ge |z_k| \lVert b_k^* \rVert \ge \lVert b_k^* \rVert" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">格子の最も短い元を探す問題は、暗号の安全性の根拠にもなる、基本的な問題です。次のように名前を付けておきます。</p>

            <ContentBox type="definition" title="Definition 5.3-3 (最短ベクトル問題と最近ベクトル問題)">
                <p>格子 <InlineMath math="L" /> の基底が与えられたとき、0 でない最短の格子ベクトルを求める問題を<b>最短ベクトル問題（SVP、shortest vector problem）</b>という。また、与えられた点 <InlineMath math="t \in \mathbb{R}^m" /> に最も近い格子ベクトルを求める問題を<b>最近ベクトル問題（CVP、closest vector problem）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-4 (最短ベクトルの確認)">
                <p>Example 5.3-2 の基底 <InlineMath math="b_1' = (-1, -3)" />、<InlineMath math="b_2' = (-3, 2)" /> を直交化する。<InlineMath math="\lVert b_1'^* \rVert^2 = 10" />、<InlineMath math="\mu_{21} = (3 - 6)/10 = -3/10" /> で、<InlineMath math="b_2'^* = (-3, 2) + \tfrac{3}{10}(-1, -3) = (-33/10,\ 11/10)" />、<InlineMath math="\lVert b_2'^* \rVert^2 = 121/10" /> である（積は <InlineMath math="10 \cdot 121/10 = 121 = 11^2" />）。Theorem 5.3-1 により、0 でない格子ベクトルの長さは <InlineMath math="\sqrt{10}" /> 以上で、<InlineMath math="b_1'" /> の長さは <InlineMath math="\sqrt{10}" /> なので、<InlineMath math="(-1, -3)" /> が最短ベクトルである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">LLL アルゴリズム</h2>

            <p className="leading-relaxed">LLL アルゴリズムは、基底を、2 つの条件を満たすように変形します。1 つ目は、直交化の係数が小さいこと（サイズ簡約）、2 つ目は、隣り合う直交化ベクトルの長さが、急には減らないこと（ロヴァース条件）です。</p>

            <ContentBox type="definition" title="Definition 5.3-4 (LLL 簡約基底)">
                <p>基底 <InlineMath math="b_1, \ldots, b_n" /> が <b>LLL 簡約（LLL-reduced）</b>であるとは、次の 2 条件を満たすことである。</p>
                <p>(1) サイズ簡約条件：すべての <InlineMath math="j < i" /> について、<InlineMath math="|\mu_{ij}| \le 1/2" /> である。</p>
                <p className="mt-2">(2) ロヴァース条件：<InlineMath math="2 \le i \le n" /> について、次が成り立つ。</p>
                <BlockMath math="\lVert b_i^* + \mu_{i,i-1} b_{i-1}^* \rVert^2 \ge \frac{3}{4} \lVert b_{i-1}^* \rVert^2" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-5 (LLL 簡約基底の確認)">
                <p><InlineMath math="b_1 = (0, 1, 0)" />、<InlineMath math="b_2 = (1, 0, 1)" />、<InlineMath math="b_3 = (-1, 0, 2)" /> について、<InlineMath math="b_1^* = b_1" />（<InlineMath math="\lVert b_1^* \rVert^2 = 1" />）、<InlineMath math="\mu_{21} = 0" />、<InlineMath math="b_2^* = b_2" />（<InlineMath math="\lVert b_2^* \rVert^2 = 2" />）、<InlineMath math="\mu_{31} = 0" />、<InlineMath math="\mu_{32} = 1/2" />、<InlineMath math="b_3^* = (-3/2,\ 0,\ 3/2)" />（<InlineMath math="\lVert b_3^* \rVert^2 = 9/2" />）である。サイズ簡約条件は、<InlineMath math="|\mu_{ij}| \le 1/2" /> で成り立つ。ロヴァース条件は、<InlineMath math="i = 2" /> で <InlineMath math="2 \ge 3/4 \cdot 1" />、<InlineMath math="i = 3" /> で <InlineMath math="\lVert b_3^* + \tfrac12 b_2^* \rVert^2 = \lVert (-1, 0, 2) \rVert^2 = 5 \ge 3/4 \cdot 2" /> で、成り立つ。よって LLL 簡約基底である。</p>
            </ContentBox>

            <p className="leading-relaxed">この条件から、簡約基底の最初のベクトルが、最短ベクトルに比較的近いことがわかります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (簡約基底の性質)">
                <p><InlineMath math="b_1, \ldots, b_n" /> が LLL 簡約基底であるとき、次が成り立つ。</p>
                <BlockMath math="\lVert b_1 \rVert \le 2^{(n-1)/2} \lambda_1(L), \qquad \lVert b_1 \rVert \le 2^{(n-1)/4} (\det L)^{1/n}" />
                <p>ここで <InlineMath math="\lambda_1(L)" /> は、0 でない格子ベクトルの長さの最小値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ロヴァース条件で <InlineMath math="\lVert b_i^* + \mu_{i,i-1} b_{i-1}^* \rVert^2 = \lVert b_i^* \rVert^2 + \mu_{i,i-1}^2 \lVert b_{i-1}^* \rVert^2" /> で、<InlineMath math="\mu_{i,i-1}^2 \le 1/4" /> なので、<InlineMath math="\lVert b_i^* \rVert^2 \ge (3/4 - 1/4) \lVert b_{i-1}^* \rVert^2 = \tfrac{1}{2} \lVert b_{i-1}^* \rVert^2" /> である。これを繰り返すと、<InlineMath math="\lVert b_i^* \rVert^2 \ge 2^{-(i-1)} \lVert b_1 \rVert^2" /> となる。</p>
                <p className="mt-2">Theorem 5.3-1 により、<InlineMath math="\displaystyle \lambda_1(L)^2 \ge \min_i \lVert b_i^* \rVert^2 \ge 2^{-(n-1)} \lVert b_1 \rVert^2" /> で、前半を得る。また、Proposition 5.3-2 により、<InlineMath math="\displaystyle \det L = \prod \lVert b_i^* \rVert \ge \prod_i 2^{-(i-1)/2} \lVert b_1 \rVert = 2^{-n(n-1)/4} \lVert b_1 \rVert^n" /> で、後半を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">LLL アルゴリズムは、次の手順で簡約基底を作ります。(1) 各 <InlineMath math="i" /> について、<InlineMath math="j = i - 1, \ldots, 1" /> の順に、<InlineMath math="b_i" /> から <InlineMath math="\mu_{ij}" /> に最も近い整数 <InlineMath math="\lceil \mu_{ij} \rfloor" /> 倍の <InlineMath math="b_j" /> を引き、サイズ簡約条件を満たす。(2) ロヴァース条件が成り立たない <InlineMath math="i" /> があれば、<InlineMath math="b_{i-1}" /> と <InlineMath math="b_i" /> を入れ替えて、(1) に戻る。成り立てば終了する。サイズ簡約は、格子を変えず、直交化 <InlineMath math="b_i^*" /> も変えません。入れ替えが、有限回で終わることを示します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (LLL アルゴリズムの停止性)">
                <p>基底が整数ベクトル <InlineMath math="b_i \in \mathbb{Z}^m" /> で、<InlineMath math="\displaystyle A = \max_i \lVert b_i \rVert^2" /> のとき、LLL アルゴリズムの入れ替えの回数は、次の値以下である。</p>
                <BlockMath math="\frac{n(n-1)}{2} \log_{4/3} A" />
                <p>特に、アルゴリズムは有限回で停止する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle d_k = \prod_{i=1}^{k} \lVert b_i^* \rVert^2" /> は、<InlineMath math="b_1, \ldots, b_k" /> のグラム行列の行列式で、整数ベクトルの内積は整数なので、<InlineMath math="d_k" /> は正の整数である。ポテンシャルを <InlineMath math="\displaystyle D = \prod_{k=1}^{n-1} d_k" /> とおく。</p>
                <p className="mt-2">サイズ簡約は <InlineMath math="b_i^*" /> を変えないので、<InlineMath math="D" /> を変えない。位置 <InlineMath math="i" /> で入れ替えると、<InlineMath math="d_k" />（<InlineMath math="k \ne i - 1" />）は変わらず、<InlineMath math="d_{i-1}" /> は、新しい <InlineMath math="b_{i-1}^*" /> が <InlineMath math="b_i^* + \mu_{i,i-1} b_{i-1}^*" /> になるので、<InlineMath math="d_{i-1}' = d_{i-2} \lVert b_i^* + \mu_{i,i-1} b_{i-1}^* \rVert^2" /> となる。ロヴァース条件が成り立たないとき、これは <InlineMath math="\tfrac{3}{4} d_{i-2} \lVert b_{i-1}^* \rVert^2 = \tfrac{3}{4} d_{i-1}" /> より小さい。したがって、入れ替えのたびに <InlineMath math="D" /> は、<InlineMath math="3/4" /> 倍より小さくなる。</p>
                <p className="mt-2">一方、<InlineMath math="D \ge 1" /> で、最初の <InlineMath math="D" /> は、<InlineMath math="\lVert b_i^* \rVert \le \lVert b_i \rVert" /> から <InlineMath math="d_k \le A^k" /> なので、<InlineMath math="D \le A^{n(n-1)/2}" /> である。入れ替えの回数 <InlineMath math="s" /> は、<InlineMath math="(3/4)^s A^{n(n-1)/2} > 1" /> を満たすので、<InlineMath math="s < \tfrac{n(n-1)}{2} \log_{4/3} A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明の手順を、Example 5.3-3 の基底に、実際に適用してみます。</p>

            <ContentBox type="example" title="Example 5.3-6 (LLL の実行)">
                <p><InlineMath math="b_1 = (1, 1, 1)" />、<InlineMath math="b_2 = (-1, 0, 2)" />、<InlineMath math="b_3 = (3, 5, 6)" /> に、アルゴリズムを実行する。</p>
                <p className="mt-2">(1) <InlineMath math="b_2" /> は、<InlineMath math="\mu_{21} = 1/3" /> でサイズ簡約済みで、ロヴァース条件も成り立つ。</p>
                <p className="mt-2">(2) <InlineMath math="b_3" /> のサイズ簡約：<InlineMath math="\mu_{32} = 13/14" /> で <InlineMath math="b_3 \leftarrow b_3 - b_2 = (4, 5, 4)" />。次に <InlineMath math="\mu_{31} = 13/3" /> で <InlineMath math="b_3 \leftarrow b_3 - 4 b_1 = (0, 1, 0)" /> である（サイズ簡約 2 回）。</p>
                <p className="mt-2">(3) 新しい <InlineMath math="b_3 = (0, 1, 0)" /> では <InlineMath math="\mu_{32} = -1/14" />、<InlineMath math="\lVert b_3^* + \mu_{32} b_2^* \rVert^2 = 2/3" /> が <InlineMath math="3/4 \cdot 14/3 = 7/2" /> 未満なので、<InlineMath math="b_2" /> と <InlineMath math="b_3" /> を入れ替える。基底は <InlineMath math="(1, 1, 1), (0, 1, 0), (-1, 0, 2)" /> になる。</p>
                <p className="mt-2">(4) <InlineMath math="b_2 = (0, 1, 0)" /> では <InlineMath math="\mu_{21} = 1/3" />、<InlineMath math="\lVert b_2^* \rVert^2 = 2/3" /> が <InlineMath math="(3/4 - 1/9) \cdot 3 = 23/12" /> 未満なので、<InlineMath math="b_1" /> と <InlineMath math="b_2" /> を入れ替える（入れ替え 2 回目）。基底は <InlineMath math="(0, 1, 0), (1, 1, 1), (-1, 0, 2)" /> になる。</p>
                <p className="mt-2">(5) <InlineMath math="b_2 = (1, 1, 1)" /> は <InlineMath math="\mu_{21} = 1" /> で、<InlineMath math="b_2 \leftarrow b_2 - b_1 = (1, 0, 1)" /> とサイズ簡約する（サイズ簡約 1 回）。</p>
                <p className="mt-2">結果は <InlineMath math="(0, 1, 0), (1, 0, 1), (-1, 0, 2)" /> で、Example 5.3-5 の LLL 簡約基底に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">アルゴリズムの計算量についての注意を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (多項式時間性と桁数)">
                <p>Theorem 5.3-3 は、入れ替えの回数の評価で、LLL アルゴリズムが、実際に多項式時間であることを言うには、計算の途中に現れる数（<InlineMath math="\mu_{ij}" /> などの分数）の桁数が、爆発的には増えないことも、示す必要があります。これは、グラム行列式 <InlineMath math="d_k" /> の評価を使って示され、全体として、基底の次元と、基底ベクトルの桁数の多項式の時間で、アルゴリズムが終了します。また、ここでは、ロヴァース条件の定数を <InlineMath math="3/4" /> としましたが、<InlineMath math="1/4 < \delta < 1" /> の任意の定数でも、同様の議論が成り立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>格子の行列式は、基底の取り方によらず、<InlineMath math="\prod \lVert b_i^* \rVert" /> に等しい。</li>
                    <li>格子の最短ベクトルの長さは、<InlineMath math="\min \lVert b_i^* \rVert" /> 以上である。</li>
                    <li>LLL 簡約基底の最初のベクトルは、最短ベクトルの <InlineMath math="2^{(n-1)/2}" /> 倍以下で、行列式の <InlineMath math="1/n" /> 乗の <InlineMath math="2^{(n-1)/4}" /> 倍以下である。</li>
                    <li>LLL アルゴリズムの入れ替えの回数は、グラム行列式の積をポテンシャルとして、基底の長さの対数の多項式で押さえられる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
