import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HeineBorelTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまで抽象的な位相空間におけるコンパクト性を扱ってきましたが、我々に最も馴染み深いユークリッド空間 <InlineMath math="\mathbb{R}^n" /> において、コンパクト性はどのように特徴づけられるのでしょうか。
                その答えを与えるのが、<strong>ハイネ＝ボレルの定理 (Heine-Borel Theorem)</strong> です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハイネ＝ボレルの定理</h2>

            <p>
                ユークリッド空間におけるコンパクト性は、初等解析学で現れる「有界」と「閉」という2つの性質だけで完全に記述できます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (ハイネ＝ボレルの定理)">
                <p><InlineMath math="\mathbb{R}^n" /> の部分集合 <InlineMath math="K" />（通常の位相）について、次の条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="K" /> はコンパクトである。</p>
                <p className="mt-2">(2) <InlineMath math="K" /> は有界かつ閉集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Longrightarrow" /> (2)：<InlineMath math="\mathbb{R}^n" /> はハウスドルフ空間であるから、コンパクト集合 <InlineMath math="K" /> は閉集合である（Theorem 7.2-2）。また、<InlineMath math="\{B(0, m)\}_{m = 1, 2, \dots}" /> は <InlineMath math="\mathbb{R}^n" /> の開被覆であるから <InlineMath math="K" /> も覆い、<InlineMath math="K" /> のコンパクト性より有限部分被覆が選べる。したがって、ある <InlineMath math="M" /> について <InlineMath math="K \subset B(0, M)" /> であり、<InlineMath math="K" /> は有界である。</p>
                <p className="mt-2">(2) <InlineMath math="\Longrightarrow" /> (1)：まず閉区間 <InlineMath math="[a, b]" /> がコンパクトであることを示す。<InlineMath math="\mathcal{U}" /> を <InlineMath math="[a, b]" /> の開被覆とし、<InlineMath math="S = \{ x \in [a, b] \mid [a, x]" /> は <InlineMath math="\mathcal{U}" /> の有限個の元で覆われる <InlineMath math="\}" /> とおく。<InlineMath math="a \in S" /> であるから <InlineMath math="S \neq \emptyset" /> であり、<InlineMath math="c = \sup S" /> が存在する。<InlineMath math="c \in U_0" /> をみたす <InlineMath math="U_0 \in \mathcal{U}" /> をとり、<InlineMath math="(c - \delta, c + \delta) \cap [a, b] \subset U_0" /> となる <InlineMath math="\delta > 0" /> をとる。<InlineMath math="c = \sup S" /> より <InlineMath math="x \in S" /> で <InlineMath math="x > c - \delta" /> となるものがあり、<InlineMath math="[a, x]" /> を覆う有限個の元に <InlineMath math="U_0" /> を加えると、<InlineMath math="[a, \min\{c + \delta/2, b\}]" /> が覆われるから <InlineMath math="\min\{c + \delta/2, b\} \in S" /> である。<InlineMath math="c < b" /> ならば <InlineMath math="\min\{c + \delta/2, b\} > c" /> となって <InlineMath math="c = \sup S" /> に反するから、<InlineMath math="c = b" /> であり、<InlineMath math="b \in S" /> である。よって <InlineMath math="[a, b]" /> はコンパクトである。</p>
                <p className="mt-2">次に、<InlineMath math="K" /> を有界閉集合とする。<InlineMath math="K" /> は有界であるから、ある閉立方体 <InlineMath math="C = [-R, R]^n" /> に含まれる。<InlineMath math="C" /> は <InlineMath math="n" /> 個のコンパクト空間 <InlineMath math="[-R, R]" /> の積空間であるから、Proposition 7.4-1 を <InlineMath math="n - 1" /> 回用いてコンパクトである。<InlineMath math="K" /> は <InlineMath math="\mathbb{R}^n" /> の閉集合であるから、<InlineMath math="K = K \cap C" /> は <InlineMath math="C" /> の閉集合であり、Proposition 7.2-1 より <InlineMath math="K" /> はコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                ユークリッド空間のコンパクト集合を特徴づける定理を、具体的な集合に当てはめます。
            </p>
            <ContentBox type="example" title="Example 7.5-1 (閉球と球面のコンパクト性)">
                <p><InlineMath math="\mathbb{R}^n" /> の閉球 <InlineMath math="\{ x \mid |x| \leq r \}" /> と球面 <InlineMath math="S^{n-1} = \{ x \mid |x| = 1 \}" /> は有界閉集合であるから、Theorem 7.5-1 よりコンパクトである。また、<InlineMath math="S^1 \times S^1" />（トーラス）は、コンパクト空間の積としてコンパクトである（Proposition 7.4-1）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界性と閉集合性の重要性</h2>

            <p>
                ハイネ＝ボレルの定理において、「有界」と「閉」のどちらか一方が欠けてもコンパクト性は成り立ちません。
            </p>

            <ContentBox type="example" title="Example 7.5-2 (有界だが閉でない例)">
                <p>
                    <InlineMath math="\mathbb{R}" /> において、開区間 <InlineMath math="(0, 1)" /> は有界であるが、閉集合ではない。
                    §7.1 で見た通り、これはコンパクトではない。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-3 (閉だが有界でない例)">
                <p>
                    <InlineMath math="\mathbb{R}" /> において、半開区間 <InlineMath math="[0, \infty)" /> は閉集合であるが、有界ではない。
                    開被覆 <InlineMath math="\{(-1, n)\}_{n=1, 2, \dots}" /> を考えると、どのような有限個を選んでも全体を覆うことはできず、コンパクトではない。
                </p>
            </ContentBox>

            <p>
                ハイネ＝ボレルの定理で閉区間のコンパクト性が確定したので、§7.4 のチコノフの定理と組み合わせると、無限個の積についてもコンパクト性が得られます。
            </p>
            <ContentBox type="example" title="Example 7.5-4 (ヒルベルト立方体)">
                <p>Theorem 7.5-1 より <InlineMath math="[0, 1]" /> はコンパクトである。したがってチコノフの定理（Theorem 7.4-1）より、可算個の積</p>
                <BlockMath math="[0, 1]^{\mathbb{N}} = \prod_{n \geq 1} [0, 1]" />
                <p className="mt-2">（<b>ヒルベルト立方体（Hilbert cube）</b>）は積位相に関してコンパクトである。<InlineMath math="[0, 1]^{\mathbb{N}}" /> は無限次元の空間であるが、積位相は有限個の座標だけを制限する開集合から生成されるため（Definition 5.2-2）、コンパクト性が保たれる。</p>
            </ContentBox>


            <p>
                閉かつ有界でも、一般の距離空間ではコンパクトとは限りません。この点に注意が必要です。
            </p>
            <ContentBox type="remark" title="一般の距離空間での注意">
                <p>ハイネ＝ボレルの定理は、一般の距離空間では必ずしも成り立ちません。「コンパクト <InlineMath math="\implies" /> 有界かつ閉」は常に成り立ちますが、逆の「有界閉 <InlineMath math="\implies" /> コンパクト」は、無限次元の空間では一般に成立しません。たとえば、数列空間 <InlineMath math="\ell^2" /> の閉単位球は有界閉集合ですが、標準基底 <InlineMath math="e_1, e_2, \dots" /> は互いの距離が <InlineMath math="\sqrt{2}" /> であり、収束部分列をもたないので、コンパクトではありません（§7.6）。ハイネ＝ボレルの定理は、ユークリッド空間（有限次元空間）に特有の性質であることを意識しておく必要があります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ハイネ＝ボレルの定理」について見てきました。最後に、要点をまとめておきます。次の §7.6 では「逐次コンパクト性」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>ハイネ＝ボレルの定理</strong>：<InlineMath math="\mathbb{R}^n" /> において、コンパクトであることと<strong>有界閉集合</strong>であることは同値。</li>
                    <li>コンパクト性を「目で見て」あるいは「不等式で」判定できる非常に強力な道具。</li>
                    <li>無限次元空間など、より一般の空間へ進む際にはこの同値性が崩れることに注意が必要。</li>
                    <li>有界閉集合であっても、無限次元の空間ではコンパクトとは限らない。</li>
                    <li>閉区間のコンパクト性とチコノフの定理から、ヒルベルト立方体 <InlineMath math="[0, 1]^{\mathbb{N}}" /> は積位相に関してコンパクトである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
