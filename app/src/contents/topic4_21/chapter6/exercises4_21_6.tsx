import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_21_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>LK のカットの規則を書け。また、部分式性質とは何かを述べよ。</p>
                    <ExerciseSolution>
                        <p>カットは、次の形である。</p>
                        <BlockMath math="\frac{\Gamma \Rightarrow \Delta, A \qquad A, \Pi \Rightarrow \Sigma}{\Gamma, \Pi \Rightarrow \Delta, \Sigma}" />
                        <p className="mt-2">部分式性質は、カットのない証明に現れる式が、結論の式の部分式の代入例だけであることである（Proposition 6.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={2}>
                    <p>順序数 <InlineMath math="\varepsilon_0" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\omega_0 = \omega" />、<InlineMath math="\omega_{n+1} = \omega^{\omega_n}" /> の上限である（Definition 6.3-2）。<InlineMath math="\omega^{\alpha} = \alpha" /> となる最小の順序数である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={3}>
                    <p>直観主義のクリプキモデルで、<InlineMath math="w \Vdash A \to B" /> が成り立つ条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての <InlineMath math="v \geq w" /> について、<InlineMath math="v \Vdash A" /> ならば <InlineMath math="v \Vdash B" /> が成り立つことである（Definition 6.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p>カットを使わない LK で、<InlineMath math="\Rightarrow (A \land B) \to (B \land A)" /> を証明せよ。</p>
                    <ExerciseSolution>
                        <p>始シーケント <InlineMath math="B \Rightarrow B" /> に <InlineMath math="\land" /> の左の規則を使うと <InlineMath math="A \land B \Rightarrow B" /> を得る。同様に <InlineMath math="A \land B \Rightarrow A" /> を得る。<InlineMath math="\land" /> の右の規則により <InlineMath math="A \land B \Rightarrow B \land A" /> となる。最後に <InlineMath math="\to" /> の右の規則で目的のシーケントを得る。この証明は LJ でも有効である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={5}>
                    <p><InlineMath math="\omega \cdot 3 + 2" /> の標準形を書け。また <InlineMath math="1 + \omega" /> はいくつか。</p>
                    <ExerciseSolution>
                        <p>標準形は次のとおりである。</p>
                        <BlockMath math="\omega^1 + \omega^1 + \omega^1 + \omega^0 + \omega^0" />
                        <p className="mt-2"><InlineMath math="1 + \omega" /> は、<InlineMath math="1" /> 個の元の後に <InlineMath math="\omega" /> の順序型を並べたものなので <InlineMath math="\omega" /> である。<InlineMath math="\omega + 1" /> とは異なる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={6}>
                    <p>どの直観主義のクリプキモデルのどの点でも <InlineMath math="\neg \neg (p \lor \neg p)" /> が成り立つことを示せ。</p>
                    <ExerciseSolution>
                        <p>点 <InlineMath math="w" /> で成り立たないとすると、ある <InlineMath math="v \geq w" /> で <InlineMath math="v \Vdash \neg (p \lor \neg p)" /> である。<InlineMath math="v" /> 以上の点で <InlineMath math="p" /> が成り立てば、そこで <InlineMath math="p \lor \neg p" /> が成り立つので矛盾する。よって <InlineMath math="v" /> 以上のどの点でも <InlineMath math="p" /> は成り立たず、<InlineMath math="v \Vdash \neg p" /> である。すると <InlineMath math="v \Vdash p \lor \neg p" /> となり矛盾する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={7}>
                    <p><InlineMath math="2" /> のグッドスタイン列を書き、各項に対応する順序数を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G_2 = 2 = 2^1" /> で、底を <InlineMath math="3" /> にして <InlineMath math="1" /> 引くと <InlineMath math="G_3 = 2" /> である。次は <InlineMath math="G_4 = 1" />、<InlineMath math="G_5 = 0" /> となる。対応する順序数は、順に <InlineMath math="\omega" />、<InlineMath math="2" />、<InlineMath math="1" />、<InlineMath math="0" /> で、単調に減少している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p>体系 K で、<InlineMath math="\Box (A \land B) \leftrightarrow (\Box A \land \Box B)" /> が証明できることを示せ。</p>
                    <ExerciseSolution>
                        <p>左から右：<InlineMath math="(A \land B) \to A" /> は恒真式なので、必然化と公理 <InlineMath math="\Box (C \to D) \to (\Box C \to \Box D)" /> により <InlineMath math="\Box (A \land B) \to \Box A" /> を得る。<InlineMath math="B" /> も同様である。</p>
                        <p className="mt-2">右から左：<InlineMath math="A \to (B \to A \land B)" /> は恒真式なので、必然化と公理により <InlineMath math="\Box A \to \Box (B \to A \land B)" /> を得る。さらに公理により <InlineMath math="\Box (B \to A \land B) \to (\Box B \to \Box (A \land B))" /> なので、<InlineMath math="\Box A \land \Box B \to \Box (A \land B)" /> が従う。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={9}>
                    <p><InlineMath math="p" /> が命題記号のとき、<InlineMath math="\Rightarrow p \lor \neg p" /> は LJ で証明できないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="W = \{ w_0 \lt w_1 \}" />、<InlineMath math="V(p) = \{ w_1 \}" /> のクリプキモデルを考える。<InlineMath math="w_0 \Vdash p" /> ではなく、<InlineMath math="w_1 \Vdash p" /> だから <InlineMath math="w_0 \Vdash \neg p" /> でもない。よって <InlineMath math="w_0" /> で <InlineMath math="p \lor \neg p" /> は成り立たない。健全性（Theorem 6.5-1）により、LJ で証明できる式はすべてのモデルの点で成り立つので、<InlineMath math="\Rightarrow p \lor \neg p" /> は証明できない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="6" number={10}>
                    <p>基本型 <InlineMath math="p" /> をもつ閉じた（自由変数のない）単純型付きラムダ項は存在しないことを示せ。</p>
                    <ExerciseSolution>
                        <p>そのような項があるとする。正規化の命題（Proposition 6.6-1）により、正規形 <InlineMath math="M" /> に簡約できる。簡約は型を保つので <InlineMath math="M" /> の型は <InlineMath math="p" /> で、<InlineMath math="M" /> も閉じている。閉じた正規形が適用 <InlineMath math="N_1 N_2 \cdots N_k" />（<InlineMath math="k \geq 2" />）の形とすると、先頭 <InlineMath math="N_1" /> は変数か抽象である。変数は閉じているので現れず、抽象なら簡約できて正規形に反する。変数だけの項も閉じていないので、<InlineMath math="M" /> は抽象 <InlineMath math="\lambda x. M'" /> である。このとき型は関数型であり、基本型 <InlineMath math="p" /> でない。矛盾である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
