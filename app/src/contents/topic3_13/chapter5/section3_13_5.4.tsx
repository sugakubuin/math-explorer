import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionKnotGroup() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                空間に置かれた輪ゴムのような閉じた曲線を、結び目といいます。2 つの結び目が、「切らずに」変形し合えるかどうかを判定するのは、位相幾何学の古典的な問題です。基本群は、この問題への最初の強力な道具を与えます。結び目の補空間の基本群（結び目群）を考え、これが結び目の変形で不変であることを示し、三つ葉結び目が自明な結び目と異なることを証明します。この節では、概念の紹介を目的とし、結び目群の具体的な計算の一部は、概略の説明にとどめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">結び目と結び目群</h2>

            <p className="leading-relaxed">
                結び目は、ユークリッド空間 <InlineMath math="\mathbb{R}^3" /> に 1 点を加えた 3 次元球面 <InlineMath math="S^3" /> の中で考えるのが便利です。ここでは、折れ線で表される、素直な（tame な）ものだけを扱います。
            </p>

            <ContentBox type="definition" title="Definition 5.4-1 (結び目)">
                <p><InlineMath math="S^3" /> の部分集合 <InlineMath math="K" /> で、円周 <InlineMath math="S^1" /> と同相で、かつ折れ線（有限個の線分の和）で近似できる素直なものを、<b>結び目（knot）</b>という。2 つの結び目 <InlineMath math="K, K'" /> が<b>同値</b>であるとは、<InlineMath math="S^3" /> の同相写像 <InlineMath math="h : S^3 \to S^3" /> で <InlineMath math="h(K) = K'" /> を満たすものが存在することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (自明な結び目と三つ葉結び目)">
                <p><InlineMath math="S^3 \subset \mathbb{R}^4" /> の大円 <InlineMath math="\{(x, y, 0, 0) : x^2 + y^2 = 1\}" /> は<b>自明な結び目（unknot）</b> <InlineMath math="U" /> である。トーラス上の曲線で、経度方向に 2 回、緯度方向に 3 回まわるものは、<b>三つ葉結び目（trefoil knot）</b>と呼ばれる結び目である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                結び目の「結ばれ具合」を測るために、結び目を除いた空間の基本群を考えます。
            </p>

            <ContentBox type="definition" title="Definition 5.4-2 (結び目群)">
                <p>結び目 <InlineMath math="K \subset S^3" /> に対し、補空間 <InlineMath math="S^3 \setminus K" /> の基本群</p>
                <BlockMath math="\pi_1(S^3 \setminus K)" />
                <p>を、<InlineMath math="K" /> の<b>結び目群（knot group）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (自明な結び目の結び目群)">
                <p><InlineMath math="U" /> 上の点 <InlineMath math="p" /> から立体射影をすると、<InlineMath math="S^3 \setminus \{p\} \cong \mathbb{R}^3" /> で、<InlineMath math="U \setminus \{p\}" /> は直線 <InlineMath math="L" /> に移る。したがって、<InlineMath math="S^3 \setminus U \cong \mathbb{R}^3 \setminus L" /> である。<InlineMath math="L" /> を <InlineMath math="z" /> 軸とすると、<InlineMath math="\mathbb{R}^3 \setminus L = (\mathbb{R}^2 \setminus \{0\}) \times \mathbb{R}" /> で、Theorem 5.2-1、Example 5.1-1 により、</p>
                <BlockMath math="\pi_1(S^3 \setminus U) \cong \pi_1(\mathbb{R}^2 \setminus \{0\}) \times \pi_1(\mathbb{R}) \cong \mathbb{Z} \times 1 = \mathbb{Z}" />
                <p>である。自明な結び目の結び目群は <InlineMath math="\mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                結び目群が結び目の同値で変わらないことを確認します。これにより、結び目群が、結び目を区別するための道具になります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (結び目群の不変性)">
                <p>結び目 <InlineMath math="K, K'" /> が同値ならば、結び目群は同型である。</p>
                <BlockMath math="\pi_1(S^3 \setminus K) \cong \pi_1(S^3 \setminus K')" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h : S^3 \to S^3" /> を、<InlineMath math="h(K) = K'" /> を満たす同相写像とする。<InlineMath math="h" /> は全単射であるから、制限 <InlineMath math="h|_{S^3 \setminus K} : S^3 \setminus K \to S^3 \setminus K'" /> は同相写像である。同相写像はホモトピー同値であるから、Corollary 2.3-1 により、基本群の同型を導く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三つ葉結び目は自明でない</h2>

            <p className="leading-relaxed">
                三つ葉結び目の結び目群を計算し、それが <InlineMath math="\mathbb{Z}" /> と異なることを示します。三つ葉結び目群の表示は、ファン・カンペンの定理から次のように得られます。
            </p>

            <ContentBox type="example" title="Example 5.4-3 (三つ葉結び目の結び目群)">
                <p>概略を述べる。<InlineMath math="S^3" /> を、共通の境界トーラス <InlineMath math="T" /> をもつ 2 つの中身の詰まったトーラス <InlineMath math="V_1, V_2" /> の和とみなす。三つ葉結び目 <InlineMath math="K" /> を <InlineMath math="T" /> 上の曲線として、<InlineMath math="V_1" /> の芯のまわりを 2 回、<InlineMath math="V_2" /> の芯のまわりを 3 回まわるようにとる。補空間 <InlineMath math="S^3 \setminus K" /> は、<InlineMath math="T \setminus K" />（開いた円環）で貼り合わされた <InlineMath math="V_1" /> と <InlineMath math="V_2" /> の和とホモトピー同値である。<InlineMath math="\pi_1(V_1) = \langle a \rangle \cong \mathbb{Z}" />、<InlineMath math="\pi_1(V_2) = \langle b \rangle \cong \mathbb{Z}" /> で、円環の基本群 <InlineMath math="\mathbb{Z}" /> の生成元は、<InlineMath math="a^2" /> と <InlineMath math="b^3" /> に写る。Theorem 4.2-1 により、</p>
                <BlockMath math="\pi_1(S^3 \setminus K) \cong \langle a, b \mid a^2 = b^3 \rangle" />
                <p>を得る。これは Example 4.1-3 の融合積 <InlineMath math="\mathbb{Z} *_{\mathbb{Z}} \mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この表示を用いると、三つ葉結び目が自明な結び目でないことを、群の準同型を 1 つ構成するだけで示せます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (三つ葉結び目は自明でない)">
                <p>群 <InlineMath math="G = \langle a, b \mid a^2 = b^3 \rangle" /> は非可換で、<InlineMath math="\mathbb{Z}" /> と同型でない。したがって、Example 5.4-3 の表示を認めれば、三つ葉結び目は自明な結び目と同値でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3 次対称群 <InlineMath math="S_3" /> の元 <InlineMath math="\alpha = (1\ 2)" />、<InlineMath math="\beta = (1\ 2\ 3)" /> は、<InlineMath math="\alpha^2 = e = \beta^3" /> を満たす。<InlineMath math="G" /> の表示により、<InlineMath math="a \mapsto \alpha" />、<InlineMath math="b \mapsto \beta" /> は準同型 <InlineMath math="\theta : G \to S_3" /> を定める（Definition 4.1-2 の融合積の普遍性）。<InlineMath math="\alpha, \beta" /> は <InlineMath math="S_3" /> を生成するから、<InlineMath math="\theta" /> は全射である。<InlineMath math="S_3" /> は非可換であるから、<InlineMath math="G" /> は非可換である。実際、<InlineMath math="\theta(ab) \ne \theta(ba)" /> であるから、<InlineMath math="ab \ne ba" /> である。</p>
                <p className="mt-4">可換群 <InlineMath math="\mathbb{Z}" /> は、<InlineMath math="G" /> と同型でない。Example 5.4-2 により、自明な結び目の結び目群は <InlineMath math="\mathbb{Z}" /> であるから、Proposition 5.4-1 の対偶により、三つ葉結び目は自明な結び目と同値でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.4-4 (アーベル化は区別しない)">
                <p>三つ葉結び目群のアーベル化は、Proposition 5.3-1 により、関係式 <InlineMath math="a^2 b^{-3}" /> から <InlineMath math="\rho = (2, -3)" /> で、<InlineMath math="\mathbb{Z}^2 / \langle (2, -3) \rangle \cong \mathbb{Z}" /> である（<InlineMath math="(m, n) \mapsto 3m + 2n" /> が同型を与える）。これは自明な結び目群と同じ <InlineMath math="\mathbb{Z}" /> で、アーベル化では、2 つの結び目を区別できない。基本群の非可換性が、区別の決め手であった。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="結び目群の限界と新たな不変量">
                <p>結び目群は強力な不変量ですが、完全ではありません。例えば、右手系と左手系の三つ葉結び目は、鏡像の関係にあり、同値でない（向きの保存を要求する場合）にもかかわらず、結び目群は同型です。また、結び目群の計算には、結び目の図式から読み取るウィルティンガー表示を用います。結び目群から、アレクサンダー多項式などのさらに精密な不変量が得られ、またジョーンズ多項式のように、基本群とは別の発想の不変量も知られています。これらは、結び目理論として独立した分野をなします。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「結び目群（概要）」の内容を、次にまとめます。次の第6章では「被覆空間」を学びます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>結び目 <InlineMath math="K \subset S^3" /> の補空間の基本群を結び目群という（Definition 5.4-2）。</li>
                    <li>同値な結び目の結び目群は同型で、自明な結び目の結び目群は <InlineMath math="\mathbb{Z}" /> である（Proposition 5.4-1、Example 5.4-2）。</li>
                    <li>三つ葉結び目の結び目群は <InlineMath math="\langle a, b \mid a^2 = b^3 \rangle" /> で、非可換であるから、自明な結び目と同値でない（Proposition 5.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
