import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1q } from '../figures/Figures';

export default function PruferCode() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">頂点に <InlineMath math="1" /> から <InlineMath math="n" /> の番号が付いた木は、全部で何個あるでしょうか。小さい場合に数えると、<InlineMath math="n = 3" /> で <InlineMath math="3" /> 個、<InlineMath math="n = 4" /> で <InlineMath math="16" /> 個、<InlineMath math="n = 5" /> で <InlineMath math="125" /> 個となります。</p>

            <p className="leading-relaxed">これらは <InlineMath math="n^{n-2}" /> という形をしています。<InlineMath math="n^{n-2}" /> は、<InlineMath math="n" /> 種類の数字を <InlineMath math="n - 2" /> 個並べる方法の数です。それなら、木と数字の列の間に一対一の対応があるのではないかと予想できます。</p>

            <p className="leading-relaxed">プリューファーが見つけた符号化は、まさにその対応を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">プリューファー符号</h2>

            <p className="leading-relaxed">番号の付いた木から葉を1枚ずつ取り除き、隣の番号を記録します。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (プリューファー符号)">
                <p>頂点が <InlineMath math="n \geq 2" /> 個で、番号の集合を頂点集合とする木 <InlineMath math="T" /> を考える。葉のうち番号が最小のものを除き、その葉に隣接する頂点の番号を記録する。頂点が <InlineMath math="2" /> 個になるまで繰り返して得られる長さ <InlineMath math="n - 2" /> の列を、<InlineMath math="T" /> の<b>プリューファー符号</b>（Prüfer code、Prüfer sequence）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (5頂点の木の符号)">
                <p>辺が <InlineMath math="12, 23, 34, 35" /> の木を考える。葉は <InlineMath math="1, 4, 5" /> である。最小の葉 <InlineMath math="1" /> を除いて隣の <InlineMath math="2" /> を記録する。次の葉は <InlineMath math="2, 4, 5" /> で、<InlineMath math="2" /> を除いて <InlineMath math="3" /> を記録する。次の葉は <InlineMath math="4, 5" /> で、<InlineMath math="4" /> を除いて <InlineMath math="3" /> を記録する。残りは <InlineMath math="3" /> と <InlineMath math="5" /> なので、符号は <InlineMath math="(2, 3, 3)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>番号付きの木。葉を <InlineMath math="1, 2, 4" /> の順に除き、符号 <InlineMath math="(2, 3, 3)" /> を得る</>}>
                <FigA1q />
            </Figure>

            <p className="leading-relaxed">符号からどうやって木を復元するかを考えます。手がかりは次の性質です。</p>

            <ContentBox type="lemma" title="Lemma 4.3-1 (出現回数と次数)">
                <p>頂点 <InlineMath math="v" /> は、プリューファー符号にちょうど <InlineMath math="\deg(v) - 1" /> 回現れる。特に、符号に現れない番号の全体が葉の全体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v" /> の隣の頂点が葉として除かれるたびに、<InlineMath math="v" /> が記録され、<InlineMath math="v" /> の次数が <InlineMath math="1" /> 減る。<InlineMath math="v" /> が除かれる場合、そのとき次数は <InlineMath math="1" /> なので、それまでに <InlineMath math="\deg(v) - 1" /> 回記録されている。除かれるときに記録されるのは隣の番号である。<InlineMath math="v" /> が最後の2頂点に残る場合も、残った次数は <InlineMath math="1" /> なので、記録は <InlineMath math="\deg(v) - 1" /> 回である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ケイリーの公式</h2>

            <p className="leading-relaxed">これで、対応が一対一であることを示す準備ができました。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ケイリーの公式)">
                <p>番号 <InlineMath math="1, \dots, n" />（<InlineMath math="n \geq 2" />）を頂点とする木の個数は、次の値である。</p>
                <BlockMath math="n^{n-2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> 個の番号の集合 <InlineMath math="L" /> を頂点とする木と、<InlineMath math="L" /> の元の長さ <InlineMath math="n - 2" /> の列の全体 <InlineMath math="L^{n-2}" /> の間で、プリューファー符号が全単射であることを <InlineMath math="n" /> の帰納法で示す。<InlineMath math="n = 2" /> では、木も列も1つだけである。</p>
                <p className="mt-2"><InlineMath math="n \geq 3" /> とし、列 <InlineMath math="(a_1, \dots, a_{n-2})" /> をとる。これを符号に持つ木 <InlineMath math="T" /> では、出現回数の補題より、列に現れない番号が葉の全体である。そのような番号は少なくとも2つある。最小のものを <InlineMath math="b" /> とすると、最初に除かれる葉は <InlineMath math="b" /> で、<InlineMath math="b" /> は <InlineMath math="a_1" /> と隣接する。<InlineMath math="T - b" /> は番号の集合 <InlineMath math="L - \{b\}" /> 上の木で、符号は <InlineMath math="(a_2, \dots, a_{n-2})" /> である。帰納法の仮定より、そのような木はちょうど1つある。それに <InlineMath math="b" /> と辺 <InlineMath math="b a_1" /> を加えた木が、与えられた列を符号に持つただ1つの木である。</p>
                <p className="mt-2">よって符号化は全単射で、木の個数は <InlineMath math="L^{n-2}" /> の元の個数 <InlineMath math="n^{n-2}" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">小さい <InlineMath math="n" /> で、公式の値を実際の木と突き合わせます。</p>

            <ContentBox type="example" title="Example 4.3-2 (3頂点と4頂点)">
                <p><InlineMath math="n = 3" /> では <InlineMath math="3^1 = 3" /> 個で、符号 <InlineMath math="(2)" /> の木は辺 <InlineMath math="12, 23" /> である。<InlineMath math="n = 4" /> では <InlineMath math="4^2 = 16" /> 個で、前に数えた <InlineMath math="K_4" /> の全域木の個数と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">番号付きの木は <InlineMath math="K_n" /> の全域木にほかならないので、この定理は完全グラフの全域木の個数を与えています。</p>

            <ContentBox type="remark" title="同型な木を区別する数え方">
                <p>ここで数えたのは、頂点の番号を区別した木です。同型なものを同じとみなすと、4頂点の木は2種類だけになります。同型を除いた木の個数には、このような簡単な公式は知られていません。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の構造を振り返ります。数えたいものは木ですが、木を直接数えるのは難しいので、数えやすい列との間に全単射を作りました。これは数え上げの基本的な戦略で、全単射による証明と呼ばれます。</p>

            <p className="leading-relaxed">復元の手順も具体的です。列に現れない最小の番号を葉とし、列の先頭の番号と結びます。その番号を集合から除き、列の先頭を消して、同じ操作を繰り返します。最後に残った2つの番号を結べば木が完成します。</p>

            <p className="leading-relaxed">符号を見れば、木の形の情報も読み取れます。たとえば、すべて同じ番号が並ぶ列は、その番号を中心とする星に対応します。すべて異なる番号が並ぶ列は、道の形の木に対応します。</p>

            <p className="leading-relaxed">次の節では、辺に費用があるときに、最も安い全域木を求めます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>葉を番号の小さい順に除き、隣の番号を記録した列がプリューファー符号である</li>
                    <li>番号 <InlineMath math="v" /> は符号に <InlineMath math="\deg(v) - 1" /> 回現れる</li>
                    <li>符号化は全単射なので、番号付きの木は <InlineMath math="n^{n-2}" /> 個ある</li>
                </ul>
            </ContentBox>
        </section>
    );
}
