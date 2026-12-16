import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises2_3_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>数列 <InlineMath math="\{a_n\}" /> が <InlineMath math="\alpha" /> に収束することの定義を述べよ。また、<InlineMath math="\displaystyle \lim_{n \to \infty} \frac{2n + 1}{n + 1} = 2" /> を定義に従って示せ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="\varepsilon > 0" /> に対して、ある <InlineMath math="N" /> が存在し、<InlineMath math="n \geq N" /> ならば <InlineMath math="|a_n - \alpha| < \varepsilon" /> となるとき、<InlineMath math="\{a_n\}" /> は <InlineMath math="\alpha" /> に収束するという（Definition 3.1-1）。</p>
                        <p className="mt-2"><InlineMath math="\left|\frac{2n + 1}{n + 1} - 2\right| = \frac{1}{n + 1} < \frac{1}{n}" /> である。<InlineMath math="\varepsilon > 0" /> に対してアルキメデスの原理で <InlineMath math="N > \frac{1}{\varepsilon}" /> をとれば、<InlineMath math="n \geq N" /> で <InlineMath math="\frac{1}{n} \leq \frac{1}{N} < \varepsilon" /> である（Example 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>有界数列の上極限と下極限の定義を述べ、数列が収束するための同値条件を述べよ。また、<InlineMath math="a_n = (-1)^n\left(1 + \frac{1}{n}\right)" /> の上極限と下極限を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle M_k = \sup_{n \geq k} a_n" />、<InlineMath math="\displaystyle m_k = \inf_{n \geq k} a_n" /> とおくと、<InlineMath math="\{M_k\}" /> は単調減少、<InlineMath math="\{m_k\}" /> は単調増加である。<InlineMath math="\limsup a_n = \lim M_k" />、<InlineMath math="\liminf a_n = \lim m_k" /> と定める（Definition 3.4-1）。有界数列が収束することは、上極限と下極限が一致することと同値である（Theorem 3.4-1）。</p>
                        <p className="mt-2">偶数番目は <InlineMath math="1 + \frac{1}{n} \to 1" />、奇数番目は <InlineMath math="-1 - \frac{1}{n} \to -1" /> である。<InlineMath math="M_k" /> は <InlineMath math="k" /> 以上の最小の偶数 <InlineMath math="n" /> での値 <InlineMath math="1 + \frac{1}{n}" /> なので <InlineMath math="1" /> に収束し、同様に <InlineMath math="m_k \to -1" /> である。よって <InlineMath math="\limsup a_n = 1" />、<InlineMath math="\liminf a_n = -1" /> で、収束しない（Example 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>実数列がコーシー列であることの定義を述べ、実数列における収束とコーシー列の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の <InlineMath math="\varepsilon > 0" /> に対して、ある <InlineMath math="N" /> があって <InlineMath math="m, n \geq N" /> ならば <InlineMath math="|a_m - a_n| < \varepsilon" /> となるとき、コーシー列という（Definition 3.3-1）。</p>
                        <p className="mt-2">収束列はコーシー列であり（Proposition 3.3-1）、実数のコーシー列は収束する（Theorem 3.3-1）。よって実数列では、収束することとコーシー列であることは同値である。有理数の範囲では後者が成り立たない（§3.3 備考）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="\displaystyle \lim_{n \to \infty} \frac{3n^2 + 1}{n^2 + 2} = 3" /> を、<InlineMath math="\varepsilon" />-<InlineMath math="N" /> 論法で示せ。</p>
                    <ExerciseSolution>
                        <BlockMath math="\left|\frac{3n^2 + 1}{n^2 + 2} - 3\right| = \frac{5}{n^2 + 2} < \frac{5}{n^2} \leq \frac{5}{n}" />
                        <p className="mt-2">である。<InlineMath math="\varepsilon > 0" /> に対して、アルキメデスの原理（Theorem 2.4-1）より <InlineMath math="N > \frac{5}{\varepsilon}" /> となる自然数 <InlineMath math="N" /> をとる。<InlineMath math="n \geq N" /> ならば <InlineMath math="\frac{5}{n} \leq \frac{5}{N} < \varepsilon" /> である（Definition 3.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>数列 <InlineMath math="a_n = \sin\frac{n\pi}{2} + \frac{1}{n}" /> の集積点をすべて求め、上極限と下極限を答えよ。また、<InlineMath math="\{a_n\}" /> が収束しないことを説明せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sin\frac{n\pi}{2}" /> は <InlineMath math="n" /> を <InlineMath math="4" /> で割った余りが <InlineMath math="1, 2, 3, 0" /> のとき、それぞれ <InlineMath math="1, 0, -1, 0" /> である。部分列 <InlineMath math="a_{4k+1} \to 1" />、<InlineMath math="a_{4k+2} \to 0" />、<InlineMath math="a_{4k+3} \to -1" />、<InlineMath math="a_{4k} \to 0" /> である（Proposition 3.2-1）。任意の収束部分列は、添字を <InlineMath math="4" /> で割った余りが同じ項を無限個含むので、その極限は上の 4 つの極限のどれかと一致する。よって集積点は <InlineMath math="1, 0, -1" /> だけである（Definition 3.2-2）。</p>
                        <p className="mt-2">最大の集積点が上極限、最小の集積点が下極限なので（Proposition 3.4-2）、<InlineMath math="\limsup a_n = 1" />、<InlineMath math="\liminf a_n = -1" /> である。集積点が複数あるので、Proposition 3.2-2 より収束しない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>次の級数の収束・発散を判定せよ。</p>
                    <p className="mt-2">(1) <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{n}{2^n}" /></p>
                    <p className="mt-2">(2) <InlineMath math="\displaystyle \sum_{n=2}^\infty \frac{1}{n\ln n}" /></p>
                    <p className="mt-2">(3) <InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{(-1)^n}{\sqrt{n}}" /></p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\frac{a_{n+1}}{a_n} = \frac{n + 1}{2n} \to \frac{1}{2} < 1" /> なので、比判定法（Theorem 3.5-2）より収束する。</p>
                        <p className="mt-4">(2) <InlineMath math="a_n = \frac{1}{n\ln n}" /> は正で単調減少である。凝集判定法（Theorem 3.5-3）より、<InlineMath math="\sum 2^ka_{2^k} = \sum \frac{2^k}{2^kk\ln 2} = \frac{1}{\ln 2}\sum \frac{1}{k}" /> の収束と同値である。これは調和級数で発散するので、元の級数も発散する。</p>
                        <p className="mt-4">(3) <InlineMath math="\frac{1}{\sqrt{n}}" /> は正で単調減少し <InlineMath math="0" /> に収束するので、ライプニッツの定理（Theorem 3.5-4）より収束する。絶対値の級数 <InlineMath math="\sum \frac{1}{\sqrt{n}}" /> は <InlineMath math="p = \frac{1}{2} \leq 1" /> の <InlineMath math="p" /> 級数で発散するので（Example 3.5-5）、条件収束である（Definition 3.5-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>数列 <InlineMath math="\{a_n\}" /> を <InlineMath math="a_1 = 1" />、<InlineMath math="a_{n+1} = \frac{1}{1 + a_n}" /> で定める。縮小列の収束を用いて <InlineMath math="\{a_n\}" /> が収束することを示し、極限を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\frac{1}{2} \leq a_n \leq 1" /> を帰納法で示す。<InlineMath math="a_1 = 1" /> で成り立つ。<InlineMath math="\frac{1}{2} \leq a_n \leq 1" /> ならば <InlineMath math="a_{n+1} = \frac{1}{1 + a_n}" /> は <InlineMath math="\frac{1}{2}" /> 以上 <InlineMath math="\frac{2}{3}" /> 以下である。</p>
                        <BlockMath math="\begin{aligned} |a_{n+2} - a_{n+1}| &= \left|\frac{1}{1 + a_{n+1}} - \frac{1}{1 + a_n}\right| \\ &= \frac{|a_{n+1} - a_n|}{(1 + a_n)(1 + a_{n+1})} \\ &\leq \frac{4}{9}|a_{n+1} - a_n| \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="1 + a_n \geq \frac{3}{2}" /> だからである。Proposition 3.3-3 より <InlineMath math="\{a_n\}" /> は収束する（Example 3.3-3）。</p>
                        <p className="mt-2">極限を <InlineMath math="\alpha" /> とすると <InlineMath math="\frac{1}{2} \leq \alpha \leq 1" /> で、<InlineMath math="\alpha = \frac{1}{1 + \alpha}" /> より <InlineMath math="\alpha^2 + \alpha - 1 = 0" /> である。正の解をとって <InlineMath math="\alpha = \frac{\sqrt{5} - 1}{2}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="|x| < 1" />、<InlineMath math="|y| < 1" /> のとき、二重級数 <InlineMath math="\displaystyle \sum_{m \geq 0} \sum_{n \geq 0} x^m y^n" /> が絶対収束することを示し、その和を求めよ。</p>
                    <ExerciseSolution>
                        <p>絶対値の反復和は、等比級数の公式より <InlineMath math="\displaystyle \sum_m |x|^m \cdot \sum_n |y|^n = 1/((1-|x|)(1-|y|))" /> で有限である。</p>
                        <p>Theorem 3.6-2 より順序を交換でき、<InlineMath math="n" /> について先に足すと次を得る。</p>
                        <BlockMath math="\sum_{m=0}^{\infty} \frac{x^m}{1 - y} = \frac{1}{(1-x)(1-y)}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="a_n \to \alpha" /> ならば、<InlineMath math="\frac{a_1 + a_2 + \cdots + a_n}{n} \to \alpha" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="b_n = a_n - \alpha" /> とおくと <InlineMath math="b_n \to 0" /> であり、<InlineMath math="\frac{a_1 + \cdots + a_n}{n} - \alpha = \frac{b_1 + \cdots + b_n}{n}" /> である。これが <InlineMath math="0" /> に収束することを示す。</p>
                        <p className="mt-2"><InlineMath math="\varepsilon > 0" /> をとる。<InlineMath math="n > N_1" /> で <InlineMath math="|b_n| < \frac{\varepsilon}{2}" /> となる <InlineMath math="N_1" /> がある（Definition 3.1-1）。<InlineMath math="C = |b_1| + \cdots + |b_{N_1}|" /> とおくと、<InlineMath math="n > N_1" /> で</p>
                        <BlockMath math="\begin{aligned} \left|\frac{b_1 + \cdots + b_n}{n}\right| &\leq \frac{C}{n} + \frac{|b_{N_1+1}| + \cdots + |b_n|}{n} \\ &< \frac{C}{n} + \frac{n - N_1}{n} \cdot \frac{\varepsilon}{2} < \frac{C}{n} + \frac{\varepsilon}{2} \end{aligned}" />
                        <p className="mt-2">である。<InlineMath math="N > \max\left\{N_1, \frac{2C}{\varepsilon}\right\}" /> とすれば、<InlineMath math="n \geq N" /> で <InlineMath math="\frac{C}{n} < \frac{\varepsilon}{2}" /> なので、全体は <InlineMath math="\varepsilon" /> より小さい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>正項級数 <InlineMath math="\sum a_n" /> について、ある <InlineMath math="N" /> と <InlineMath math="0 < r < 1" /> があって <InlineMath math="n \geq N" /> で <InlineMath math="\frac{a_{n+1}}{a_n} \leq r" /> ならば、<InlineMath math="\sum a_n" /> は収束することを、比較判定法を用いて示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \geq N" /> について <InlineMath math="a_n \leq a_Nr^{n-N}" /> を帰納法で示す。<InlineMath math="n = N" /> では等号で成り立つ。<InlineMath math="n" /> で成り立てば <InlineMath math="a_{n+1} \leq ra_n \leq a_Nr^{n+1-N}" /> である。</p>
                        <p className="mt-2"><InlineMath math="\displaystyle \sum_{n=N}^\infty a_Nr^{n-N} = \frac{a_N}{1 - r}" /> は公比 <InlineMath math="r" /> の等比級数で収束する（Example 3.5-1）。比較判定法（Theorem 3.5-2）より <InlineMath math="\displaystyle \sum_{n=N}^\infty a_n" /> は収束し、有限個の項 <InlineMath math="a_1, \ldots, a_{N-1}" /> を加えても収束は変わらない。</p>
                        <p className="mt-2">極限 <InlineMath math="\lim \frac{a_{n+1}}{a_n} = L < 1" /> が存在する場合は、<InlineMath math="r = \frac{L + 1}{2}" /> とおけばある番号以降で <InlineMath math="\frac{a_{n+1}}{a_n} < r" /> となるので、比判定法が得られる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={11}>
                    <p>単調数列 <InlineMath math="\{a_n\}" /> が収束する部分列をもつならば、<InlineMath math="\{a_n\}" /> 自身も収束することを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{a_n\}" /> を単調増加とし（減少の場合も同様）、部分列 <InlineMath math="a_{n_k} \to \alpha" /> とする（Definition 3.2-1）。</p>
                        <p className="mt-2">上に有界であること：任意の <InlineMath math="n" /> について <InlineMath math="n_k \geq n" /> となる <InlineMath math="k" /> があり、単調性より <InlineMath math="a_n \leq a_{n_k}" /> である。<InlineMath math="\{a_{n_k}\}" /> は単調増加で <InlineMath math="\alpha" /> に収束するので <InlineMath math="a_{n_k} \leq \alpha" /> である。よって <InlineMath math="a_n \leq \alpha" /> である。</p>
                        <p className="mt-2">単調収束定理（Theorem 2.3-1）より <InlineMath math="\{a_n\}" /> はある <InlineMath math="\beta" /> に収束する。収束列の部分列は同じ極限に収束するので（Proposition 3.2-1）、<InlineMath math="\beta = \alpha" /> である（Theorem 3.1-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="3" number={12}>
                    <p><InlineMath math="|x| < 1" /> のとき、次の等式を証明せよ。ここで <InlineMath math="d(k)" /> は <InlineMath math="k" /> の正の約数の個数である。</p>
                    <BlockMath math="\sum_{n=1}^{\infty} \frac{x^n}{1 - x^n} = \sum_{k=1}^{\infty} d(k) x^k" />
                    <ExerciseSolution>
                        <p><InlineMath math="|x^n| < 1" /> なので <InlineMath math="\displaystyle x^n/(1-x^n) = \sum_{m \geq 1} x^{mn}" /> である。絶対値の反復和は次のように評価できる。</p>
                        <BlockMath math="\sum_{n} \sum_{m} |x|^{mn} = \sum_{n} \frac{|x|^n}{1 - |x|^n} \leq \frac{1}{1 - |x|} \sum_{n} |x|^n" />
                        <p>右辺は有限なので、Theorem 3.6-2 より和の順序を自由に変えられる。<InlineMath math="k = mn" /> ごとにまとめると、<InlineMath math="x^k" /> の現れる回数は、<InlineMath math="n" /> が <InlineMath math="k" /> の約数となる回数 <InlineMath math="d(k)" /> である。よって主張の等式を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
