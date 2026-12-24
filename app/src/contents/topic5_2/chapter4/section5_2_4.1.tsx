import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP41 } from '../figures/Figures';

export default function WaveCauchyProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">波動方程式 <InlineMath math="\partial_t^2u + Lu = f" /> は、弦や膜の振動、音や光の伝わり方を表します。熱方程式と同じく、固有関数の基底を使って解を構成できますが、解の性質は、まったく異なります。熱方程式では、解はなめらかになり、エネルギーは減りつづけました。波動方程式では、エネルギーは一定に保たれ、解は、初期値の滑らかさを超えてなめらかにはなりません。</p>

            <p className="leading-relaxed">この章でも、<InlineMath math="\Omega" /> を有界な開集合とし、<InlineMath math="B" /> を、<InlineMath math="H_0^1(\Omega)" /> 上で対称で、有界かつ強圧的な双線形形式とします。<InlineMath math="\{w_k\}" />、<InlineMath math="\lambda_k" /> は、Theorem 2.5-1 の固有関数と固有値で、<InlineMath math="u_k = (u, w_k)" /> と書きます。<InlineMath math="H^{-1}" /> と、そのペアリング <InlineMath math="\langle\cdot, \cdot\rangle" /> は、§3.1 と同じです。この節では、初期値問題の弱解を定義し、固有関数展開で構成して、エネルギーが保存されることを示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱解の定義</h2>

            <p className="leading-relaxed">波動方程式は、時間について 2 階なので、初期条件として、位置 <InlineMath math="u(0)" /> と速度 <InlineMath math="u'(0)" /> の 2 つを与えます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (波動方程式の弱解)">
                <p><InlineMath math="g \in H_0^1(\Omega)" />、<InlineMath math="h \in L^2(\Omega)" />、<InlineMath math="f \in L^2(0, T; L^2)" /> とする。関数 <InlineMath math="u" /> が、初期値問題</p>
                <BlockMath math="\partial_t^2u + Lu = f, \qquad u(0) = g, \quad u'(0) = h" />
                <p>の<b>弱解</b>であるとは、次を満たすことをいう。</p>
                <p>(1) <InlineMath math="u \in L^2(0, T; H_0^1)" />、<InlineMath math="u' \in L^2(0, T; L^2)" />、<InlineMath math="u'' \in L^2(0, T; H^{-1})" /> である。</p>
                <p>(2) ほとんどすべての <InlineMath math="t" /> と、すべての <InlineMath math="v \in H_0^1" /> について、次が成り立つ。</p>
                <BlockMath math="\langle u''(t), v\rangle + B[u(t), v] = (f(t), v)" />
                <p>(3) <InlineMath math="u(0) = g" />（<InlineMath math="L^2" /> で）、<InlineMath math="u'(0) = h" />（<InlineMath math="H^{-1}" /> で）が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">(3) の初期条件には、意味があります。<InlineMath math="u' \in L^2(0, T; L^2)" /> と <InlineMath math="u'' \in L^2(0, T; H^{-1})" /> から、<InlineMath math="u" /> は <InlineMath math="H^1(0, T; L^2)" /> の元として <InlineMath math="C([0, T]; L^2)" /> に入り、<InlineMath math="u'" /> は <InlineMath math="H^1(0, T; H^{-1})" /> の元として <InlineMath math="C([0, T]; H^{-1})" /> に入るからです（1 変数の関数の、<InlineMath math="H^1" /> が連続関数に入る性質と同じ理由）。</p>

            <ContentBox type="example" title="Example 4.1-1 (弦の振動)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="f = 0" /> とする。<InlineMath math="u(x, t) = \cos(\pi t)\sin\pi x" /> は、<InlineMath math="g = \sin\pi x" />、<InlineMath math="h = 0" /> の弱解である。実際、<InlineMath math="u'' = -\pi^2\cos(\pi t)\sin\pi x" /> で、<InlineMath math="v \in H_0^1" /> について、部分積分により <InlineMath math="B[u, v] = \pi^2\cos(\pi t)(\sin\pi x, v)" /> なので、<InlineMath math="\langle u'', v\rangle + B[u, v] = 0" /> である。また、<InlineMath math="u'(0) = 0 = h" /> である。同様に、<InlineMath math="\dfrac{1}{\pi}\sin(\pi t)\sin\pi x" /> は、<InlineMath math="g = 0" />、<InlineMath math="h = \sin\pi x" /> の弱解である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有関数展開による構成</h2>

            <p className="leading-relaxed">熱方程式の <InlineMath math="e^{-\lambda_kt}" /> に当たるのが、波動方程式では、周期的に振動する <InlineMath math="\cos\sqrt{\lambda_k}t" /> と <InlineMath math="\sin\sqrt{\lambda_k}t" /> です。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (波動方程式の弱解の存在)">
                <p><InlineMath math="g \in H_0^1" />、<InlineMath math="h \in L^2" />、<InlineMath math="f = 0" /> とする。このとき、次で定まる <InlineMath math="u" /> は、弱解である。</p>
                <BlockMath math="u(t) = \sum_{k=1}^\infty\Bigl(g_k\cos\sqrt{\lambda_k}\,t + \frac{h_k}{\sqrt{\lambda_k}}\sin\sqrt{\lambda_k}\,t\Bigr)w_k" />
                <p>さらに、<InlineMath math="u \in C([0, T]; H_0^1)" />、<InlineMath math="u' \in C([0, T]; L^2)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c_k(t) = g_k\cos\sqrt{\lambda_k}t + (h_k/\sqrt{\lambda_k})\sin\sqrt{\lambda_k}t" /> とおくと、<InlineMath math="|c_k(t)|^2 \le 2g_k^2 + 2h_k^2/\lambda_k" /> なので、<InlineMath math="B[u, u]" /> に当たる級数 <InlineMath math="\sum\lambda_kc_k^2 \le 2\sum(\lambda_kg_k^2 + h_k^2)" /> は、<InlineMath math="t" /> について一様に収束する。<InlineMath math="\sum\lambda_kg_k^2 = B[g, g] < \infty" /> と <InlineMath math="\sum h_k^2 = \|h\|^2 < \infty" /> が使われている。したがって、<InlineMath math="\{w_k/\sqrt{\lambda_k}\}" /> が <InlineMath math="H_0^1" /> の <InlineMath math="B" /> についての正規直交基底であること（Theorem 2.5-1）から、<InlineMath math="u \in C([0, T]; H_0^1)" /> である。同様に、<InlineMath math="u'(t) = \sum c_k'(t)w_k" />、<InlineMath math="|c_k'|^2 \le 2\lambda_kg_k^2 + 2h_k^2" /> から、<InlineMath math="u' \in C([0, T]; L^2)" /> である。</p>
                <p><InlineMath math="v \in H_0^1" /> に対し、<InlineMath math="B[u(t), v] = \sum\lambda_kc_k(t)v_k" /> である。<InlineMath math="c_k'' = -\lambda_kc_k" /> なので、各 <InlineMath math="v = w_j" /> について、<InlineMath math="\dfrac{d}{dt}(u', w_j) + B[u, w_j] = c_j'' + \lambda_jc_j = 0" /> となる。<InlineMath math="u''" /> を、<InlineMath math="\langle u'', v\rangle = -B[u, v]" /> で定めると、<InlineMath math="|B[u, v]| \le C\|u\|_{H^1}\|v\|_{H^1}" /> から、<InlineMath math="u'' \in C([0, T]; H^{-1})" /> で、(2) が、<InlineMath math="w_j" /> の線形結合で成り立つ。これらは <InlineMath math="H_0^1" /> で稠密なので、すべての <InlineMath math="v" /> で成り立つ。初期条件は、<InlineMath math="c_k(0) = g_k" />、<InlineMath math="c_k'(0) = h_k" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な初期値で、解の形を確かめます。</p>

            <ContentBox type="example" title="Example 4.1-2 (2 つのモードの重ね合わせ)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="h = 0" />、<InlineMath math="g = \sin\pi x + \dfrac{1}{3}\sin 3\pi x" /> とする。<InlineMath math="\sqrt{\lambda_k} = k\pi" /> で、<InlineMath math="g" /> は、固有関数 <InlineMath math="\sin k\pi x" />（<InlineMath math="k = 1, 3" />）の線形結合なので、解は、各モードに <InlineMath math="\cos(k\pi t)" /> をかけた、次の形になる。</p>
                <BlockMath math="u(x, t) = \cos(\pi t)\sin\pi x + \frac{1}{3}\cos(3\pi t)\sin 3\pi x" />
                <p><InlineMath math="t = 2" /> では、<InlineMath math="\cos 2\pi = \cos 6\pi = 1" /> なので、<InlineMath math="u(x, 2) = g(x)" /> で、解は周期 <InlineMath math="2" /> の周期関数である。<InlineMath math="t = 1" /> では、<InlineMath math="\cos\pi = -1" />、<InlineMath math="\cos 3\pi = -1" /> なので、<InlineMath math="u(x, 1) = -g(x)" /> である。熱方程式の解 <InlineMath math="e^{-\pi^2t}\sin\pi x + \cdots" /> が減衰して消えるのと、対照的である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<><InlineMath math="u(x, t) = \cos(\pi t)\sin\pi x + \tfrac{1}{3}\cos(3\pi t)\sin 3\pi x" /> の時間変化（Example 4.1-2。<InlineMath math="t = 1/2" /> で <InlineMath math="u = 0" />、<InlineMath math="t = 1" /> で <InlineMath math="u = -g" />、<InlineMath math="t = 2" /> で元の形に戻る）</>}>
                <FigP41 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エネルギー保存</h2>

            <p className="leading-relaxed">弱解の全エネルギーを、運動エネルギーと、ポテンシャルエネルギーの和として、定義します。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (波動方程式のエネルギー)">
                <p><InlineMath math="u" /> を、Definition 4.1-1 の弱解とする。次で定まる <InlineMath math="E(t)" /> を、時刻 <InlineMath math="t" /> の<b>エネルギー</b>という。</p>
                <BlockMath math="E(t) = \frac{1}{2}\|u'(t)\|_{L^2}^2 + \frac{1}{2}B[u(t), u(t)]" />
                <p>第 1 項を運動エネルギー、第 2 項をポテンシャルエネルギーという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (弦のエネルギー)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="f = 0" />、<InlineMath math="u = \cos(\pi t)\sin\pi x" />（Example 4.1-1）とする。<InlineMath math="u' = -\pi\sin(\pi t)\sin\pi x" /> で、<InlineMath math="\|u'\|^2 = \dfrac{\pi^2}{2}\sin^2\pi t" />、<InlineMath math="\displaystyle B[u, u] = \displaystyle \int_0^1u_x^2dx = \dfrac{\pi^2}{2}\cos^2\pi t" /> なので、次が成り立つ。</p>
                <BlockMath math="E(t) = \frac{\pi^2}{4}\sin^2\pi t + \frac{\pi^2}{4}\cos^2\pi t = \frac{\pi^2}{4}" />
                <p>運動エネルギーとポテンシャルエネルギーは、互いに入れ替わるが、和は、一定である。</p>
            </ContentBox>

            <p className="leading-relaxed">このエネルギーが、時間によらないことを、一般に示します。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (エネルギー保存則)">
                <p><InlineMath math="f = 0" /> とする。Theorem 4.1-1 の弱解 <InlineMath math="u" /> について、すべての <InlineMath math="t" /> で、次が成り立つ。</p>
                <BlockMath math="E(t) = E(0) = \frac{1}{2}\|h\|_{L^2}^2 + \frac{1}{2}B[g, g]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u' = \sum c_k'w_k" /> と <InlineMath math="B[u, u] = \sum\lambda_kc_k^2" />（Theorem 4.1-1 の証明）から、<InlineMath math="\displaystyle E(t) = \dfrac{1}{2}\sum_k\bigl(c_k'(t)^2 + \lambda_kc_k(t)^2\bigr)" /> である。<InlineMath math="c_k(t) = g_k\cos\sqrt{\lambda_k}t + (h_k/\sqrt{\lambda_k})\sin\sqrt{\lambda_k}t" /> を代入すると、<InlineMath math="c_k'^2 + \lambda_kc_k^2 = (\sqrt{\lambda_k}\,c_k)^2 + c_k'^2" /> で、<InlineMath math="\sqrt{\lambda_k}c_k = \sqrt{\lambda_k}g_k\cos + h_k\sin" />、<InlineMath math="c_k' = -\sqrt{\lambda_k}g_k\sin + h_k\cos" /> である。2 乗して足すと、交差項が打ち消し合い、<InlineMath math="\lambda_kg_k^2 + h_k^2" /> だけが残る。よって <InlineMath math="E(t) = \dfrac{1}{2}\sum(\lambda_kg_k^2 + h_k^2) = \dfrac{1}{2}B[g, g] + \dfrac{1}{2}\|h\|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">保存則の意味を、熱方程式との違いに注目して、整理します。</p>

            <ContentBox type="remark" title="波動方程式と熱方程式の違い">
                <p>各固有モードのエネルギー <InlineMath math="E_k = \dfrac{1}{2}(\lambda_kg_k^2 + h_k^2)" /> は、それぞれ保存されます。高い振動数の成分が、時間とともに減衰して消える熱方程式と違い、波動方程式では、どのモードも、減衰しません。このため、初期値の滑らかさは、解に、そのまま保たれます（<InlineMath math="g \in H_0^1" />、<InlineMath math="h \in L^2" /> なら、<InlineMath math="u(t) \in H_0^1" />、<InlineMath math="u'(t) \in L^2" /> で、これ以上は良くならない）。</p>
                <p>作用素の言葉では、<InlineMath math="S_w(t) = \begin{pmatrix}\cos\sqrt{A}\,t & A^{-1/2}\sin\sqrt{A}\,t \\ -A^{1/2}\sin\sqrt{A}\,t & \cos\sqrt{A}\,t\end{pmatrix}" /> は、エネルギー空間 <InlineMath math="H_0^1 \times L^2" /> 上のユニタリ群です（ストーンの定理、4-1 関数解析 の Theorem 12.4-1）。熱半群が縮小半群で、<InlineMath math="t \ge 0" /> にだけ定義されたのと対照的に、波動方程式の解作用素は、<InlineMath math="t < 0" /> でも定義され、時間を逆に解くことができます。1 次元の場合のエネルギー保存は、3-5 微分方程式II の Proposition 6.3-1 で、ダランベールの公式を使わずに確かめられています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、波動方程式の弱解を定義し、固有関数展開で構成して、エネルギーが保存されることを確かめました。次の §4.2 では、この弱解が唯一であることを示します。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>波動方程式の弱解は、<InlineMath math="u \in L^2(H_0^1)" />、<InlineMath math="u' \in L^2(L^2)" />、<InlineMath math="u'' \in L^2(H^{-1})" /> で、各時刻に弱形式を満たす（Definition 4.1-1）。</li>
                    <li><InlineMath math="g \in H_0^1" />、<InlineMath math="h \in L^2" /> のとき、<InlineMath math="u = \sum\bigl(g_k\cos\sqrt{\lambda_k}t + (h_k/\sqrt{\lambda_k})\sin\sqrt{\lambda_k}t\bigr)w_k" /> が弱解である（Theorem 4.1-1）。</li>
                    <li>エネルギー <InlineMath math="E(t) = \dfrac{1}{2}\|u'\|^2 + \dfrac{1}{2}B[u, u]" /> は、保存される（Theorem 4.1-2）。各モードのエネルギーも保存され、減衰は起こらない。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
