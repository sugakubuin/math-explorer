import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1hh } from '../figures/Figures';

export default function HallMarriageTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">部の一方 <InlineMath math="X" /> を応募者、他方 <InlineMath math="Y" /> を仕事として、応募者全員に仕事を割り当てられるでしょうか。</p>

            <p className="leading-relaxed">明らかな障害があります。何人かの応募者を選んだとき、その人たちが就ける仕事の総数が人数より少なければ、全員は就けません。</p>

            <p className="leading-relaxed">ホールの定理は、障害がこれしかないことを述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホール条件</h2>

            <p className="leading-relaxed">まず条件に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 8.2-1 (近傍とホール条件)">
                <p>頂点の集合 <InlineMath math="S" /> に対し、<InlineMath math="S" /> のいずれかの頂点と隣接する頂点の全体を <InlineMath math="S" /> の<b>近傍</b>（neighborhood）といい、<InlineMath math="N(S)" /> と書く。二部グラフ <InlineMath math="(X, Y, E)" /> がすべての <InlineMath math="S \subset X" /> について次をみたすとき、<b>ホール条件</b>（Hall condition）をみたすという。</p>
                <BlockMath math="|N(S)| \geq |S|" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (条件が崩れる例)">
                <p><InlineMath math="X = \{x_1, x_2, x_3\}" />、<InlineMath math="Y = \{y_1, y_2, y_3\}" /> で、<InlineMath math="x_1, x_2" /> がどちらも <InlineMath math="y_1" /> にのみ隣接するとする。<InlineMath math="S = \{x_1, x_2\}" /> では <InlineMath math="N(S) = \{y_1\}" /> で、<InlineMath math="|N(S)| = 1 \lt 2" /> なので条件をみたさない。</p>
            </ContentBox>

            <Figure label="Figure 8.2-1" caption={<><InlineMath math="x_1, x_2" /> の近傍が <InlineMath math="y_1" /> だけで、ホール条件が崩れる</>}>
                <FigA1hh />
            </Figure>

            <ContentBox type="theorem" title="Theorem 8.2-1 (ホールの定理)">
                <p>二部グラフ <InlineMath math="(X, Y, E)" /> が <InlineMath math="X" /> のすべての頂点を覆うマッチングを持つことと、ホール条件をみたすことは同値である。この定理を<b>ホールの結婚定理</b>（Hall marriage theorem）ともいう。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：マッチングは <InlineMath math="S" /> の各頂点に異なる相手を <InlineMath math="N(S)" /> の中で与えるので、<InlineMath math="|N(S)| \geq |S|" /> である。</p>
                <p className="mt-2">十分性を <InlineMath math="|X|" /> の帰納法で示す。<InlineMath math="|X| = 1" /> なら明らか。(a) 空でないすべての <InlineMath math="S \subsetneq X" /> で <InlineMath math="|N(S)| \geq |S| + 1" /> の場合。辺 <InlineMath math="xy" /> を1本選び、<InlineMath math="x, y" /> を除く。残りでは近傍が高々1個減るだけなのでホール条件が成り立ち、帰納法で得たマッチングに <InlineMath math="xy" /> を加える。</p>
                <p className="mt-2">(b) ある空でない <InlineMath math="S \subsetneq X" /> で <InlineMath math="|N(S)| = |S|" /> の場合。<InlineMath math="S" /> と <InlineMath math="N(S)" /> の間では条件が成り立つので、帰納法で <InlineMath math="S" /> を覆うマッチングがある。残りの <InlineMath math="X - S" /> と <InlineMath math="Y - N(S)" /> の間では、<InlineMath math="T \subset X - S" /> の近傍は <InlineMath math="N(S \cup T) - N(S)" /> を含むので、大きさは <InlineMath math="|S \cup T| - |S| = |T|" /> 以上である。よって帰納法で <InlineMath math="X - S" /> を覆うマッチングがあり、2つを合わせればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の応用</h2>

            <p className="leading-relaxed">ホール条件は、次数がそろっていれば自動的に成り立ちます。</p>

            <ContentBox type="corollary" title="Corollary 8.2-1 (正則二部グラフ)">
                <p><InlineMath math="k \geq 1" /> について、<InlineMath math="k" /> 正則な二部グラフは完全マッチングを持つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S \subset X" /> から出る辺は <InlineMath math="k |S|" /> 本で、すべて <InlineMath math="N(S)" /> に入る。<InlineMath math="N(S)" /> の頂点に接続する辺は全部で <InlineMath math="k |N(S)|" /> 本なので、<InlineMath math="k|S| \leq k |N(S)|" /> となり、ホール条件が成り立つ。さらに辺の本数 <InlineMath math="k|X| = k|Y|" /> から <InlineMath math="|X| = |Y|" /> なので、<InlineMath math="X" /> を覆うマッチングは完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系の仮定をみたすグラフで、マッチングを数えてみます。</p>

            <ContentBox type="example" title="Example 8.2-2 (完全二部グラフ)">
                <p><InlineMath math="K_{3,3}" /> では、空でない <InlineMath math="S \subset X" /> の近傍はつねに <InlineMath math="Y" /> 全体で大きさ <InlineMath math="3" /> なので、ホール条件が成り立つ。完全マッチングは <InlineMath math="3! = 6" /> 個ある。</p>
            </ContentBox>

            <p className="leading-relaxed">系を繰り返し使うと、<InlineMath math="k" /> 正則二部グラフの辺は <InlineMath math="k" /> 個の完全マッチングに分けられます。<InlineMath math="1" /> つ除くと <InlineMath math="(k-1)" /> 正則になるからです。これは、二部グラフが辺彩色でクラス1になることの正則な場合です。</p>

            <ContentBox type="remark" title="ラテン方格への応用">
                <p><InlineMath math="n" /> 次のラテン方格は、各行と各列に <InlineMath math="1" /> から <InlineMath math="n" /> がちょうど1回ずつ現れる表です。何行かが条件をみたすように埋まっていれば、残りの行も必ず埋められます。列と数の関係が正則二部グラフになるからです。</p>
            </ContentBox>

            <p className="leading-relaxed">応募者の側だけに条件を課せばよい点にも注意してください。</p>

            <p className="leading-relaxed">定理の価値は、不可能の理由を明示する点にあります。割り当てができないと言われたときは、人数より仕事の少ない集団が必ず存在するので、それを示してもらえば納得できます。</p>

            <p className="leading-relaxed">十分性の証明は、条件に余裕がある場合と、ぎりぎりの集団がある場合に分けました。余裕があれば、どの組を先に決めても問題ありません。ぎりぎりの集団があるときは、その内側と外側を別々に解きます。問題を小さな独立した部分に分けるという、帰納法の典型的な使い方です。</p>

            <p className="leading-relaxed">ただし、条件の確認にすべての部分集合を調べると、手間は人数の指数になります。実際に割り当てを求めるときは、次の節の増加路の方法を使います。</p>

            <p className="leading-relaxed">次の節では、最大マッチングを見つける方法の基礎になる定理を学びます。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二部グラフが <InlineMath math="X" /> を覆うマッチングを持つのは、ホール条件をみたすときに限る</li>
                    <li>条件は、どの部分集合も自分以上の大きさの近傍を持つことである</li>
                    <li>正則な二部グラフは完全マッチングを持つ</li>
                </ul>
            </ContentBox>
        </section>
    );
}
