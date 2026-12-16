import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_6_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="5" number={1}>
                    <p>ラグランジアン <InlineMath math="F(x, u, u')" /> に対する一般化運動量とハミルトニアンの定義を述べよ。また、<InlineMath math="F = \frac{1}{2}u'^2 - \frac{1}{2}u^2" /> のハミルトニアンを求めよ。</p>
                    <ExerciseSolution>
                        <p>一般化運動量は <InlineMath math="p = F_{u'}(x, u, u')" /> である（Definition 5.1-1）。<InlineMath math="F_{u'u'} > 0" /> のもとで <InlineMath math="p = F_{u'}" /> を <InlineMath math="u' = \psi(x, u, p)" /> と解き、<InlineMath math="H = p\psi - F(x, u, \psi)" /> をハミルトニアンという（Definition 5.1-2）。</p>
                        <p className="mt-4">与えられた <InlineMath math="F" /> では <InlineMath math="p = u'" />、<InlineMath math="\psi = p" /> なので</p>
                        <BlockMath math="H = p^2 - \frac{1}{2}p^2 + \frac{1}{2}u^2 = \frac{1}{2}(p^2 + u^2)" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>ハミルトニアン <InlineMath math="H(x, u, p)" /> に対するハミルトンの正準方程式を書け。また、<InlineMath math="H = \frac{1}{2}p^2 + \frac{1}{4}u^4" /> の正準方程式を書き、<InlineMath math="u" /> の満たす 2 階の方程式を求めよ。</p>
                    <ExerciseSolution>
                        <p>正準方程式は <InlineMath math="u' = H_p" />、<InlineMath math="p' = -H_u" /> である（Theorem 5.2-1）。与えられた <InlineMath math="H" /> では <InlineMath math="H_p = p" />、<InlineMath math="H_u = u^3" /> なので</p>
                        <BlockMath math="u' = p, \qquad p' = -u^3" />
                        <p>である。第 1 式を微分して第 2 式に代入すると <InlineMath math="u'' = -u^3" /> となる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>ポアソン括弧 <InlineMath math="\{f, g\}" /> の定義を述べよ。また、<InlineMath math="\{u^2, p\}" /> と <InlineMath math="\{up, u\}" /> を計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\{f, g\} = f_ug_p - f_pg_u" /> である（Definition 5.2-1）。</p>
                        <p className="mt-4"><InlineMath math="f = u^2" />、<InlineMath math="g = p" /> では <InlineMath math="f_u = 2u" />、<InlineMath math="f_p = 0" />、<InlineMath math="g_p = 1" /> なので <InlineMath math="\{u^2, p\} = 2u" /> である。</p>
                        <p className="mt-4"><InlineMath math="f = up" />、<InlineMath math="g = u" /> では <InlineMath math="f_u = p" />、<InlineMath math="f_p = u" />、<InlineMath math="g_u = 1" />、<InlineMath math="g_p = 0" /> なので</p>
                        <BlockMath math="\{up, u\} = p \cdot 0 - u \cdot 1 = -u" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="5" number={4}>
                    <p>相対論的な自由粒子のラグランジアン <InlineMath math="F = -mc^2\sqrt{1 - v^2/c^2}" />（<InlineMath math="v = u'" />、<InlineMath math="|v| < c" />、<InlineMath math="m, c > 0" />）について、<InlineMath math="F_{vv} > 0" /> を確かめ、一般化運動量とハミルトニアンを求めよ。ハミルトニアンは <InlineMath math="p" /> の関数として表せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\gamma = (1 - v^2/c^2)^{-1/2}" /> とおくと、<InlineMath math="\frac{d\gamma}{dv} = \gamma^3v/c^2" /> である。</p>
                        <BlockMath math="p = F_v = mc^2 \cdot \frac{v/c^2}{\sqrt{1 - v^2/c^2}} = m\gamma v" />
                        <p>で、さらに微分すると</p>
                        <BlockMath math="\begin{aligned} F_{vv} &= m\gamma + mv\cdot\frac{\gamma^3v}{c^2} \\ &= m\gamma^3\Big(1 - \frac{v^2}{c^2} + \frac{v^2}{c^2}\Big) = m\gamma^3 > 0 \end{aligned}" />
                        <p>である。<InlineMath math="v \mapsto m\gamma v" /> は <InlineMath math="(-c, c)" /> から <InlineMath math="\mathbb{R}" /> への狭義単調増加な全単射である。ハミルトニアンは</p>
                        <BlockMath math="\begin{aligned} H &= pv - F = m\gamma v^2 + \frac{mc^2}{\gamma} \\ &= m\gamma\Big(v^2 + c^2 - v^2\Big) = m\gamma c^2 \end{aligned}" />
                        <p>である。一方</p>
                        <BlockMath math="\begin{aligned} p^2c^2 + m^2c^4 &= m^2c^4\Big(\frac{\gamma^2v^2}{c^2} + 1\Big) \\ &= m^2c^4\gamma^2 \end{aligned}" />
                        <p>（<InlineMath math="\gamma^2 - 1 = \gamma^2v^2/c^2" /> を使った）なので</p>
                        <BlockMath math="H = \sqrt{p^2c^2 + m^2c^4}" />
                        <p>である。<InlineMath math="p = 0" /> では静止エネルギー <InlineMath math="mc^2" /> になる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="F(q) = e^q" /> のルジャンドル変換 <InlineMath math="H(p)" />（<InlineMath math="p > 0" />）を求めよ。さらに、<InlineMath math="H" /> をもう一度ルジャンドル変換すると <InlineMath math="F" /> に戻ることを確かめ、すべての <InlineMath math="q \in \mathbb{R}" />、<InlineMath math="p > 0" /> で成り立つ不等式 <InlineMath math="pq \le e^q + p\log p - p" /> を導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="F'(q) = e^q" />、<InlineMath math="F''(q) = e^q > 0" /> で、<InlineMath math="F'" /> は <InlineMath math="\mathbb{R}" /> から <InlineMath math="(0, \infty)" /> への全単射である。<InlineMath math="e^q = p" /> を解くと <InlineMath math="q = \log p" /> なので</p>
                        <BlockMath math="H(p) = p\log p - e^{\log p} = p\log p - p" />
                        <p>である。<InlineMath math="H'(p) = \log p" /> で、<InlineMath math="\log p = q" /> を解くと <InlineMath math="p = e^q" /> なので</p>
                        <BlockMath math="qp - H(p) = qe^q - (qe^q - e^q) = e^q" />
                        <p>となり、<InlineMath math="F" /> に戻る（Proposition 5.1-2）。</p>
                        <p className="mt-4">不等式について、<InlineMath math="p > 0" /> を固定し <InlineMath math="g(q) = pq - e^q" /> とおく。<InlineMath math="g''(q) = -e^q < 0" /> なので <InlineMath math="g" /> は凹関数で、<InlineMath math="g'(q) = p - e^q = 0" /> となる <InlineMath math="q = \log p" /> で最大値 <InlineMath math="g(\log p) = p\log p - p = H(p)" /> をとる。よって <InlineMath math="pq - e^q \le p\log p - p" />、すなわち <InlineMath math="pq \le e^q + p\log p - p" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="C^1" /> 級関数 <InlineMath math="f, g, h" /> に対し、ライプニッツ則 <InlineMath math="\{f, gh\} = \{f, g\}h + g\{f, h\}" /> を示せ。また、<InlineMath math="H = \frac{1}{2}(p^2 + u^2)" /> の正準方程式の解に沿って、<InlineMath math="up" /> の導関数を求めよ。</p>
                    <ExerciseSolution>
                        <p>積の微分 <InlineMath math="(gh)_u = g_uh + gh_u" />、<InlineMath math="(gh)_p = g_ph + gh_p" /> から</p>
                        <BlockMath math="\begin{aligned} \{f, gh\} &= f_u(gh)_p - f_p(gh)_u \\ &= (f_ug_p - f_pg_u)h \\ &\quad + g(f_uh_p - f_ph_u) \\ &= \{f, g\}h + g\{f, h\} \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4"><InlineMath math="up" /> と <InlineMath math="H" /> は <InlineMath math="x" /> を含まないので、Proposition 5.2-1 から <InlineMath math="\frac{d}{dx}(up) = \{up, H\}" /> である。ポアソン括弧の反対称性とライプニッツ則、および <InlineMath math="\{u, H\} = H_p = p" />、<InlineMath math="\{p, H\} = -H_u = -u" /> から</p>
                        <BlockMath math="\begin{aligned} \{up, H\} &= -\{H, up\} \\ &= -\{H, u\}p - u\{H, p\} \\ &= \{u, H\}p + u\{p, H\} \\ &= p^2 - u^2 \end{aligned}" />
                        <p>である。実際、解 <InlineMath math="u = A\cos x" />、<InlineMath math="p = -A\sin x" /> では <InlineMath math="up = -\frac{A^2}{2}\sin 2x" /> の導関数は <InlineMath math="-A^2\cos 2x = p^2 - u^2" /> で、一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>一様磁場中の荷電粒子のラグランジアン <InlineMath math="L = \frac{m}{2}(\dot{x}^2 + \dot{y}^2) + \frac{eB}{2}(x\dot{y} - y\dot{x})" /> について、ハミルトニアンを正準運動量 <InlineMath math="(p_x, p_y)" /> と座標で表せ。また、その値が運動エネルギー <InlineMath math="\frac{m}{2}(\dot{x}^2 + \dot{y}^2)" /> に等しいことを示し、粒子の速さが一定であることを導け（Example 5.3-3）。</p>
                    <ExerciseSolution>
                        <p>正準運動量は <InlineMath math="p_x = m\dot{x} - \frac{eB}{2}y" />、<InlineMath math="p_y = m\dot{y} + \frac{eB}{2}x" /> である。これを解くと</p>
                        <BlockMath math="\begin{aligned} \dot{x} &= \frac{1}{m}\Big(p_x + \frac{eB}{2}y\Big), \\ \dot{y} &= \frac{1}{m}\Big(p_y - \frac{eB}{2}x\Big) \end{aligned}" />
                        <p>である。<InlineMath math="H = p_x\dot{x} + p_y\dot{y} - L" /> に代入する。</p>
                        <BlockMath math="\begin{aligned} p_x\dot{x} + p_y\dot{y} &= m(\dot{x}^2 + \dot{y}^2) \\ &\quad + \frac{eB}{2}(x\dot{y} - y\dot{x}) \end{aligned}" />
                        <p>なので、<InlineMath math="H = \frac{m}{2}(\dot{x}^2 + \dot{y}^2)" /> である。<InlineMath math="p" /> で表すと</p>
                        <BlockMath math="\begin{aligned} H &= \frac{1}{2m}\Big(p_x + \frac{eB}{2}y\Big)^2 \\ &\quad + \frac{1}{2m}\Big(p_y - \frac{eB}{2}x\Big)^2 \end{aligned}" />
                        <p>である。<InlineMath math="H" /> は <InlineMath math="t" /> を含まないので、Corollary 5.2-1（多自由度でも Proposition 5.2-1 と同じ連鎖律の計算で成り立つ）から <InlineMath math="H" /> は保存される。よって <InlineMath math="\dot{x}^2 + \dot{y}^2" /> は一定で、速さは一定である。磁場は粒子に仕事をしない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={8}>
                    <p>質量 <InlineMath math="m" /> の粒子が一定の力 <InlineMath math="-mg" /> を受けるとき、<InlineMath math="H = p^2/(2m) + mgq" /> である。ハミルトン＝ヤコビ方程式を書き、<InlineMath math="S = R(q) - \alpha t" /> とおいて <InlineMath math="R'(q)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>Definition 5.4-2 より、方程式は次のようになる。</p>
                        <BlockMath math="S_t + \frac{S_q^2}{2m} + mgq = 0" />
                        <p><InlineMath math="S = R(q) - \alpha t" /> を代入すると <InlineMath math="R'^2/(2m) + mgq = \alpha" /> となる。よって <InlineMath math="R'(q) = \pm \sqrt{2m (\alpha - mgq)}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="f, g, h" /> を <InlineMath math="(u, p)" /> の <InlineMath math="C^2" /> 級関数とする。ポアソン括弧についてヤコビ恒等式</p>
                    <BlockMath math="\{f, \{g, h\}\} + \{g, \{h, f\}\} + \{h, \{f, g\}\} = 0" />
                    <p>を証明せよ。さらに、<InlineMath math="H(u, p)" /> が <InlineMath math="C^2" /> 級で、<InlineMath math="C^2" /> 級関数 <InlineMath math="f, g" /> が正準方程式の保存量（<InlineMath math="\{f, H\} = \{g, H\} = 0" />）ならば、<InlineMath math="\{f, g\}" /> も <InlineMath math="\{\{f, g\}, H\} = 0" /> を満たすことを示せ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（各項の形）</b> 左辺の各項は、1 つの関数の 2 階偏導関数と、他の 2 つの関数の 1 階偏導関数の積の和である。そこで、<InlineMath math="h" /> の 2 階偏導関数を含む項だけを集め、それが打ち消し合うことを示す。<InlineMath math="f" />、<InlineMath math="g" /> についても同様なので（3 項の和は巡回置換で不変）、これで恒等式が従う。</p>
                        <p className="mt-4"><b>Step 2（第 1 項）</b> <InlineMath math="\{g, h\} = g_uh_p - g_ph_u" /> なので、<InlineMath math="\{f, \{g, h\}\} = f_u\{g, h\}_p - f_p\{g, h\}_u" /> のうち <InlineMath math="h" /> の 2 階偏導関数を含む部分は</p>
                        <BlockMath math="\begin{aligned} &f_u(g_uh_{pp} - g_ph_{up}) - f_p(g_uh_{pu} - g_ph_{uu}) \\ &= h_{pp}f_ug_u - h_{up}(f_ug_p + f_pg_u) \\ &\quad + h_{uu}f_pg_p \end{aligned}" />
                        <p>である（<InlineMath math="h_{up} = h_{pu}" /> を使った）。</p>
                        <p className="mt-4"><b>Step 3（第 2 項）</b> <InlineMath math="\{h, f\} = h_uf_p - h_pf_u" /> なので、<InlineMath math="\{g, \{h, f\}\}" /> のうち <InlineMath math="h" /> の 2 階偏導関数を含む部分は</p>
                        <BlockMath math="\begin{aligned} &g_u(h_{up}f_p - h_{pp}f_u) - g_p(h_{uu}f_p - h_{pu}f_u) \\ &= -h_{pp}f_ug_u + h_{up}(f_pg_u + f_ug_p) \\ &\quad - h_{uu}f_pg_p \end{aligned}" />
                        <p>で、Step 2 の式と和をとると 0 になる。第 3 項 <InlineMath math="\{h, \{f, g\}\} = h_u\{f, g\}_p - h_p\{f, g\}_u" /> は <InlineMath math="h" /> の 1 階偏導関数しか含まない。よって <InlineMath math="h" /> の 2 階偏導関数を含む項の総和は 0 である。Step 1 から、ヤコビ恒等式が成り立つ。</p>
                        <p className="mt-4"><b>Step 4（保存量）</b> ヤコビ恒等式で <InlineMath math="h = H" /> とすると</p>
                        <BlockMath math="\{f, \{g, H\}\} + \{g, \{H, f\}\} + \{H, \{f, g\}\} = 0" />
                        <p>である。仮定から <InlineMath math="\{g, H\} = 0" />、<InlineMath math="\{H, f\} = -\{f, H\} = 0" /> なので、最初の 2 項は 0 の関数とのポアソン括弧で 0 になる。よって <InlineMath math="\{H, \{f, g\}\} = 0" />、すなわち <InlineMath math="\{\{f, g\}, H\} = 0" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="F \in C^2(\mathbb{R})" /> は <InlineMath math="F'' > 0" /> を満たし、<InlineMath math="F'" /> は <InlineMath math="\mathbb{R}" /> から開区間 <InlineMath math="I" /> への全単射であるとする。<InlineMath math="F" /> のルジャンドル変換を <InlineMath math="H(p) = p\psi(p) - F(\psi(p))" />（<InlineMath math="\psi" /> は <InlineMath math="F'" /> の逆関数、<InlineMath math="p \in I" />）とする。次を証明せよ。</p>
                    <p>(1) すべての <InlineMath math="p \in I" /> で <InlineMath math="\displaystyle H(p) = \max_{q \in \mathbb{R}}\big(pq - F(q)\big)" /> であり、最大値をとる <InlineMath math="q" /> は <InlineMath math="\psi(p)" /> だけである。</p>
                    <p>(2) すべての <InlineMath math="q \in \mathbb{R}" />、<InlineMath math="p \in I" /> で <InlineMath math="pq \le F(q) + H(p)" /> が成り立ち、等号は <InlineMath math="p = F'(q)" /> のときに限る。</p>
                    <p>(3) <InlineMath math="H" /> は <InlineMath math="I" /> 上の凸関数である。ただし、(3) では <InlineMath math="H" /> の微分可能性を使わずに示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="p \in I" /> を固定し、<InlineMath math="g(q) = pq - F(q)" /> とおく。<InlineMath math="g'(q) = p - F'(q)" /> で、<InlineMath math="F'" /> は狭義単調増加なので、<InlineMath math="g'" /> は狭義単調減少で、<InlineMath math="q = \psi(p)" /> でのみ 0 になる。したがって <InlineMath math="q < \psi(p)" /> で <InlineMath math="g' > 0" />、<InlineMath math="q > \psi(p)" /> で <InlineMath math="g' < 0" /> であり、<InlineMath math="g" /> は <InlineMath math="(-\infty, \psi(p)]" /> で狭義増加、<InlineMath math="[\psi(p), \infty)" /> で狭義減少である。よって <InlineMath math="g" /> は <InlineMath math="q = \psi(p)" /> でのみ最大値をとり、その値は <InlineMath math="g(\psi(p)) = H(p)" /> である。</p>
                        <p className="mt-4">(2) (1) から <InlineMath math="pq - F(q) \le H(p)" /> で、等号は <InlineMath math="q = \psi(p)" />、すなわち <InlineMath math="F'(q) = p" /> のときに限る。</p>
                        <p className="mt-4">(3) <InlineMath math="p_1, p_2 \in I" />、<InlineMath math="0 \le t \le 1" /> とし、<InlineMath math="p = tp_1 + (1 - t)p_2" /> とおく（<InlineMath math="I" /> は区間なので <InlineMath math="p \in I" />）。<InlineMath math="q = \psi(p)" /> に (1) を適用すると</p>
                        <BlockMath math="\begin{aligned} H(p) &= pq - F(q) \\ &= t\big(p_1q - F(q)\big) \\ &\quad + (1 - t)\big(p_2q - F(q)\big) \end{aligned}" />
                        <p>である。(2) から <InlineMath math="p_iq - F(q) \le H(p_i)" />（<InlineMath math="i = 1, 2" />）なので</p>
                        <BlockMath math="H(p) \le tH(p_1) + (1 - t)H(p_2)" />
                        <p>が成り立つ。よって <InlineMath math="H" /> は凸関数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={11}>
                    <p><InlineMath math="m > 0" /> とし、<InlineMath math="V \in C^1(\mathbb{R})" /> は <InlineMath math="|u| \to \infty" /> で <InlineMath math="V(u) \to \infty" /> を満たすとする。<InlineMath math="H = \frac{p^2}{2m} + V(u)" /> の正準方程式の解 <InlineMath math="(u(x), p(x))" /> が区間 <InlineMath math="J" /> 上で定義されているとき、<InlineMath math="(u, p)" /> は <InlineMath math="J" /> 上で有界であることを証明せよ。また、その上界を初期値 <InlineMath math="(u(x_0), p(x_0))" /> で決まる量で与えよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（エネルギー保存）</b> <InlineMath math="H" /> は <InlineMath math="x" /> を含まないので、Corollary 5.2-1 から <InlineMath math="J" /> 上で</p>
                        <BlockMath math="\frac{p(x)^2}{2m} + V(u(x)) = E" />
                        <p>が成り立つ。ここで <InlineMath math="E = \frac{p(x_0)^2}{2m} + V(u(x_0))" /> は初期値で決まる定数である。</p>
                        <p className="mt-4"><b>Step 2（<InlineMath math="V" /> は下に有界）</b> <InlineMath math="V(u) \to \infty" /> なので、<InlineMath math="|u| \ge R_0" /> で <InlineMath math="V(u) \ge V(0)" /> となる <InlineMath math="R_0 > 0" /> がある。<InlineMath math="V" /> は連続なので有界閉区間 <InlineMath math="[-R_0, R_0]" /> で最小値 <InlineMath math="V_*" /> をとり、<InlineMath math="V_* \le V(0)" /> から <InlineMath math="\mathbb{R}" /> 全体で <InlineMath math="V \ge V_*" /> である。</p>
                        <p className="mt-4"><b>Step 3（<InlineMath math="u" /> の有界性）</b> 同様に、<InlineMath math="|u| \ge R" /> で <InlineMath math="V(u) > E" /> となる <InlineMath math="R > 0" /> がとれる。Step 1 から <InlineMath math="V(u(x)) = E - \frac{p(x)^2}{2m} \le E" /> なので、すべての <InlineMath math="x \in J" /> で <InlineMath math="|u(x)| < R" /> である。</p>
                        <p className="mt-4"><b>Step 4（<InlineMath math="p" /> の有界性）</b> Step 1、Step 2 から</p>
                        <BlockMath math="\frac{p(x)^2}{2m} = E - V(u(x)) \le E - V_*" />
                        <p>なので <InlineMath math="|p(x)| \le \sqrt{2m(E - V_*)}" /> である。<InlineMath math="R" /> と <InlineMath math="E" /> は初期値から決まるので、上界も初期値で決まる。</p>
                        <p className="mt-4">解が有界な集合にとどまるので、常微分方程式の解の延長定理により、解は <InlineMath math="\mathbb{R}" /> 全体に延長できる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="5" number={12}>
                    <p><InlineMath math="W(q, P) = q P + \varepsilon G(q, P)" /> を母関数とする変換について、<InlineMath math="\varepsilon" /> の1次の範囲で <InlineMath math="Q - q = \varepsilon\, G_p" />、<InlineMath math="P - p = -\varepsilon\, G_q" /> となることを示せ。ここで <InlineMath math="G_p, G_q" /> は <InlineMath math="(q, p)" /> での値とする。</p>
                    <ExerciseSolution>
                        <p>Definition 5.4-1 より次が成り立つ。</p>
                        <BlockMath math="\begin{aligned} p &= P + \varepsilon G_q(q, P), \\ Q &= q + \varepsilon G_P(q, P) \end{aligned}" />
                        <p>第1式より <InlineMath math="P = p + O(\varepsilon)" /> である。<InlineMath math="G" /> は <InlineMath math="C^2" /> 級なので、<InlineMath math="G_q(q, P) = G_q(q, p) + O(\varepsilon)" />、<InlineMath math="G_P(q, P) = G_P(q, p) + O(\varepsilon)" /> となる。</p>
                        <p>代入すると <InlineMath math="P - p = -\varepsilon G_q(q, p) + O(\varepsilon^2)" />、<InlineMath math="Q - q = \varepsilon G_p(q, p) + O(\varepsilon^2)" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
