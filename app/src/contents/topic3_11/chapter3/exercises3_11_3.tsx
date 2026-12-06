import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_11_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="3" number={1}>
                    <p><InlineMath math="(p, q)" /> 型テンソルの空間 <InlineMath math="T^p_q(V)" /> の定義を述べよ。また <InlineMath math="\dim V = 3" /> のとき <InlineMath math="\dim T^1_2(V)" /> を求め、内積と線形写像 <InlineMath math="V \to V" /> がそれぞれ何型のテンソルとみなせるかを答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T^p_q(V) = V^{\otimes p} \otimes (V^*)^{\otimes q}" />（<InlineMath math="V" /> を <InlineMath math="p" /> 個、<InlineMath math="V^*" /> を <InlineMath math="q" /> 個並べたテンソル積）である（Definition 3.1-1）。</p>
                        <p className="mt-4">基底 <InlineMath math="e_{i_1} \otimes \cdots \otimes e^{j_q}" /> の個数から <InlineMath math="\dim T^p_q(V) = n^{p + q}" /> なので、<InlineMath math="\dim T^1_2(V) = 3^3 = 27" /> である。</p>
                        <p className="mt-4">内積は <InlineMath math="V \times V" /> 上の双線形形式なので <InlineMath math="(0, 2)" /> 型、線形写像 <InlineMath math="V \to V" /> は <InlineMath math="V^* \times V" /> 上の双線形形式 <InlineMath math="(\psi, v) \mapsto \psi(f(v))" /> とみなせるので <InlineMath math="(1, 1)" /> 型である（Proposition 3.1-1、Example 3.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>テンソル代数 <InlineMath math="T(V)" /> とその乗法の定義を述べよ。また <InlineMath math="T(K^2)" /> で <InlineMath math="(e_1 + e_1 \otimes e_2) \otimes (1 + e_2)" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\displaystyle T(V) = \bigoplus_{k \geq 0} V^{\otimes k}" />（<InlineMath math="V^{\otimes 0} = K" />）であり、乗法は斉次元どうしでは純粋テンソルを連結する</p>
                        <BlockMath math="\begin{aligned} &(v_1 \otimes \cdots \otimes v_k) \otimes (w_1 \otimes \cdots \otimes w_l) \\ &\quad = v_1 \otimes \cdots \otimes v_k \otimes w_1 \otimes \cdots \otimes w_l \end{aligned}" />
                        <p>とし、双線形に拡張したものである（Definition 3.2-1）。</p>
                        <p className="mt-4">分配法則で展開すると</p>
                        <BlockMath math="\begin{aligned} &(e_1 + e_1 \otimes e_2) \otimes (1 + e_2) \\ &\quad = e_1 + e_1 \otimes e_2 + e_1 \otimes e_2 + e_1 \otimes e_2 \otimes e_2 \\ &\quad = e_1 + 2e_1 \otimes e_2 + e_1 \otimes e_2 \otimes e_2 \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>標数 <InlineMath math="0" /> の体上で、対称化作用素 <InlineMath math="\mathrm{Sym}" /> と交代化作用素 <InlineMath math="\mathrm{Alt}" /> の定義を述べよ。また <InlineMath math="\mathrm{Sym}(e_1 \otimes e_2)" /> と <InlineMath math="\mathrm{Alt}(e_1 \otimes e_2)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T \in V^{\otimes k}" /> に対し</p>
                        <BlockMath math="\begin{aligned} \mathrm{Sym}(T) &= \frac{1}{k!} \sum_{\sigma \in S_k} \sigma \cdot T, \\ \mathrm{Alt}(T) &= \frac{1}{k!} \sum_{\sigma \in S_k} \mathrm{sgn}(\sigma)\, \sigma \cdot T \end{aligned}" />
                        <p>である（Definition 3.3-2、Definition 3.3-3）。ここで <InlineMath math="\sigma" /> は因子の位置を入れ替える作用である（Definition 3.3-1）。</p>
                        <p className="mt-4"><InlineMath math="k = 2" /> では <InlineMath math="S_2 = \{\mathrm{id}, (1\ 2)\}" /> で、<InlineMath math="(1\ 2) \cdot (e_1 \otimes e_2) = e_2 \otimes e_1" /> なので</p>
                        <BlockMath math="\begin{aligned} \mathrm{Sym}(e_1 \otimes e_2) &= \tfrac{1}{2}(e_1 \otimes e_2 + e_2 \otimes e_1), \\ \mathrm{Alt}(e_1 \otimes e_2) &= \tfrac{1}{2}(e_1 \otimes e_2 - e_2 \otimes e_1) \end{aligned}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="3" number={4}>
                    <p><InlineMath math="\mathbb{R}^2" /> の標準内積を <InlineMath math="(0, 2)" /> 型テンソル <InlineMath math="g" />（成分 <InlineMath math="g_{ij} = \delta_{ij}" />）とみなす。新しい基底 <InlineMath math="e'_1 = e_1 + e_2" />、<InlineMath math="e'_2 = e_2" /> に関する成分 <InlineMath math="g'_{ij}" /> を、成分の変換則を用いて求めよ。また、<InlineMath math="g'_{ij} = \langle e'_i, e'_j \rangle" /> を直接計算して確かめよ。</p>
                    <ExerciseSolution>
                        <p>変換行列は <InlineMath math="P = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}" />（<InlineMath math="\displaystyle e'_j = \sum_i P^i{}_j e_i" />）である。共変添字ごとに <InlineMath math="P" /> が掛かるので（Theorem 3.1-1）、<InlineMath math="g' = P^{\mathsf{T}} g P" /> であり</p>
                        <BlockMath math="g' = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}" />
                        <p>である。直接計算すると <InlineMath math="\langle e'_1, e'_1 \rangle = \langle (1, 1), (1, 1) \rangle = 2" />、<InlineMath math="\langle e'_1, e'_2 \rangle = \langle (1, 1), (0, 1) \rangle = 1" />、<InlineMath math="\langle e'_2, e'_2 \rangle = 1" /> で一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p><InlineMath math="(1, 1)" /> 型テンソル <InlineMath math="A = e_1 \otimes e^2 \in T^1_1(\mathbb{R}^2)" /> の、問題 3.4 と同じ新しい基底 <InlineMath math="e'_1 = e_1 + e_2" />、<InlineMath math="e'_2 = e_2" /> に関する成分を求めよ。また、<InlineMath math="A" /> を線形写像 <InlineMath math="v \mapsto e^2(v)\, e_1" /> とみなして結果を確かめよ。</p>
                    <ExerciseSolution>
                        <p>成分の行列は <InlineMath math="A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" /> である。反変添字に <InlineMath math="Q = P^{-1}" />、共変添字に <InlineMath math="P" /> が掛かるので（Theorem 3.1-1）、<InlineMath math="A' = P^{-1} A P" /> である。<InlineMath math="P^{-1} = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}" />、<InlineMath math="AP = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}" /> より</p>
                        <BlockMath math="A' = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}" />
                        <p>である。すなわち</p>
                        <BlockMath math="\begin{aligned} A &= e'_1 \otimes e'^1 + e'_1 \otimes e'^2 \\ &\quad - e'_2 \otimes e'^1 - e'_2 \otimes e'^2 \end{aligned}" />
                        <p>である。線形写像としては <InlineMath math="A(e'_1) = A(e_1 + e_2) = e_1" />、<InlineMath math="A(e'_2) = A(e_2) = e_1" /> であり、<InlineMath math="e_1 = e'_1 - e'_2" /> なので、新しい基底での表現行列の各列は <InlineMath math="(1, -1)^{\mathsf{T}}" /> となり、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>線形写像 <InlineMath math="f : K^2 \to M_2(K)" /> を <InlineMath math="f(e_1) = E_{12}" />、<InlineMath math="f(e_2) = E_{21}" />（<InlineMath math="E_{ij}" /> は行列単位）で定める。<InlineMath math="f" /> を拡張する代数準同型 <InlineMath math="\tilde{f} : T(K^2) \to M_2(K)" /> について、<InlineMath math="\tilde{f}(e_1 \otimes e_2 - e_2 \otimes e_1)" /> と <InlineMath math="\tilde{f}(e_1 \otimes e_1)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.2-1 より、<InlineMath math="\tilde{f}" /> は <InlineMath math="\tilde{f}(v_1 \otimes \cdots \otimes v_k) = f(v_1) \cdots f(v_k)" /> を満たす。<InlineMath math="E_{ij} E_{kl} = \delta_{jk} E_{il}" /> を使うと</p>
                        <BlockMath math="\begin{aligned} \tilde{f}(e_1 \otimes e_2 - e_2 \otimes e_1) &= E_{12}E_{21} - E_{21}E_{12} \\ &= E_{11} - E_{22} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} \end{aligned}" />
                        <p>であり、<InlineMath math="\tilde{f}(e_1 \otimes e_1) = E_{12}^2 = 0" /> である。<InlineMath math="T(K^2)" /> では <InlineMath math="e_1 \otimes e_1 \neq 0" /> なので、<InlineMath math="\tilde{f}" /> は単射ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>標数 <InlineMath math="0" /> の体 <InlineMath math="K" /> 上で <InlineMath math="V = K^3" /> とする。<InlineMath math="\dim S^2(V)" /> と <InlineMath math="\dim A^2(V)" /> を求め、和が <InlineMath math="\dim V^{\otimes 2}" /> に等しいことを確かめよ。また <InlineMath math="T = e_1 \otimes e_2 + 2e_2 \otimes e_3" /> の <InlineMath math="\mathrm{Sym}(T)" /> と <InlineMath math="\mathrm{Alt}(T)" /> を求め、<InlineMath math="T = \mathrm{Sym}(T) + \mathrm{Alt}(T)" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>Theorem 3.3-1 より</p>
                        <BlockMath math="\dim S^2(V) = \binom{3 + 1}{2} = 6, \qquad \dim A^2(V) = \binom{3}{2} = 3" />
                        <p>であり、<InlineMath math="6 + 3 = 9 = 3^2 = \dim V^{\otimes 2}" /> である。</p>
                        <p className="mt-4">問題 3.3 と同様に計算すると</p>
                        <BlockMath math="\begin{aligned} \mathrm{Sym}(T) &= \tfrac{1}{2}(e_1 \otimes e_2 + e_2 \otimes e_1) \\ &\quad + (e_2 \otimes e_3 + e_3 \otimes e_2), \\ \mathrm{Alt}(T) &= \tfrac{1}{2}(e_1 \otimes e_2 - e_2 \otimes e_1) \\ &\quad + (e_2 \otimes e_3 - e_3 \otimes e_2) \end{aligned}" />
                        <p>である。加えると <InlineMath math="e_2 \otimes e_1" /> と <InlineMath math="e_3 \otimes e_2" /> の項が消え、<InlineMath math="e_1 \otimes e_2 + 2e_2 \otimes e_3 = T" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="3" number={8}>
                    <p>標数が <InlineMath math="2" /> でない体 <InlineMath math="K" /> 上のベクトル空間 <InlineMath math="V" /> について、<InlineMath math="V^{\otimes 2}" /> の対称テンソルの空間 <InlineMath math="S^2(V)" /> と交代テンソルの空間 <InlineMath math="A^2(V)" /> は</p>
                    <BlockMath math="V^{\otimes 2} = S^2(V) \oplus A^2(V)" />
                    <p>を満たすことを証明せよ。ここで <InlineMath math="\tau = (1\ 2)" /> として、<InlineMath math="S^2(V) = \{T \mid \tau \cdot T = T\}" />、<InlineMath math="A^2(V) = \{T \mid \tau \cdot T = -T\}" /> である。</p>
                    <ExerciseSolution>
                        <p>和であること：<InlineMath math="T \in V^{\otimes 2}" /> に対し</p>
                        <BlockMath math="T_+ = \tfrac{1}{2}(T + \tau \cdot T), \qquad T_- = \tfrac{1}{2}(T - \tau \cdot T)" />
                        <p>とおく（<InlineMath math="2" /> は可逆）。<InlineMath math="\tau^2 = \mathrm{id}" /> と Proposition 3.3-1 より <InlineMath math="\tau \cdot (\tau \cdot T) = T" /> なので、<InlineMath math="\tau \cdot T_+ = \tfrac{1}{2}(\tau \cdot T + T) = T_+" />、<InlineMath math="\tau \cdot T_- = \tfrac{1}{2}(\tau \cdot T - T) = -T_-" /> である。よって <InlineMath math="T_+ \in S^2(V)" />、<InlineMath math="T_- \in A^2(V)" /> で、<InlineMath math="T = T_+ + T_-" /> である。</p>
                        <p className="mt-4">直和であること：<InlineMath math="T \in S^2(V) \cap A^2(V)" /> なら <InlineMath math="T = \tau \cdot T = -T" /> なので <InlineMath math="2T = 0" />、すなわち <InlineMath math="T = 0" /> である。</p>
                        <p className="mt-4">以上より <InlineMath math="V^{\otimes 2} = S^2(V) \oplus A^2(V)" /> である。標数 <InlineMath math="0" /> では <InlineMath math="T_+ = \mathrm{Sym}(T)" />、<InlineMath math="T_- = \mathrm{Alt}(T)" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>標数 <InlineMath math="0" /> の体上で、<InlineMath math="k \geq 2" /> のとき <InlineMath math="V^{\otimes k}" /> 上の作用素について</p>
                    <BlockMath math="\mathrm{Sym} \circ \mathrm{Alt} = 0, \qquad \mathrm{Alt} \circ \mathrm{Sym} = 0" />
                    <p>が成り立つことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>まず、<InlineMath math="k \geq 2" /> では <InlineMath math="\displaystyle \sum_{\sigma \in S_k} \mathrm{sgn}(\sigma) = 0" /> である。実際、互換 <InlineMath math="\tau = (1\ 2)" /> を右から掛ける写像 <InlineMath math="\sigma \mapsto \sigma\tau" /> は <InlineMath math="S_k" /> の全単射で <InlineMath math="\mathrm{sgn}(\sigma\tau) = -\mathrm{sgn}(\sigma)" /> なので、和を <InlineMath math="s" /> とすると <InlineMath math="s = -s" /> となり <InlineMath math="s = 0" /> である。</p>
                        <p className="mt-4"><InlineMath math="\mathrm{Sym} \circ \mathrm{Alt} = 0" />：<InlineMath math="S = \mathrm{Alt}(T)" /> は交代テンソル（Proposition 3.3-3）なので、すべての <InlineMath math="\sigma" /> で <InlineMath math="\sigma \cdot S = \mathrm{sgn}(\sigma) S" /> である。よって</p>
                        <BlockMath math="\mathrm{Sym}(S) = \frac{1}{k!} \sum_{\sigma} \mathrm{sgn}(\sigma)\, S = 0" />
                        <p>である。</p>
                        <p className="mt-4"><InlineMath math="\mathrm{Alt} \circ \mathrm{Sym} = 0" />：<InlineMath math="R = \mathrm{Sym}(T)" /> は対称テンソル（Proposition 3.3-2）なので <InlineMath math="\sigma \cdot R = R" /> であり、</p>
                        <BlockMath math="\mathrm{Alt}(R) = \frac{1}{k!} \sum_{\sigma} \mathrm{sgn}(\sigma)\, R = 0" />
                        <p>である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p><InlineMath math="K" /> 上の代数 <InlineMath math="B" /> と線形写像 <InlineMath math="j : V \to B" /> の組が次の性質をもつとする：任意の代数 <InlineMath math="A" /> と線形写像 <InlineMath math="f : V \to A" /> に対し、<InlineMath math="g \circ j = f" /> を満たす代数準同型 <InlineMath math="g : B \to A" /> がただ一つ存在する。このとき、<InlineMath math="\Phi|_V = j" /> を満たす代数同型 <InlineMath math="\Phi : T(V) \to B" /> が存在することを示せ。ただし、<InlineMath math="T(V)" /> と包含 <InlineMath math="V \subset T(V)" /> も同じ性質をもつ（Theorem 3.2-1）ことは用いてよい。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="T(V)" /> の普遍性を <InlineMath math="A = B" />、<InlineMath math="f = j" /> に適用して、<InlineMath math="\Phi|_V = j" /> を満たす代数準同型 <InlineMath math="\Phi : T(V) \to B" /> を得る。<InlineMath math="B" /> の性質を <InlineMath math="A = T(V)" />、<InlineMath math="f" /> = 包含 <InlineMath math="V \to T(V)" /> に適用して、<InlineMath math="\Psi \circ j = \mathrm{incl}" /> を満たす代数準同型 <InlineMath math="\Psi : B \to T(V)" /> を得る。</p>
                        <p className="mt-4"><InlineMath math="\Psi \circ \Phi : T(V) \to T(V)" /> は代数準同型で、<InlineMath math="v \in V" /> について <InlineMath math="\Psi(\Phi(v)) = \Psi(j(v)) = v" /> を満たす。恒等写像 <InlineMath math="\mathrm{id}_{T(V)}" /> も同じ条件を満たす代数準同型なので、<InlineMath math="T(V)" /> の普遍性における一意性（<InlineMath math="A = T(V)" />、<InlineMath math="f" /> = 包含）から <InlineMath math="\Psi \circ \Phi = \mathrm{id}_{T(V)}" /> である。</p>
                        <p className="mt-4">同様に <InlineMath math="\Phi \circ \Psi : B \to B" /> は <InlineMath math="\Phi(\Psi(j(v))) = \Phi(v) = j(v)" /> を満たす代数準同型で、<InlineMath math="\mathrm{id}_B" /> も同じ条件を満たすので、<InlineMath math="B" /> の性質における一意性（<InlineMath math="A = B" />、<InlineMath math="f = j" />）から <InlineMath math="\Phi \circ \Psi = \mathrm{id}_B" /> である。</p>
                        <p className="mt-4">よって <InlineMath math="\Phi" /> は逆写像 <InlineMath math="\Psi" /> をもつ代数同型である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
