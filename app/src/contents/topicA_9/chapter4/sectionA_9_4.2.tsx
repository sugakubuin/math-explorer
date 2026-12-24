import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BranchAndBound() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整数点は有限個（実行可能領域が有界ならば）なので、すべてを列挙すれば、最適解は見つかります。しかし、変数が 30 個あるだけで、0-1 変数の組合せは 10 億を超えます。列挙の個数を、できるだけ減らす工夫が必要です。</p>

            <p className="leading-relaxed">分枝限定法（branch and bound）は、問題を、より小さい部分問題に分けていく「分枝」と、部分問題の LP 緩和が、これまでに見つけた最良の整数解より良くなりえないときに、その部分問題を捨てる「限定」を組み合わせた方法です。この節では、この方法を手順として定め、小さな例で実行し、有限回で停止して最適解を返すことを証明します。以下、最大化問題で述べます（最小化の場合は、大小と符号を取り替えます）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分枝限定法の手順</h2>

            <p className="leading-relaxed">最大化の整数計画問題で、実行可能領域が有界であるものを考えます。部分問題は、もとの問題に、変数の上限や下限の制約を、いくつか加えたものです。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (分枝限定法)">
                <p>最大化の整数計画問題に対し、部分問題のリスト <InlineMath math="\mathcal{L}" />（最初は、もとの問題だけ）と、暫定値 <InlineMath math="\underline{z} = -\infty" /> を用意して、次を <InlineMath math="\mathcal{L}" /> が空になるまで繰り返す方法を<b>分枝限定法</b>（branch and bound method）という。</p>
                <p>(1) <InlineMath math="\mathcal{L}" /> から部分問題を 1 つ選び、その LP 緩和を解く。最適解を <InlineMath math="\hat{x}" />、最適値を <InlineMath math="\hat{z}" /> とする。</p>
                <p className="mt-2">(2) 次のいずれかならば、この部分問題を捨てる（<b>限定</b>）。</p>
                <p className="mt-2">(a) LP 緩和が実行不可能である。(b) <InlineMath math="\hat{z} \le \underline{z}" /> である。(c) <InlineMath math="\hat{x}" /> が整数点である。このとき (c) では、<InlineMath math="\hat{z} > \underline{z}" /> ならば、<InlineMath math="\underline{z} = \hat{z}" /> に更新し、<InlineMath math="\hat{x}" /> を暫定解として保存する。</p>
                <p className="mt-2">(3) 捨てなければ、整数でない成分 <InlineMath math="\hat{x}_j" /> を 1 つ選び、部分問題を 2 つの部分問題に分けて、<InlineMath math="\mathcal{L}" /> に加える（<b>分枝</b>）。</p>
                <BlockMath math="x_j \le \lfloor \hat{x}_j \rfloor \quad \text{と} \quad x_j \ge \lceil \hat{x}_j \rceil" />
                <p>終了したとき、暫定解が最適解である（暫定解がなければ、実行可能な整数点は存在しない）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (分枝限定法の実行)">
                <p>Example 4.1-1 の問題を、深さ優先で、「<InlineMath math="\le" /> の枝」を先に調べながら解く。</p>
                <p className="mt-2">部分問題 0（もとの問題）：LP 緩和の最適解は <InlineMath math="(3, 3/2)" />、<InlineMath math="\hat{z} = 21" /> である。<InlineMath math="x_2 = 3/2" /> が整数でないので、<InlineMath math="x_2 \le 1" /> と <InlineMath math="x_2 \ge 2" /> に分枝する。</p>
                <p className="mt-2">部分問題 1（<InlineMath math="x_2 \le 1" />）：最適解は <InlineMath math="(10/3, 1)" />、<InlineMath math="\hat{z} = 62/3 \approx 20.67" /> で、<InlineMath math="x_1 \le 3" /> と <InlineMath math="x_1 \ge 4" /> に分枝する。</p>
                <p className="mt-2">部分問題 2（<InlineMath math="x_2 \le 1, \ x_1 \le 3" />）：最適解 <InlineMath math="(3, 1)" /> は整数点で、<InlineMath math="\hat{z} = 19" /> となり、暫定解は <InlineMath math="(3, 1)" />、<InlineMath math="\underline{z} = 19" /> である。</p>
                <p className="mt-2">部分問題 3（<InlineMath math="x_2 \le 1, \ x_1 \ge 4" />）：実行可能領域は <InlineMath math="(4, 0)" /> だけで、<InlineMath math="\hat{z} = 20 > 19" /> で整数点なので、暫定解は <InlineMath math="(4, 0)" />、<InlineMath math="\underline{z} = 20" /> である。</p>
                <p className="mt-2">部分問題 4（<InlineMath math="x_2 \ge 2" />）：最適解は <InlineMath math="(2, 2)" />、<InlineMath math="\hat{z} = 18 \le 20" /> なので、限定 (b) により捨てる。</p>
                <p className="mt-2">リストが空になったので終了し、最適解は <InlineMath math="(4, 0)" />、最適値は 20 である。調べた部分問題は 5 個で、整数点を片っ端から調べるよりも少ない。</p>
            </ContentBox>

            <p className="leading-relaxed">この手順が、いつでも正しく動作することを証明します。ポイントは、分枝で整数点を取りこぼさないことと、限定で捨てた部分には、より良い整数点がないことです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正しさと有限性</h2>

            <ContentBox type="theorem" title="Theorem 4.2-1 (分枝限定法の正しさ)">
                <p>実行可能領域が有界な最大化の整数計画問題で、各変数が <InlineMath math="0 \le x_j \le U_j" />（<InlineMath math="U_j" /> は整数）を満たすとする。このとき、分枝限定法は、有限回の反復で停止し、実行可能な整数点が存在するならば、最適解を返す。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>停止性：分枝によって、ある変数 <InlineMath math="x_j" /> の上限か下限の制約が加わる。<InlineMath math="x_j \le \lfloor \hat{x}_j \rfloor" /> では、<InlineMath math="\hat{x}_j" /> は現在の上限以下の整数でない値なので、新しい上限は、現在の上限（整数）より真に小さく、したがって 1 以上小さい。下限についても同様である。したがって、変数 <InlineMath math="x_j" /> の許される範囲の幅は、分枝のたびに 1 以上縮む。幅の合計は、はじめ <InlineMath math="\displaystyle\sum_j U_j" /> 以下なので、分枝の深さは <InlineMath math="\displaystyle\sum_j U_j" /> 以下であり、各分枝は 2 つに分かれるので、部分問題の個数は有限である。</p>
                <p className="mt-2">正しさ：次の性質が、各反復の前後で保たれることを示す。「もとの問題の実行可能な整数点 <InlineMath math="x" /> は、値が <InlineMath math="\underline{z}" /> 以下であるか、<InlineMath math="\mathcal{L}" /> のある部分問題の実行可能領域に含まれる」。最初は、<InlineMath math="\mathcal{L}" /> がもとの問題だけなので、成り立つ。</p>
                <p className="mt-2">(a) LP 緩和が実行不可能な部分問題には、整数点がないので、捨ててよい。(b) その部分問題の整数点の値は、LP 緩和の最適値 <InlineMath math="\hat{z} \le \underline{z}" /> 以下なので、捨ててよい。(c) 整数点 <InlineMath math="\hat{x}" /> が LP 緩和の最適解ならば、その部分問題の整数点の値は <InlineMath math="\hat{z}" /> 以下で、更新後の <InlineMath math="\underline{z}" /> は <InlineMath math="\hat{z}" /> 以上なので、捨ててよい。分枝では、整数点 <InlineMath math="x" /> の第 <InlineMath math="j" /> 成分は整数で、<InlineMath math="\lfloor \hat{x}_j \rfloor" /> と <InlineMath math="\lceil \hat{x}_j \rceil" /> の間の値をとれないので、<InlineMath math="x_j \le \lfloor \hat{x}_j \rfloor" /> か <InlineMath math="x_j \ge \lceil \hat{x}_j \rceil" /> のどちらかを満たす。したがって、性質は保たれる。</p>
                <p className="mt-2">終了時には <InlineMath math="\mathcal{L}" /> が空なので、すべての実行可能な整数点の値は <InlineMath math="\underline{z}" /> 以下である。<InlineMath math="\underline{z}" /> は、実行可能な整数点 <InlineMath math="\hat{x}" /> の値なので、<InlineMath math="\hat{x}" /> は最適解である。<InlineMath math="\underline{z} = -\infty" /> のままならば、実行可能な整数点は存在しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、分枝限定法が有限回で停止することを保証しますが、反復の回数の上限は、一般には指数的です。実際の性能は、分枝の選び方や探索の順序によって、大きく変わります。</p>

            <ContentBox type="remark" title="実際の分枝限定法の工夫">
                <p>実際のソフトウェアでは、次のような工夫が使われます。(i) 目的関数の係数が整数で、変数が整数ならば、目的関数の値も整数になるので、<InlineMath math="\lfloor \hat{z} \rfloor \le \underline{z}" /> ならば捨てられます。(ii) どの部分問題を先に調べるかは、LP 値の良いものから調べる（最良優先）か、深く潜る（深さ優先）かで、必要な記憶量と、暫定解の見つかる早さが変わります。(iii) どの変数で分枝するかを、各候補の LP 値の変化を試算して決める方法（強分枝）があります。(iv) 各部分問題に、次の節の切除平面を加えて、LP 緩和を強める方法を、分枝切除法（branch and cut）といい、現在の標準的な方法です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、分枝をしなくても、LP 緩和の最適解がそのまま整数点になる、特別な問題のクラスを調べます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分枝限定法は、整数でない成分で問題を 2 つに分け（分枝）、LP 緩和の値が暫定値以下の部分問題を捨てる（限定）。</li>
                    <li>実行可能領域が有界ならば、有限回で停止し、最適解を返す。</li>
                    <li>最悪の場合の反復の回数は指数的だが、LP 緩和による限定で、調べる整数点を大きく減らせる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
