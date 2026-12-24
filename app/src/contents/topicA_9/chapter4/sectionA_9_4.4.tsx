import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GomoryCuts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">分枝限定法は、LP 緩和の実行可能領域を分けていく方法でした。もう 1 つの方向は、LP 緩和の実行可能領域に、不等式を追加して、整数点を含む最小の凸な領域に近づけていく方法です。追加する不等式は、整数点をすべて保ちながら、現在の LP の最適解を切り落とすものでなければなりません。このような不等式を、切除平面といいます。</p>

            <p className="leading-relaxed">この節では、切除平面を定義し、単体表の 1 行から、切除平面を機械的に作る方法（ゴモリーの分数切除平面）を導きます。この切除平面が、整数点をすべて保つことと、現在の最適解を必ず切り落とすことを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有効不等式と切除平面</h2>

            <ContentBox type="definition" title="Definition 4.4-1 (有効不等式と切除平面)">
                <p>整数計画問題の実行可能な整数点の集合を <InlineMath math="X" /> とし、LP 緩和の最適解を <InlineMath math="\hat{x}" /> とする。不等式 <InlineMath math="\pi^{\top} x \le \pi_0" /> が、<InlineMath math="X" /> のすべての点で成り立つとき、これを<b>有効不等式</b>（valid inequality）という。有効不等式が <InlineMath math="\hat{x}" /> で成り立たないとき、これを <InlineMath math="\hat{x}" /> を切り落とす<b>切除平面</b>（cutting plane）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (有効な切除平面)">
                <p>Example 4.1-1 の実行可能な整数点は、<InlineMath math="(0, 0), \ldots, (0, 3)" />、<InlineMath math="(1, 0), (1, 1), (1, 2)" />、<InlineMath math="(2, 0), (2, 1), (2, 2)" />、<InlineMath math="(3, 0), (3, 1)" />、<InlineMath math="(4, 0)" /> である。このすべてで <InlineMath math="x_1 + x_2 \le 4" /> が成り立つので、これは有効不等式である。LP 緩和の最適解 <InlineMath math="\hat{x} = (3, 3/2)" /> では、<InlineMath math="x_1 + x_2 = 9/2 > 4" /> なので、これは <InlineMath math="\hat{x}" /> を切り落とす切除平面である。</p>
                <p className="mt-2">この不等式を LP 緩和に加えると、実行可能領域の頂点は、<InlineMath math="(0, 0)" />、<InlineMath math="(4, 0)" />、<InlineMath math="(2, 2)" />、<InlineMath math="(0, 3)" /> で、利益は <InlineMath math="0, 20, 18, 12" /> である。LP の最適解は <InlineMath math="(4, 0)" /> となり、整数点で、IP の最適解に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 4.4-1 の切除平面は、整数点の様子を見て、人が見つけたものです。問題が大きくなると、そのようにはいきません。最適な単体表から、機械的に切除平面を作る方法が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ゴモリーの分数切除平面</h2>

            <p className="leading-relaxed">以下、標準形 <InlineMath math="A x = b" />、<InlineMath math="x \ge 0" /> で、<InlineMath math="A" />、<InlineMath math="b" /> は整数とします。不等式の制約には、整数の係数をもつスラック変数を加えて、すべての変数 <InlineMath math="x_1, \ldots, x_n" /> を、整数とします。LP 緩和の最適基底 <InlineMath math="B" /> について、基底変数 <InlineMath math="x_{b_i}" /> の行は、次のように書けます（<InlineMath math="N" /> は非基底の添字の集合）。</p>
            <BlockMath math="x_{b_i} + \sum_{j \in N} \bar{u}_{ij} \, x_j = \bar{u}_{i0}" />
            <p className="leading-relaxed">ここで <InlineMath math="\bar{u}_{ij}" /> は <InlineMath math="A_B^{-1} A" /> の成分、<InlineMath math="\bar{u}_{i0}" /> は <InlineMath math="A_B^{-1} b" /> の第 <InlineMath math="i" /> 成分です。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (ゴモリーの分数切除平面)">
                <p>実数 <InlineMath math="a" /> の小数部分を <InlineMath math="f(a) = a - \lfloor a \rfloor \in [0, 1)" /> と書く。最適な単体表の行 <InlineMath math="i" /> で、<InlineMath math="\bar{u}_{i0}" /> が整数でない（すなわち <InlineMath math="f_{i0} = f(\bar{u}_{i0}) > 0" />）とき、次の不等式を、この行から作る<b>ゴモリーの分数切除平面</b>（Gomory's fractional cut）という。ここで <InlineMath math="f_{ij} = f(\bar{u}_{ij})" /> である。</p>
                <BlockMath math="\sum_{j \in N} f_{ij} \, x_j \ge f_{i0}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (切除平面の計算)">
                <p>Example 4.1-1 に、スラック変数 <InlineMath math="x_3, x_4" /> を加えた <InlineMath math="6x_1 + 4x_2 + x_3 = 24" />、<InlineMath math="x_1 + 2x_2 + x_4 = 6" /> を考える。LP 緩和の最適基底は <InlineMath math="B = (1, 2)" /> で、単体表の行は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} x_1 + \tfrac{1}{4} x_3 - \tfrac{1}{2} x_4 &= 3 \\ x_2 - \tfrac{1}{8} x_3 + \tfrac{3}{4} x_4 &= \tfrac{3}{2} \end{aligned}" />
                <p>第 2 行の右辺 <InlineMath math="3/2" /> は整数でない。小数部分は、<InlineMath math="f_{23} = f(-1/8) = 7/8" />、<InlineMath math="f_{24} = 3/4" />、<InlineMath math="f_{20} = 1/2" /> なので、切除平面は次のとおりである。</p>
                <BlockMath math="\tfrac{7}{8} x_3 + \tfrac{3}{4} x_4 \ge \tfrac{1}{2}" />
                <p><InlineMath math="x_3 = 24 - 6x_1 - 4x_2" />、<InlineMath math="x_4 = 6 - x_1 - 2x_2" /> を代入して整理すると、<InlineMath math="6x_1 + 5x_2 \le 25" /> となる。現在の最適解 <InlineMath math="(3, 3/2)" /> では、<InlineMath math="18 + 7.5 = 25.5 > 25" /> なので、切り落とされる。</p>
            </ContentBox>

            <p className="leading-relaxed">この不等式が、本当に整数点を切り落とさないことと、現在の最適解を、必ず切り落とすことを証明します。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ゴモリーの切除平面の性質)">
                <p>Definition 4.4-2 の不等式について、次が成り立つ。</p>
                <p>(1) 実行可能な整数点は、すべて、この不等式を満たす。</p>
                <p className="mt-2">(2) 現在の LP 緩和の最適な基底解は、この不等式を満たさない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\bar{u}_{ij} = \lfloor \bar{u}_{ij} \rfloor + f_{ij}" /> と書いて、行の式を整理すると、次を得る。</p>
                <BlockMath math="f_{i0} - \sum_{j \in N} f_{ij} x_j = x_{b_i} + \sum_{j \in N} \lfloor \bar{u}_{ij} \rfloor x_j - \lfloor \bar{u}_{i0} \rfloor" />
                <p className="mt-2">整数点では、右辺は整数である。一方、<InlineMath math="f_{ij} \ge 0" />、<InlineMath math="x_j \ge 0" /> から、左辺は <InlineMath math="f_{i0}" /> 以下で、<InlineMath math="f_{i0} < 1" /> である。整数は、1 より小さければ 0 以下なので、左辺 <InlineMath math="\le 0" />、すなわち <InlineMath math="\displaystyle\sum_j f_{ij} x_j \ge f_{i0}" /> が成り立つ。</p>
                <p className="mt-2">(2) 基底解では、非基底変数がすべて 0 なので、左辺は 0 で、<InlineMath math="f_{i0} > 0" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ゴモリーの方法は、この切除平面を加えて、LP を解き直す操作を、最適解が整数になるまで繰り返します。Example 4.4-2 で、1 回目の切除平面を加えた LP を調べます。</p>

            <ContentBox type="example" title="Example 4.4-3 (切除平面を加えた LP)">
                <p>Example 4.1-1 に、<InlineMath math="6x_1 + 5x_2 \le 25" /> を加えた LP の頂点のうち、利益が最大なのは、<InlineMath math="6x_1 + 4x_2 = 24" /> と <InlineMath math="6x_1 + 5x_2 = 25" /> の交点 <InlineMath math="(10/3, 1)" /> で、利益は <InlineMath math="62/3 \approx 20.67" /> である。他の頂点 <InlineMath math="(4, 0)" /> は 20、<InlineMath math="(20/7, 11/7)" /> は <InlineMath math="144/7 \approx 20.57" /> である。</p>
                <p className="mt-2">上界は 21 から 20.67 に下がったが、最適解は、まだ整数点でないので、新しい最適解の単体表の行から、次の切除平面を作って加える。これを繰り返す。</p>
            </ContentBox>

            <p className="leading-relaxed">切除平面法の収束と、実用上の位置づけについて、補足します。</p>

            <ContentBox type="remark" title="ゴモリーの方法の収束と実際">
                <p>ゴモリーは 1958 年に、どの行から切除平面を作るかを、辞書式に決めると、整数計画問題の最適解に、有限回で到達することを示しました。しかし、実際の計算では、切除平面を加えるたびに、数値の丸め誤差が蓄積し、また、収束が非常に遅くなることもあります。そのため、切除平面だけで問題を解くことは、あまり行われません。現在の標準的な方法は、分枝限定法の各部分問題で、切除平面を数本だけ加えて、LP 緩和の上界を引き下げる、分枝切除法（branch and cut）です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、再び、構造のある問題に戻り、ネットワーク上のフローの問題を調べます。この問題では、全ユニモジュラ性のおかげで、LP が整数解を与えます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>切除平面は、実行可能な整数点をすべて保ちつつ、LP 緩和の最適解を切り落とす不等式である。</li>
                    <li>ゴモリーの分数切除平面は、最適な単体表の、右辺が整数でない行から、小数部分を使って <InlineMath math="\displaystyle\sum_j f_{ij} x_j \ge f_{i0}" /> として作られる。</li>
                    <li>この不等式は、整数点を保ち、現在の基底解を必ず切り落とす。</li>
                    <li>実際の計算では、切除平面は、分枝限定法と組み合わせて使われる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
