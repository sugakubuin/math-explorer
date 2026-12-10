import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OrientationAndFundamentalClass() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲面には、向きを定められるもの（球面、トーラス）と、定められないもの（メビウスの帯、実射影平面）があります。この区別を、ホモロジー群の言葉で定式化するのが、本節の目標です。多様体の各点での局所的な向きを、局所ホモロジー群の生成元として定義し、それらが、連続的に選べるとき、向き付け可能といいます。閉多様体が、向き付け可能であるための必要十分条件は、最高次のホモロジー群が <InlineMath math="\mathbb{Z}" /> であることで、その生成元（基本類）が、すべての点の局所的な向きを与えます。この基本類が、次節のポアンカレ双対性の主役になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所ホモロジーと向き</h2>

            <p className="leading-relaxed">空間 <InlineMath math="M" /> の部分集合 <InlineMath math="A" /> に対し、<InlineMath math="H_k(M | A) = H_k(M, M \setminus A)" /> と書きます。位相多様体とは、ハウスドルフで、各点が <InlineMath math="\mathbb{R}^n" /> の開集合と同相な近傍をもつ空間で、<InlineMath math="n" /> 次元位相多様体、<InlineMath math="n" /> 次元多様体、のようにいいます。コンパクトで、境界のない多様体を、閉多様体といいます。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (局所ホモロジー群)">
                <p><InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> の点 <InlineMath math="x" /> に対し、<InlineMath math="H_k(M | x) = H_k(M, M \setminus \{x\})" /> を、<InlineMath math="x" /> での<b>局所ホモロジー群（local homology group）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (局所ホモロジー群の例)">
                <p><InlineMath math="M = \mathbb{R}^n" /> の原点では、<InlineMath math="H_k(\mathbb{R}^n | 0) = H_k(\mathbb{R}^n, \mathbb{R}^n \setminus 0)" /> である。<InlineMath math="\mathbb{R}^n" /> は可縮で、<InlineMath math="\mathbb{R}^n \setminus 0 \simeq S^{n-1}" /> なので、対の長完全系列（Theorem 3.4-1）から、<InlineMath math="H_k(\mathbb{R}^n | 0) \cong \tilde{H}_{k-1}(S^{n-1})" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">局所ホモロジー群は、<InlineMath math="x" /> の近くの様子だけで決まります（切除定理）。したがって、すべての多様体で、同じ形になります。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (多様体の局所ホモロジー群)">
                <p><InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> の任意の点 <InlineMath math="x" /> で、次が成り立つ。</p>
                <BlockMath math="H_k(M | x) \cong \begin{cases} \mathbb{Z} & (k = n) \\ 0 & (k \ne n) \end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> の近傍 <InlineMath math="U \cong \mathbb{R}^n" /> をとる。閉集合 <InlineMath math="Z = M \setminus U" /> は、開集合 <InlineMath math="M \setminus \{x\}" /> に含まれるので、切除定理（Theorem 3.5-1）により、<InlineMath math="H_k(U | x) \to H_k(M | x)" /> は同型である。Example 7.1-1 と Theorem 3.5-3 から、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">各点の局所ホモロジー群 <InlineMath math="H_n(M | x) \cong \mathbb{Z}" /> の生成元は、2つ（<InlineMath math="\pm" />）あります。この選び方が、点の近くで連続的であるものを、向きといいます。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (向き・向き付け可能)">
                <p><InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> の各点 <InlineMath math="x" /> に、<InlineMath math="H_n(M | x)" /> の生成元 <InlineMath math="\mu_x" /> を対応させる対応 <InlineMath math="x \mapsto \mu_x" /> が、次の条件を満たすとき、<b>向き（orientation）</b>という。各点 <InlineMath math="x" /> に対し、<InlineMath math="x" /> の近傍 <InlineMath math="U \cong \mathbb{R}^n" /> と、<InlineMath math="x" /> を中心とする有界な開球 <InlineMath math="B \subset U" /> があり、<InlineMath math="B" /> のすべての点 <InlineMath math="y" /> で、<InlineMath math="\mu_y" /> は、1つの類 <InlineMath math="\mu_B \in H_n(M | B)" /> の像である。向きをもつ多様体を<b>向き付けられた多様体</b>、向きが存在するとき、<b>向き付け可能（orientable）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (向き付け可能な例)">
                <p>(1) <InlineMath math="\mathbb{R}^n" /> は、各点 <InlineMath math="x" /> で、<InlineMath math="H_n(\mathbb{R}^n | B) \to H_n(\mathbb{R}^n | x)" /> が同型（<InlineMath math="B" /> は <InlineMath math="x" /> を含む球）なので、1つの生成元 <InlineMath math="\mu_B" /> を、一様にとって、向きが定まる。向き付け可能である。</p>
                <p>(2) 向きの反対 <InlineMath math="x \mapsto -\mu_x" /> も、向きである。連結な多様体では、向き付け可能ならば、ちょうど2つの向きがある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本類</h2>

            <p className="leading-relaxed">閉多様体の最高次のホモロジー群を調べます。局所的な情報を、大域的な情報に結びつけるのは、次の補題です。証明は、定義域を、少しずつ大きくしていく議論（マイヤー＝ビートリス完全系列を使う）で、ここでは、概略を述べます。</p>

            <ContentBox type="lemma" title="Lemma 7.1-1 (コンパクト集合の相対ホモロジー)">
                <p><InlineMath math="M" /> を <InlineMath math="n" /> 次元多様体、<InlineMath math="A \subset M" /> をコンパクト集合とする。</p>
                <p>(1) <InlineMath math="k > n" /> ならば、<InlineMath math="H_k(M | A) = 0" /> である。</p>
                <p>(2) 準同型 <InlineMath math="\displaystyle H_n(M | A) \to \prod_{x \in A} H_n(M | x)" /> は単射で、その像は、各 <InlineMath math="x \in A" /> の近傍で、局所的に整合する族 <InlineMath math="(\alpha_x)_{x \in A}" /> の全体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>(i) <InlineMath math="M = \mathbb{R}^n" />、<InlineMath math="A" /> が凸なコンパクト集合のとき、<InlineMath math="A" /> の点 <InlineMath math="x" /> から、放射状に押して、<InlineMath math="\mathbb{R}^n \setminus A" /> と <InlineMath math="\mathbb{R}^n \setminus x" /> は、大きな球面にホモトピー同値で、包含が <InlineMath math="H_k(\mathbb{R}^n | A) \cong H_k(\mathbb{R}^n | x)" /> を導く。これは、<InlineMath math="k = n" /> のとき <InlineMath math="\mathbb{Z}" />、それ以外は 0 である。</p>
                <p>(ii) <InlineMath math="A = A_1 \cup A_2" /> のとき、<InlineMath math="A_1, A_2, A_1 \cap A_2" /> で (1)(2) が成り立つとすると、<InlineMath math="(M | A_1 \cup A_2)" />、<InlineMath math="(M | A_1) \oplus (M | A_2)" />、<InlineMath math="(M | A_1 \cap A_2)" /> のマイヤー＝ビートリス完全系列で、<InlineMath math="k > n" /> と、<InlineMath math="k = n" /> の単射性が従う。</p>
                <p>(iii) 一般のコンパクト集合 <InlineMath math="A \subset \mathbb{R}^n" /> では、相対サイクルが、<InlineMath math="A" /> の凸なコンパクト集合の有限和の近傍に入ることと、<InlineMath math="H_k(\mathbb{R}^n | A) = \varinjlim H_k(\mathbb{R}^n | A')" />（<InlineMath math="A'" /> は <InlineMath math="A" /> の近傍）を使う。さらに、一般の多様体 <InlineMath math="M" /> では、<InlineMath math="A" /> を座標近傍にのる、有限個のコンパクト集合で覆い、(ii) を繰り返す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題で、<InlineMath math="A = M" /> とすると、閉多様体の最高次のホモロジー群が決まります。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (基本類の存在)">
                <p><InlineMath math="M" /> が、<InlineMath math="n" /> 次元の、連結な閉多様体のとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="M" /> が向き付け可能ならば、<InlineMath math="H_n(M) \cong \mathbb{Z}" /> で、生成元 <InlineMath math="[M]" /> を、各点 <InlineMath math="x" /> で、<InlineMath math="H_n(M) \to H_n(M | x)" /> による像が、向きの生成元 <InlineMath math="\mu_x" /> になるように選べる。この <InlineMath math="[M]" /> を<b>基本類（fundamental class）</b>という。</p>
                <p>(2) <InlineMath math="M" /> が向き付け不可能ならば、<InlineMath math="H_n(M) = 0" /> である。</p>
                <p>(3) いずれの場合も、<InlineMath math="k > n" /> で <InlineMath math="H_k(M) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 7.1-1 で <InlineMath math="A = M" />（コンパクト）とおく。(3) は、(1) の主張から従う。(1)(2) について、<InlineMath math="H_n(M)" /> は、局所的に整合する族 <InlineMath math="(\alpha_x)_{x \in M}" /> の群 <InlineMath math="\Gamma" /> と同型である。</p>
                <p>向き付け可能なとき、向き <InlineMath math="(\mu_x)" /> を固定する。整合する族は、<InlineMath math="\alpha_x = f(x) \mu_x" />（<InlineMath math="f : M \to \mathbb{Z}" />）の形で、整合性から <InlineMath math="f" /> は局所定数、<InlineMath math="M" /> が連結なので定数である。よって、<InlineMath math="\Gamma \cong \mathbb{Z}" /> で、生成元が <InlineMath math="[M]" /> である。</p>
                <p>向き付け不可能なとき、整合する族 <InlineMath math="\alpha" /> の零でない値は、ある点で <InlineMath math="m \mu_x" />（<InlineMath math="m \ne 0" />）の形で、連結性から、局所的な向きの選び方を、<InlineMath math="x" /> から出発して、連続的に延長していくと、<InlineMath math="|m|" /> は変わらない。向き付け不可能なので、ある閉じた道に沿って、一周すると、向きが反対になり、<InlineMath math="m = -m" /> となって、<InlineMath math="m = 0" /> である。よって、<InlineMath math="\Gamma = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、閉多様体の向き付け可能性が、最高次のホモロジー群で判定できます。</p>

            <ContentBox type="corollary" title="Corollary 7.1-1 (向き付け可能性の判定)">
                <p>連結な閉 <InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> について、次の3条件は同値である。</p>
                <p>(1) <InlineMath math="M" /> は向き付け可能である。</p>
                <p>(2) <InlineMath math="H_n(M) \cong \mathbb{Z}" /> である。</p>
                <p>(3) <InlineMath math="H_n(M) \ne 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2) は Theorem 7.1-1 (1)、(2) ならば (3) は明らか、(3) ならば (1) は Theorem 7.1-1 (2) の対偶である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を使って、具体的な多様体の向き付け可能性を判定します。</p>

            <ContentBox type="example" title="Example 7.1-3 (向き付け可能性の判定の例)">
                <p>(1) 球面 <InlineMath math="S^n" /> は、<InlineMath math="H_n = \mathbb{Z}" /> なので、向き付け可能である。</p>
                <p>(2) 種数 <InlineMath math="g" /> の閉曲面 <InlineMath math="\Sigma_g" /> は、<InlineMath math="H_2 = \mathbb{Z}" /> で向き付け可能。<InlineMath math="N_k" /> は、<InlineMath math="H_2 = 0" /> なので、向き付け不可能である（Proposition 5.4-2）。</p>
                <p>(3) <InlineMath math="\mathbb{R}P^n" /> は、<InlineMath math="n" /> が奇数のとき <InlineMath math="H_n = \mathbb{Z}" /> で向き付け可能、偶数のとき <InlineMath math="H_n = 0" /> で向き付け不可能である（Theorem 5.4-1）。</p>
                <p>(4) 複素射影空間 <InlineMath math="\mathbb{C}P^n" /> は、<InlineMath math="H_{2n} = \mathbb{Z}" /> なので、向き付け可能である（Example 5.4-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">向き付けられた閉多様体の間の写像に対しても、写像度が定義できます。</p>

            <ContentBox type="definition" title="Definition 7.1-3 (写像度)">
                <p><InlineMath math="M, N" /> が、同じ次元 <InlineMath math="n" /> の、向き付けられた連結な閉多様体で、基本類を <InlineMath math="[M], [N]" /> とする。連続写像 <InlineMath math="f : M \to N" /> に対し、<InlineMath math="f_*[M] = d\, [N]" /> を満たす整数 <InlineMath math="d" /> を、<InlineMath math="f" /> の<b>写像度（degree）</b>といい、<InlineMath math="\deg f" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (写像度の例)">
                <p>(1) <InlineMath math="M = N = S^n" /> のとき、Definition 4.3-1 の写像度と一致する。</p>
                <p>(2) 向きを逆にすると、<InlineMath math="[N] \mapsto -[N]" /> となり、<InlineMath math="\deg f" /> の符号が変わる。恒等写像の写像度は1である。</p>
            </ContentBox>

            <p className="leading-relaxed">基本類の意味を、補足しておきます。</p>

            <ContentBox type="remark" title="基本類の意味">
                <p>基本類 <InlineMath math="[M]" /> は、多様体全体を、<InlineMath math="n" /> 次元のサイクルとして、1回ずつ覆うものです。曲面の場合、三角形分割の各三角形を、向きを合わせて足し合わせたものに当たります（トーラスの <InlineMath math="z = \sum (T_{ij} - U_{ij})" />、Proposition 2.4-4）。向き付け不可能な多様体では、このような整合的な足し合わせができません（実射影平面では、三角形の向きを、整合的に選べない）。係数を <InlineMath math="\mathbb{Z}/2" /> にすると、符号の問題がなくなり、すべての閉多様体に、<InlineMath math="\mathbb{Z}/2" /> 係数の基本類が存在します（本書では、証明は省略します）。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> 次元多様体の局所ホモロジー群 <InlineMath math="H_n(M | x)" /> は <InlineMath math="\mathbb{Z}" /> で、その生成元の連続的な選び方が向きである（Proposition 7.1-1、Definition 7.1-2）。</li>
                    <li>連結な閉多様体では、向き付け可能ならば <InlineMath math="H_n = \mathbb{Z}" />（基本類）、不可能ならば <InlineMath math="H_n = 0" /> である（Theorem 7.1-1）。</li>
                    <li>したがって、<InlineMath math="H_n(M) \ne 0" /> が、向き付け可能性の判定条件である（Corollary 7.1-1）。</li>
                    <li>基本類を使って、向き付けられた閉多様体の間の写像の写像度が定義される（Definition 7.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
