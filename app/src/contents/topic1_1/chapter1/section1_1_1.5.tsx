import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_5_1, Fig1_5_2 } from '../figures/Figures';

export default function CrossProduct() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">内積は2つのベクトルから1つの数を作る演算でした。3次元空間には、2つのベクトルから新しい<b>ベクトル</b>を作る演算もあります。本節では、その外積を定義し、図形の面積や体積との関係を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外積の定義と基本性質</h2>
            <p className="leading-relaxed">2つのベクトルの両方に垂直な方向を、成分から直接計算したい場面はよくあります。平面に垂直な向きや、回転の軸を求めるときがその例です。この要求に応えるのが外積です。</p>

            <ContentBox type="definition" title="Definition 1.5-1 (外積)">
                <p><InlineMath math="\mathbf{a} = (a_1, a_2, a_3)" />、<InlineMath math="\mathbf{b} = (b_1, b_2, b_3)" /> を <InlineMath math="\mathbb{R}^3" /> のベクトル（成分は縦に並べるが、ここでは横に書く）とする。次のベクトル <InlineMath math="\mathbf{a} \times \mathbf{b}" /> を、<InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{b}" /> の<b>外積（クロス積、ベクトル積、cross product、vector product）</b>という。</p>
                <BlockMath math="\mathbf{a} \times \mathbf{b} = \begin{pmatrix} a_2 b_3 - a_3 b_2 \\ a_3 b_1 - a_1 b_3 \\ a_1 b_2 - a_2 b_1 \end{pmatrix}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-1 (外積の計算)">
                <p><InlineMath math="\mathbf{a} = (1, 2, 0)" />、<InlineMath math="\mathbf{b} = (3, 1, 1)" /> とする。</p>
                <BlockMath math="\mathbf{a} \times \mathbf{b} = \begin{pmatrix} 2 \cdot 1 - 0 \cdot 1 \\ 0 \cdot 3 - 1 \cdot 1 \\ 1 \cdot 1 - 2 \cdot 3 \end{pmatrix} = \begin{pmatrix} 2 \\ -1 \\ -5 \end{pmatrix}" />
                <p><InlineMath math="\mathbf{a}" /> との内積は <InlineMath math="2 - 2 + 0 = 0" />、<InlineMath math="\mathbf{b}" /> との内積は <InlineMath math="6 - 1 - 5 = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">各成分は、添字が <InlineMath math="1 \to 2 \to 3 \to 1" /> と巡回する形をしています。次の性質は、成分の式から直接確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (外積の基本性質)">
                <p><InlineMath math="\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^3" />、<InlineMath math="\lambda \in \mathbb{R}" /> とする。</p>
                <p>(1) 順序を入れ替えると符号が変わる（反交換性）。</p>
                <BlockMath math="\mathbf{b} \times \mathbf{a} = - \mathbf{a} \times \mathbf{b}" />
                <p>(2) 各変数について線形である。</p>
                <BlockMath math="\begin{aligned} (\mathbf{a} + \mathbf{b}) \times \mathbf{c} &= \mathbf{a} \times \mathbf{c} + \mathbf{b} \times \mathbf{c}, \\ (\lambda \mathbf{a}) \times \mathbf{b} &= \lambda (\mathbf{a} \times \mathbf{b}) \end{aligned}" />
                <p>(3) <InlineMath math="\mathbf{a} \times \mathbf{b}" /> は <InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{b}" /> の両方に直交する。</p>
                <BlockMath math="\mathbf{a} \cdot (\mathbf{a} \times \mathbf{b}) = \mathbf{b} \cdot (\mathbf{a} \times \mathbf{b}) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 第1成分で <InlineMath math="a" /> と <InlineMath math="b" /> を入れ替えると <InlineMath math="b_2 a_3 - b_3 a_2 = -(a_2 b_3 - a_3 b_2)" /> となる。他の成分も同様である。</p>
                <p>(2) 各成分は、<InlineMath math="\mathbf{a}" /> の成分の1次式と <InlineMath math="\mathbf{b}" /> の成分の1次式の積の和である。よって和とスカラー倍はそのまま外に出る。第2変数についての線形性は (1) から従う。</p>
                <p>(3) <InlineMath math="\mathbf{a}" /> との内積を展開する。</p>
                <BlockMath math="\begin{aligned} &a_1 (a_2 b_3 - a_3 b_2) + a_2 (a_3 b_1 - a_1 b_3) \\ &\quad + a_3 (a_1 b_2 - a_2 b_1) = 0 \end{aligned}" />
                <p>6つの項は2つずつ打ち消し合う。<InlineMath math="\mathbf{b}" /> との内積は、(1) により <InlineMath math="\mathbf{b} \cdot (\mathbf{b} \times \mathbf{a})" /> の符号を変えたもので、いま示した式から <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(1) から、<InlineMath math="\mathbf{a} \times \mathbf{a} = \mathbf{0}" /> であることもわかります。なお、外積は結合法則を満たしません。</p>

            <ContentBox type="example" title="Example 1.5-2 (結合法則の反例)">
                <p>基本ベクトル <InlineMath math="\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3" /> については <InlineMath math="\mathbf{e}_1 \times \mathbf{e}_2 = \mathbf{e}_3" />、<InlineMath math="\mathbf{e}_2 \times \mathbf{e}_3 = \mathbf{e}_1" />、<InlineMath math="\mathbf{e}_3 \times \mathbf{e}_1 = \mathbf{e}_2" /> である。<InlineMath math="(\mathbf{e}_1 \times \mathbf{e}_1) \times \mathbf{e}_2 = \mathbf{0}" /> だが、<InlineMath math="\mathbf{e}_1 \times (\mathbf{e}_1 \times \mathbf{e}_2) = \mathbf{e}_1 \times \mathbf{e}_3 = -\mathbf{e}_2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">面積と体積</h2>
            <p className="leading-relaxed">外積の向きは Proposition 1.5-1 (3) でわかりました。次に、大きさが何を表すかを調べます。</p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (外積の大きさ)">
                <p><InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^3" /> について次が成り立つ。</p>
                <BlockMath math="\|\mathbf{a} \times \mathbf{b}\|^2 = \|\mathbf{a}\|^2 \|\mathbf{b}\|^2 - (\mathbf{a} \cdot \mathbf{b})^2" />
                <p>特に、<InlineMath math="\mathbf{a}, \mathbf{b}" /> がともに零ベクトルでなく、なす角が <InlineMath math="\theta" /> のとき、<InlineMath math="\|\mathbf{a} \times \mathbf{b}\| = \|\mathbf{a}\| \|\mathbf{b}\| \sin\theta" /> であり、これは <InlineMath math="\mathbf{a}, \mathbf{b}" /> が作る平行四辺形の面積に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を成分で展開する。</p>
                <BlockMath math="\begin{aligned} &\Bigl( \sum_i a_i^2 \Bigr) \Bigl( \sum_j b_j^2 \Bigr) - \Bigl( \sum_i a_i b_i \Bigr)^2 \\ &\quad = \sum_{i < j} (a_i b_j - a_j b_i)^2 \end{aligned}" />
                <p>実際、左辺では <InlineMath math="i = j" /> の項 <InlineMath math="a_i^2 b_i^2" /> が打ち消し合い、残りは組 <InlineMath math="i < j" /> ごとに <InlineMath math="a_i^2 b_j^2 + a_j^2 b_i^2 - 2 a_i a_j b_i b_j" /> となる。右辺の3つの項は <InlineMath math="\mathbf{a} \times \mathbf{b}" /> の成分の2乗である。</p>
                <p>後半は、<InlineMath math="\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\| \|\mathbf{b}\| \cos\theta" />（Proposition 1.3-3）を代入し、<InlineMath math="0 \leq \theta \leq \pi" /> で <InlineMath math="\sin\theta \geq 0" /> であることを使う。平行四辺形の面積は、底辺 <InlineMath math="\|\mathbf{a}\|" /> と高さ <InlineMath math="\|\mathbf{b}\| \sin\theta" /> の積である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.5-1" caption={<>外積 <InlineMath math="\mathbf{a}\times\mathbf{b}" /> は、<InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{b}" /> の両方に垂直で、大きさは、2つのベクトルが張る平行四辺形の面積 <InlineMath math="S" /> に等しい。</>}>
                <Fig1_5_1 />
            </Figure>

            <p className="leading-relaxed">外積を使うと、体積も表せます。</p>
            <p className="leading-relaxed">面積の次は体積です。外積と内積を組み合わせます。</p>

            <p className="leading-relaxed">平行四辺形を底面にして、もう1本のベクトル方向に厚みをつけると、平行六面体ができます。その体積を1つの数で表すために、外積で作ったベクトルと残りの1本との内積をとります。</p>

            <ContentBox type="definition" title="Definition 1.5-2 (スカラー三重積)">
                <p><InlineMath math="\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c})" /> を、<InlineMath math="\mathbf{a}, \mathbf{b}, \mathbf{c}" /> の<b>スカラー三重積（scalar triple product）</b>といい、<InlineMath math="[\mathbf{a}, \mathbf{b}, \mathbf{c}]" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-3 (平行六面体の体積)">
                <p><InlineMath math="\mathbf{a} = (1, 0, 1)" />、<InlineMath math="\mathbf{b} = (0, 2, 0)" />、<InlineMath math="\mathbf{c} = (1, 1, 3)" /> とする。<InlineMath math="\mathbf{b} \times \mathbf{c} = (6, 0, -2)" /> なので <InlineMath math="\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c}) = 6 - 2 = 4" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.5-2" caption={<>3つのベクトル <InlineMath math="\mathbf{a}=(1,0,1)" />、<InlineMath math="\mathbf{b}=(0,2,0)" />、<InlineMath math="\mathbf{c}=(1,1,3)" /> が張る平行六面体。体積は <InlineMath math="|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|=4" /> である。</>}>
                <Fig1_5_2 />
            </Figure>

            <p className="leading-relaxed">外積は、物理にも現れます。</p>
            <p className="leading-relaxed">スカラー三重積の絶対値は、3つのベクトルが作る平行六面体の体積です。底面を <InlineMath math="\mathbf{b}, \mathbf{c}" /> の平行四辺形とすると、面積は <InlineMath math="\|\mathbf{b} \times \mathbf{c}\|" /> です。高さは、<InlineMath math="\mathbf{a}" /> を底面に垂直な方向 <InlineMath math="\mathbf{b} \times \mathbf{c}" /> へ射影した長さです。この2つの積が <InlineMath math="|\mathbf{a} \cdot (\mathbf{b} \times \mathbf{c})|" /> になります。</p>

            <ContentBox type="remark" title="物理に現れる外積">
                <p>力 <InlineMath math="\mathbf{F}" /> が位置 <InlineMath math="\mathbf{r}" /> の点に働くときの力のモーメント（トルク）は <InlineMath math="\mathbf{r} \times \mathbf{F}" /> です。磁場の中を動く荷電粒子が受ける力も、外積で表されます。外積は3次元に特有の演算で、一般の次元への拡張は多重線形代数学の外積代数で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">外積は3次元に特有の演算で、結果がベクトルになる点が内積との大きな違いです。</p>

            <p className="leading-relaxed">次節では、内積と外積を使って、直線と平面を式で表します。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>外積 <InlineMath math="\mathbf{a} \times \mathbf{b}" /> は、<InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{b}" /> に直交するベクトルである。</li>
                    <li>順序を入れ替えると符号が変わり、結合法則は成り立たない。</li>
                    <li>外積の大きさは、平行四辺形の面積である。</li>
                    <li>スカラー三重積の絶対値は、平行六面体の体積である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
