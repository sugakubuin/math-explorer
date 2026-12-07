import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_15_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="6" number={1}>
                    <p>ペアノ算術の帰納法の公理図式を述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の論理式 <InlineMath math="\varphi(x, \vec{y})" /> について、<InlineMath math="\varphi(0, \vec{y})" /> と <InlineMath math="\forall x\, (\varphi(x, \vec{y}) \to \varphi(S(x), \vec{y}))" /> から <InlineMath math="\forall x\, \varphi(x, \vec{y})" /> が従う、という文（の全称閉包）である（Definition 6.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>対角化補題を述べよ。</p>
                    <ExerciseSolution>
                        <p>自由変数が <InlineMath math="y" /> だけの任意の論理式 <InlineMath math="\varphi(y)" /> に対して、<InlineMath math="\mathrm{PA} \vdash \psi \leftrightarrow \varphi(\ulcorner \psi \urcorner)" /> を満たす文 <InlineMath math="\psi" /> が存在する（Lemma 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>第一不完全性定理（ゲーデル＝ロッサーの形）と第二不完全性定理を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T" /> を PA を含み再帰的に公理化された無矛盾な理論とする。第一：<InlineMath math="T" /> で証明も反証もできない文が存在する（Theorem 6.3-2）。第二：<InlineMath math="T" /> は自分の無矛盾性を表す文 <InlineMath math="\mathrm{Con}(T)" /> を証明できない（Theorem 6.4-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="\mathrm{PA} \vdash \overline{2} + \overline{2} = \overline{4}" /> を、公理 <InlineMath math="x + 0 = x" /> と <InlineMath math="x + S(y) = S(x + y)" /> を使って示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\overline{2} = S(S(0))" /> である。公理を順に適用する。</p>
                        <BlockMath math="\begin{aligned} \overline{2} + S(S(0)) &= S(\overline{2} + S(0)) \\ &= S(S(\overline{2} + 0)) \\ &= S(S(\overline{2})) = \overline{4} \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>記号の番号を <InlineMath math="0 \mapsto 1" />、<InlineMath math="S \mapsto 2" />、<InlineMath math="= \mapsto 3" /> とし、列 <InlineMath math="a_1 \cdots a_k" /> を <InlineMath math="2^{a_1} 3^{a_2} 5^{a_3} \cdots" /> と符号化する。数 <InlineMath math="4500" /> が表す記号列を求めよ。</p>
                    <ExerciseSolution>
                        <p>素因数分解すると <InlineMath math="4500 = 2^2 \cdot 3^2 \cdot 5^3" /> である。指数は順に <InlineMath math="2, 2, 3" /> なので、記号列は <InlineMath math="S\, S\, =" /> である。これは項でも論理式でもない列である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p><InlineMath math="T" /> が PA を含み再帰的に公理化された無矛盾な理論で、<InlineMath math="G" /> がそのゲーデル文であるとする。<InlineMath math="T \cup \{\neg G\}" /> は無矛盾だが <InlineMath math="\omega" />-無矛盾でないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T \vdash G" /> でないので（Theorem 6.3-1 (1)）、<InlineMath math="T \cup \{\neg G\}" /> は無矛盾である。また、<InlineMath math="G" /> の証明が <InlineMath math="T" /> にないので、すべての <InlineMath math="p" /> について <InlineMath math="T \vdash \neg\pi(\overline{p}, \ulcorner G \urcorner)" /> である。一方、<InlineMath math="\neg G" /> は <InlineMath math="\exists p\, \pi(p, \ulcorner G \urcorner)" /> と同値なので、<InlineMath math="T \cup \{\neg G\}" /> はこの存在文を証明する。よって <InlineMath math="\omega" />-無矛盾でない（Definition 6.3-1）。</p>
                        <p>ここでの <InlineMath math="\pi" /> は <InlineMath math="T" /> の証明を表す論理式である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="T \vdash \sigma \to \tau" /> ならば <InlineMath math="T \vdash \Box\sigma \to \Box\tau" /> であることを、可導性条件を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T \vdash \sigma \to \tau" /> に (D1) を適用すると <InlineMath math="T \vdash \Box(\sigma \to \tau)" /> である。(D2) の <InlineMath math="\Box(\sigma \to \tau) \to (\Box\sigma \to \Box\tau)" /> と MP により、<InlineMath math="T \vdash \Box\sigma \to \Box\tau" /> を得る（Theorem 6.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="T" /> を PA を含む無矛盾な理論とする。「<InlineMath math="n" /> は <InlineMath math="T" /> で証明できる文のゲーデル数である」という関係を表現する論理式が存在しないことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>そのような <InlineMath math="\theta(y)" /> が <InlineMath math="T" /> で表現するとする。対角化補題（Lemma 6.2-1）により、<InlineMath math="T \vdash \psi \leftrightarrow \neg\theta(\ulcorner \psi \urcorner)" /> となる文 <InlineMath math="\psi" /> がある。</p>
                        <p><InlineMath math="T \vdash \psi" /> ならば、表現の条件から <InlineMath math="T \vdash \theta(\ulcorner \psi \urcorner)" /> である。同値式から <InlineMath math="T \vdash \neg\theta(\ulcorner \psi \urcorner)" /> も得られ、矛盾する。<InlineMath math="T \vdash \psi" /> でなければ、表現の条件から <InlineMath math="T \vdash \neg\theta(\ulcorner \psi \urcorner)" /> であり、同値式から <InlineMath math="T \vdash \psi" /> となり、やはり矛盾する。</p>
                        <p>したがって、証明可能な文の番号の集合は表現できない。表現定理と合わせると、この集合は決定可能でないこともわかる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="T" /> を PA を含み再帰的に公理化された無矛盾な理論とし、<InlineMath math="G" /> を <InlineMath math="T \vdash G \leftrightarrow \neg\Box G" /> を満たす文とする。<InlineMath math="T \vdash G \leftrightarrow \mathrm{Con}(T)" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T \vdash \mathrm{Con}(T) \to G" /> は第二不完全性定理の証明で示した（Theorem 6.4-2）。逆を示す。<InlineMath math="\bot \to G" /> はトートロジーの代入例なので <InlineMath math="T \vdash \bot \to G" /> である。(D1) と (D2) により <InlineMath math="T \vdash \Box\bot \to \Box G" /> となる。対偶は <InlineMath math="T \vdash \neg\Box G \to \neg\Box\bot" /> である。<InlineMath math="G" /> は <InlineMath math="\neg\Box G" /> と同値なので、<InlineMath math="T \vdash G \to \mathrm{Con}(T)" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p><InlineMath math="T" /> を PA を含み再帰的に公理化された無矛盾な理論とする。理論 <InlineMath math="T + \neg\mathrm{Con}(T)" /> が無矛盾であることを証明せよ。また、この理論が標準モデル <InlineMath math="\mathbb{N}" /> をモデルにもつことはないことを、<InlineMath math="T = \mathrm{PA}" /> の場合に説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T + \neg\mathrm{Con}(T)" /> が矛盾するならば、<InlineMath math="T \vdash \mathrm{Con}(T)" /> である（Theorem 4.2-1 (3)）。これは第二不完全性定理に反する。よって無矛盾である。</p>
                        <p><InlineMath math="T = \mathrm{PA}" /> は無矛盾なので、<InlineMath math="\mathbb{N}" /> で <InlineMath math="\mathrm{Con}(\mathrm{PA})" /> は真である。したがって <InlineMath math="\neg\mathrm{Con}(\mathrm{PA})" /> は <InlineMath math="\mathbb{N}" /> で偽である。完全性定理により、この理論はモデルをもつが、それは超準モデルである。そこで「矛盾の証明の番号」とされる元は、標準的な自然数ではない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
