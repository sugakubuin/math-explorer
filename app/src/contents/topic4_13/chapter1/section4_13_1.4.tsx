import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function Morphisms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">対象を定めたら、次は対象の間の写像を考えます。線形代数学では線形写像、群論では準同型が、構造を保つ写像でした。代数的集合の場合、自然な写像は、各成分が多項式で表される写像です。</p>

            <p className="leading-relaxed">この写像は、座標環の間の準同型と、向きを逆にして完全に対応します。図形の問題を環の問題に移すための、最も基本的な辞書がここで得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射</h2>

            <ContentBox type="definition" title="Definition 1.4-1 (射)">
                <p>代数的集合 <InlineMath math="X \subset \mathbb{A}^n" />、<InlineMath math="Y \subset \mathbb{A}^m" /> の間の写像 <InlineMath math="f : X \to Y" /> が、多項式 <InlineMath math="f_1, \ldots, f_m" /> により <InlineMath math="f(a) = (f_1(a), \ldots, f_m(a))" /> と表せるとき、<InlineMath math="f" /> を<b>射</b>という。逆写像も射である射を<b>同型</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (射の例)">
                <p><InlineMath math="\mathbb{A}^1 \to V(y - x^2)" />、<InlineMath math="t \mapsto (t, t^2)" /> は同型で、逆は <InlineMath math="(x, y) \mapsto x" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">写像 <InlineMath math="f : X \to Y" /> があると、<InlineMath math="Y" /> 上の関数 <InlineMath math="h" /> と合成して、<InlineMath math="X" /> 上の関数 <InlineMath math="h \circ f" /> が作れます。これを引き戻しといいます。引き戻しは座標環の間の準同型になり、向きが <InlineMath math="f" /> と逆になります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (引き戻し)">
                <p>射 <InlineMath math="f : X \to Y" /> に対して、<InlineMath math="f^*(g) = g \circ f" /> は <InlineMath math="k" /> 代数の準同型 <InlineMath math="f^* : k[Y] \to k[X]" /> を定め、<InlineMath math="(g \circ f)^* = f^* \circ g^*" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> を多項式で代表すると <InlineMath math="g \circ f" /> は <InlineMath math="g(f_1, \ldots, f_m)" /> で、多項式である。<InlineMath math="g \in I(Y)" /> なら、<InlineMath math="f(X) \subset Y" /> より <InlineMath math="g \circ f" /> は <InlineMath math="X" /> 上で消える。合成の法則は定義による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">引き戻しは、射の情報を失いません。<InlineMath math="Y" /> の座標関数をどこに送るかがわかれば、<InlineMath math="f" /> の各成分がわかるからです。しかも、どんな <InlineMath math="k" /> 代数の準同型も、ある射の引き戻しになります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (射と準同型の対応)">
                <p><InlineMath math="X" />、<InlineMath math="Y" /> を代数的集合とする。<InlineMath math="f \mapsto f^*" /> は、射 <InlineMath math="X \to Y" /> の全体から <InlineMath math="k" /> 代数の準同型 <InlineMath math="k[Y] \to k[X]" /> の全体への全単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単射性：<InlineMath math="f^*(y_j) = f_j" /> なので、<InlineMath math="f^*" /> が <InlineMath math="f" /> の成分を決める。</p>
                <p className="mt-2">全射性：<InlineMath math="\varphi : k[Y] \to k[X]" /> に対し、<InlineMath math="f_j \in k[x]" /> を <InlineMath math="\varphi(y_j)" /> の代表とし、<InlineMath math="f = (f_1, \ldots, f_m)" /> とする。<InlineMath math="g \in I(Y)" /> なら、<InlineMath math="k[X]" /> で <InlineMath math="g(f_1, \ldots, f_m) = \varphi(g(y_1, \ldots, y_m)) = 0" /> なので、<InlineMath math="f(a) \in V(I(Y)) = Y" /> である。<InlineMath math="f^* = \varphi" /> は生成元 <InlineMath math="y_j" /> で確かめられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">射と準同型が 1 対 1 に対応し、合成も保たれるので、2 つの代数的集合が同型かどうかは、座標環が <InlineMath math="k" /> 代数として同型かどうかと同じ問題になります。図形の形を、環の不変量で区別できるわけです。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (同型の判定)">
                <p><InlineMath math="X" /> と <InlineMath math="Y" /> が同型であることと、<InlineMath math="k[X] \cong k[Y]" /> であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>射と逆射の引き戻しは互いに逆である。逆に座標環の同型とその逆は射に対応し、合成の引き戻しが恒等写像なので、Theorem 1.4-1 により射の合成も恒等写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここで注意が必要なのは、点の対応が全単射でも、同型とは限らないことです。線形写像では全単射なら逆写像も線形でしたが、多項式写像の逆は多項式で書けるとは限りません。尖点をもつ曲線が典型例です。</p>

            <ContentBox type="example" title="Example 1.4-2 (尖点曲線の媒介変数表示)">
                <p><InlineMath math="f : \mathbb{A}^1 \to V(y^2 - x^3)" />、<InlineMath math="t \mapsto (t^2, t^3)" /> は全単射だが同型でない。<InlineMath math="f^*" /> の像は <InlineMath math="k[t^2, t^3]" /> で、<InlineMath math="t" /> を含まないので全射でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射の連続性と像</h2>

            <p className="leading-relaxed">この例の写像は位相的には問題がないように見えますが、尖った点では関数の環が異なります。射は、まず位相の意味で次の性質をもちます。閉集合の逆像が閉集合になることは、引き戻しを使うと一行で確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (射の連続性と像)">
                <p>射 <InlineMath math="f : X \to Y" /> は連続である。また <InlineMath math="\overline{f(X)} = V(\ker f^*)" /> で、<InlineMath math="f(X)" /> が稠密であることと <InlineMath math="f^*" /> が単射であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f^{-1}(V(J)) = V(f^* J)" /> なので連続である。<InlineMath math="g \in k[Y]" /> が <InlineMath math="f(X)" /> 上で消えることは <InlineMath math="f^* g = 0" /> と同じなので、<InlineMath math="I(f(X)) = \ker f^*" /> である。閉包は <InlineMath math="V(I(f(X)))" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆像は閉集合になりますが、像の方はそうとは限りません。コンパクトな空間からハウスドルフ空間への連続写像とは事情が違います。次の例の像は、閉集合でも開集合でもありません。</p>

            <ContentBox type="example" title="Example 1.4-3 (像が閉でない射)">
                <p><InlineMath math="f : \mathbb{A}^2 \to \mathbb{A}^2" />、<InlineMath math="(x, y) \mapsto (x, x y)" /> の像は、<InlineMath math="\{ x \neq 0 \} \cup \{ (0, 0) \}" /> である。これは開でも閉でもない。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>射 <InlineMath math="(x, y) \mapsto (x, xy)" /> の像は、直線 <InlineMath math="u = 0" /> のうち原点だけを含む。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">像が閉じないという現象は、点が無限遠に逃げてしまうことが原因です。第3章で射影空間を導入し、第6章で、像が必ず閉じる条件を完備性として定式化します。</p>

            <p className="leading-relaxed">その前に、射と環の準同型の対応を、圏の言葉でまとめておきます。</p>

            <ContentBox type="remark" title="圏の反同値">
                <p>零点定理を使うと、アフィン代数的集合の圏は、被約な有限生成 <InlineMath math="k" /> 代数の圏の逆圏と同値になります。第2章でこれを確認します。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、アフィン代数幾何の舞台を整えました。図形には座標環が、射には準同型が対応します。次の章では、この対応が完全であることを保証する、ヒルベルトの零点定理を証明します。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>射は、座標が多項式で表される写像である。</li>
                    <li>射 <InlineMath math="X \to Y" /> は、座標環の準同型 <InlineMath math="k[Y] \to k[X]" /> と 1 対 1 に対応する。</li>
                    <li>全単射な射は、同型とは限らない。</li>
                    <li>像が稠密であることは、引き戻しが単射であることと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
