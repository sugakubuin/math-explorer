import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421l } from '../figures/Figures';

export default function FirstIncompleteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">準備がそろったので、第一不完全性定理を述べて証明します。公理を機械的に列挙できて、基本的な算術を含む理論は、どれほど公理を付け足しても、証明も反証もできない文を残します。</p>

            <p className="leading-relaxed">基礎の段階では、この定理を <InlineMath math="\omega" /> 無矛盾性の仮定のもとで示しました。ここでは、仮定を必要最小限まで弱め、ゲーデル文が標準の自然数で真であること、さらに計算の理論から見た別の証明を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第一不完全性定理</h2>

            <p className="leading-relaxed">否定のほうを排除するために必要な性質を、定義として切り出します。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (シグマ1健全性)">
                <p><InlineMath math="\mathrm{Q}" /> を含む理論 <InlineMath math="T" /> は、<InlineMath math="T" /> が証明する <InlineMath math="\Sigma_1" /> 文がすべて <InlineMath math="\mathbb{N}" /> で真であるとき、<b><InlineMath math="\Sigma_1" /> 健全</b>（<InlineMath math="\Sigma_1" />-sound、<b>1無矛盾</b> 1-consistent）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (健全な理論と健全でない理論)">
                <p><InlineMath math="\mathbb{N}" /> は PA のモデルなので、PA が証明する文はすべて真であり、PA は <InlineMath math="\Sigma_1" /> 健全である。一方、矛盾する理論はすべての文を証明するので、<InlineMath math="0 = S0" /> のような偽な文も証明し、健全でない。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\Sigma_1" /> 完全性と組み合わせると、健全な理論では、<InlineMath math="\Sigma_1" /> 文が証明できることと真であることが一致します。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (第一不完全性定理)">
                <p><InlineMath math="T" /> を <InlineMath math="\mathrm{Q}" /> を含む再帰的に公理化された理論とし、<InlineMath math="G" /> をゲーデル文とする。</p>
                <p className="mt-2">(1) <InlineMath math="T" /> が無矛盾ならば、<InlineMath math="T \vdash G" /> ではない。このとき <InlineMath math="G" /> は <InlineMath math="\mathbb{N}" /> で真である。</p>
                <p className="mt-2">(2) <InlineMath math="T" /> が <InlineMath math="\Sigma_1" /> 健全ならば、<InlineMath math="T \vdash \neg G" /> でもない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="T \vdash G" /> とし、証明の番号を <InlineMath math="p_0" /> とする。<InlineMath math="\mathrm{Prf}_T(p_0, \# G)" /> が成り立つので、表現により <InlineMath math="\mathrm{Q} \vdash \pi(\overline{p_0}, \ulcorner G \urcorner)" /> である。よって <InlineMath math="T \vdash \mathrm{Pr}_T(\ulcorner G \urcorner)" />、<InlineMath math="G" /> の定義から <InlineMath math="T \vdash \neg G" /> となり、<InlineMath math="T" /> は矛盾する。無矛盾なら <InlineMath math="G" /> の証明はないので、<InlineMath math="\mathrm{Pr}_T(\ulcorner G \urcorner)" /> は偽である。<InlineMath math="\mathbb{N}" /> は <InlineMath math="\mathrm{Q}" /> のモデルなので、<InlineMath math="G" /> の同値式から <InlineMath math="G" /> は真である。</p>
                <p className="mt-2">(2) <InlineMath math="\Sigma_1" /> 健全な理論は無矛盾である。<InlineMath math="T \vdash \neg G" /> とすると <InlineMath math="T \vdash \mathrm{Pr}_T(\ulcorner G \urcorner)" /> であり、これは <InlineMath math="\Sigma_1" /> 文だから真になる。すると <InlineMath math="G" /> の証明が存在し、(1) に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不完全性が公理の追加では解消しないことを確かめます。</p>

            <ContentBox type="example" title="Example 3.4-2 (公理を付け足す)">
                <p><InlineMath math="T" /> が健全なら、<InlineMath math="G" /> は真なので <InlineMath math="T + G" /> も健全な理論になる。<InlineMath math="T + G" /> の公理も機械的に列挙できるので、新しいゲーデル文 <InlineMath math="G_1" /> があって <InlineMath math="T + G" /> では決定できない。何回繰り返しても、また有限回をまとめても同じである。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>無矛盾な理論の定理と反証できる文の外側に、決定できない文が残る</>}>
                <Fig421l />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算の理論からの証明</h2>

            <p className="leading-relaxed">同じ結論は、停止問題からも得られます。この証明では、具体的な文を作らない代わりに、不完全性の原因が計算にあることが分かります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (完全性と決定可能性)">
                <p>再帰的に公理化された理論 <InlineMath math="T" /> が完全ならば、<InlineMath math="T" /> の定理の番号の集合は決定可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>矛盾する場合はすべての文が定理なので明らかである。無矛盾な場合、定理の集合は再帰的可算である。完全性により、文 <InlineMath math="\sigma" /> が定理でないことは <InlineMath math="\neg \sigma" /> が定理であることと同値なので、定理でない文の集合も再帰的可算である。ポストの定理により決定可能である。自由変数をもつ式は全称閉包に置き換えればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題を停止問題に当てはめると、次の形の不完全性が得られます。</p>

            <ContentBox type="example" title="Example 3.4-3 (停止問題を使った不完全性)">
                <p>健全で完全な <InlineMath math="T" /> があるとする。<InlineMath math="x \in K" /> は <InlineMath math="\Sigma_1" /> 式 <InlineMath math="\kappa(x)" /> で定義でき、<InlineMath math="T" /> は真な文だけをすべて証明するので、<InlineMath math="T \vdash \kappa(\overline{n})" /> と <InlineMath math="n \in K" /> が一致する。上の命題により <InlineMath math="K" /> が決定可能になり、矛盾する。よって、<InlineMath math="\mathrm{Q}" /> を含み再帰的に公理化された健全な理論は不完全である。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの証明は対照的です。前者は決定できない文を具体的に与え、後者は存在だけを示します。一方、後者の仮定には構文の細部がほとんど現れず、不完全性が計算の一般的な性質であることがはっきりします。</p>

            <ContentBox type="remark" title="ロッサーの工夫との関係">
                <p><InlineMath math="\Sigma_1" /> 健全性は、無矛盾性より強い仮定です。証明できない文の否定も、無矛盾性だけから証明できないようにするには、「私の証明があれば、それより短い否定の証明がある」と述べる文を使います。これがゲーデル＝ロッサーの定理です。</p>
            </ContentBox>

            <p className="leading-relaxed">2通りの証明で、同じ結論に到達しました。要点をまとめます。</p>

            <p className="leading-relaxed">仮定の違いは、節の後半の系統の違いにも現れます。</p>

            <p className="leading-relaxed">ゲーデル文が真であるのに証明できない、という結論は、理論の外に立つから言えることです。理論の内側では、ゲーデル文の真偽は決まりません。この区別を意識しておくと、次の節と第6章の議論が読みやすくなります。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無矛盾な理論はゲーデル文を証明せず、そのゲーデル文は真である。</li>
                    <li><InlineMath math="\Sigma_1" /> 健全ならば、ゲーデル文の否定も証明できない。</li>
                    <li>完全で再帰的に公理化された理論は決定可能であり、これは停止問題を通じて不完全性を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
