import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EquivalenceOfNorms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">同じベクトル空間に複数のノルムを定義できることを見ました。どのノルムを使っても収束の意味が変わらないのはいつでしょうか。本節では、有限次元ではすべてのノルムが同じ位相を定めること、そしてこの事実が無限次元では成り立たないことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同値なノルム</h2>
            <p className="leading-relaxed">2つのノルムが同じ収束を定めるかどうかは、互いに定数倍で評価できるかで判定します。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (ノルムの同値)">
                <p>ベクトル空間 <InlineMath math="X" /> 上の2つのノルム <InlineMath math="\|\cdot\|" />、<InlineMath math="\|\cdot\|'" /> が<b>同値（equivalent）</b>であるとは、定数 <InlineMath math="c, C > 0" /> が存在して、すべての <InlineMath math="x \in X" /> で</p>
                <BlockMath math="c\|x\| \le \|x\|' \le C\|x\|" />
                <p>が成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (有限次元の評価)">
                <p><InlineMath math="x \in \mathbb{K}^n" /> に対して</p>
                <BlockMath math="\|x\|_\infty \le \|x\|_2 \le \|x\|_1 \le n\|x\|_\infty" />
                <p>が成り立つので、3つのノルムは互いに同値である。定数は次元 <InlineMath math="n" /> に依存する。</p>
            </ContentBox>
            <p className="leading-relaxed">同値なノルムは、同じ収束列、同じコーシー列、同じ開集合をもちます。評価式を両側から当てはめればよいからです。次は、有限次元ならノルムの選び方が問題にならないことを示す定理です。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (有限次元でのノルムの同値性)">
                <p>有限次元ベクトル空間 <InlineMath math="X" /> 上の任意の2つのノルムは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> の基底 <InlineMath math="e_1, \ldots, e_n" /> をとり、<InlineMath math="\displaystyle x = \sum_i \xi_i e_i" /> に対し <InlineMath math="\displaystyle \|x\|_* = \sum_i |\xi_i|" /> とおく。任意のノルム <InlineMath math="\|\cdot\|" /> が <InlineMath math="\|\cdot\|_*" /> と同値であることを示せばよい。三角不等式より</p>
                <BlockMath math="\|x\| \le \sum_{i=1}^n |\xi_i| \, \|e_i\| \le C\|x\|_*" />
                <p>（<InlineMath math="\displaystyle C = \max_i \|e_i\|" />）である。下からの評価を示す。<InlineMath math="\displaystyle S = \{ \xi \in \mathbb{K}^n \mid \sum |\xi_i| = 1 \}" /> は <InlineMath math="\mathbb{K}^n" /> の有界閉集合なのでコンパクトである。<InlineMath math="\displaystyle \varphi(\xi) = \|\sum_i \xi_i e_i\|" /> は、上の評価と Proposition 1.1-1 より <InlineMath math="S" /> 上連続である。<InlineMath math="S" /> 上では <InlineMath math="\xi \ne 0" /> なので <InlineMath math="\varphi > 0" /> であり、最小値 <InlineMath math="c > 0" /> をもつ。斉次性により、すべての <InlineMath math="x" /> で <InlineMath math="\|x\| \ge c\|x\|_*" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、有限次元の解析で当然と思っていた性質がまとめて従います。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (有限次元部分空間の完備性と閉性)">
                <p>(1) 有限次元ノルム空間は完備である（すべてのコーシー列が収束する）。</p>
                <p>(2) ノルム空間の有限次元部分空間は閉である。</p>
                <p>(3) 有限次元ノルム空間の有界閉集合はコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.4-1 により、<InlineMath math="\|\cdot\|_*" /> で示せばよい。このとき <InlineMath math="X" /> は <InlineMath math="(\mathbb{K}^n, \|\cdot\|_1)" /> と距離を保って同型である。(1) は各成分がコーシー列となり収束することから、(3) はハイネ＝ボレルの定理から従う。(2) は、部分空間 <InlineMath math="M" /> の点列が <InlineMath math="x \in X" /> に収束すればそれは <InlineMath math="M" /> のコーシー列なので、(1) より <InlineMath math="M" /> 内に極限をもち、極限の一意性より <InlineMath math="x \in M" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限次元との違い</h2>
            <p className="leading-relaxed">無限次元では、同値でないノルムが存在します。Example 1.3-1 の <InlineMath math="t^n" /> は、<InlineMath math="C[0,1]" /> の <InlineMath math="\|\cdot\|_1" /> と <InlineMath math="\|\cdot\|_\infty" /> が同値でないことを示しています。</p>

            <ContentBox type="example" title="Example 1.4-2 (同値でないノルム)">
                <p><InlineMath math="C[0,1]" /> では <InlineMath math="\|f\|_1 \le \|f\|_\infty" /> が成り立つ。しかし <InlineMath math="\|f\|_\infty \le C\|f\|_1" /> となる定数 <InlineMath math="C" /> はない。実際 <InlineMath math="f_n(t) = t^n" /> では <InlineMath math="\|f_n\|_\infty / \|f_n\|_1 = n + 1" /> となり、いくらでも大きくなる。</p>
            </ContentBox>
            <p className="leading-relaxed">さらに、単位球のコンパクト性は有限次元を特徴づけます。証明には、真の閉部分空間から「ほぼ距離1」だけ離れた単位ベクトルがとれるという補題を使います。</p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (リースの補題)">
                <p><InlineMath math="M" /> をノルム空間 <InlineMath math="X" /> の閉部分空間で <InlineMath math="M \ne X" /> とする。任意の <InlineMath math="0 < \theta < 1" /> に対して、<InlineMath math="\|x\| = 1" /> かつ</p>
                <BlockMath math="\inf_{m \in M} \|x - m\| \ge \theta" />
                <p>を満たす <InlineMath math="x \in X" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \in X \setminus M" /> をとり、<InlineMath math="\displaystyle \delta = \inf_{m \in M} \|y - m\|" /> とおく。<InlineMath math="M" /> は閉なので <InlineMath math="\delta > 0" /> である。<InlineMath math="\delta/\theta > \delta" /> なので、<InlineMath math="\|y - m_0\| \le \delta/\theta" /> となる <InlineMath math="m_0 \in M" /> がある。<InlineMath math="x = (y - m_0)/\|y - m_0\|" /> とおく。任意の <InlineMath math="m \in M" /> に対して</p>
                <BlockMath math="\begin{aligned} \|x - m\| &= \frac{\bigl\| y - (m_0 + \|y - m_0\| m) \bigr\|}{\|y - m_0\|} \\ &\ge \frac{\delta}{\|y - m_0\|} \ge \theta \end{aligned}" />
                <p>となる。ここで <InlineMath math="m_0 + \|y - m_0\| m \in M" /> を使った。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を使うと、無限次元の閉単位球には、どの2点も一定以上離れた点列があることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (単位球のコンパクト性と有限次元性)">
                <p>ノルム空間 <InlineMath math="X" /> の閉単位球 <InlineMath math="B_X" /> がコンパクトであるための必要十分条件は、<InlineMath math="X" /> が有限次元であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は Corollary 1.4-1 (3) である。必要性の対偶を示す。<InlineMath math="X" /> が無限次元とする。<InlineMath math="\|x_1\| = 1" /> をとる。<InlineMath math="x_1, \ldots, x_n" /> が選べたら、それらが張る <InlineMath math="M_n" /> は有限次元なので閉であり（Corollary 1.4-1 (2)）、<InlineMath math="M_n \ne X" /> である。Lemma 1.4-1 より、<InlineMath math="\|x_{n+1}\| = 1" /> かつ <InlineMath math="M_n" /> からの距離が <InlineMath math="1/2" /> 以上の <InlineMath math="x_{n+1}" /> がとれる。こうして得た列は <InlineMath math="m \ne n" /> で <InlineMath math="\|x_m - x_n\| \ge 1/2" /> を満たすので、収束部分列をもたない。よって <InlineMath math="B_X" /> はコンパクトでない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、有限次元と無限次元を分ける境界線をはっきり示しています。</p>

            <ContentBox type="remark" title="無限次元の解析の難しさ">
                <p>有限次元の解析では「有界な点列は収束部分列をもつ」というボルツァーノ＝ワイエルシュトラスの定理が、解の存在証明の主な道具でした。Theorem 1.4-2 は、この道具が無限次元では使えないことを意味します。これを補うのが、Chapter 5 の弱収束と、Chapter 9 のコンパクト作用素です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>互いに定数倍で評価できるノルムを同値という（Definition 1.4-1）。</li>
                    <li>有限次元ではすべてのノルムが同値で、空間は完備、有限次元部分空間は閉である（Theorem 1.4-1、Corollary 1.4-1）。</li>
                    <li>閉単位球がコンパクトになるのは有限次元の場合に限る（Theorem 1.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
