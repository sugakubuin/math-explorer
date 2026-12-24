import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises5_3_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p>区間 <InlineMath math="(0, 1)" /> 上で、<InlineMath math="H_0^1(0, 1)" /> 上の汎関数 <InlineMath math="\displaystyle I(u) = \dfrac{1}{2}\int_0^1u'^2\, dx - \dfrac{1}{4}\int_0^1u^4\, dx" /> を考える。<InlineMath math="u = \sin\pi x" />、<InlineMath math="v = \sin\pi x" /> について、ガトー微分 <InlineMath math="\displaystyle \langle I'(u), v\rangle = \displaystyle \lim_{t \to 0}\dfrac{I(u + tv) - I(u)}{t}" /> の値を求めよ。（Definition 3.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I(u + tv)" /> を <InlineMath math="t" /> で微分して <InlineMath math="t = 0" /> とおくと、次を得る。</p>
                        <BlockMath math="\langle I'(u), v\rangle = \int_0^1u'v'\, dx - \int_0^1u^3v\, dx" />
                        <p><InlineMath math="u = v = \sin\pi x" /> のとき、<InlineMath math="u'v' = \pi^2\cos^2\pi x" /> であり、<InlineMath math="\displaystyle \int_0^1\cos^2\pi x\, dx = \dfrac{1}{2}" /> なので、第 1 項は <InlineMath math="\dfrac{\pi^2}{2}" /> である。また、<InlineMath math="u^3v = \sin^4\pi x" /> であり、<InlineMath math="\displaystyle \int_0^1\sin^4\pi x\, dx = \dfrac{3}{8}" /> なので、第 2 項は <InlineMath math="\dfrac{3}{8}" /> である。</p>
                        <p>したがって、<InlineMath math="\langle I'(u), v\rangle = \dfrac{\pi^2}{2} - \dfrac{3}{8} \approx 4.5598" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p><InlineMath math="\mathbb{R}" /> 上の関数 <InlineMath math="I(u) = \dfrac{1}{1 + u^2}" /> について、各 <InlineMath math="c \in \mathbb{R}" /> で (PS)<InlineMath math="_c" /> 条件（<InlineMath math="I(u_n) \to c" /> かつ <InlineMath math="I'(u_n) \to 0" /> となる列が、収束する部分列をもつ）が成り立つかどうかを調べよ。（Definition 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I'(u) = -\dfrac{2u}{(1 + u^2)^2}" /> であり、<InlineMath math="0 < I(u) \le 1" /> である。</p>
                        <p><InlineMath math="c \notin [0, 1]" /> のときは、<InlineMath math="I(u_n) \to c" /> となる列がないので、(PS)<InlineMath math="_c" /> は空虚に成り立つ。</p>
                        <p><InlineMath math="0 < c \le 1" /> のとき、<InlineMath math="I(u_n) \to c" /> から <InlineMath math="u_n^2 \to \dfrac{1}{c} - 1" /> となるので、<InlineMath math="(u_n)" /> は有界であり、収束する部分列をもつ。よって、(PS)<InlineMath math="_c" /> が成り立つ。</p>
                        <p><InlineMath math="c = 0" /> のとき、<InlineMath math="u_n = n" /> とすると、<InlineMath math="I(u_n) \to 0" /> かつ <InlineMath math="I'(u_n) = -\dfrac{2n}{(1 + n^2)^2} \to 0" /> であるが、<InlineMath math="(u_n)" /> は収束する部分列をもたない。したがって、(PS)<InlineMath math="_0" /> は成り立たない。以上より、(PS)<InlineMath math="_c" /> は <InlineMath math="c \ne 0" /> のときに限り成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p><InlineMath math="\mathbb{R}^2" /> 上の関数 <InlineMath math="I(x, y) = \dfrac{(x^2 - 4)^2}{4} + \dfrac{y^2}{2}" /> の臨界点をすべて求め、<InlineMath math="(-2, 0)" /> と <InlineMath math="(2, 0)" /> を結ぶ道に関する峠のレベル <InlineMath math="\displaystyle c = \displaystyle \inf_\gamma\max_{t}I(\gamma(t))" /> を求めよ。（Theorem 3.3-2）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\partial_xI = x(x^2 - 4)" />、<InlineMath math="\partial_yI = y" /> なので、臨界点は <InlineMath math="(0, 0)" />、<InlineMath math="(\pm 2, 0)" /> の 3 つである。<InlineMath math="I(\pm 2, 0) = 0" /> で、<InlineMath math="I(0, 0) = \dfrac{16}{4} = 4" /> である。</p>
                        <p><InlineMath math="(-2, 0)" /> から <InlineMath math="(2, 0)" /> への任意の道は、<InlineMath math="x = 0" /> の直線を横切る。その点では、<InlineMath math="I(0, y) = 4 + \dfrac{y^2}{2} \ge 4" /> なので、<InlineMath math="\displaystyle \max_tI(\gamma(t)) \ge 4" /> である。</p>
                        <p>一方で、直線の道 <InlineMath math="\gamma(t) = (4t - 2, 0)" /> では、<InlineMath math="I" /> は <InlineMath math="x = 0" /> で最大値 <InlineMath math="4" /> をとる。よって、<InlineMath math="c = 4" /> であり、峠の点は臨界点 <InlineMath math="(0, 0)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="\mathbb{R}^n" /> 上の関数 <InlineMath math="I(u) = |u|^2" /> について、流れ <InlineMath math="\dot{u} = -\dfrac{\nabla I(u)}{|\nabla I(u)|^2}" />（<InlineMath math="u \ne 0" />）を考える。<InlineMath math="I" /> が区間 <InlineMath math="[1, 4]" /> に臨界値をもたないことを確かめ、<InlineMath math="|u(0)|^2 = 4" /> から出発する解が、時刻 <InlineMath math="t = 3" /> で準位 <InlineMath math="I = 1" /> に到達することを示せ。（Corollary 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\nabla I(u) = 2u" /> なので、臨界点は <InlineMath math="u = 0" /> だけで、臨界値は <InlineMath math="0" /> のみである。よって、<InlineMath math="[1, 4]" /> には臨界値がない。</p>
                        <p>流れは <InlineMath math="\dot{u} = -\dfrac{2u}{4|u|^2} = -\dfrac{u}{2|u|^2}" /> である。したがって、<InlineMath math="\dfrac{d}{dt}I(u(t)) = \nabla I(u) \cdot \dot{u} = 2u \cdot \left(-\dfrac{u}{2|u|^2}\right) = -1" /> である。</p>
                        <p>これより、<InlineMath math="I(u(t)) = I(u(0)) - t" /> であり、<InlineMath math="I(u(0)) = 4" /> のとき、<InlineMath math="I(u(3)) = 1" /> となる。解は、<InlineMath math="|u|^2 \ge 1" /> の間、<InlineMath math="u \ne 0" /> なので存在し続ける。したがって、<InlineMath math="I^4 = \{|u| \le 2\}" /> は、時刻 <InlineMath math="3" /> までに <InlineMath math="I^1 = \{|u| \le 1\}" /> に入る。これは、臨界値のない区間での、準位集合の変形の一例である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>2 点境界値問題 <InlineMath math="-u'' = f(u)" />、<InlineMath math="u(0) = u(1) = 0" /> について、<InlineMath math="f(s) = |s|^{p-1}s" />（<InlineMath math="p > 1" />）が、次の 2 条件を満たすことを示せ。ただし、<InlineMath math="\displaystyle F(s) = \displaystyle \int_0^sf(\tau)\, d\tau" /> とする。（Definition 3.3-2、Theorem 3.3-3）</p>
                    <p>（i）<InlineMath math="s \to 0" /> のとき <InlineMath math="f(s) = o(|s|)" /> である。</p>
                    <p>（ii）ある <InlineMath math="\theta > 2" /> と <InlineMath math="r > 0" /> があって、<InlineMath math="|s| \ge r" /> で <InlineMath math="0 < \theta F(s) \le sf(s)" /> が成り立つ。</p>
                    <ExerciseSolution>
                        <p>（i）<InlineMath math="\dfrac{|f(s)|}{|s|} = |s|^{p-1} \to 0" />（<InlineMath math="s \to 0" />）である。<InlineMath math="p > 1" /> をそのまま使った。</p>
                        <p>（ii）<InlineMath math="F(s) = \dfrac{|s|^{p+1}}{p+1}" /> であり、<InlineMath math="sf(s) = |s|^{p+1}" /> である。<InlineMath math="\theta = p + 1" /> とすると、<InlineMath math="\theta F(s) = |s|^{p+1} = sf(s)" /> なので、<InlineMath math="0 < \theta F(s) \le sf(s)" /> が <InlineMath math="s \ne 0" /> のとき成り立つ。<InlineMath math="p > 1" /> から、<InlineMath math="\theta = p + 1 > 2" /> である。</p>
                        <p>例えば <InlineMath math="p = 5" /> なら、<InlineMath math="f(s) = s^5" /> で、<InlineMath math="\theta = 6" /> とできる。したがって、<InlineMath math="f" /> は両方の条件を満たし、峠の補題から、非自明な解が存在する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p><InlineMath math="\mathbb{R}^2" /> の対称な閉集合 <InlineMath math="A = S^1 \cup \{(3, 0), (-3, 0)\}" />（<InlineMath math="S^1" /> は単位円周）の種数 <InlineMath math="\gamma(A)" /> を求めよ。ただし、種数は、<InlineMath math="0" /> を含まない対称な閉集合 <InlineMath math="A" /> に対して、<InlineMath math="A" /> から <InlineMath math="\mathbb{R}^k \setminus \{0\}" /> への奇写像が存在するような最小の <InlineMath math="k" /> とする。（Definition 3.5-2）</p>
                    <ExerciseSolution>
                        <p>包含写像 <InlineMath math="\iota : A \to \mathbb{R}^2 \setminus \{0\}" /> は、<InlineMath math="\iota(-x) = -\iota(x)" /> を満たす連続な奇写像である。したがって、<InlineMath math="\gamma(A) \le 2" /> である。</p>
                        <p>一方で、<InlineMath math="S^1 \subset A" /> であり、種数は、単調（<InlineMath math="B \subset A" /> ならば <InlineMath math="\gamma(B) \le \gamma(A)" />）である。<InlineMath math="S^1" /> の種数は <InlineMath math="2" /> なので、<InlineMath math="\gamma(A) \ge 2" /> である。</p>
                        <p>以上より、<InlineMath math="\gamma(A) = 2" /> である。2 点 <InlineMath math="\pm(3, 0)" /> を加えても、種数は変わらない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p><InlineMath math="\mathbb{R}^3" /> 上の偶関数 <InlineMath math="I(u) = |u|^4 - |u|^2" /> について、<InlineMath math="I" /> が下に有界で (PS) 条件を満たすことを示し、負の値をとる臨界点をすべて求めよ。また、<InlineMath math="A = \{|u| = 0.6\}" /> について、定理の仮定を確かめ、少なくとも何組の臨界点の対が得られるかを述べよ。（Theorem 3.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="r = |u|" /> とすると、<InlineMath math="I = r^4 - r^2 \ge -\dfrac{1}{4}" /> なので、下に有界である。<InlineMath math="|u| \to \infty" /> で <InlineMath math="I \to \infty" /> なので、<InlineMath math="I(u_n)" /> が有界な列は、有界である。有限次元なので、収束する部分列が存在し、(PS) 条件が成り立つ。</p>
                        <p><InlineMath math="\nabla I(u) = (4|u|^2 - 2)u" /> なので、臨界点は <InlineMath math="u = 0" /> と <InlineMath math="|u| = \dfrac{1}{\sqrt{2}}" /> である。<InlineMath math="I(0) = 0" /> で、<InlineMath math="|u| = \dfrac{1}{\sqrt{2}}" /> では <InlineMath math="I = \dfrac{1}{4} - \dfrac{1}{2} = -\dfrac{1}{4} < 0" /> なので、負の値をとる臨界点は、この球面上のすべての点である。</p>
                        <p><InlineMath math="A" /> は、<InlineMath math="0" /> を含まない対称なコンパクト集合で、球面なので <InlineMath math="\gamma(A) = 3" /> である。<InlineMath math="A" /> 上で、<InlineMath math="I = 0.6^4 - 0.6^2 = 0.1296 - 0.36 = -0.2304 < 0" /> である。したがって、定理から、<InlineMath math="I < 0" /> の臨界点の対が少なくとも 3 組ある。実際、球面 <InlineMath math="|u| = \dfrac{1}{\sqrt{2}}" /> は、無限個の対を含んでいて、結果と合っている。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="H" /> をヒルベルト空間、<InlineMath math="\Phi : H \to \mathbb{R}" /> を <InlineMath math="C^1" /> 級で、勾配 <InlineMath math="\Phi' : H \to H" /> が有界集合を相対コンパクト集合に写すとする。<InlineMath math="I(u) = \dfrac{1}{2}\|u\|^2 - \Phi(u)" /> について、有界な (PS) 列（<InlineMath math="(I(u_n))" /> が有界で <InlineMath math="I'(u_n) \to 0" />）は、収束する部分列をもつことを証明せよ。（Definition 3.2-1）</p>
                    <ExerciseSolution>
                        <p>リースの表現定理により、<InlineMath math="I'(u) = u - \Phi'(u)" /> と同一視できる。<InlineMath math="(u_n)" /> を有界な (PS) 列とする。</p>
                        <p><InlineMath math="\Phi'" /> は有界集合を相対コンパクト集合に写すので、<InlineMath math="(\Phi'(u_n))" /> は収束する部分列をもつ。その部分列を <InlineMath math="(\Phi'(u_{n_k}))" /> とし、極限を <InlineMath math="w" /> とする。</p>
                        <p><InlineMath math="u_{n_k} = I'(u_{n_k}) + \Phi'(u_{n_k})" /> であり、<InlineMath math="I'(u_{n_k}) \to 0" /> なので、<InlineMath math="u_{n_k} \to w" /> である。したがって、<InlineMath math="(u_n)" /> は収束する部分列をもつ。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="I \in C^1(X, \mathbb{R})" /> を下に有界とし、<InlineMath math="\displaystyle c = \displaystyle \inf_XI" /> で (PS)<InlineMath math="_c" /> 条件が成り立つとする。このとき、<InlineMath math="c" /> は <InlineMath math="I" /> の臨界値であることを証明せよ。（Theorem 3.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I" /> が下に有界なので、<InlineMath math="c" /> は有限である。<InlineMath math="K_c = \{u : I(u) = c, I'(u) = 0\}" /> とおき、<InlineMath math="K_c = \emptyset" /> と仮定して矛盾を導く。</p>
                        <p>(PS)<InlineMath math="_c" /> 条件が成り立ち、<InlineMath math="K_c = \emptyset" /> なので、変形補題（<InlineMath math="K_c = \emptyset" /> の場合）から、ある <InlineMath math="\varepsilon > 0" /> と連続写像 <InlineMath math="\eta : X \to X" /> があって、次が成り立つ。</p>
                        <BlockMath math="\eta(I^{c + \varepsilon}) \subset I^{c - \varepsilon}" />
                        <p><InlineMath math="c" /> は <InlineMath math="I" /> の下限なので、<InlineMath math="I(u) \le c + \varepsilon" /> となる点 <InlineMath math="u" /> が存在する。すなわち、<InlineMath math="I^{c + \varepsilon} \ne \emptyset" /> である。このとき、<InlineMath math="\eta(u) \in I^{c - \varepsilon}" /> から、<InlineMath math="\displaystyle I(\eta(u)) \le c - \varepsilon < c = \inf_XI" /> となり、下限の定義に矛盾する。</p>
                        <p>したがって、<InlineMath math="K_c \ne \emptyset" /> であり、<InlineMath math="c" /> は <InlineMath math="I" /> の臨界値である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="I \in C^1(X, \mathbb{R})" /> とし、<InlineMath math="I(0) = 0" />、ある <InlineMath math="\rho > 0" /> と <InlineMath math="\alpha > 0" /> について <InlineMath math="\|u\| = \rho" /> 上で <InlineMath math="I \ge \alpha" />、<InlineMath math="\|e\| > \rho" /> かつ <InlineMath math="I(e) \le 0" /> となる <InlineMath math="e \in X" /> があるとする。<InlineMath math="\Gamma = \{\gamma \in C([0, 1], X) : \gamma(0) = 0, \gamma(1) = e\}" /> とし、<InlineMath math="\displaystyle c = \displaystyle \inf_{\gamma \in \Gamma}\max_{t \in [0, 1]}I(\gamma(t))" /> とおく。このとき、次を証明せよ。（Theorem 3.3-2）</p>
                    <BlockMath math="\alpha \le c \le \max_{t \in [0, 1]}I(te)" />
                    <ExerciseSolution>
                        <p>上側の不等式を示す。<InlineMath math="\gamma_0(t) = te" /> は <InlineMath math="\Gamma" /> に属する連続な道なので、<InlineMath math="\displaystyle c \le \displaystyle \max_tI(\gamma_0(t)) = \max_tI(te)" /> である。</p>
                        <p>下側の不等式を示す。<InlineMath math="\gamma \in \Gamma" /> を任意にとる。関数 <InlineMath math="t \mapsto \|\gamma(t)\|" /> は連続で、<InlineMath math="t = 0" /> で <InlineMath math="0" />、<InlineMath math="t = 1" /> で <InlineMath math="\|e\| > \rho" /> である。中間値の定理から、ある <InlineMath math="t_0 \in (0, 1)" /> があって、<InlineMath math="\|\gamma(t_0)\| = \rho" /> となる。</p>
                        <p>このとき、仮定から <InlineMath math="I(\gamma(t_0)) \ge \alpha" /> なので、<InlineMath math="\displaystyle \max_tI(\gamma(t)) \ge \alpha" /> である。<InlineMath math="\gamma \in \Gamma" /> は任意なので、下限をとって <InlineMath math="c \ge \alpha" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
