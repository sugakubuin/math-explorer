import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function CYKParsing() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 3 章で、文脈自由文法と、語がその文法で生成されるかという所属問題を調べました。Theorem 4.4-1 の証明は、有限個の導出を、すべて調べるものでしたが、これは語が長くなると、爆発的に時間がかかります。実際のソフトウェアで文法を使うには、もっと効率のよい方法が必要です。この章では、理論を、アルゴリズムと実装に結びつけます。</p>

            <p className="leading-relaxed">この節では、チョムスキー標準形の文法に対する、CYK 法（コッキー・ヤンガー・カサミ法）を学びます。語の部分語ごとに、それを生成できる非終端記号の集合を、短い部分語から順に、表に書き込んでいく方法で、表を埋めるだけで、所属問題が決まります。計算の手間が語の長さの 3 乗に比例することを示し、表から構文木も復元できることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">CYK 表</h2>

            <p className="leading-relaxed">チョムスキー標準形では、規則 <InlineMath math="A \to BC" /> を最初に使うと、語が 2 つの部分に分かれて、それぞれが <InlineMath math="B" /> と <InlineMath math="C" /> から導出されます。この分割の仕方を、すべて試せばよいのですが、同じ部分語を何度も調べないように、結果を表に保存します。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (CYK 表)">
                <p>チョムスキー標準形の文法 <InlineMath math="G = (V, \Sigma, P, S)" /> と、語 <InlineMath math="w = a_1a_2 \cdots a_n" />（<InlineMath math="n \ge 1" />）に対し、<InlineMath math="1 \le i \le j \le n" /> について、部分語 <InlineMath math="a_i \cdots a_j" /> を導出できる非終端記号の集合を</p>
                <BlockMath math="T[i, j] = \{A \in V \mid A \Rightarrow^* a_i a_{i+1} \cdots a_j\}" />
                <p>と定める。これらを並べた表を、<b>CYK 表（CYK table）</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">表の各項目は、短い部分語の項目から、次の漸化式で求まります。<InlineMath math="T[i, j]" /> を求めるには、部分語を、2 つの部分 <InlineMath math="a_i \cdots a_k" /> と <InlineMath math="a_{k+1} \cdots a_j" /> に分ける、すべての分け方を調べます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (CYK 法)">
                <p>チョムスキー標準形の文法 <InlineMath math="G" /> と語 <InlineMath math="w = a_1 \cdots a_n" />（<InlineMath math="n \ge 1" />）に対し、次が成り立つ。</p>
                <BlockMath math="T[i, i] = \{A \mid A \to a_i \in P\}" />
                <BlockMath math="\begin{aligned} T[i, j] = \{A \mid\ &A \to BC \in P,\ i \le k < j, \\ &B \in T[i, k],\ C \in T[k+1, j]\} \end{aligned}" />
                <p>ただし <InlineMath math="i < j" /> であり、2 つ目の式の集合は、条件をみたす <InlineMath math="k" /> が存在する <InlineMath math="A" /> の全体である。さらに <InlineMath math="w \in L(G)" /> と <InlineMath math="S \in T[1, n]" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分語の長さ <InlineMath math="j - i" /> に関する帰納法で、漸化式を示す。<InlineMath math="i = j" /> のとき、<InlineMath math="A \Rightarrow^* a_i" /> は、チョムスキー標準形では、規則 <InlineMath math="A \to a_i" /> を直接使うことと同値である（規則 <InlineMath math="A \to BC" /> を最初に使うと、2 つ以上の文字になる）。</p>
                <p className="mt-2"><InlineMath math="i < j" /> のとき、<InlineMath math="A \Rightarrow^* a_i \cdots a_j" /> の導出の最初のステップは、長さが 2 以上なので、規則 <InlineMath math="A \to BC" /> である。このとき <InlineMath math="B \Rightarrow^* a_i \cdots a_k" /> かつ <InlineMath math="C \Rightarrow^* a_{k+1} \cdots a_j" /> となる <InlineMath math="k" /> が（<InlineMath math="B" /> と <InlineMath math="C" /> の導出が空語を生まないので）、<InlineMath math="i \le k < j" /> の範囲に存在する。帰納法の仮定により、これは <InlineMath math="B \in T[i, k]" /> かつ <InlineMath math="C \in T[k+1, j]" /> と同値である。逆も同様である。最後の同値は、<InlineMath math="T[1, n]" /> の定義そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な文法と語で、表を実際に埋めてみます。</p>

            <ContentBox type="example" title="Example 5.1-1 (aabb の CYK 表)">
                <p>文法 <InlineMath math="S \to AB \mid AC,\ C \to SB,\ A \to a,\ B \to b" />（Example 3.2-1 の <InlineMath math="S_0" /> を除いたもの）で、語 <InlineMath math="w = aabb" /> を判定する。長さ 1 の項目は <InlineMath math="T[1,1] = T[2,2] = \{A\}" />、<InlineMath math="T[3,3] = T[4,4] = \{B\}" /> である。長さ 2 の項目は次のとおりである。</p>
                <BlockMath math="T[1,2] = \varnothing, \quad T[2,3] = \{S\}, \quad T[3,4] = \varnothing" />
                <p className="mt-2"><InlineMath math="T[1,2]" /> は、右辺が <InlineMath math="AA" /> の規則がないので空であり、<InlineMath math="T[2,3]" /> は、<InlineMath math="S \to AB" /> から <InlineMath math="\{S\}" /> である。長さ 3 の項目は、<InlineMath math="T[1,3] = \varnothing" />（分割 <InlineMath math="k = 1" /> は <InlineMath math="AS" />、<InlineMath math="k = 2" /> は <InlineMath math="T[1,2]" /> が空）、<InlineMath math="T[2,4] = \{C\}" />（<InlineMath math="k = 3" /> で <InlineMath math="T[2,3]" /> の <InlineMath math="S" /> と <InlineMath math="T[4,4]" /> の <InlineMath math="B" /> から <InlineMath math="C \to SB" />）である。長さ 4 では、<InlineMath math="k = 1" /> で <InlineMath math="A \in T[1,1]" /> と <InlineMath math="C \in T[2,4]" /> から <InlineMath math="S \to AC" /> が使えるので、<InlineMath math="T[1,4] = \{S\}" /> である。<InlineMath math="S \in T[1,4]" /> なので、<InlineMath math="aabb \in L(G)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>Example 5.1-1 の CYK 表。行は部分語の長さ、列は開始位置を表し、各マスに、その部分語を生成できる非終端記号の集合が入る。左上の頂点のマス（<InlineMath math="T[1,4]" />）に <InlineMath math="S" /> が入るので、<InlineMath math="aabb" /> は受理される。</>}>
                <Fig5_1_1 />
            </Figure>

            <ContentBox type="example" title="Example 5.1-2 (aab が拒否される様子)">
                <p>同じ文法で、語 <InlineMath math="w = aab" /> を判定する。<InlineMath math="T[1,1] = T[2,2] = \{A\}" />、<InlineMath math="T[3,3] = \{B\}" /> であり、<InlineMath math="T[1,2] = \varnothing" />、<InlineMath math="T[2,3] = \{S\}" /> である。<InlineMath math="T[1,3]" /> は、<InlineMath math="k = 1" /> では <InlineMath math="A" /> と <InlineMath math="S" /> を並べた右辺の規則がなく、<InlineMath math="k = 2" /> では <InlineMath math="T[1,2]" /> が空なので、<InlineMath math="T[1,3] = \varnothing" /> である。<InlineMath math="S \notin T[1,3]" /> なので、<InlineMath math="aab \notin L(G)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算量と構文木の復元</h2>

            <p className="leading-relaxed">表を埋める手間を数えます。語の長さ <InlineMath math="n" /> と文法の大きさ（規則の個数）<InlineMath math="|P|" /> だけで、手間が決まります。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (CYK 法の計算量)">
                <p>CYK 法で表 <InlineMath math="T" /> を埋める計算量は、<InlineMath math="O(n^3|P|)" /> である。必要な記憶量は、<InlineMath math="O(n^2|V|)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>表の項目は <InlineMath math="n(n+1)/2" /> 個である。長さ 1 の項目は、各規則を 1 回見れば求まるので、手間は <InlineMath math="O(n|P|)" /> である。<InlineMath math="i < j" /> の項目は、分割の位置 <InlineMath math="k" /> が高々 <InlineMath math="n - 1" /> 通りあり、各 <InlineMath math="k" /> と各規則 <InlineMath math="A \to BC" /> について、<InlineMath math="B \in T[i, k]" /> と <InlineMath math="C \in T[k+1, j]" /> を調べるので、1 項目あたり <InlineMath math="O(n|P|)" /> である。したがって合計は <InlineMath math="O(n^2 \cdot n|P|) = O(n^3|P|)" /> である。各項目は <InlineMath math="V" /> の部分集合なので、記憶量は <InlineMath math="O(n^2|V|)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">所属だけでなく、語の構造（構文木）が欲しいことも多いです。表を作るときに、各項目に、「どの規則で、どこで分割したか」を記録しておくと、あとで木を復元できます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (構文木の復元)">
                <p>表の各項目 <InlineMath math="A \in T[i, j]" />（<InlineMath math="i < j" />）に、条件をみたす 1 組 <InlineMath math="(A \to BC,\ k)" /> を記録しておく。<InlineMath math="S \in T[1, n]" /> ならば、記録をたどって、<InlineMath math="w" /> の構文木を、<InlineMath math="O(n)" /> の手間で復元できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>根 <InlineMath math="S" /> を <InlineMath math="T[1, n]" /> に対応させる。項目 <InlineMath math="A \in T[i, j]" /> に対応する頂点について、<InlineMath math="i < j" /> なら、記録 <InlineMath math="(A \to BC, k)" /> を読んで、子として、<InlineMath math="B \in T[i, k]" /> と <InlineMath math="C \in T[k+1, j]" /> に対応する頂点を作る。<InlineMath math="i = j" /> なら、規則 <InlineMath math="A \to a_i" /> を使う葉である。記録の条件により、各頂点の子は、実際に生成できるので、この木は構文木であり、収穫は <InlineMath math="w" /> である。頂点の個数は、Proposition 3.2-1 により、非終端記号の頂点が <InlineMath math="2n - 1" /> 個、終端記号の頂点が <InlineMath math="n" /> 個で、各頂点の処理は定数時間なので、全体で <InlineMath math="O(n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">CYK 法の位置づけについて、補足します。</p>

            <ContentBox type="remark" title="CYK 法の長所と限界">
                <p>CYK 法は、どんな文脈自由文法にも使えますが、その前に、チョムスキー標準形への変換が必要で、変換後の文法の大きさは、元の文法の 2 乗程度に増えることがあります。計算量の <InlineMath math="n^3" /> は、語が長くなると重くなります。実際のプログラミング言語の構文解析では、より制限した文法に対して、<InlineMath math="O(n)" /> の手間で解析できる、LL 法や LR 法を使います。これらは、次の §5.2 で扱います。曖昧でない文法に限れば <InlineMath math="O(n^2)" /> で動く Earley 法など、制限を緩めたアルゴリズムも、知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、文法に制限を加えて、先読みで、構文木を決定的に作る方法を調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>CYK 法は、チョムスキー標準形の文法に対し、部分語 <InlineMath math="a_i \cdots a_j" /> を生成できる非終端記号の集合 <InlineMath math="T[i, j]" /> を、短い部分語から順に求める。<InlineMath math="S \in T[1, n]" /> が所属の条件である（Theorem 5.1-1）。</li>
                    <li>計算量は <InlineMath math="O(n^3|P|)" /> である（Proposition 5.1-1）。分割の記録から、構文木も復元できる（Proposition 5.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
