import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_11_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p><InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt{3}, \sqrt{5}, \ldots)" /> とする。<InlineMath math="\mathrm{Gal}(K/\mathbb{Q})" /> の単位元でない元の位数を求めよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="\sigma" /> は各 <InlineMath math="\sqrt{p}" /> を <InlineMath math="\pm \sqrt{p}" /> に写すので、<InlineMath math="\sigma^2" /> はすべての生成元を固定する。よって単位元でない元の位数は <InlineMath math="2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="K/F" /> が有限次ガロア拡大のとき、クルル位相はどのような位相か。理由も述べよ。</p>
                    <ExerciseSolution>
                        <p>離散位相である。<InlineMath math="E = K" /> がとれるので <InlineMath math="\mathrm{Gal}(K/K) = \lbrace 1 \rbrace" /> が開集合になり、1 点集合がすべて開集合になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p><InlineMath math="\mathbb{Z}_3" /> の元 <InlineMath math="-1" /> を、<InlineMath math="\mathbb{Z}/3" />、<InlineMath math="\mathbb{Z}/9" />、<InlineMath math="\mathbb{Z}/27" /> の成分で表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="(2, 8, 26)" /> である。<InlineMath math="8 \equiv 2 \pmod 3" />、<InlineMath math="26 \equiv 8 \pmod 9" /> で整合している。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p><InlineMath math="\displaystyle K = \bigcup_n \mathbb{F}_{p^{2^n}}" /> とする。<InlineMath math="\mathrm{Gal}(K/\mathbb{F}_p)" /> を記述し、その閉部分群と中間体の対応を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{Gal}(\mathbb{F}_{p^{2^n}}/\mathbb{F}_p) \cong \mathbb{Z}/2^n" /> の逆極限なので <InlineMath math="\mathbb{Z}_2" /> である。中間体は <InlineMath math="\mathbb{F}_{p^{2^n}}" />（<InlineMath math="n \geq 0" />）と <InlineMath math="K" /> で、順に閉部分群 <InlineMath math="2^n \mathbb{Z}_2" /> と <InlineMath math="0" /> に対応する（Theorem 4.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p><InlineMath math="K/F" /> をガロア拡大、<InlineMath math="H" /> を <InlineMath math="\mathrm{Gal}(K/F)" /> の部分群とする。<InlineMath math="K^H = K^{\overline{H}}" /> を示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H \subset \overline{H}" /> より <InlineMath math="K^{\overline{H}} \subset K^H" /> である。一方 <InlineMath math="\overline{H} = \mathrm{Gal}(K/K^H)" /> なので（Lemma 4.4-1）、<InlineMath math="\overline{H}" /> の元は <InlineMath math="K^H" /> を固定し、<InlineMath math="K^H \subset K^{\overline{H}}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p><InlineMath math="K/F" /> をガロア拡大、<InlineMath math="E" /> を <InlineMath math="[E : F] = n" /> の中間体とする。<InlineMath math="\mathrm{Gal}(K/E)" /> が指数 <InlineMath math="n" /> の開部分群であることを示し、<InlineMath math="\mathrm{Gal}(K/F)" /> を剰余類で分割せよ。</p>
                    <ExerciseSolution>
                        <p>定理により <InlineMath math="\mathrm{Gal}(K/E)" /> は開で指数が <InlineMath math="n" /> である（Theorem 4.4-2）。<InlineMath math="E" /> の <InlineMath math="F" /> 上の埋め込み <InlineMath math="\tau_1, \ldots, \tau_n" /> を延長した <InlineMath math="\sigma_1, \ldots, \sigma_n" /> により、<InlineMath math="\displaystyle \mathrm{Gal}(K/F) = \bigsqcup_i \sigma_i \mathrm{Gal}(K/E)" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="\mathbb{Z}_p" /> の加法群には、<InlineMath math="0" /> でない有限位数の元がないことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a = (a_n)" /> が <InlineMath math="k a = 0" />（<InlineMath math="k \geq 1" />）を満たすとし、<InlineMath math="p^e" /> を <InlineMath math="k" /> を割る最大の <InlineMath math="p" /> の冪とする。<InlineMath math="k a_{n+e} \equiv 0 \pmod{p^{n+e}}" /> より <InlineMath math="a_{n+e} \equiv 0 \pmod{p^n}" /> である。よって <InlineMath math="a_n \equiv a_{n+e} \equiv 0 \pmod{p^n}" /> で、<InlineMath math="a = 0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>副有限群 <InlineMath math="G" /> の閉部分群 <InlineMath math="H" /> は、相対位相で副有限群であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="H" /> はコンパクト空間の閉部分集合なのでコンパクトで、ハウスドルフ性も受け継ぐ。<InlineMath math="G" /> の開正規部分群 <InlineMath math="N" /> の全体は単位元の基本近傍系なので、<InlineMath math="H \cap N" /> の全体は <InlineMath math="H" /> の単位元の基本近傍系をなし、各 <InlineMath math="H \cap N" /> は <InlineMath math="H" /> の開正規部分群である。よって <InlineMath math="H" /> は副有限群である（Theorem 4.3-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p>無限次ガロア拡大 <InlineMath math="K/F" /> のガロア群は非可算であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K/F" /> は無限次なので、有限次ガロア部分拡大の真の増大列 <InlineMath math="E_0 = F \subsetneq E_1 \subsetneq E_2 \subsetneq \cdots" /> がとれる。<InlineMath math="\displaystyle L = \bigcup E_n" /> は <InlineMath math="F" /> のガロア拡大である。<InlineMath math="E_n" /> の自己同型の <InlineMath math="E_{n+1}" /> への延長は <InlineMath math="[E_{n+1} : E_n] \geq 2" /> 個ある。各段で 2 つの延長を選んで番号をつけると、<InlineMath math="\lbrace 0, 1 \rbrace" /> の無限列ごとに整合的な族が得られ、相異なる列は相異なる <InlineMath math="\mathrm{Gal}(L/F)" /> の元を与える（Theorem 4.1-2）。よって <InlineMath math="\mathrm{Gal}(L/F)" /> は非可算である。制限写像 <InlineMath math="\mathrm{Gal}(K/F) \to \mathrm{Gal}(L/F)" /> は全射なので、<InlineMath math="\mathrm{Gal}(K/F)" /> も非可算である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="G = \mathrm{Gal}(K/F)" /> の開部分群全体の共通部分は単位元だけであること、および各開部分群が開正規部分群を含むことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma \neq 1" /> なら <InlineMath math="\sigma(\alpha) \neq \alpha" /> となる <InlineMath math="\alpha" /> があり、<InlineMath math="\alpha" /> を含む有限次ガロア拡大 <InlineMath math="E" /> について <InlineMath math="\sigma \notin \mathrm{Gal}(K/E)" /> である。<InlineMath math="\mathrm{Gal}(K/E)" /> は開部分群なので、共通部分は単位元だけである。</p>
                        <p className="mt-2"><InlineMath math="H" /> が開部分群なら、単位元の近傍なので、ある有限次ガロア拡大 <InlineMath math="E" /> について <InlineMath math="\mathrm{Gal}(K/E) \subset H" /> である。<InlineMath math="\mathrm{Gal}(K/E)" /> は開正規部分群である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
