import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421dd } from '../figures/Figures';

export default function GentzenConsistency() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第二不完全性定理により、PA の無矛盾性は PA の中では証明できません。しかし、PA にない原理を1つだけ加えれば証明できます。ゲンツェンは、その原理が <InlineMath math="\varepsilon_0" /> までの超限帰納法であることを1936年に示しました。</p>

            <p className="leading-relaxed">この節では、証明の流れを述べ、PA の限界が <InlineMath math="\varepsilon_0" /> であることを確かめます。そのあと、同じ順序数を使って、PA では証明できない自然な命題を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ゲンツェンの定理</h2>

            <p className="leading-relaxed">シーケント計算で PA を書き直し、証明の変形を順序数で管理します。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (順序数の割り当て)">
                <p>帰納法を推論規則とする PA のシーケント計算の証明 <InlineMath math="P" /> に、各推論の前提に割り当てた順序数の和とべきを使って、<InlineMath math="\varepsilon_0" /> より小さい順序数 <InlineMath math="o(P)" /> を定める。これを <InlineMath math="P" /> の<b>順序数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (始シーケントの順序数)">
                <p>始シーケントには順序数 <InlineMath math="1" /> を割り当てる。前提が1つの論理の規則では順序数を少し増やし、カットと帰納法では、式の次数に応じて <InlineMath math="\omega" /> のべきを積み重ねる。</p>
            </ContentBox>

            <p className="leading-relaxed">順序数を割り当てる方法を使うと、次の主張が得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ゲンツェンの無矛盾性証明)">
                <p>原始再帰算術に <InlineMath math="\varepsilon_0" /> までの超限帰納法を加えた体系は、PA の無矛盾性を証明する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>PA の証明が空のシーケント <InlineMath math="\Rightarrow" />（矛盾）を導くとする。そのような証明は、次の手順で別の同じ結論の証明に変形できる。証明の末尾付近にある帰納法の推論は、項の値が具体的な数なので、その回数だけのカットの列に置き換える。次に、末尾付近の適切なカットを、次数の小さいカットに分解する。この<b>還元</b>は原始再帰的で、順序数は必ず小さくなることが確かめられる。よって矛盾の証明があれば、順序数の下降する無限列が作れるが、<InlineMath math="\varepsilon_0" /> までの超限帰納法はこれを禁じる。詳細は長い組合せの検証になるので省く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">還元の中で帰納法がどう処理されるかを見ます。</p>

            <ContentBox type="example" title="Example 6.4-2 (帰納法の展開)">
                <p><InlineMath math="n = 2" /> についての帰納法の推論は、<InlineMath math="\varphi(0)" />、<InlineMath math="\varphi(0) \to \varphi(1)" />、<InlineMath math="\varphi(1) \to \varphi(2)" /> をつなぐ2回のカットに置き換えられる。回数が具体的な数に定まることが、この展開を可能にする。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理と第二不完全性定理を合わせると、順序数の限界が出ます。</p>

            <ContentBox type="corollary" title="Corollary 6.4-1 (PAの証明論的順序数)">
                <p>PA の証明論的順序数は <InlineMath math="\varepsilon_0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前節の定理により、PA は <InlineMath math="\varepsilon_0" /> より小さいどの <InlineMath math="\omega_n" /> までの帰納法も証明する。もし PA がこの表記の順序で <InlineMath math="\varepsilon_0" /> までの帰納法を証明すれば、上の定理の議論は PA の中で実行でき、PA は自分の無矛盾性を証明することになる。第二不完全性定理に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果が無矛盾性について何を述べるかを考えます。</p>

            <ContentBox type="example" title="Example 6.4-3 (無矛盾性の信頼の根拠)">
                <p>ゲンツェンの証明が使う <InlineMath math="\varepsilon_0" /> までの帰納法は、有限の木の上の帰納法である。木の下降列が無限に続けられないという直感は、PA の帰納法の公理図式より明らかだと考えられることがある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グッドスタインの定理</h2>

            <p className="leading-relaxed">超限帰納法が必要になる命題は、整数の簡単な操作でも現れます。</p>

            <ContentBox type="definition" title="Definition 6.4-2 (グッドスタイン列)">
                <p>数 <InlineMath math="n" /> を底 <InlineMath math="b" /> の<b>遺伝的表示</b>（指数も繰り返し底 <InlineMath math="b" /> で表す表示）で書き、底をすべて <InlineMath math="b+1" /> に書き換えてから <InlineMath math="1" /> 引く操作を考える。<InlineMath math="G_2 = n" /> から、底 <InlineMath math="2, 3, 4, \dots" /> の順に繰り返して得られる列 <InlineMath math="(G_b)" /> を <InlineMath math="n" /> の<b>グッドスタイン列</b>（Goodstein sequence）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-4 (3の場合)">
                <p><InlineMath math="G_2 = 3 = 2^1 + 1" /> である。底を <InlineMath math="3" /> にして <InlineMath math="1" /> 引くと <InlineMath math="G_3 = 3^1 = 3" />、次に <InlineMath math="4^1 - 1 = 3" />、続けて <InlineMath math="2, 1, 0" /> となり、6項目で終わる。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、順序数の整列性だけで示せます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (グッドスタインの定理)">
                <p>任意の <InlineMath math="n" /> のグッドスタイン列は、有限の段階で <InlineMath math="0" /> になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>遺伝的表示の底をすべて <InlineMath math="\omega" /> に置き換えると、<InlineMath math="\varepsilon_0" /> より小さい順序数が得られる。これを <InlineMath math="\gamma_b" /> とする。底を <InlineMath math="b" /> から <InlineMath math="b+1" /> に変えても、この順序数は同じである。<InlineMath math="1" /> を引くと値が下がるので、順序数は真に小さくなる（下の位の桁は、<InlineMath math="\omega" /> の表示でも大小を保つ）。<InlineMath math="0" /> にならない限り <InlineMath math="\gamma_b \gt \gamma_{b+1}" /> が続くが、順序数の整列性により、無限に下降する列はない。よって有限回で <InlineMath math="0" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">列がどれほど長くなるかを、もう少し大きい出発点で見ます。</p>

            <ContentBox type="example" title="Example 6.4-5 (4の場合の大きさ)">
                <p><InlineMath math="n = 4 = 2^2" /> の列は、底 <InlineMath math="2" /> の次が <InlineMath math="G_3 = 3^3 - 1 = 26" /> で、値は長く増え続ける。<InlineMath math="0" /> になるまでの項の数は、<InlineMath math="10" /> の1億乗を超える天文学的な大きさである。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>グッドスタイン列の値は増えるが、対応する順序数は単調に減る</>}>
                <Fig421dd />
            </Figure>

            <p className="leading-relaxed">グッドスタインの定理は ZFC の中で簡単に証明できます。しかし、PA では証明できないことが知られています。</p>

            <ContentBox type="remark" title="カービー＝パリスの定理">
                <p>1982年、カービーとパリスは、グッドスタインの定理が PA で独立であることを示しました。ゲーデル文のように自己言及で作った文ではなく、数の操作についての自然な命題が、算術の限界の向こうにあることを示した例です。</p>
            </ContentBox>

            <p className="leading-relaxed">無矛盾性証明と独立命題を通して、順序数の役割をまとめます。</p>

            <p className="leading-relaxed">理論の無矛盾性、独立命題、順序数という3つの話題が、1つの順序数でつながりました。理論の強さを測ることは、何を仮定すれば何が示せるかを調べることでもあります。</p>

            <p className="leading-relaxed">なお、順序数の割り当ての具体的な形を知らなくても、還元のたびに値が下がるという点を押さえれば、議論の骨格は理解できます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ゲンツェンは、<InlineMath math="\varepsilon_0" /> までの超限帰納法により PA の無矛盾性を示した。</li>
                    <li>したがって PA の証明論的順序数は <InlineMath math="\varepsilon_0" /> である。</li>
                    <li>グッドスタインの定理は、順序数の整列性で示せるが、PA では証明できない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
