import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421o } from '../figures/Figures';

export default function ConsistencyStrengths() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">不完全性定理には、理論についての仮定がいくつか登場しました。無矛盾性、<InlineMath math="\Sigma_1" /> 健全性、そして <InlineMath math="\omega" /> 無矛盾性です。どれも「理論がおかしなことを証明しない」という条件ですが、強さが違います。この節では、その違いをはっきりさせます。</p>

            <p className="leading-relaxed">違いを示す例は、第二不完全性定理から作れます。無矛盾な理論に「私は矛盾している」という公理を加えても、矛盾は生じないのです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3つの条件の強さ</h2>

            <p className="leading-relaxed"><InlineMath math="\omega" /> 無矛盾性は、すべての数についての否定が証明できるのに存在文も証明する、ということがない性質でした。</p>

            <ContentBox type="definition" title="Definition 3.7-1 (オメガ無矛盾性)">
                <p><InlineMath math="\mathrm{Q}" /> を含む理論 <InlineMath math="T" /> が <b><InlineMath math="\omega" /> 無矛盾</b>（<InlineMath math="\omega" />-consistent）であるとは、どの論理式 <InlineMath math="\varphi(x)" /> についても、「すべての <InlineMath math="n" /> で <InlineMath math="T \vdash \neg \varphi(\overline{n})" />」かつ「<InlineMath math="T \vdash \exists x \, \varphi(x)" />」となることがないことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.7-1 (無矛盾性との関係)">
                <p><InlineMath math="\omega" /> 無矛盾な理論は無矛盾である。矛盾する理論はすべての式を証明するので、どの <InlineMath math="\varphi" /> についても2つの条件が同時に成り立つからである。</p>
            </ContentBox>

            <p className="leading-relaxed">3つの条件の強さの順を、次の命題で確かめます。</p>

            <ContentBox type="proposition" title="Proposition 3.7-1 (条件の含意)">
                <p><InlineMath math="\mathrm{Q}" /> を含む理論について、<InlineMath math="\omega" /> 無矛盾ならば <InlineMath math="\Sigma_1" /> 健全であり、<InlineMath math="\Sigma_1" /> 健全ならば無矛盾である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> が偽な <InlineMath math="\Sigma_1" /> 文 <InlineMath math="\exists z \, \theta(z)" /> を証明するとする。偽なので、すべての <InlineMath math="n" /> で <InlineMath math="\theta(\overline{n})" /> は偽であり、<InlineMath math="\Delta_0" /> 文は <InlineMath math="\mathrm{Q}" /> で決定されるから <InlineMath math="T \vdash \neg \theta(\overline{n})" /> である。これは <InlineMath math="\omega" /> 無矛盾性に反する。後半は、<InlineMath math="\Sigma_1" /> 健全なら偽な文 <InlineMath math="0 = S0" /> が証明できないことによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆向きが成り立たないことは、具体的な理論で示せます。</p>

            <ContentBox type="example" title="Example 3.7-2 (逆が成り立たない例)">
                <p><InlineMath math="T" /> を無矛盾で PA を含む再帰的に公理化された理論とし、<InlineMath math="T' = T + \neg \mathrm{Con}(T)" /> とする。第二不完全性定理により <InlineMath math="T'" /> は無矛盾である。ところが <InlineMath math="\neg \mathrm{Con}(T)" /> は、<InlineMath math="\mathbb{N}" /> では偽な <InlineMath math="\Sigma_1" /> 文なので、<InlineMath math="T'" /> は <InlineMath math="\Sigma_1" /> 健全でない。</p>
            </ContentBox>

            <p className="leading-relaxed">この <InlineMath math="T'" /> は、「<InlineMath math="T" /> には矛盾の証明がある」と主張しながら、どの具体的な数もその証明ではないことを証明します。</p>

            <ContentBox type="proposition" title="Proposition 3.7-2 (矛盾の証人がないこと)">
                <p>上の <InlineMath math="T'" /> では、すべての <InlineMath math="n" /> について次が成り立つ。</p>
                <BlockMath math="T' \vdash \neg \pi(\overline{n}, \ulcorner \bot \urcorner)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> は無矛盾なので、<InlineMath math="n" /> は <InlineMath math="\bot" /> の証明の番号でない。<InlineMath math="\mathrm{Prf}_T" /> は表現されているから、<InlineMath math="\mathrm{Q} \vdash \neg \pi(\overline{n}, \ulcorner \bot \urcorner)" /> であり、<InlineMath math="T'" /> でも証明できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この理論のモデルの中では、何が矛盾の証人になっているのでしょうか。</p>

            <ContentBox type="example" title="Example 3.7-3 (超準な証人)">
                <p><InlineMath math="T'" /> は無矛盾なのでモデルをもつ。そのモデルには <InlineMath math="\pi(p, \ulcorner \bot \urcorner)" /> をみたす元 <InlineMath math="p" /> があるが、どの数項の値とも異なる。超準な元が「矛盾の証明」の役をしている。</p>
            </ContentBox>

            <Figure label="Figure 3.7-1" caption={<>3つの条件の包含関係。内側ほど強い条件で、<InlineMath math="T'" /> は無矛盾だが <InlineMath math="\Sigma_1" /> 健全でない</>}>
                <Fig421o />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロッサーの改良の意味</h2>

            <p className="leading-relaxed">不完全性定理の結論を、無矛盾性だけで得る方法がロッサーの工夫でした。</p>

            <ContentBox type="corollary" title="Corollary 3.7-1 (無矛盾性だけによる不完全性)">
                <p><InlineMath math="\mathrm{Q}" /> を含む再帰的に公理化された無矛盾な理論は不完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前々節の定理により、この理論は決定可能でない。一方、完全で再帰的に公理化された理論は決定可能である。よって完全でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ロッサー文との違いを比べて、2種類の証明の性格を確認します。</p>

            <ContentBox type="example" title="Example 3.7-4 (ロッサー文との対比)">
                <p>ロッサー文は、決定できない具体的な文を与える（3-15 数理論理学I の Theorem 6.3-2）。上の系の証明は、文を指定しない代わりに、決定可能でないという一つの性質から結論を引き出す。</p>
            </ContentBox>

            <p className="leading-relaxed">健全性の条件は、さらに強くしていくことができます。</p>

            <ContentBox type="remark" title="信頼の階層">
                <p><InlineMath math="\Sigma_1" /> 健全性、<InlineMath math="\Sigma_2" /> 健全性と、健全性の条件はいくらでも強くできます。どの段の健全性も、同じ理論の中では証明できません。理論を「信頼する」ことの意味を順に強めていくと、順序数で番号づけた理論の列が現れます。これは第6章の順序数解析につながります。</p>
            </ContentBox>

            <p className="leading-relaxed">この章の不完全性の結果を、仮定の強さの順に振り返ります。</p>

            <p className="leading-relaxed">条件の違いを区別せずに定理を引用すると、誤った結論を導くことがあります。どの仮定のもとでの主張かを、いつも確かめるようにしてください。</p>

            <p className="leading-relaxed">理論の信頼性には段階があり、どの段を仮定するかで証明できる不完全性の形も変わります。最も弱い無矛盾性だけでも、完全にはできません。次の章では、構造の側から理論を調べます。</p>

            <ContentBox type="note" title="§3.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\omega" /> 無矛盾性、<InlineMath math="\Sigma_1" /> 健全性、無矛盾性の順に条件は弱くなる。</li>
                    <li><InlineMath math="T + \neg \mathrm{Con}(T)" /> は無矛盾だが <InlineMath math="\Sigma_1" /> 健全でない。</li>
                    <li>無矛盾性だけで、再帰的に公理化された <InlineMath math="\mathrm{Q}" /> の拡大は不完全である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
