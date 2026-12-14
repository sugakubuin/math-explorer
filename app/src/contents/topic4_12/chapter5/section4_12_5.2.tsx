import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DiscreteValuationRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">値群が <InlineMath math="\mathbb{Z}" /> となる場合が、いちばん扱いやすい付値環です。素数で局所化した整数環や、1 変数の多項式環を 1 点で局所化した環がその例です。</p>

            <p className="leading-relaxed">この節では、このような環の特徴づけをいくつも与えます。どの条件も、一見すると違う種類の性質です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散付値環</h2>

            <ContentBox type="definition" title="Definition 5.2-1 (離散付値環)">
                <p>値群が <InlineMath math="\mathbb{Z}" /> である付値 <InlineMath math="v : K^{\times} \to \mathbb{Z}" /> の付値環 <InlineMath math="V" /> を<b>離散付値環（DVR）</b>という。<InlineMath math="v(\pi) = 1" /> となる <InlineMath math="\pi \in V" /> を<b>一意化元（uniformizer）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (離散付値環)">
                <p>(1) <InlineMath math="\mathbb{Z}_{(p)}" /> は DVR で、一意化元は <InlineMath math="p" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="k[x]_{(x)}" /> と <InlineMath math="k[[x]]" /> は DVR で、一意化元は <InlineMath math="x" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">DVR は、整域としてきわめて単純です。どの元も、単元と 1 つの素元の冪の積に書けるので、イデアルはその素元の冪で尽くされます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (離散付値環の構造)">
                <p><InlineMath math="V" /> を一意化元 <InlineMath math="\pi" /> をもつ DVR とする。<InlineMath math="0" /> でない元は <InlineMath math="u \pi^n" />（<InlineMath math="u \in V^{\times}" />、<InlineMath math="n \geq 0" />）と一意に書け、<InlineMath math="0" /> でないイデアルは <InlineMath math="(\pi^n)" /> の形である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \neq 0" /> で <InlineMath math="n = v(x)" /> とすると、<InlineMath math="v(x \pi^{-n}) = 0" /> なので単元である。イデアル <InlineMath math="I \neq 0" /> は、付値が最小の元で生成される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆に、環がいくつかの性質をもてば DVR になります。ネーター局所整域の中で DVR を特徴づける条件を並べます。どの条件から出発してもよいので、場面に応じて使い分けられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特徴づけ</h2>

            <ContentBox type="theorem" title="Theorem 5.2-1 (離散付値環の同値条件)">
                <p><InlineMath math="(A, \mathfrak{m}, k)" /> を体でないネーター局所整域とする。次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="A" /> は DVR である。</p>
                <p className="mt-2">(2) <InlineMath math="A" /> は整閉で、<InlineMath math="0" /> でない素イデアルは <InlineMath math="\mathfrak{m}" /> だけである。</p>
                <p className="mt-2">(3) <InlineMath math="\mathfrak{m}" /> は単項イデアルである。</p>
                <p className="mt-2">(4) <InlineMath math="0" /> でないイデアルは、<InlineMath math="\mathfrak{m}" /> の冪である。</p>
                <p className="mt-2">(5) <InlineMath math="\dim_k \mathfrak{m}/\mathfrak{m}^2 = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：付値環は整閉で、Proposition 5.2-1 により素イデアルは <InlineMath math="0" /> と <InlineMath math="(\pi)" /> である。</p>
                <p className="mt-2">(2) から (3)：<InlineMath math="0 \neq a \in \mathfrak{m}" /> とする。<InlineMath math="\sqrt{(a)} = \mathfrak{m}" /> なので <InlineMath math="\mathfrak{m}^n \subset (a)" /> となる最小の <InlineMath math="n" /> がある。<InlineMath math="b \in \mathfrak{m}^{n-1} \setminus (a)" /> をとり <InlineMath math="x = a/b" /> とする。<InlineMath math="x^{-1} \mathfrak{m} \subset A" /> だが <InlineMath math="x^{-1} \notin A" /> である。<InlineMath math="x^{-1} \mathfrak{m} \subset \mathfrak{m}" /> なら、<InlineMath math="\mathfrak{m}" /> は忠実な有限生成 <InlineMath math="A[x^{-1}]" /> 加群なので、Theorem 2.1-1 により <InlineMath math="x^{-1}" /> は整になる。よって <InlineMath math="x^{-1} \mathfrak{m} = A" /> で、<InlineMath math="\mathfrak{m} = x A" /> である。</p>
                <p className="mt-2">(3) から (4)：<InlineMath math="\mathfrak{m} = (\pi)" /> とする。<InlineMath math="\displaystyle a \in \bigcap (\pi^n)" /> を <InlineMath math="a = \pi^n b_n" /> と書くと <InlineMath math="(b_n)" /> は昇鎖で、止まる。<InlineMath math="b_{n+1} = c b_n = c \pi b_{n+1}" /> から <InlineMath math="b_{n+1} = 0" /> なので <InlineMath math="a = 0" /> である。よって <InlineMath math="0" /> でない元は <InlineMath math="u \pi^n" /> の形で、イデアルは <InlineMath math="(\pi^n)" /> である。</p>
                <p className="mt-2">(4) から (1)：<InlineMath math="\mathfrak{m} \neq \mathfrak{m}^2" /> なので <InlineMath math="\pi \in \mathfrak{m} \setminus \mathfrak{m}^2" /> をとると <InlineMath math="(\pi) = \mathfrak{m}" /> である。元は <InlineMath math="u \pi^n" /> と一意に書け、<InlineMath math="v(u \pi^n) = n" /> が付値を定める。</p>
                <p className="mt-2">(3) と (5) の同値性は Theorem 4.3-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に、1 次元の場合には、整閉性が DVR の本質です。整閉でない例と比べると、その違いがわかります。</p>

            <ContentBox type="example" title="Example 5.2-2 (尖点の局所環)">
                <p><InlineMath math="A = k[t^2, t^3]" /> の <InlineMath math="\mathfrak{m} = (t^2, t^3)" /> での局所化は、<InlineMath math="0" /> でない素イデアルが <InlineMath math="\mathfrak{m}" /> だけだが、<InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> は <InlineMath math="2" /> 次元である。実際 <InlineMath math="t" /> が整だがこの環に入らないので、整閉でない。</p>
            </ContentBox>

            <p className="leading-relaxed">幾何学では、DVR は曲線の非特異な点の局所環です。素元は、その点の近くの座標にあたります。</p>

            <ContentBox type="remark" title="曲線の非特異点">
                <p>代数曲線の点の局所環が DVR であることは、その点が非特異であることにあたります。一意化元は、その点のまわりの局所座標です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、DVR の構造と特徴づけを調べました。次の節では、すべての局所化が DVR となる環を調べます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>DVR は、値群が <InlineMath math="\mathbb{Z}" /> の付値環である。</li>
                    <li>体でないネーター局所整域では、整閉かつ <InlineMath math="1" /> 次元、<InlineMath math="\mathfrak{m}" /> が単項、<InlineMath math="\dim_k \mathfrak{m}/\mathfrak{m}^2 = 1" /> などがすべて同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
