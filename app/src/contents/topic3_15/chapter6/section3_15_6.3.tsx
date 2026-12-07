import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FirstIncompletenessTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節の道具を使うと、「私は証明できない」と述べる文を PA の中に作れます。本節では、算術を含み、公理が機械的に判定できる無矛盾な理論は、決して完全にならないことを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ゲーデルの第一不完全性定理</h2>
            <p className="leading-relaxed">定理が対象とする理論の条件を明確にします。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (再帰的公理化と無矛盾性の条件)">
                <p>理論 <InlineMath math="T" /> の公理のゲーデル数の集合が決定可能であるとき、<InlineMath math="T" /> は<b>再帰的に公理化されている（recursively axiomatized、計算可能に公理化されている）</b>という。また、どの論理式 <InlineMath math="\varphi(x)" /> についても、「すべての <InlineMath math="n" /> で <InlineMath math="T \vdash \neg\varphi(\overline{n})" />」かつ「<InlineMath math="T \vdash \exists x\, \varphi(x)" />」となることがないとき、<InlineMath math="T" /> は <InlineMath math="\omega" />-<b>無矛盾（<InlineMath math="\omega" />-consistent）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (PA の場合)">
                <p>PA の公理は、有限個の公理と帰納法の公理図式なので、与えられた文が公理かどうかは形を見て判定できる。また PA は標準モデル <InlineMath math="\mathbb{N}" /> をもつので、無矛盾かつ <InlineMath math="\omega" />-無矛盾である（この議論は <InlineMath math="\mathbb{N}" /> の存在を前提とするメタ理論で行う）。</p>
            </ContentBox>
            <p className="leading-relaxed">以下、<InlineMath math="T" /> は PA を含み、再帰的に公理化された理論とします。Proposition 6.2-1 と表現定理により、関係「<InlineMath math="p" /> は番号 <InlineMath math="n" /> の論理式の <InlineMath math="T" /> における証明の番号である」は、論理式 <InlineMath math="\pi(p, n)" /> で表現されます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (第一不完全性定理)">
                <p><InlineMath math="\mathrm{PA} \vdash G \leftrightarrow \neg\exists p\, \pi(p, \ulcorner G \urcorner)" /> を満たす文 <InlineMath math="G" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="T" /> が無矛盾ならば、<InlineMath math="T \vdash G" /> ではない。</p>
                <p>(2) <InlineMath math="T" /> が <InlineMath math="\omega" />-無矛盾ならば、<InlineMath math="T \vdash \neg G" /> ではない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> は対角化補題（Lemma 6.2-1）により存在する。</p>
                <p>(1) <InlineMath math="T \vdash G" /> とし、その証明の番号を <InlineMath math="p_0" /> とする。表現の条件により <InlineMath math="T \vdash \pi(\overline{p_0}, \ulcorner G \urcorner)" />、したがって <InlineMath math="T \vdash \exists p\, \pi(p, \ulcorner G \urcorner)" /> である。<InlineMath math="G" /> の性質から <InlineMath math="T \vdash \neg G" /> となり、<InlineMath math="T" /> は矛盾する。</p>
                <p>(2) <InlineMath math="\omega" />-無矛盾な理論は無矛盾なので、(1) により <InlineMath math="G" /> の証明はない。よって、すべての <InlineMath math="p" /> について <InlineMath math="T \vdash \neg\pi(\overline{p}, \ulcorner G \urcorner)" /> である。<InlineMath math="T \vdash \neg G" /> とすると、<InlineMath math="G" /> の性質から <InlineMath math="T \vdash \exists p\, \pi(p, \ulcorner G \urcorner)" /> となる。これは <InlineMath math="\omega" />-無矛盾性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.3-2 (ゲーデル文は真である)">
                <p><InlineMath math="T = \mathrm{PA}" /> とする。(1) により <InlineMath math="G" /> の証明は存在しない。<InlineMath math="G" /> は「<InlineMath math="G" /> の証明は存在しない」と述べる文なので、標準モデル <InlineMath math="\mathbb{N}" /> で <InlineMath math="G" /> は真である。PA では証明できない真の算術の文がある。</p>
            </ContentBox>
            <p className="leading-relaxed">PA に <InlineMath math="G" /> を公理として加えても、新しい理論は再び条件を満たすので、別のゲーデル文が現れます。不完全性は公理を足しても解消しません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロッサーの改良と真理の定義不可能性</h2>
            <p className="leading-relaxed"><InlineMath math="\omega" />-無矛盾性という強い条件は、文を工夫すると取り除けます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (ゲーデル＝ロッサーの定理)">
                <p><InlineMath math="T" /> が無矛盾ならば、<InlineMath math="T \vdash R" /> でも <InlineMath math="T \vdash \neg R" /> でもない文 <InlineMath math="R" /> が存在する。したがって <InlineMath math="T" /> は完全でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>「<InlineMath math="q" /> は番号 <InlineMath math="n" /> の論理式の否定の証明の番号である」を表現する論理式を <InlineMath math="\rho(q, n)" /> とする。対角化補題により、次の同値を PA で証明できる文 <InlineMath math="R" /> をとる。</p>
                <BlockMath math="\begin{aligned} R \leftrightarrow \forall p\, \bigl(& \pi(p, \ulcorner R \urcorner) \\ &\to \exists q \leq p\, \rho(q, \ulcorner R \urcorner)\bigr) \end{aligned}" />
                <p><InlineMath math="T \vdash R" /> とし、証明の番号を <InlineMath math="p_0" /> とする。<InlineMath math="T \vdash \pi(\overline{p_0}, \ulcorner R \urcorner)" /> である。無矛盾性により <InlineMath math="\neg R" /> の証明はないので、すべての <InlineMath math="q \leq p_0" /> で <InlineMath math="T \vdash \neg\rho(\overline{q}, \ulcorner R \urcorner)" /> である。Proposition 6.1-3 (1) により <InlineMath math="T \vdash \neg\exists q \leq \overline{p_0}\, \rho(q, \ulcorner R \urcorner)" /> となる。一方、<InlineMath math="R" /> の同値式からは <InlineMath math="\exists q \leq \overline{p_0}\, \rho(q, \ulcorner R \urcorner)" /> が証明でき、矛盾する。</p>
                <p><InlineMath math="T \vdash \neg R" /> とし、証明の番号を <InlineMath math="q_0" /> とする。<InlineMath math="T \vdash \rho(\overline{q_0}, \ulcorner R \urcorner)" /> である。<InlineMath math="R" /> の証明はないので、すべての <InlineMath math="p \leq q_0" /> で <InlineMath math="T \vdash \neg\pi(\overline{p}, \ulcorner R \urcorner)" /> である。<InlineMath math="T" /> の中で <InlineMath math="\pi(p, \ulcorner R \urcorner)" /> を仮定する。Proposition 6.1-3 (2) により <InlineMath math="p \leq \overline{q_0}" /> か <InlineMath math="\overline{q_0} \leq p" /> である。前者は Proposition 6.1-3 (1) と上の否定に反する。後者では <InlineMath math="q = \overline{q_0}" /> が <InlineMath math="\exists q \leq p\, \rho(q, \ulcorner R \urcorner)" /> の証人になる。よって <InlineMath math="T \vdash R" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 6.3-3 (ロッサー文の内容)">
                <p><InlineMath math="R" /> は「私の証明があれば、それ以下の番号をもつ私の否定の証明がある」と述べている。証明と反証を番号の順に比べる工夫により、無矛盾性だけで両方向の議論ができる。</p>
            </ContentBox>
            <p className="leading-relaxed">同じ対角化の方法は、「真であること」が算術の中で定義できないことも示します。</p>

            <ContentBox type="theorem" title="Theorem 6.3-3 (タルスキの定理)">
                <p>すべての文 <InlineMath math="\sigma" /> について、次を満たす論理式 <InlineMath math="\tau(y)" /> は存在しない。</p>
                <BlockMath math="\mathbb{N} \models \sigma \leftrightarrow \tau(\ulcorner \sigma \urcorner)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような <InlineMath math="\tau" /> があるとする。対角化補題を <InlineMath math="\neg\tau(y)" /> に適用すると、<InlineMath math="\mathrm{PA} \vdash \lambda \leftrightarrow \neg\tau(\ulcorner \lambda \urcorner)" /> となる文 <InlineMath math="\lambda" /> がある。<InlineMath math="\mathbb{N}" /> は PA のモデルなので、<InlineMath math="\mathbb{N}" /> で <InlineMath math="\lambda" /> と <InlineMath math="\neg\tau(\ulcorner \lambda \urcorner)" /> の真偽は一致する。一方、<InlineMath math="\tau" /> の性質から <InlineMath math="\lambda" /> と <InlineMath math="\tau(\ulcorner \lambda \urcorner)" /> の真偽も一致する。これは矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">例を通して、内容を確認しましょう。</p>

            <ContentBox type="example" title="Example 6.3-4 (嘘つきのパラドックス)">
                <p><InlineMath math="\lambda" /> は「この文は偽である」にあたる。自然言語ではパラドックスになるが、算術では「真」を表す論理式が存在しない、という定理に姿を変える。一方「証明できる」は <InlineMath math="\exists p\, \pi(p, y)" /> で表せる。真と証明可能が一致しないことは、ここからも従う。</p>
            </ContentBox>
            <p className="leading-relaxed">特に、<InlineMath math="\mathbb{N}" /> で真な文の全体 <InlineMath math="\mathrm{Th}(\mathbb{N})" /> は完全で無矛盾ですが、Theorem 6.3-2 により再帰的に公理化できません。</p>

            <ContentBox type="remark" title="ヒルベルト計画と計算の理論">
                <p>ヒルベルトは、数学全体を完全で無矛盾な公理系として定式化し、有限的な方法でその無矛盾性を示す計画を立てました。第一不完全性定理は、算術を含む公理系では完全性が望めないことを示します。この定理の背後にある「機械的な手順の限界」という考えは、1936年のチューリングによる計算可能性の理論へとつながりました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>再帰的に公理化された PA を含む無矛盾な理論には、証明できないゲーデル文がある。</li>
                    <li><InlineMath math="\omega" />-無矛盾なら、ゲーデル文の否定も証明できない。</li>
                    <li>ロッサー文を使うと、無矛盾性だけで決定不能な文が得られる。</li>
                    <li>算術の真理は、算術の論理式では定義できない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
