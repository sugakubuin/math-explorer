import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421k } from '../figures/Figures';

export default function DiagonalLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">表現定理によって、理論は構文の計算を追えるようになりました。次に必要なのは、自分自身の番号について述べる文です。嘘つきのパラドックスのように「この文は〜である」と言えればよいのですが、文の中に自分の番号を直接書き込むことはできません。番号は文より大きくなってしまうからです。</p>

            <p className="leading-relaxed">対角化は、この困難を間接的な指定で回避します。再帰定理の証明で、自分に自分を適用した結果を番号として使ったのと同じ仕組みです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対角化補題</h2>

            <p className="leading-relaxed">自由変数が残る形で述べると、応用の幅が広がります。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (対角化の関数)">
                <p>論理式 <InlineMath math="\theta(x, \vec{z})" /> の番号 <InlineMath math="m" /> に対し、<InlineMath math="\theta(\overline{m}, \vec{z})" /> の番号を返す関数を<b>対角化の関数</b> <InlineMath math="d(m)" /> とする。<InlineMath math="m" /> が論理式の番号でなければ <InlineMath math="d(m) = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (対角化の関数の値)">
                <p><InlineMath math="\theta(x)" /> を <InlineMath math="x = x" /> とし、<InlineMath math="m = \# \theta" /> とする。<InlineMath math="d(m)" /> は文 <InlineMath math="\overline{m} = \overline{m}" /> の番号である。<InlineMath math="d" /> は、数項の記号列を作って代入するだけなので原始再帰的である。</p>
            </ContentBox>

            <p className="leading-relaxed">対角化の関数が計算できることから、次の補題が得られます。</p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (対角化補題)">
                <p>任意の論理式 <InlineMath math="\varphi(y, \vec{z})" /> に対し、次をみたす論理式 <InlineMath math="\psi(\vec{z})" /> がある。</p>
                <BlockMath math="\mathrm{Q} \vdash \psi(\vec{z}) \leftrightarrow \varphi(\ulcorner \psi \urcorner, \vec{z})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d" /> は再帰関数なので、表現定理により <InlineMath math="\Sigma_1" /> 論理式 <InlineMath math="\delta(x, y)" /> で表現される。<InlineMath math="\theta(x, \vec{z})" /> を <InlineMath math="\exists y \, (\delta(x, y) \land \varphi(y, \vec{z}))" /> とし、<InlineMath math="k = \# \theta" />、<InlineMath math="\psi(\vec{z}) = \theta(\overline{k}, \vec{z})" /> とおく。このとき <InlineMath math="d(k) = \# \psi" /> である。表現の条件により、<InlineMath math="\mathrm{Q}" /> の中で <InlineMath math="\delta(\overline{k}, y)" /> は <InlineMath math="y = \ulcorner \psi \urcorner" /> と同値である。したがって <InlineMath math="\psi(\vec{z})" /> は <InlineMath math="\varphi(\ulcorner \psi \urcorner, \vec{z})" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題が作る文を、具体的な性質について読み取ってみます。</p>

            <ContentBox type="example" title="Example 3.3-2 (長さについて述べる文)">
                <p><InlineMath math="\varphi(y)" /> を「番号 <InlineMath math="y" /> の記号列の長さは偶数」を表す式とする。長さは原始再帰的なので <InlineMath math="\varphi" /> は表現できる。対角化補題の <InlineMath math="\psi" /> は「私の記号の個数は偶数である」と述べる文で、<InlineMath math="\psi" /> の実際の長さに応じて <InlineMath math="\mathrm{Q}" /> で証明されるか反証される。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>対角化の構成。<InlineMath math="\theta" /> に自分の番号 <InlineMath math="k" /> を代入すると、<InlineMath math="\psi" /> の番号について述べる文になる</>}>
                <Fig421k />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ゲーデル文とタルスキの定理</h2>

            <p className="leading-relaxed">対角化補題を「証明できない」という性質に使うと、ゲーデル文が得られます。以下、<InlineMath math="T" /> は <InlineMath math="\mathrm{Q}" /> を含む再帰的に公理化された理論とします。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (ゲーデル文)">
                <p><InlineMath math="\mathrm{Prf}_T" /> を表現する <InlineMath math="\Sigma_1" /> 論理式を <InlineMath math="\pi(p, y)" /> とし、<InlineMath math="\mathrm{Pr}_T(y) = \exists p \, \pi(p, y)" /> とする。次をみたす文 <InlineMath math="G" /> を <InlineMath math="T" /> の<b>ゲーデル文</b>という。</p>
                <BlockMath math="\mathrm{Q} \vdash G \leftrightarrow \neg \mathrm{Pr}_T(\ulcorner G \urcorner)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (量化子の形)">
                <p><InlineMath math="\mathrm{Pr}_T" /> は <InlineMath math="\Sigma_1" /> 式なので、<InlineMath math="G" /> は <InlineMath math="\Pi_1" /> 文、すなわち <InlineMath math="\forall p \, \neg \pi(p, \ulcorner G \urcorner)" /> の形の文と同値である。<InlineMath math="G" /> が偽なら、反例 <InlineMath math="p" /> が具体的に存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ補題から、真理の概念は算術の中で定義できないことも分かります。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (タルスキの定理)">
                <p>集合 <InlineMath math="\{ \# \sigma : \mathbb{N} \models \sigma \}" /> は、<InlineMath math="\mathbb{N}" /> においてどんな <InlineMath math="\mathcal{L}_{\mathrm{A}}" /> 論理式でも定義できない。したがって、この集合は算術的階層のどの段にも属さない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>式 <InlineMath math="\tau(y)" /> がこの集合を定義するとする。対角化補題を <InlineMath math="\neg \tau(y)" /> に使い、<InlineMath math="\mathrm{Q} \vdash \lambda \leftrightarrow \neg \tau(\ulcorner \lambda \urcorner)" /> となる文 <InlineMath math="\lambda" /> をとる。<InlineMath math="\mathbb{N}" /> は <InlineMath math="\mathrm{Q}" /> のモデルなので、<InlineMath math="\lambda" /> が真であることと <InlineMath math="\neg \tau(\ulcorner \lambda \urcorner)" /> が真であることは同値である。<InlineMath math="\tau" /> の性質から後者は <InlineMath math="\lambda" /> が偽であることを意味するので矛盾する。後半は、算術的階層の各段の集合は論理式で定義できることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定義できないのは、複雑さを限らない真理です。限れば定義できます。</p>

            <ContentBox type="example" title="Example 3.3-4 (段ごとの真理)">
                <p><InlineMath math="\Sigma_1" /> 文に限れば、真な文の番号の集合は <InlineMath math="\Sigma_1" /> 式で定義できる。真な <InlineMath math="\Sigma_1" /> 文は <InlineMath math="\mathrm{Q}" /> で証明できる文と一致するからである。定義できないのは、すべての複雑さの文をまとめた真理である。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理は、古くからの嘘つきのパラドックスと対照的です。</p>

            <ContentBox type="remark" title="嘘つきのパラドックス">
                <p>「この文は偽である」は矛盾を引き起こしますが、「この文は証明できない」は矛盾を引き起こしません。後者は、真だが証明できない文になれるからです。タルスキの定理は、前者のような文が作れないのは、真理を表す式が存在しないからだ、と説明します。</p>
            </ContentBox>

            <p className="leading-relaxed">対角化は、以後の否定的な結果の共通の道具です。</p>

            <p className="leading-relaxed">補題の主張には、文の意味についての仮定が何も含まれていない点にも注意してください。</p>

            <p className="leading-relaxed">ここまでで、自己言及の道具が完成しました。次の節では、この道具に証明可能性を代入して、不完全性定理を導きます。ゲーデル文は内容としては自分の証明がないことを述べているだけですが、この単純な性質が理論の限界を引き出します。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対角化補題により、任意の性質に対して、自分の番号について述べる文が作れる。</li>
                    <li>ゲーデル文は「自分は証明できない」と述べる <InlineMath math="\Pi_1" /> 文である。</li>
                    <li>算術の真理は算術の式では定義できない（タルスキの定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
