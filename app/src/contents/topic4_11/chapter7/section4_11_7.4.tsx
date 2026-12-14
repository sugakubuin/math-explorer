import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TowardsGeometryAndNumberTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">超越次数 <InlineMath math="1" /> の関数体は、代数曲線と数論の両方につながる対象です。有理関数と有理数には、分子と分母、素なものへの分解という共通の構造があります。</p>

            <p className="leading-relaxed">この節では付値という道具を使い、有理関数体と有理数体の類似を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散付値</h2>

            <p className="leading-relaxed">有理関数では、点ごとに零点や極の位数が定まりました。この「位数」がもつ性質、つまり積は和になり、和の位数は小さい方以上になる、という性質を抽象化したものが付値です。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (離散付値)">
                <p>体 <InlineMath math="K" /> の全射 <InlineMath math="v : K^\times \to \mathbb{Z}" /> が <InlineMath math="v(ab) = v(a) + v(b)" /> と <InlineMath math="v(a + b) \geq \min(v(a), v(b))" />（<InlineMath math="a + b \neq 0" />）を満たすとき、<InlineMath math="v" /> を<b>離散付値（discrete valuation）</b>という。<InlineMath math="v(a) \geq 0" /> の元と <InlineMath math="0" /> の全体を付値環という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (有理関数体と有理数体の付値)">
                <p>(1) <InlineMath math="F(x)" /> で、モニック既約多項式 <InlineMath math="p" /> の指数を読む <InlineMath math="v_p" /> は離散付値である。</p>
                <p className="mt-2">(2) <InlineMath math="v_\infty(g/h) = \deg h - \deg g" /> も離散付値で、無限遠点での零点の位数にあたる。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Q}" /> では、素数 <InlineMath math="p" /> の指数を読む <InlineMath math="v_p" /> が離散付値である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義は抽象的ですが、有理関数体の場合にはすべての付値を決定できます。既約多項式で割れる回数と、無限遠点での位数で尽くされます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (有理関数体の付値の分類)">
                <p><InlineMath math="F^\times" /> 上で <InlineMath math="0" /> となる <InlineMath math="F(x)" /> の離散付値は、ある <InlineMath math="v_p" /> か <InlineMath math="v_\infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v(x) \geq 0" /> なら <InlineMath math="F[x]" /> は付値環に含まれる。<InlineMath math="\lbrace g \in F[x] \mid g = 0 \text{ or } v(g) > 0 \rbrace" /> は素イデアルで、<InlineMath math="0" /> なら <InlineMath math="v" /> は自明になるので、ある既約な <InlineMath math="p" /> で <InlineMath math="(p)" /> に等しい。<InlineMath math="p" /> と素な多項式の値は <InlineMath math="0" /> なので <InlineMath math="v = v(p) \, v_p" /> で、全射性から <InlineMath math="v(p) = 1" /> である。</p>
                <p className="mt-2"><InlineMath math="v(x) < 0" /> なら、多項式 <InlineMath math="g" /> では最高次の項の値が最も小さいので <InlineMath math="v(g) = v(x) \deg g" /> である。全射性から <InlineMath math="v(x) = -1" /> で、<InlineMath math="v = v_\infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">複素解析では、有理型関数の零点と極の個数は、無限遠を含めれば一致しました。すべての付値を集めると、同じ保存則が任意の体の上で成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (積公式)">
                <p><InlineMath math="f \in F(x)^\times" /> に対して、次が成り立つ。</p>
                <BlockMath math="\sum_{p} (\deg p) \, v_p(f) + v_\infty(f) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle f = c \prod p^{m_p}" />（<InlineMath math="c \in F^\times" />）と書くと、<InlineMath math="v_p(f) = m_p" /> で、<InlineMath math="\displaystyle v_\infty(f) = - \sum m_p \deg p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数体との類似</h2>

            <p className="leading-relaxed">有理数体でも、同じ形の公式があります。素数で割れる回数から作る絶対値と、通常の絶対値をすべて掛けます。</p>

            <ContentBox type="example" title="Example 7.4-2 (有理数の積公式)">
                <p><InlineMath math="a \in \mathbb{Q}^\times" /> の <InlineMath math="p" /> 進絶対値を <InlineMath math="|a|_p = p^{-v_p(a)}" /> とすると、<InlineMath math="\displaystyle |a| \prod_p |a|_p = 1" /> が成り立つ。たとえば <InlineMath math="a = 12/5" /> では、<InlineMath math="|a|_2 = 1/4" />、<InlineMath math="|a|_3 = 1/3" />、<InlineMath math="|a|_5 = 5" /> で、積は <InlineMath math="12/5" /> の逆数になる。</p>
            </ContentBox>

            <p className="leading-relaxed">対数をとると、有理関数体の公式と同じ「重みつきの和が <InlineMath math="0" />」という形になります。通常の絶対値は、無限遠点の付値に対応します。</p>

            <ContentBox type="example" title="Example 7.4-3 (対応の一覧)">
                <p>整数環 <InlineMath math="\mathbb{Z}" /> には多項式環 <InlineMath math="\mathbb{F}_q[x]" /> が、素数には既約多項式が、通常の絶対値には <InlineMath math="v_\infty" /> が対応する。<InlineMath math="\mathbb{Q}" /> の有限次拡大（数体）には、<InlineMath math="\mathbb{F}_q(x)" /> の有限次拡大（関数体）が対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">この類似は、現代の整数論の指導原理の 1 つです。この先の理論を紹介します。</p>

            <ContentBox type="remark" title="この先の理論">
                <p>代数閉体上の超越次数 <InlineMath math="1" /> の関数体は、非特異射影曲線と対応します。そこでは種数とリーマン・ロッホの定理が中心になります。数体側では整数環のイデアル論と類体論があり、両者を統一する立場がスキーム論と数論幾何です。</p>
            </ContentBox>

            <p className="leading-relaxed">この科目では、超越拡大、非分離拡大、無限次ガロア理論、有限体、順序体を通して、体の理論を広げました。ここで得た道具は、可換環論や代数幾何学、整数論の土台になります。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>離散付値は、零点や素因数の位数を抽象化したものである。</li>
                    <li><InlineMath math="F(x)" /> の <InlineMath math="F" /> 上自明な離散付値は、<InlineMath math="v_p" /> と <InlineMath math="v_\infty" /> に限る。</li>
                    <li>有理関数体と有理数体の両方で積公式が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
