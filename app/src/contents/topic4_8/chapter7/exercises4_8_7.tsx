import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises4_8_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="7" number={1}>
                    <p>初期値鋭敏依存性とデバニーの意味のカオスの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>ある <InlineMath math="\delta_0>0" /> が存在して、任意の <InlineMath math="x" /> と <InlineMath math="\varepsilon>0" /> に対し、<InlineMath math="d(x,y)<\varepsilon" /> かつ <InlineMath math="d(f^n(x),f^n(y))\ge\delta_0" /> となる <InlineMath math="y" /> と <InlineMath math="n" /> が存在するとき、鋭敏性をもつという（Definition 7.1-1）。デバニーの意味のカオスは、位相的推移性、周期点の稠密性、鋭敏性の3条件を満たすことである（Definition 7.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>1次元写像のリャプノフ指数の定義を述べ、テント写像 <InlineMath math="T(x) = \min(2x,2-2x)" /> の指数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle\lambda(x) = \lim_{n\to\infty}\frac1n\sum_{k=0}^{n-1}\log|f'(f^k(x))|" /> である（Definition 7.2-1）。テント写像では、<InlineMath math="1/2" /> を通らない軌道上で <InlineMath math="|T'| = 2" /> なので、<InlineMath math="\lambda = \log2" /> である（Example 7.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>馬蹄写像の不変集合 <InlineMath math="\Lambda" /> 上の力学は、何と共役か。また、そこから何が従うか。</p>
                    <ExerciseSolution>
                        <p>行き先の対応により、<InlineMath math="F|_\Lambda" /> は、2つのシンボルの両側シフト <InlineMath math="(\Sigma,\sigma)" /> と位相共役である（Theorem 7.3-1）。したがって、周期点の稠密性、推移性、鋭敏性が従い、デバニーの意味でカオス的である（Corollary 7.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="7" number={4}>
                    <p>ロジスティック写像 <InlineMath math="f(x) = \mu x(1-x)" /> の <InlineMath math="\mu = 3.2" /> での周期2の軌道 <InlineMath math="\{p,q\}" /> について、リャプノフ指数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p,q" /> は <InlineMath math="p+q = (\mu+1)/\mu" />、<InlineMath math="pq = (\mu+1)/\mu^2" /> を満たす（周期2の軌道）。<InlineMath math="(f^2)'(p) = f'(p)f'(q) = \mu^2(1-2p)(1-2q)" /> で、次が成り立つ。</p>
                        <BlockMath math="\begin{aligned}(1-2p)(1-2q) &= 1-2(p+q)+4pq\\&= 1-\frac{2(\mu+1)}{\mu}+\frac{4(\mu+1)}{\mu^2}\end{aligned}" />
                        <p>よって <InlineMath math="(f^2)'(p) = \mu^2-2\mu(\mu+1)+4(\mu+1) = -\mu^2+2\mu+4" /> で、<InlineMath math="\mu = 3.2" /> では <InlineMath math="-10.24+6.4+4 = 0.16" /> である。Proposition 7.2-1 (1) により、<InlineMath math="\lambda = \tfrac12\log0.16 = \log0.4<0" /> で、周期軌道は吸引的である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>円周上の写像 <InlineMath math="T_3(x) = 3x\bmod1" /> について、すべての点でのリャプノフ指数を求めよ。また、円周上の <InlineMath math="C^1" /> 級写像 <InlineMath math="f" /> が、すべての点で <InlineMath math="|f'| \ge \rho > 1" /> を満たすならば初期値鋭敏依存性をもつこと（Proposition 7.2-2）を用いて、<InlineMath math="T_3" /> の鋭敏性定数を1つ与えよ（証明では、<InlineMath math="M = \max|f'|" /> として <InlineMath math="r = 1/(2M)" /> をとる）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T_3' = 3" /> なので、すべての点で <InlineMath math="\lambda = \log3" /> である。<InlineMath math="\rho = 3" />、<InlineMath math="M = 3" /> で、Proposition 7.2-2 の鋭敏性定数は <InlineMath math="r = 1/(2M) = 1/6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="A = \begin{pmatrix}1&1\\1&0\end{pmatrix}" /> が定める <InlineMath math="T^2" /> 上の写像のリャプノフ指数を求めよ（Example 7.2-4 と同様に）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A" /> は対称で、固有値は <InlineMath math="\varphi = (1+\sqrt5)/2" /> と <InlineMath math="-\varphi^{-1}" /> である。固有ベクトルは直交するので、<InlineMath math="v = \alpha e_u+\beta e_s" /> に対し、<InlineMath math="\|A^nv\|^2 = \alpha^2\varphi^{2n}+\beta^2\varphi^{-2n}" /> である。したがって、<InlineMath math="\alpha\ne0" /> のとき <InlineMath math="\lambda = \log\varphi" />、<InlineMath math="\alpha = 0" /> のとき <InlineMath math="\lambda = -\log\varphi" /> である。指数の和は <InlineMath math="0 = \log|\det A|" /> で、<InlineMath math="\det A = -1" /> と整合する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>馬蹄写像 <InlineMath math="F" /> の行き先が <InlineMath math="(\ldots0101\ldots)" />（<InlineMath math="s_0 = 0,\ s_1 = 1" /> の周期列）となる点 <InlineMath math="p\in\Lambda" /> の座標を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="p = (x,y)\in H_0" />、<InlineMath math="F(p)\in H_1" />、<InlineMath math="F^2(p) = p" /> である。<InlineMath math="F(p) = (x/3,3y)" /> で、<InlineMath math="F^2(p) = F(x/3,3y)" /> は <InlineMath math="H_1" /> 上の式から <InlineMath math="(1-x/9,\ 3-9y)" /> である。<InlineMath math="F^2(p) = p" /> より <InlineMath math="x = 9/10" />、<InlineMath math="y = 3/10" /> である。確認すると、<InlineMath math="p\in H_0" />（<InlineMath math="y\le1/3" />）、<InlineMath math="F(p) = (3/10,9/10)\in H_1" />（<InlineMath math="9/10\ge2/3" />）で、<InlineMath math="F^2(p) = (1-1/10,\ 3-27/10) = p" /> を満たす。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="7" number={8}>
                    <p><InlineMath math="h:X\to Y" /> を位相空間の間の同相写像とし、<InlineMath math="g\circ h = h\circ f" /> が成り立つとする。<InlineMath math="f" /> が位相的推移的で、周期点が <InlineMath math="X" /> で稠密ならば、<InlineMath math="g" /> も位相的推移的で、周期点が <InlineMath math="Y" /> で稠密であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>推移性：<InlineMath math="U',V'\subset Y" /> を空でない開集合とする。<InlineMath math="h^{-1}(U'),h^{-1}(V')" /> は、<InlineMath math="X" /> の空でない開集合なので、ある <InlineMath math="n\ge1" /> について、<InlineMath math="f^n(h^{-1}(U'))\cap h^{-1}(V')\ne\emptyset" /> である。点 <InlineMath math="z" /> がこの集合に属するとして、<InlineMath math="h" /> で写すと、<InlineMath math="g^n\circ h = h\circ f^n" /> から <InlineMath math="h(z)\in g^n(U')\cap V'" /> である。よって <InlineMath math="g" /> は推移的である。</p>
                        <p>周期点：<InlineMath math="p" /> が <InlineMath math="f" /> の周期 <InlineMath math="n" /> の周期点なら、<InlineMath math="g^n(h(p)) = h(f^n(p)) = h(p)" /> で、<InlineMath math="h(p)" /> は <InlineMath math="g" /> の周期点である。周期点全体 <InlineMath math="P" /> は <InlineMath math="X" /> で稠密で、<InlineMath math="h" /> は連続な全射なので、<InlineMath math="h(P)" /> は <InlineMath math="Y" /> で稠密である。<InlineMath math="h(P)" /> は <InlineMath math="g" /> の周期点の集合に含まれるので、その集合も稠密である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>ローレンツ方程式の流れ <InlineMath math="\varphi_t" /> と、有界な開集合 <InlineMath math="U" /> で、すべての <InlineMath math="t>0" /> について <InlineMath math="\varphi_t(\overline U)\subset\overline U" /> を満たすものがあるとする。アトラクター <InlineMath math="\displaystyle A = \bigcap_{t\ge0}\varphi_t(\overline U)" /> のルベーグ測度が <InlineMath math="0" /> であることを証明せよ（Proposition 7.4-3）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="A\subset\varphi_t(\overline U)" /> がすべての <InlineMath math="t\ge0" /> で成り立つ。ベクトル場の発散が <InlineMath math="-(\sigma+1+b)" /> で一定なので、リウヴィルの公式により、<InlineMath math="\varphi_t" /> は、体積を <InlineMath math="e^{-(\sigma+1+b)t}" /> 倍にする（変数変換の公式）。したがって、次が成り立つ。</p>
                        <BlockMath math="\mathrm{vol}(A)\le\mathrm{vol}(\varphi_t(\overline U)) = e^{-(\sigma+1+b)t}\,\mathrm{vol}(\overline U)" />
                        <p><InlineMath math="\mathrm{vol}(\overline U)" /> は有限（<InlineMath math="U" /> は有界）で、<InlineMath math="t\to\infty" /> で右辺は <InlineMath math="0" /> に収束するので、<InlineMath math="\mathrm{vol}(A) = 0" /> である。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p>両側記号空間 <InlineMath math="\Sigma = \{0,1\}^{\mathbb{Z}}" /> が、孤立点をもたず、相異なる任意の2点が、開かつ閉な集合で分離されることを証明せよ（したがって、馬蹄の不変集合 <InlineMath math="\Lambda" /> も同じ性質をもつ）。</p>
                    <ExerciseSolution>
                        <p>整数 <InlineMath math="n" /> と記号の列 <InlineMath math="w_{-n},\ldots,w_n" /> に対し、筒集合 <InlineMath math="[w] = \{s : s_i = w_i\ (|i|\le n)\}" /> を考える。<InlineMath math="s\in[w]" /> のとき、<InlineMath math="d(s,t)<2^{-n}" /> ならば <InlineMath math="t\in[w]" /> なので、<InlineMath math="[w]" /> は開集合である。補集合は、他の筒集合の和集合なので開で、<InlineMath math="[w]" /> は閉でもある。</p>
                        <p><InlineMath math="s\ne t" /> なら、<InlineMath math="s_n\ne t_n" /> となる <InlineMath math="n" /> があるので、<InlineMath math="s\in[s_n]_n = \{u : u_n = s_n\}" /> で、<InlineMath math="t\notin[s_n]_n" /> である。この集合は、開かつ閉で、<InlineMath math="s,t" /> を分離する。</p>
                        <p>孤立点がないこと：任意の <InlineMath math="s" /> と <InlineMath math="n" /> に対し、<InlineMath math="s" /> と第 <InlineMath math="n+1" /> 成分のみ異なる列 <InlineMath math="t" /> は、<InlineMath math="t\ne s" /> かつ <InlineMath math="d(s,t) = 2^{-(n+1)}" /> である。よって、<InlineMath math="s" /> の任意の近傍に <InlineMath math="s" /> 以外の点があり、<InlineMath math="s" /> は孤立点でない。<InlineMath math="\Lambda" /> は <InlineMath math="\Sigma" /> と同相（Theorem 7.3-1）なので、同じ性質をもつ。</p>
                        <div className="text-right text-slate-500 dark:text-slate-400">
                            <InlineMath math="\square" />
                        </div>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
