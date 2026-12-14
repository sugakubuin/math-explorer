import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4155 } from '../figures/Figures';

export default function Content4_15_4_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の章までは、一般の有限群について成り立つ理論を作りました。この章では、対称群 <InlineMath math="S_n" /> の既約表現をすべて具体的に構成します。一般の群では、既約表現と共役類の間に自然な対応はありません。ところが対称群では、どちらも自然数の分割で番号が付きます。この節では、そのための組合せ的な道具を準備します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分割と共役類</h2>

            <p className="leading-relaxed">対称群の共役類は、置換を互いに素な巡回置換に分解したときの長さの組で決まりました。長さの組を整理した言葉を用意します。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (分割)">
                <p>正の整数の列 <InlineMath math="\lambda = (\lambda_1, \lambda_2, \ldots, \lambda_k)" /> で</p>
                <BlockMath math="\begin{aligned} &\lambda_1 \geq \lambda_2 \geq \cdots \geq \lambda_k > 0, \\ &\lambda_1 + \lambda_2 + \cdots + \lambda_k = n \end{aligned}" />
                <p className="mt-2">を満たすものを <InlineMath math="n" /> の<b>分割</b>（partition）といい、<InlineMath math="\lambda \vdash n" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (4の分割)">
                <p><InlineMath math="4" /> の分割は</p>
                <BlockMath math="(4), \ (3,1), \ (2,2), \ (2,1,1), \ (1,1,1,1)" />
                <p className="mt-2">の5個である。同じ数が続くときは <InlineMath math="(2,1^2)" /> のようにも書く。</p>
            </ContentBox>

            <p className="leading-relaxed">分割の個数は <InlineMath math="p(n)" /> と書かれ、分割数と呼ばれます。分割が対称群の表現論に現れるのは、次の理由からです。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (共役類と分割の対応)">
                <p><InlineMath math="S_n" /> の共役類は、巡回置換分解の長さの組によって <InlineMath math="n" /> の分割と1対1に対応する。したがって <InlineMath math="S_n" /> の既約表現の同値類の個数は <InlineMath math="p(n)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2つの置換が共役であることは、巡回型が同じであることと同値である（2-8 群論I の Theorem 7.1-3）。固定される点を長さ <InlineMath math="1" /> の巡回置換と数えれば、巡回型は <InlineMath math="n" /> の分割である。後半は Proposition 1.5-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="S_4" /> に5個の既約指標があったことは、<InlineMath math="4" /> の分割が5個であることに対応していました。次に、分割を図にします。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (ヤング図形)">
                <p><InlineMath math="\lambda \vdash n" /> に対し、第 <InlineMath math="i" /> 行に <InlineMath math="\lambda_i" /> 個の箱を左詰めに並べた図形を<b>ヤング図形</b>（Young diagram）という。第 <InlineMath math="i" /> 行第 <InlineMath math="j" /> 列の箱を <InlineMath math="(i, j)" /> と書く。行と列を入れ替えた図形が表す分割を <InlineMath math="\lambda'" /> と書き、<InlineMath math="\lambda" /> の<b>共役分割</b>（conjugate partition）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (共役分割)">
                <p><InlineMath math="\lambda = (3,1)" /> の列の長さは、左から <InlineMath math="2, 1, 1" /> である。よって <InlineMath math="\lambda' = (2,1,1)" /> である。<InlineMath math="(2,2)" /> は、共役が自分自身である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>4の分割に対応する5つのヤング図形。</>}>
                <Fig4155 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤング図形とヤング盤</h2>

            <p className="leading-relaxed">図形の箱に数を書き込むと、置換が作用できる対象になります。</p>

            <ContentBox type="definition" title="Definition 4.1-3 (ヤング盤と標準盤)">
                <p>ヤング図形の <InlineMath math="n" /> 個の箱に <InlineMath math="1" /> から <InlineMath math="n" /> までの数を1つずつ入れたものを、形 <InlineMath math="\lambda" /> の<b>ヤング盤</b>（Young tableau）という。各行と各列で数が右と下に向かって増加するものを<b>標準盤</b>（standard tableau、標準ヤング盤）といい、形 <InlineMath math="\lambda" /> の標準盤の個数を <InlineMath math="f^{\lambda}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (標準盤の数え上げ)">
                <p>形 <InlineMath math="(2,1)" /> の標準盤は、第1行と第2行が <InlineMath math="12" /> と <InlineMath math="3" />、または <InlineMath math="13" /> と <InlineMath math="2" /> の2つだから <InlineMath math="f^{(2,1)} = 2" /> である。形 <InlineMath math="(2,2)" /> でも、<InlineMath math="12" /> と <InlineMath math="34" />、<InlineMath math="13" /> と <InlineMath math="24" /> の2つで <InlineMath math="f^{(2,2)} = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">標準盤の個数は、後で既約表現の次元と一致することが分かります。最後に、分割どうしを比べる順序を定めます。</p>

            <ContentBox type="definition" title="Definition 4.1-4 (支配順序)">
                <p><InlineMath math="\lambda, \mu \vdash n" /> に対し、すべての <InlineMath math="i" /> で</p>
                <BlockMath math="\lambda_1 + \cdots + \lambda_i \geq \mu_1 + \cdots + \mu_i" />
                <p className="mt-2">が成り立つとき <InlineMath math="\lambda \trianglerighteq \mu" /> と書き、この順序を<b>支配順序</b>（dominance order）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-4 (支配順序の比較)">
                <p><InlineMath math="4" /> の分割では <InlineMath math="(4) \trianglerighteq (3,1) \trianglerighteq (2,2) \trianglerighteq (2,1,1) \trianglerighteq (1,1,1,1)" /> である。<InlineMath math="6" /> では、<InlineMath math="(3,1,1,1)" /> と <InlineMath math="(2,2,2)" /> は、第1部分和と第3部分和の大小が逆なので比較できない。</p>
            </ContentBox>

            <p className="leading-relaxed">支配順序は、盤の性質から次のように現れます。</p>

            <ContentBox type="lemma" title="Lemma 4.1-1 (支配順序の補題)">
                <p><InlineMath math="T" /> を形 <InlineMath math="\lambda" />、<InlineMath math="S" /> を形 <InlineMath math="\mu" /> の盤とする。<InlineMath math="S" /> の各行の数が、<InlineMath math="T" /> ではすべて異なる列にあるならば、<InlineMath math="\lambda \trianglerighteq \mu" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> の第1行から第 <InlineMath math="i" /> 行までの数を考える。<InlineMath math="T" /> の各列には、このうち高々 <InlineMath math="i" /> 個が含まれる（<InlineMath math="S" /> の各行から高々1個だからである）。<InlineMath math="T" /> の各列の中で並べ替えてこれらを上に詰めると、すべて <InlineMath math="T" /> の第1行から第 <InlineMath math="i" /> 行に入る。個数を比べて <InlineMath math="\mu_1 + \cdots + \mu_i \leq \lambda_1 + \cdots + \lambda_i" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分割、図形、盤、順序という道具がそろいました。次の節では、盤を使って対称群の表現を作ります。</p>

            <ContentBox type="remark" title="ヤング図形の由来">
                <p>ヤング図形は、20世紀の初めにアルフレッド・ヤングが、不変式論の研究の中で導入しました。フロベニウスは、ほぼ同じ時期に、対称群の指標を対称式を使って計算しています。現在では、対称式、一般線形群の表現、幾何学の交点理論などに、同じ図形が共通して現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">4つの道具には、それぞれ役割があります。分割は表現の番号、ヤング図形はその図示、盤は表現を作る材料、支配順序は異なる表現を区別するための手段です。支配順序は、すべての分割を一列に並べる全順序ではありませんが、表現の間の準同型の有無を判定するには、この部分的な順序で十分です。</p>

            <p className="leading-relaxed">次の節では、盤を材料にして、置換の作用をもつベクトル空間を組み立てます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> の分割は、<InlineMath math="S_n" /> の共役類と対応し、その個数は <InlineMath math="p(n)" /> である。</li>
                    <li>分割はヤング図形で表され、行と列の入れ替えが共役分割である。</li>
                    <li>行と列が増加する盤を標準盤といい、その個数を <InlineMath math="f^{\lambda}" /> と書く。</li>
                    <li>支配順序は部分和の大小で定まる半順序である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
