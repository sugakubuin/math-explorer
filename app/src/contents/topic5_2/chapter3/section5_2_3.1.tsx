import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigP31 } from '../figures/Figures';

export default function ParabolicWeakFormulation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">熱方程式 <InlineMath math="\partial_tu + Lu = f" /> は、時間とともに温度が拡散していく現象を表します。この章では、前の章で整えた楕円型方程式の弱解の理論を、時間変数を加えた放物型方程式に広げます。方針は、空間変数について弱形式を作り、時間変数については、各時刻の関数 <InlineMath math="u(t)" /> を関数空間の中を動く曲線として扱うことです。</p>

            <p className="leading-relaxed">この節では、<InlineMath math="\Omega" /> を有界な開集合とし、<InlineMath math="L" /> は §2.5 と同じく、対称で、<InlineMath math="H_0^1(\Omega)" /> 上で有界かつ強圧的な双線形形式 <InlineMath math="B" /> をもつ作用素とします。<InlineMath math="L^2(\Omega)" /> の内積を <InlineMath math="(\cdot, \cdot)" /> で書きます。また、<InlineMath math="H^{-1}(\Omega)" /> で、<InlineMath math="H_0^1(\Omega)" /> の双対空間（<InlineMath math="H_0^1" /> 上の有界線形汎関数全体）を表し、<InlineMath math="\xi \in H^{-1}" /> の <InlineMath math="v \in H_0^1" /> での値を <InlineMath math="\langle \xi, v \rangle" /> と書きます。<InlineMath math="L^2" /> の元 <InlineMath math="f" /> は、<InlineMath math="\langle f, v \rangle = (f, v)" /> によって <InlineMath math="H^{-1}" /> の元とみなします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">時間変数をもつ関数空間</h2>

            <p className="leading-relaxed">時刻ごとに空間 <InlineMath math="X" /> の元を対応させる関数を扱うために、時間について <InlineMath math="2" /> 乗可積分な関数の空間を用意します。</p>

            <ContentBox type="definition" title={<span>Definition 3.1-1 (ベクトル値の <InlineMath math="L^2" /> 空間)</span>}>
                <p><InlineMath math="X" /> を、ノルム <InlineMath math="\|\cdot\|_X" /> をもつ可分なヒルベルト空間とし、<InlineMath math="T > 0" /> とする。写像 <InlineMath math="u: (0, T) \to X" /> が可測で、次が成り立つとき、<InlineMath math="u \in L^2(0, T; X)" /> と書く。</p>
                <BlockMath math="\int_0^T\|u(t)\|_X^2\,dt < \infty" />
                <p>この空間は、ノルム <InlineMath math="\displaystyle \|u\|_{L^2(0,T;X)} = \bigl(\int_0^T\|u(t)\|_X^2\,dt\bigr)^{1/2}" /> でヒルベルト空間になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (指数的に減衰する解)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="u(t) = e^{-\pi^2t}\sin\pi x" /> とする。各 <InlineMath math="t" /> で <InlineMath math="u(t) \in H_0^1(0, 1)" /> で、<InlineMath math="\partial_xu = \pi e^{-\pi^2t}\cos\pi x" /> である。<InlineMath math="\displaystyle \int_0^1(\partial_xu)^2dx = \dfrac{\pi^2}{2}e^{-2\pi^2t}" /> なので、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\int_0^T\|\partial_xu(t)\|_{L^2}^2\,dt &= \frac{\pi^2}{2}\cdot\frac{1 - e^{-2\pi^2T}}{2\pi^2} \\ &= \frac{1 - e^{-2\pi^2T}}{4}\end{aligned}" />
                <p>これは <InlineMath math="T" /> によらず <InlineMath math="1/4" /> 以下なので、<InlineMath math="u \in L^2(0, T; H_0^1(\Omega))" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">時間微分も、空間変数の場合と同じように、弱い意味で定めます。<InlineMath math="u \in L^2(0, T; H_0^1)" /> に対し、<InlineMath math="u'" /> が <InlineMath math="L^2(0, T; H^{-1})" /> の元であるとは、すべての <InlineMath math="v \in H_0^1" /> と、<InlineMath math="t = 0" /> と <InlineMath math="t = T" /> の近くで <InlineMath math="0" /> になる滑らかな関数 <InlineMath math="\varphi" /> について、次が成り立つことをいいます。</p>

            <BlockMath math="\int_0^T(u(t), v)\,\varphi'(t)\,dt = -\int_0^T\langle u'(t), v\rangle\,\varphi(t)\,dt" />

            <p className="leading-relaxed">以上の準備のもとで、放物型方程式の弱解を、次のように定義します。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (放物型方程式の弱解)">
                <p><InlineMath math="f \in L^2(0, T; L^2(\Omega))" />、<InlineMath math="g \in L^2(\Omega)" /> とする。<InlineMath math="u \in L^2(0, T; H_0^1(\Omega))" /> で <InlineMath math="u' \in L^2(0, T; H^{-1}(\Omega))" /> であるものが、初期値問題</p>
                <BlockMath math="\partial_tu + Lu = f \ \text{ in } \Omega \times (0, T), \qquad u(0) = g" />
                <p>の<b>弱解</b>であるとは、次の 2 つを満たすことをいう。</p>
                <p>(1) ほとんどすべての <InlineMath math="t \in (0, T)" /> と、すべての <InlineMath math="v \in H_0^1(\Omega)" /> について、次が成り立つ。</p>
                <BlockMath math="\langle u'(t), v\rangle + B[u(t), v] = (f(t), v)" />
                <p>(2) すべての <InlineMath math="v \in H_0^1(\Omega)" /> について、<InlineMath math="(u(0), v) = (g, v)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (熱方程式の弱解の確認)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="f = 0" />、<InlineMath math="g = \sin\pi x" /> とする。Example 3.1-1 の <InlineMath math="u" /> について、<InlineMath math="u'(t) = -\pi^2e^{-\pi^2t}\sin\pi x" /> である。<InlineMath math="v \in H_0^1" /> なら、部分積分により <InlineMath math="\displaystyle \int_0^1\partial_xu\,v'dx = -\int_0^1\partial_x^2u\,v\,dx = \pi^2e^{-\pi^2t}(\sin\pi x, v)" /> なので、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}\langle u', v\rangle + B[u, v] &= -\pi^2e^{-\pi^2t}(\sin\pi x, v) \\ &\quad + \pi^2e^{-\pi^2t}(\sin\pi x, v) = 0\end{aligned}" />
                <p>また <InlineMath math="u(0) = \sin\pi x = g" /> である。したがって <InlineMath math="u" /> は弱解である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで、(2) の初期条件の意味を確かめておきます。<InlineMath math="u \in L^2(0, T; H_0^1)" /> かつ <InlineMath math="u' \in L^2(0, T; H^{-1})" /> のとき、各 <InlineMath math="v \in H_0^1" /> について、関数 <InlineMath math="t \mapsto (u(t), v)" /> は、弱い意味の導関数 <InlineMath math="\langle u', v\rangle \in L^2(0, T)" /> をもつので、<InlineMath math="[0, T]" /> 上の連続関数と（修正して）みなせます。(2) の <InlineMath math="(u(0), v)" /> は、この連続関数の <InlineMath math="t = 0" /> での値です。<InlineMath math="H_0^1" /> は <InlineMath math="L^2" /> で稠密なので、(2) は、<InlineMath math="u(0) = g" /> が <InlineMath math="L^2" /> の中で弱い意味で成り立つことを表します。次の節では、より強く、<InlineMath math="u \in C([0, T]; L^2)" /> が成り立つことを示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガレルキン近似</h2>

            <p className="leading-relaxed">弱解を構成する方法として、無限次元の問題を、有限次元の部分空間に制限して解き、極限をとる方法があります。これが<b>ガレルキン法</b>です。ここでは、基底として、§2.5 の固有関数を選びます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (ガレルキン近似の明示解)">
                <p><InlineMath math="\{w_k\}" /> を、Theorem 2.5-1 の、固有値 <InlineMath math="\lambda_k" /> に対する <InlineMath math="L^2" /> 正規直交基底とする。<InlineMath math="f \in L^2(0, T; L^2)" />、<InlineMath math="g \in L^2" /> とし、<InlineMath math="f_k(t) = (f(t), w_k)" />、<InlineMath math="g_k = (g, w_k)" /> とおく。<InlineMath math="\displaystyle u_m(t) = \displaystyle \sum_{k=1}^mc_k(t)w_k" /> について、次の連立方程式は、一意的な解をもつ。</p>
                <BlockMath math="\begin{aligned}(u_m'(t), w_k) + B[u_m(t), w_k] &= (f(t), w_k), \\ c_k(0) &= g_k \qquad (k = 1, \dots, m)\end{aligned}" />
                <p>その解は、次で与えられる。</p>
                <BlockMath math="c_k(t) = e^{-\lambda_kt}g_k + \int_0^te^{-\lambda_k(t-s)}f_k(s)\,ds" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(w_j, w_k) = \delta_{jk}" /> と <InlineMath math="B[w_j, w_k] = \lambda_k\delta_{jk}" /> より、連立方程式は、各 <InlineMath math="k" /> ごとに分かれた、<InlineMath math="c_k'(t) + \lambda_kc_k(t) = f_k(t)" /> という常微分方程式になる。これは、積分因子 <InlineMath math="e^{\lambda_kt}" /> をかけると、<InlineMath math="(e^{\lambda_kt}c_k)' = e^{\lambda_kt}f_k" /> となり、<InlineMath math="c_k(0) = g_k" /> のもとで、上の式が唯一の解として得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な初期値で、近似解の形を確かめます。</p>

            <ContentBox type="example" title="Example 3.1-3 (放物線を初期値とする熱方程式)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="f = 0" />、<InlineMath math="g = x(1 - x)" /> とする。<InlineMath math="w_k = \sqrt{2}\sin k\pi x" />、<InlineMath math="\lambda_k = k^2\pi^2" /> で、<InlineMath math="\displaystyle \int_0^1x(1 - x)\sin k\pi x\,dx = \dfrac{2(1 - (-1)^k)}{(k\pi)^3}" /> なので、<InlineMath math="g_k = \dfrac{2\sqrt{2}(1 - (-1)^k)}{(k\pi)^3}" /> である。Proposition 3.1-1 より、近似解は、次のようになる。</p>
                <BlockMath math="u_m(x, t) = \sum_{\substack{k \le m \\ k \text{ は奇数}}}\frac{8}{(k\pi)^3}\,e^{-k^2\pi^2t}\sin k\pi x" />
                <p>たとえば <InlineMath math="t = 0" />、<InlineMath math="x = 1/2" /> では、<InlineMath math="\dfrac{8}{\pi^3}\Bigl(1 - \dfrac{1}{27} + \dfrac{1}{125} - \cdots\Bigr) \approx 0.258 \times 0.969 \approx 0.25" /> となり、<InlineMath math="g(1/2) = 1/4" /> に近い。<InlineMath math="t > 0" /> では、<InlineMath math="e^{-k^2\pi^2t}" /> のために、高い振動数の成分ほど速く減衰する。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<><InlineMath math="g = x(1 - x)" /> を初期値とする熱方程式の解 <InlineMath math="u(\cdot, t)" />（Example 3.1-3。<InlineMath math="t = 0, 0.02, 0.05, 0.1" />。山は低くなりながら、形が正弦曲線に近づく）</>}>
                <FigP31 />
            </Figure>

            <p className="leading-relaxed">次に、近似解の大きさを、<InlineMath math="m" /> によらずに評価します。この評価が、極限をとる際の鍵です。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (ガレルキン近似のエネルギー評価)">
                <p><InlineMath math="B[v, v] \ge \theta\|v\|_{H^1}^2" />（<InlineMath math="v \in H_0^1" />）を満たす <InlineMath math="\theta > 0" /> をとる。<InlineMath math="m" /> によらない定数 <InlineMath math="C" /> が存在して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned}&\max_{0 \le t \le T}\|u_m(t)\|_{L^2}^2 + \|u_m\|_{L^2(0,T;H_0^1)}^2 \\ &\quad + \|u_m'\|_{L^2(0,T;H^{-1})}^2 \\ &\le C\bigl(\|g\|_{L^2}^2 + \|f\|_{L^2(0,T;L^2)}^2\bigr)\end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連立方程式の第 <InlineMath math="k" /> 式に <InlineMath math="c_k(t)" /> をかけて <InlineMath math="k" /> について足すと、<InlineMath math="(u_m', u_m) + B[u_m, u_m] = (f, u_m)" /> を得る。<InlineMath math="(u_m', u_m) = \dfrac{1}{2}\dfrac{d}{dt}\|u_m\|^2" /> で、<InlineMath math="(f, u_m) \le \dfrac{1}{2}\|f\|^2 + \dfrac{1}{2}\|u_m\|^2" /> なので、次が成り立つ。</p>
                <BlockMath math="\frac{d}{dt}\|u_m\|_{L^2}^2 + 2\theta\|u_m\|_{H^1}^2 \le \|f\|_{L^2}^2 + \|u_m\|_{L^2}^2" />
                <p>グロンウォールの不等式（<InlineMath math="\eta' \le a(t) + \eta" /> なら <InlineMath math="\displaystyle \eta(t) \le e^t(\eta(0) + \int_0^ta)" />）を、<InlineMath math="\eta = \|u_m\|^2" /> に適用すると、<InlineMath math="\|u_m(t)\|^2 \le e^T(\|u_m(0)\|^2 + \|f\|_{L^2(0,T;L^2)}^2)" /> を得る。<InlineMath math="\|u_m(0)\| \le \|g\|" /> である。これを上の不等式に戻して <InlineMath math="0" /> から <InlineMath math="T" /> まで積分すると、<InlineMath math="\|u_m\|_{L^2(0,T;H_0^1)}" /> の評価が得られる。</p>
                <p><InlineMath math="u_m'" /> の評価を示す。<InlineMath math="v \in H_0^1" />、<InlineMath math="\|v\|_{H^1} \le 1" /> とし、<InlineMath math="\displaystyle v_1 = \displaystyle \sum_{k \le m}(v, w_k)w_k" /> とおく。<InlineMath math="w_k" /> は <InlineMath math="B" /> についても直交するので、<InlineMath math="v_1" /> は <InlineMath math="v" /> の <InlineMath math="B" /> に関する直交射影であり、<InlineMath math="B[v_1, v_1] \le B[v, v] \le C_1\|v\|_{H^1}^2" /> から、<InlineMath math="\|v_1\|_{H^1} \le C_2" /> である。<InlineMath math="u_m' \in \mathrm{span}\{w_1, \dots, w_m\}" /> なので、<InlineMath math="(u_m', v) = (u_m', v_1) = -B[u_m, v_1] + (f, v_1)" /> となる。したがって、<InlineMath math="|(u_m', v)| \le C_3(\|u_m\|_{H^1} + \|f\|_{L^2})" /> で、これを <InlineMath math="t" /> について <InlineMath math="2" /> 乗積分すれば、<InlineMath math="\|u_m'\|_{L^2(0,T;H^{-1})}" /> の評価が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この評価により、近似解の列から収束する部分列を取り出し、その極限が弱解になることを示せます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (放物型方程式の弱解の存在)">
                <p><InlineMath math="f \in L^2(0, T; L^2(\Omega))" />、<InlineMath math="g \in L^2(\Omega)" /> とする。このとき、初期値問題 <InlineMath math="\partial_tu + Lu = f" />、<InlineMath math="u(0) = g" /> の弱解が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 3.1-1 より、<InlineMath math="\{u_m\}" /> は <InlineMath math="L^2(0, T; H_0^1)" /> の有界列、<InlineMath math="\{u_m'\}" /> は <InlineMath math="L^2(0, T; H^{-1})" /> の有界列である。どちらもヒルベルト空間なので、部分列を取り出して、<InlineMath math="u_m \rightharpoonup u" />（<InlineMath math="L^2(0, T; H_0^1)" /> で弱収束）、<InlineMath math="u_m' \rightharpoonup \zeta" />（<InlineMath math="L^2(0, T; H^{-1})" /> で弱収束）とできる。<InlineMath math="v \in H_0^1" /> と滑らかな <InlineMath math="\varphi" />（端点の近くで <InlineMath math="0" />）に対し、<InlineMath math="\int(u_m, v)\varphi'dt = -\int(u_m', v)\varphi\,dt" /> の両辺で <InlineMath math="m \to \infty" /> とすると、<InlineMath math="\zeta = u'" /> を得る。</p>
                <p><InlineMath math="N" /> を固定し、<InlineMath math="\displaystyle v(t) = \displaystyle \sum_{k \le N}d_k(t)w_k" />（<InlineMath math="d_k" /> は滑らかな関数）を、<InlineMath math="m \ge N" /> の連立方程式に代入して積分すると、次を得る。</p>
                <BlockMath math="\int_0^T\bigl(\langle u_m', v\rangle + B[u_m, v]\bigr)dt = \int_0^T(f, v)\,dt" />
                <p><InlineMath math="m \to \infty" /> とすると、<InlineMath math="u_m" /> と <InlineMath math="u_m'" /> の弱収束から、<InlineMath math="u" /> についても同じ式が成り立つ。このような <InlineMath math="v" /> の全体は、<InlineMath math="L^2(0, T; H_0^1)" /> で稠密なので、Definition 3.1-2 の (1) が、ほとんどすべての <InlineMath math="t" /> で成り立つ。</p>
                <p>初期条件を確かめる。<InlineMath math="\varphi \in C^1([0, T])" />、<InlineMath math="\varphi(0) = 1" />、<InlineMath math="\varphi(T) = 0" /> をとり、<InlineMath math="v = w_k" /> とする。<InlineMath math="u_m" /> について、部分積分すると、<InlineMath math="m \ge k" /> で <InlineMath math="\displaystyle \int_0^T(u_m', w_k)\varphi\,dt = -g_k - \int_0^T(u_m, w_k)\varphi'dt" /> が成り立つ。<InlineMath math="m \to \infty" /> とすると、<InlineMath math="\displaystyle \int_0^T\langle u', w_k\rangle\varphi\,dt = -g_k - \int_0^T(u, w_k)\varphi'dt" /> を得る。一方、<InlineMath math="t \mapsto (u(t), w_k)" /> が連続なので、部分積分により、左辺は <InlineMath math="\displaystyle -(u(0), w_k) - \int_0^T(u, w_k)\varphi'dt" /> に等しい。よって <InlineMath math="(u(0), w_k) = g_k = (g, w_k)" /> である。<InlineMath math="\{w_k\}" /> の線形結合は <InlineMath math="H_0^1" /> で稠密なので、すべての <InlineMath math="v \in H_0^1" /> について <InlineMath math="(u(0), v) = (g, v)" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上で、弱解の存在が示されました。この証明の意味を、整理しておきます。</p>

            <ContentBox type="remark" title="ガレルキン法の意味">
                <p>ガレルキン法は、存在定理の証明の道具であると同時に、数値計算の方法でもあります。基底として固有関数を選べば、Proposition 3.1-1 のように、近似解が明示的に書けます。一般の領域では固有関数が分からないので、有限要素などの基底を使い、連立の常微分方程式を数値的に解きます。</p>
                <p>この証明の核心は、<InlineMath math="m" /> によらない評価（Lemma 3.1-1）と、有界列からの弱収束部分列の取り出しです。楕円型の Theorem 2.2-1 でも、ラックス＝ミルグラムの定理が同じ役割をしていました。ここで得られるのは存在だけで、一意性と解の連続性は、次の節で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の内容をまとめます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <p><InlineMath math="L^2(0, T; X)" /> は、時刻ごとに <InlineMath math="X" /> の元をとる関数の空間である。弱解は、<InlineMath math="u \in L^2(0, T; H_0^1)" />、<InlineMath math="u' \in L^2(0, T; H^{-1})" /> で、各時刻に弱形式を満たし、初期条件を <InlineMath math="(u(0), v) = (g, v)" /> で満たすものである。</p>
                <p>固有関数でのガレルキン近似は、<InlineMath math="c_k' + \lambda_kc_k = f_k" /> に分かれ、明示解をもつ。近似解は、<InlineMath math="m" /> によらないエネルギー評価を満たし、弱収束する部分列の極限が、弱解になる。</p>
            </ContentBox>

        </section>
    );
}
