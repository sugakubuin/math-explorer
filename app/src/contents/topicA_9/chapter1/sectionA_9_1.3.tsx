import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BasicFeasibleSolutions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">頂点は幾何的な概念ですが、Lemma 1.2-1 により、台の上の列が一次独立であるという、行列の言葉で書けました。単体法を計算機で実行するには、この条件をさらに整理し、「<InlineMath math="m" /> 本の一次独立な列を選んで、残りの変数を 0 とおく」という操作に書き換えるのが便利です。選んだ <InlineMath math="m" /> 本の列を基底とよび、そこから決まる解を基底解といいます。</p>

            <p className="leading-relaxed">この節では、基底と基底解を定義し、実行可能な基底解（基底実行可能解）が、ちょうど頂点に対応することを示します。この対応により、頂点の探索が、列の組の有限個の選択の問題になります。最後に、1 つの頂点に複数の基底が対応する退化とよばれる現象を調べます。この退化は、第2章の単体法の無限ループの原因になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底と基底解</h2>

            <p className="leading-relaxed">以下、標準形の LP の係数行列 <InlineMath math="A \in \mathbb{R}^{m \times n}" /> は、階数が <InlineMath math="m" /> であるとします。添字の集合 <InlineMath math="B \subset \{1, \ldots, n\}" /> に対して、<InlineMath math="A_B" /> は、<InlineMath math="B" /> の添字に対応する列を並べた行列を表し、<InlineMath math="x_B" /> は対応する成分を並べたベクトルを表します。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (基底・基底解)">
                <p><InlineMath math="m" /> 個の添字からなる集合 <InlineMath math="B" /> について、<InlineMath math="A_B" /> が正則であるとき、<InlineMath math="B" /> を<b>基底</b>（basis）という。基底 <InlineMath math="B" /> の補集合を <InlineMath math="N = \{1, \ldots, n\} \setminus B" /> とし、<InlineMath math="B" /> の変数を<b>基底変数</b>（basic variable）、<InlineMath math="N" /> の変数を<b>非基底変数</b>（nonbasic variable）という。</p>
                <p className="mt-2">基底 <InlineMath math="B" /> に対し、次で定まる <InlineMath math="x" /> を<b>基底解</b>（basic solution）という。</p>
                <BlockMath math="x_B = A_B^{-1} b, \qquad x_N = 0" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (基底解の列挙)">
                <p>Example 1.2-3 の問題（<InlineMath math="n = 4, m = 2" />）で、<InlineMath math="B" /> を 2 個の添字の組として、基底解を求める。基底は <InlineMath math="\binom{4}{2} = 6" /> 個あり、<InlineMath math="A_B x_B = b = (8, 12)^{\top}" /> を解くと次のようになる。</p>
                <BlockMath math="\begin{aligned} B = \{1, 2\}:\quad & x = (2, 3, 0, 0), \\ B = \{1, 3\}:\quad & x = (4, 0, 4, 0), \\ B = \{1, 4\}:\quad & x = (8, 0, 0, -12), \\ B = \{2, 3\}:\quad & x = (0, 6, -4, 0), \\ B = \{2, 4\}:\quad & x = (0, 4, 0, 4), \\ B = \{3, 4\}:\quad & x = (0, 0, 8, 12) \end{aligned}" />
                <p>たとえば <InlineMath math="B = \{1, 4\}" /> では、<InlineMath math="x_1 = 8" /> から <InlineMath math="3x_1 + x_4 = 12" /> より <InlineMath math="x_4 = -12" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">基底解は、非負制約を満たすとは限りません。非負制約も満たすものを、実行可能な基底解として区別します。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (基底実行可能解・退化)">
                <p>基底解 <InlineMath math="x" /> が <InlineMath math="x \ge 0" /> を満たすとき、<b>基底実行可能解</b>（basic feasible solution、BFS）という。基底実行可能解 <InlineMath math="x" /> の基底変数のうち、値が 0 のものがあるとき、<InlineMath math="x" /> は<b>退化</b>している（degenerate）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (基底実行可能解の確認)">
                <p>Example 1.3-1 の 6 個の基底解のうち、成分が非負なのは <InlineMath math="B = \{1, 2\}, \{1, 3\}, \{2, 4\}, \{3, 4\}" /> の 4 個で、これが基底実行可能解である。<InlineMath math="B = \{1, 4\}" /> と <InlineMath math="\{2, 3\}" /> は、負の成分をもつので基底実行可能解ではない。4 個の基底実行可能解の基底変数はすべて正なので、退化していない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">頂点との対応</h2>

            <p className="leading-relaxed">Example 1.3-2 の 4 個の基底実行可能解は、<InlineMath math="(x_1, x_2)" /> の座標で見ると、<InlineMath math="(2, 3)" />、<InlineMath math="(4, 0)" />、<InlineMath math="(0, 4)" />、<InlineMath math="(0, 0)" /> で、Example 1.2-4 で確認した 4 つの頂点と一致します。これは偶然ではなく、一般に成り立つ事実です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (基底実行可能解と頂点の対応)">
                <p>標準形の LP の実行可能領域 <InlineMath math="P" /> の点 <InlineMath math="x" /> について、<InlineMath math="x" /> が頂点であることと、<InlineMath math="x" /> が基底実行可能解であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> が基底実行可能解であるとし、その基底を <InlineMath math="B" /> とする。<InlineMath math="x_N = 0" /> なので、<InlineMath math="\operatorname{supp}(x) \subset B" /> である。<InlineMath math="A_B" /> は正則なので、<InlineMath math="B" /> の列は一次独立で、その部分集合である台の上の列も一次独立である。Lemma 1.2-1 により、<InlineMath math="x" /> は頂点である。</p>
                <p className="mt-2">逆に、<InlineMath math="x" /> を頂点とする。Lemma 1.2-1 により、台の上の列は一次独立である。<InlineMath math="A" /> の階数は <InlineMath math="m" /> なので、列は <InlineMath math="\mathbb{R}^m" /> を張る。したがって、一次独立な列の組は、基底の延長により、<InlineMath math="m" /> 本の一次独立な列に拡張できる。その添字集合を <InlineMath math="B \supset \operatorname{supp}(x)" /> とすると、<InlineMath math="B" /> は基底である。<InlineMath math="x_N = 0" /> かつ <InlineMath math="A_B x_B = A x = b" /> なので、<InlineMath math="x_B = A_B^{-1} b" /> で、<InlineMath math="x" /> は基底 <InlineMath math="B" /> の基底解である。<InlineMath math="x \ge 0" /> なので基底実行可能解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この対応から、頂点の個数が有限であること、そして最適解の探索が有限回の作業に帰着することが従います。</p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (頂点の個数と基底実行可能解の最適性)">
                <p>標準形の LP について、次が成り立つ。</p>
                <p>(1) 頂点の個数は <InlineMath math="\binom{n}{m}" /> 以下である。</p>
                <p className="mt-2">(2) 最適解が存在するならば、基底実行可能解であるような最適解が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 1.3-1 により、頂点は基底実行可能解で、基底実行可能解は基底解である。基底解は、基底 <InlineMath math="B" /> ごとにただ 1 つ定まり、基底は <InlineMath math="n" /> 個から <InlineMath math="m" /> 個を選ぶ選び方の数 <InlineMath math="\binom{n}{m}" /> 以下しかない。</p>
                <p className="mt-2">(2) Theorem 1.2-1 により、頂点であるような最適解が存在し、Theorem 1.3-1 により、それは基底実行可能解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 1.3-1 では、<InlineMath math="\binom{4}{2} = 6" /> の上界のうち、4 つが実際の頂点でした。変数と制約が増えると <InlineMath math="\binom{n}{m}" /> は急速に大きくなるので、すべての基底を調べる方法は現実的でなく、単体法は、隣り合う頂点だけをたどって最適な頂点に近づく方法を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">退化した基底実行可能解</h2>

            <p className="leading-relaxed">Theorem 1.3-1 は、頂点と基底実行可能解の「集合としての」一致です。基底から基底実行可能解への対応は、必ずしも 1 対 1 ではありません。基底実行可能解が退化していると、同じ頂点が複数の基底から得られます。</p>

            <ContentBox type="example" title="Example 1.3-3 (退化する例)">
                <p>Example 1.1-1 に制約 <InlineMath math="x_1 + x_2 \le 5" /> を加える。この直線は点 <InlineMath math="(2, 3)" /> を通るので、3 本の制約が 1 点で交わる。スラック変数 <InlineMath math="x_3, x_4, x_5" /> を入れて <InlineMath math="n = 5, m = 3" /> の標準形にすると、頂点 <InlineMath math="(2, 3, 0, 0, 0)" /> は、基底変数が <InlineMath math="m = 3" /> 個なのに、正の成分は <InlineMath math="x_1, x_2" /> の 2 個しかなく、退化している。</p>
                <p className="mt-2">実際に、<InlineMath math="B = \{1, 2, 3\}" />、<InlineMath math="\{1, 2, 4\}" />、<InlineMath math="\{1, 2, 5\}" /> は、いずれも <InlineMath math="A_B" /> の行列式が <InlineMath math="1, 1, -4" /> で正則であり、基底解は同じ点 <InlineMath math="(2, 3, 0, 0, 0)" /> になる。たとえば <InlineMath math="B = \{1, 2, 3\}" /> では、<InlineMath math="x_1 + x_2 = 5" /> と <InlineMath math="3x_1 + 2x_2 = 12" /> から <InlineMath math="x_1 = 2, x_2 = 3" /> となり、<InlineMath math="x_3 = 8 - 2 - 6 = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">退化は、単に数え方が複雑になるだけの現象ではなく、単体法の動作にも影響します。</p>

            <ContentBox type="remark" title="退化と無限ループ">
                <p>退化していると、単体法で基底を替えても、頂点が変わらない（目的関数の値が改善しない）ことがあります。最悪の場合、同じ基底の列に戻って無限ループになる例があり、§2.3 で、これを防ぐブランドの規則を学びます。実用の問題は退化していることが多く、数値的な扱いにも工夫が必要です。</p>
            </ContentBox>

            <p className="leading-relaxed">頂点と基底の対応が分かったので、次の節では、目的関数の等高線を使って、最適解がどこに現れるかを幾何的に理解し、最適解の存在と非有界性の判定条件を調べます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>基底は、一次独立な <InlineMath math="m" /> 本の列の添字集合で、基底解は、非基底変数を 0 として決まる解である。基底解が非負のとき、基底実行可能解という。</li>
                    <li>実行可能解が頂点であることと、基底実行可能解であることは同値である。頂点は高々 <InlineMath math="\binom{n}{m}" /> 個で、最適解が存在すれば、基底実行可能解である最適解がある。</li>
                    <li>基底変数に 0 があると退化し、1 つの頂点が複数の基底に対応する。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
