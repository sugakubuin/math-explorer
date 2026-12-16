import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SecondIncompletenessTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">第一不完全性定理の証明の前半「<InlineMath math="T" /> が無矛盾ならば <InlineMath math="G" /> は証明できない」は、数についての有限的な議論です。この議論を <InlineMath math="T" /> の中で実行できると、<InlineMath math="T" /> は自分の無矛盾性を証明できないことがわかります。これが第二不完全性定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">証明可能性述語</h2>
            <p className="leading-relaxed">以下、<InlineMath math="T" /> は PA を含む再帰的に公理化された理論とし、<InlineMath math="\pi(p, y)" /> は証明の関係を自然な形で表現する論理式とします。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (証明可能性述語と無矛盾性を表す文)">
                <p><InlineMath math="\mathrm{Pr}(y) := \exists p\, \pi(p, y)" /> を <InlineMath math="T" /> の<b>証明可能性述語（provability predicate）</b>という。文 <InlineMath math="\sigma" /> に対し <InlineMath math="\mathrm{Pr}(\ulcorner \sigma \urcorner)" /> を <InlineMath math="\Box\sigma" /> と書く。矛盾した文 <InlineMath math="0 = S(0)" /> を <InlineMath math="\bot" /> と書き、次の文を <InlineMath math="T" /> の<b>無矛盾性を表す文</b>という。</p>
                <BlockMath math="\mathrm{Con}(T) := \neg\Box\bot" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (Con の内容)">
                <p><InlineMath math="\mathrm{Con}(\mathrm{PA})" /> は「どの自然数も、<InlineMath math="0 = S(0)" /> の PA における証明の番号ではない」と述べる算術の文である。PA は無矛盾なので、この文は標準モデルで真である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\Box" /> は、次の3つの性質をもちます。(D1) は「証明できる文は、証明できることも証明できる」という性質です。(D2) は、体系の中で「<InlineMath math="\sigma \to \tau" /> と <InlineMath math="\sigma" /> から <InlineMath math="\tau" /> を導く」推論が使えることを表し、(D3) は (D1) を体系の中で述べたものです。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ヒルベルト＝ベルナイスの可導性条件)">
                <p>任意の文 <InlineMath math="\sigma, \tau" /> について、次が成り立つ。</p>
                <p>(D1) <InlineMath math="T \vdash \sigma" /> ならば <InlineMath math="T \vdash \Box\sigma" /></p>
                <p>(D2) <InlineMath math="T \vdash \Box(\sigma \to \tau) \to (\Box\sigma \to \Box\tau)" /></p>
                <p>(D3) <InlineMath math="T \vdash \Box\sigma \to \Box\Box\sigma" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(D1) は、<InlineMath math="\sigma" /> の証明の番号を <InlineMath math="p_0" /> とすると、表現の条件から <InlineMath math="T \vdash \pi(\overline{p_0}, \ulcorner \sigma \urcorner)" /> となることによる。</p>
                <p>(D2)、(D3) は概略を述べる。完全な証明は PA 内での構文の形式化を要するので省略する。(D2) は、「<InlineMath math="\sigma \to \tau" /> の証明と <InlineMath math="\sigma" /> の証明をつないで MP を適用すれば <InlineMath math="\tau" /> の証明になる」という事実を、PA の帰納法を使って PA の中で証明する。(D3) は (D1) の議論そのものを PA の中で実行する。一般には、存在量化子の中が有界量化だけで書ける形の文（<InlineMath math="\Sigma_1" /> 文）が真ならば PA で証明できる、という事実を形式化する。<InlineMath math="\Box\sigma" /> は <InlineMath math="\Sigma_1" /> 文にとれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二不完全性定理</h2>
            <p className="leading-relaxed">条件 (D1)〜(D3) と対角化補題だけから、定理が導かれます。証明の中では、証明の番号づけの細部を直接は扱いません。そのため、同じ議論が、PA を含む再帰的に公理化された理論のすべてにそのまま当てはまります。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (第二不完全性定理)">
                <p><InlineMath math="T" /> が無矛盾ならば、次は成り立たない。</p>
                <BlockMath math="T \vdash \mathrm{Con}(T)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> を <InlineMath math="T \vdash G \leftrightarrow \neg\Box G" /> を満たすゲーデル文とする。まず <InlineMath math="T \vdash \mathrm{Con}(T) \to G" /> を示す。</p>
                <p><InlineMath math="T \vdash G \to (\Box G \to \bot)" /> である。(D1) と (D2) により、<InlineMath math="T \vdash \Box G \to \Box(\Box G \to \bot)" /> となる。再び (D2) により、次を得る。</p>
                <BlockMath math="T \vdash \Box G \to (\Box\Box G \to \Box\bot)" />
                <p>(D3) の <InlineMath math="T \vdash \Box G \to \Box\Box G" /> と合わせて、<InlineMath math="T \vdash \Box G \to \Box\bot" /> である。対偶をとると <InlineMath math="T \vdash \mathrm{Con}(T) \to \neg\Box G" />、すなわち <InlineMath math="T \vdash \mathrm{Con}(T) \to G" /> を得る。</p>
                <p>ここで <InlineMath math="T \vdash \mathrm{Con}(T)" /> とすると <InlineMath math="T \vdash G" /> となる。これは第一不完全性定理（Theorem 6.3-1 (1)）に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-2 (より強い体系からの証明)">
                <p>ZFC は、自然数の全体を集合として構成し、それが PA のモデルであることを証明できる。したがって <InlineMath math="\mathrm{ZFC} \vdash \mathrm{Con}(\mathrm{PA})" /> である。しかし同じ定理により、ZFC が無矛盾ならば <InlineMath math="\mathrm{Con}(\mathrm{ZFC})" /> は ZFC で証明できない。</p>
            </ContentBox>
            <p className="leading-relaxed">理論の無矛盾性は、原理的に、より強い仮定を使ってしか証明できません。同じ道具から、次の意外な定理も得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-3 (レープの定理)">
                <p>文 <InlineMath math="\sigma" /> について、<InlineMath math="T \vdash \Box\sigma \to \sigma" /> ならば次が成り立つ。</p>
                <BlockMath math="T \vdash \sigma" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対角化補題により、<InlineMath math="T \vdash \psi \leftrightarrow (\Box\psi \to \sigma)" /> となる文 <InlineMath math="\psi" /> をとる。<InlineMath math="T \vdash \psi \to (\Box\psi \to \sigma)" /> に (D1)、(D2) を使うと、<InlineMath math="T \vdash \Box\psi \to (\Box\Box\psi \to \Box\sigma)" /> となる。(D3) と合わせて <InlineMath math="T \vdash \Box\psi \to \Box\sigma" /> である。仮定により <InlineMath math="T \vdash \Box\psi \to \sigma" /> を得る。これは <InlineMath math="\psi" /> と同値なので <InlineMath math="T \vdash \psi" /> である。(D1) により <InlineMath math="T \vdash \Box\psi" /> となり、<InlineMath math="T \vdash \sigma" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 6.4-3 (「私は証明できる」という文)">
                <p><InlineMath math="T \vdash H \leftrightarrow \Box H" /> を満たす文 <InlineMath math="H" />（ヘンキン文）を考える。<InlineMath math="T \vdash \Box H \to H" /> が成り立つので、レープの定理により <InlineMath math="T \vdash H" /> である。「私は証明できる」と述べる文は、実際に証明できる。</p>
            </ContentBox>
            <p className="leading-relaxed">レープの定理で <InlineMath math="\sigma = \bot" /> とすると、<InlineMath math="\Box\bot \to \bot" /> は <InlineMath math="\mathrm{Con}(T)" /> と同値なので、第二不完全性定理が再び得られます。</p>

            <ContentBox type="remark" title="無矛盾性の証明は無意味なのか">
                <p>第二不完全性定理は、算術の無矛盾性が示せないと言っているのではありません。ゲンツェンは1936年、順序数 <InlineMath math="\varepsilon_0" /> までの超限帰納法という、PA を超える一つの原理を使って PA の無矛盾性を証明しました。理論の強さを、無矛盾性の証明に必要な順序数で測る分野は、順序数解析と呼ばれ、現在も研究が続いています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Con}(T)" /> は、矛盾の証明がないことを述べる算術の文である。</li>
                    <li>証明可能性述語は、可導性条件 (D1)〜(D3) を満たす。</li>
                    <li>無矛盾な <InlineMath math="T" /> は、<InlineMath math="\mathrm{Con}(T)" /> を証明できない。</li>
                    <li><InlineMath math="\Box\sigma \to \sigma" /> が証明できるのは、<InlineMath math="\sigma" /> が証明できる場合に限る（レープの定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
