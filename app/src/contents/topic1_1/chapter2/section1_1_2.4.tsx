import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function SpecialMatrices() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                行列の演算において、「数の <InlineMath math="0" />」や「数の <InlineMath math="1" />」に相当する特別な行列が存在します。
                また、計算を簡単にするために形が単純な行列（対角行列など）を考えることも重要です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 零行列
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">零行列</h2>

            <p>
                その名の通り、すべての成分が <InlineMath math="0" /> である行列です。
                これは行列の和における単位元（足しても変わらないもの）として機能します。
            </p>

            {/* Definition 2.4-1 */}
            <ContentBox type="definition" title="Definition 2.4-1 （零行列）">
                <p>
                    すべての成分が <InlineMath math="0" /> である行列を<strong>零行列</strong>（zero matrix）といい、<InlineMath math="O" /> または <InlineMath math="O_{m,n}" /> で表す。
                </p>
                <BlockMath math="O = \begin{pmatrix} 0 & \cdots & 0 \\ \vdots & \ddots & \vdots \\ 0 & \cdots & 0 \end{pmatrix}" />
                <p><InlineMath math="O_{m,n}" /> は型が <InlineMath math="m \times n" /> であることを明示した書き方であり、<InlineMath math="n \times n" /> の零行列を <InlineMath math="O_n" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 （いろいろな型の零行列）">
                <BlockMath math="O_{2,3} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \qquad O_2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}" />
                <p>
                    どちらも零行列だが、型が違うので別の行列である（Definition 2.1-2）。
                    <InlineMath math="1 \times 1" /> の零行列 <InlineMath math="(0)" /> や、零ベクトル <InlineMath math="\mathbf{0} \in \mathbb{R}^n" />（<InlineMath math="n \times 1" /> の零行列）も零行列の特別な場合である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">零行列が本当に数の <InlineMath math="0" /> の役割を果たすことを確認します。ただし行列の場合は型があるため、式に現れる零行列の大きさは、足す相手や掛ける相手に合わせて決まります。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 （零行列の性質）">
                <p>任意の行列 <InlineMath math="A" /> に対して、型が適合する限り以下が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="A + O = A, \quad O + A = A" /></li>
                    <li><InlineMath math="A - A = O" /></li>
                    <li><InlineMath math="AO = O, \quad OA = O" /></li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    零行列の成分はすべて <InlineMath math="0" /> なので、<InlineMath math="A + O" /> と <InlineMath math="O + A" /> の <InlineMath math="(i, j)" /> 成分はどちらも <InlineMath math="a_{ij} + 0 = a_{ij}" /> である。
                    <InlineMath math="A - A" /> の <InlineMath math="(i, j)" /> 成分は <InlineMath math="a_{ij} - a_{ij} = 0" /> である。
                    積については、<InlineMath math="AO" /> の <InlineMath math="(i, j)" /> 成分が <InlineMath math="\displaystyle \sum_{k} a_{ik} \cdot 0 = 0" />、<InlineMath math="OA" /> の <InlineMath math="(i, j)" /> 成分が <InlineMath math="\displaystyle \sum_{k} 0 \cdot a_{kj} = 0" /> である。
                    型はいずれも右辺と一致するので、等式が成り立つ。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数との違いも知っておく必要があります。数では、積が <InlineMath math="0" /> ならばどちらかが <InlineMath math="0" /> です。行列では、零行列でない2つの行列の積が零行列になることがあります。たとえば <InlineMath math="A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}" /> はどちらも零行列ではありませんが、積を計算すると <InlineMath math="AB = O" /> です。そのため、<InlineMath math="AB = O" /> から <InlineMath math="A = O" /> または <InlineMath math="B = O" /> と結論してはいけません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 単位行列
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">単位行列</h2>

            <p>
                正方行列において、対角成分がすべて <InlineMath math="1" /> で、それ以外がすべて <InlineMath math="0" /> である行列です。
                これは行列の積における単位元（掛けても変わらないもの）として機能します。
            </p>

            {/* Definition 2.4-2 */}
            <ContentBox type="definition" title="Definition 2.4-2 （単位行列）">
                <p>
                    <InlineMath math="n" /> 次の正方行列において、対角成分がすべて <InlineMath math="1" />、それ以外の成分がすべて <InlineMath math="0" /> であるものを、
                    <strong><InlineMath math="n" /> 次の単位行列</strong>（identity matrix of order <InlineMath math="n" />）といい、<InlineMath math="I" />、<InlineMath math="E" /> または <InlineMath math="I_n" /> で表す。
                </p>
                <BlockMath math="I_n = \begin{pmatrix} 1 & 0 & \cdots & 0 \\ 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 1 \end{pmatrix}" />
                <p>
                    クロネッカーのデルタ <InlineMath math="\delta_{ij}" /> を用いれば、<InlineMath math="I = [\delta_{ij}]" /> と書ける。
                    ただし <InlineMath math="\delta_{ij} = \begin{cases} 1 & (i=j) \\ 0 & (i \neq j) \end{cases}" /> である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 （単位行列を掛ける）">
                <BlockMath math="I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}" />
                <p>である。<InlineMath math="A = \begin{pmatrix} 2 & 5 \\ -1 & 3 \end{pmatrix}" /> に <InlineMath math="I_2" /> を右から掛けると、</p>
                <BlockMath math="AI_2 = \begin{pmatrix} 2 \cdot 1 + 5 \cdot 0 & 2 \cdot 0 + 5 \cdot 1 \\ -1 \cdot 1 + 3 \cdot 0 & -1 \cdot 0 + 3 \cdot 1 \end{pmatrix} = A" />
                <p>となり、<InlineMath math="A" /> は変わらない。</p>
            </ContentBox>

            <p className="leading-relaxed">この計算で起きていることは一般に成り立ちます。単位行列の第 <InlineMath math="j" /> 列は「第 <InlineMath math="j" /> 成分だけが <InlineMath math="1" />」なので、内積をとると <InlineMath math="A" /> の成分が1つだけ取り出されるのです。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 （単位行列の性質）">
                <p>任意の <InlineMath math="m \times n" /> 行列 <InlineMath math="A" /> に対して以下が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="A I_n = A" /></li>
                    <li><InlineMath math="I_m A = A" /></li>
                </ul>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    特に <InlineMath math="A" /> が <InlineMath math="n" /> 次正方行列ならば、<InlineMath math="AI = IA = A" /> である（積について可換になる）。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I_n = [\delta_{ij}]" /> を使うと、<InlineMath math="AI_n" /> の <InlineMath math="(i, j)" /> 成分は</p>
                <BlockMath math="\sum_{k=1}^{n} a_{ik}\, \delta_{kj} = a_{ij}" />
                <p>
                    である。和の中で <InlineMath math="\delta_{kj}" /> が <InlineMath math="0" /> でないのは <InlineMath math="k = j" /> の項だけで、その値が <InlineMath math="a_{ij} \cdot 1" /> だからである。
                    同様に <InlineMath math="I_m A" /> の <InlineMath math="(i, j)" /> 成分は <InlineMath math="\displaystyle \sum_{k=1}^{m} \delta_{ik}\, a_{kj} = a_{ij}" /> である。
                    どちらも <InlineMath math="m \times n" /> 行列なので、<InlineMath math="AI_n = A" />、<InlineMath math="I_m A = A" /> が成り立つ。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 対角行列
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">対角行列</h2>

            <p>
                単位行列を一般化したような、対角成分以外がすべて <InlineMath math="0" /> である行列です。
            </p>

            {/* Definition 2.4-3 */}
            <p className="leading-relaxed">対角成分以外が <InlineMath math="0" /> の行列は、積の計算がとても簡単です。対角行列どうしの積は、対角成分どうしを掛けるだけで求まります。後で学ぶ対角化は、一般の行列の計算をこの簡単な場合に帰着させる手法です。</p>

            <ContentBox type="definition" title="Definition 2.4-3 （対角行列）">
                <p>
                    正方行列 <InlineMath math="A = [a_{ij}]" /> において、<InlineMath math="i \neq j" /> ならば <InlineMath math="a_{ij} = 0" /> であるとき、
                    <InlineMath math="A" /> を<strong>対角行列</strong>（diagonal matrix）という。
                </p>
                <BlockMath math="D = \begin{pmatrix} d_1 & 0 & \cdots & 0 \\ 0 & d_2 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & d_n \end{pmatrix}" />
                <p>対角成分が <InlineMath math="d_1, \dots, d_n" /> の対角行列を <InlineMath math="\mathrm{diag}(d_1, d_2, \dots, d_n)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 （対角行列の積）">
                <p><InlineMath math="D_1 = \mathrm{diag}(2, -1)" />、<InlineMath math="D_2 = \mathrm{diag}(3, 4)" /> とすると、</p>
                <BlockMath math="D_1 D_2 = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} 3 & 0 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 6 & 0 \\ 0 & -4 \end{pmatrix}" />
                <p>
                    となり、積は対角成分どうしを掛けた <InlineMath math="\mathrm{diag}(6, -4)" /> である。
                    一般に <InlineMath math="\mathrm{diag}(d_1, \dots, d_n)\,\mathrm{diag}(e_1, \dots, e_n) = \mathrm{diag}(d_1 e_1, \dots, d_n e_n)" /> が成り立つ。
                    実際、<InlineMath math="(i, j)" /> 成分 <InlineMath math="\displaystyle \sum_k (D_1)_{ik} (D_2)_{kj}" /> で <InlineMath math="0" /> でない可能性があるのは <InlineMath math="k = i = j" /> の項だけである。
                    単位行列 <InlineMath math="I_n = \mathrm{diag}(1, \dots, 1)" /> と、<InlineMath math="n" /> 次の零行列 <InlineMath math="O_n = \mathrm{diag}(0, \dots, 0)" /> も対角行列である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">対角成分がすべて同じ値になる対角行列は、単位行列の何倍かです。この形の行列には、もう1つ特別な性質があります。</p>

            <ContentBox type="remark" title="スカラー行列">
                <p>
                    対角行列の中でも特に対角成分がすべて等しいもの（<InlineMath math="kI" /> の形）を<strong>スカラー行列</strong>（scalar matrix）といいます。
                    Theorem 2.2-1 と 2.4-2 より <InlineMath math="(kI)A = k(IA) = kA = k(AI) = A(kI)" /> なので、スカラー行列は同じ次数のあらゆる正方行列と可換です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">この節で紹介した特別な行列は、成分に <InlineMath math="0" /> が多いために扱いやすいものばかりです。零行列は和の、単位行列は積の基準となります。単位行列は、次の章で連立1次方程式を解いた結果の形としても現れ、逆行列を定義するときの要にもなります。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>零行列 <InlineMath math="O" /></strong>: 全成分が <InlineMath math="0" />。和の単位元。</li>
                    <li><strong>単位行列 <InlineMath math="I" /></strong>: 対角成分が <InlineMath math="1" />、他が <InlineMath math="0" />。積の単位元。</li>
                    <li><strong>対角行列</strong>: 対角成分以外が <InlineMath math="0" /> の正方行列。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
