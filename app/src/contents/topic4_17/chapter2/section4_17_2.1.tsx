import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4175 } from '../figures/Figures';

export default function CommunicatingClasses() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">遷移確率行列が大きくなると、成分を眺めても連鎖の動きは見えてきません。しかし、長時間の振る舞いを知るには、まず「どこからどこへ行けるか」という大まかな構造が分かれば十分なことがあります。この構造は、遷移確率が正かどうかだけで決まります。</p>

            <p className="leading-relaxed">一度入ると出られない場所があれば、連鎖はいずれそこに閉じ込められるかもしれません。反対に、どの状態からどの状態へも行き来できるなら、連鎖全体を一つのまとまりとして扱えます。この節では、状態を行き来のできる組に分けて、問題を小さくします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">到達可能性と通信類</h2>

            <p className="leading-relaxed">何回かの移動で到達できるかどうかを、遷移確率の冪を使って定めます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (到達可能性)">
                <p>ある <InlineMath math="n \geq 0" /> で <InlineMath math="p^{(n)}(x,y) > 0" /> となるとき、<InlineMath math="x" /> から <InlineMath math="y" /> へ<b>到達可能</b>（accessible）であるといい、<InlineMath math="x \to y" /> と書く。<InlineMath math="x \to y" /> かつ <InlineMath math="y \to x" /> のとき、<InlineMath math="x" /> と <InlineMath math="y" /> は<b>互いに到達可能</b>である（communicate）といい、<InlineMath math="x \leftrightarrow y" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (5状態の連鎖)">
                <p>状態 <InlineMath math="1, \ldots, 5" /> で、移動できるのは <InlineMath math="1 \to 2" />、<InlineMath math="2 \to 1" />、<InlineMath math="2 \to 3" />、<InlineMath math="3 \to 4" />、<InlineMath math="4 \to 3" />、<InlineMath math="5 \to 4" />、<InlineMath math="5 \to 5" /> だけとする。<InlineMath math="1" /> から <InlineMath math="4" /> へは到達できるが、<InlineMath math="4" /> から <InlineMath math="1" /> へは到達できない。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>5状態の連鎖の遷移図と通信類。点線の枠が類で、下側の枠は閉じている。</>}>
                <Fig4175 />
            </Figure>

            <p className="leading-relaxed">到達可能性は、正の遷移確率をたどる道があるかどうかと同じことです。実際、<InlineMath math="p^{(n)}(x,y)" /> は長さ <InlineMath math="n" /> の道の確率の和だからです。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (通信類への分解)">
                <p><InlineMath math="\leftrightarrow" /> は <InlineMath math="S" /> 上の同値関係である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p^{(0)}(x,x) = 1" /> より反射的で、定義から対称である。推移性は、次の不等式による。</p>
                <BlockMath math="p^{(m+n)}(x,z) \geq p^{(m)}(x,y) \, p^{(n)}(y,z)" />
                <p className="mt-2">右辺が正ならば左辺も正である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この同値類を<b>通信類</b>（communicating class）といいます。具体例で類を求めてみます。</p>

            <ContentBox type="example" title="Example 2.1-2 (5状態の連鎖の類)">
                <p>上の例の通信類は <InlineMath math="\lbrace 1, 2 \rbrace" />、<InlineMath math="\lbrace 3, 4 \rbrace" />、<InlineMath math="\lbrace 5 \rbrace" /> の3つである。</p>
            </ContentBox>

            <p className="leading-relaxed">3つの類は、性質が同じではありません。<InlineMath math="\lbrace 3, 4 \rbrace" /> からは外へ出られないのに対し、ほかの2つからは出ていけます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">既約性と閉じた類</h2>

            <p className="leading-relaxed">外へ出られるかどうかを、言葉にしておきます。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (閉じた類と既約性)">
                <p>集合 <InlineMath math="C \subset S" /> が、<InlineMath math="x \in C" /> と <InlineMath math="x \to y" /> から <InlineMath math="y \in C" /> となるとき、<b>閉じている</b>（closed）という。<InlineMath math="S" /> 全体が1つの通信類であるとき、連鎖（または <InlineMath math="P" />）は<b>既約</b>（irreducible）であるという。<InlineMath math="\lbrace x \rbrace" /> が閉じているとき、<InlineMath math="x" /> を<b>吸収状態</b>（absorbing state）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (閉じた類と吸収状態)">
                <p>上の5状態の連鎖で、閉じた通信類は <InlineMath math="\lbrace 3, 4 \rbrace" /> だけである。吸収状態はない。一方、2状態の連鎖で <InlineMath math="a, b > 0" /> ならば既約である。</p>
            </ContentBox>

            <p className="leading-relaxed">状態が有限個なら、閉じた類が必ず見つかります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (閉じた類の存在)">
                <p><InlineMath math="S" /> が有限ならば、どの状態 <InlineMath math="x" /> からも、ある閉じた通信類に到達できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> から到達できる状態のうち、そこから到達できる状態の集合 <InlineMath math="R(y)" /> の元の個数が最小の <InlineMath math="y" /> をとる。<InlineMath math="z \in R(y)" /> ならば <InlineMath math="R(z) \subset R(y)" /> で、最小性より <InlineMath math="R(z) = R(y)" /> である。よって <InlineMath math="z \to y" /> となる。したがって <InlineMath math="R(y)" /> は通信類で、閉じている。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限性がないと、この結論は成り立ちません。どこまでも先へ進む連鎖には、戻る場所がないからです。</p>

            <ContentBox type="example" title="Example 2.1-4 (閉じた類のない連鎖)">
                <p><InlineMath math="S = \lbrace 0, 1, 2, \ldots \rbrace" /> で <InlineMath math="p(n, n+1) = 1" /> とする。通信類は1点ずつで、どれも閉じていない。</p>
            </ContentBox>

            <p className="leading-relaxed">通信類に分けると、調べるべき対象が整理されます。連鎖は、閉じていない類をいくつか通り抜けた後、閉じた類に入れば、二度と出てきません。閉じた類の中だけを見れば、それは既約な連鎖です。</p>

            <p className="leading-relaxed">次の節では、各類の状態に何度も戻るのかを調べます。閉じていない類の状態には、いつか戻らなくなると予想できます。この予想を、厳密な定義と定理にします。</p>

            <ContentBox type="remark" title="行列の形">
                <p>状態を通信類ごとに並べ替えると、<InlineMath math="P" /> は、ブロック三角行列になります。閉じた類に対応する行は、対角ブロックの外がすべて <InlineMath math="0" /> です。線形代数の目で見ると、固有値の問題も類ごとに分かれます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で行ったことは、確率の値を忘れて、矢印の有無だけを見るという単純化です。次の節からは、確率の値も使って、類の中で何が起こるかを詳しく調べます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>到達可能性は、遷移確率の冪の成分が正になることで定める。</li>
                    <li>互いに到達可能な状態は通信類を作り、全体が1つの類なら既約である。</li>
                    <li>有限状態の連鎖には、閉じた通信類がある（Proposition 2.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
