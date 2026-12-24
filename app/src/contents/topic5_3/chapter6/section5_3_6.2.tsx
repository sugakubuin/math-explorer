import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GalerkinCompactness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§6.1 の単調性の方法は、演算子が単調であることを使いました。非線形項が単調でない一般の場合には、別の道具が必要です。<b>ガレルキン法</b>は、解を、有限次元の部分空間（固有関数で張られる空間）で近似し、常微分方程式にして解く方法です。近似解を <InlineMath math="u_m" /> とすると、<InlineMath math="m \to \infty" /> で、<InlineMath math="u_m" /> がある関数に収束することが必要です。非線形項があるので、弱収束だけでは足りず、強収束が必要です。ここで、<b>コンパクト性の方法</b>（アウビン＝リオンスの補題）が使われます。</p>

            <p className="leading-relaxed">この節では、有界領域 <InlineMath math="\Omega \subset \mathbb{R}^n" /> で、非線形の熱方程式 <InlineMath math="u_t - \Delta u = f(u)" />（ディリクレ境界条件）を、<InlineMath math="f" /> が連続で線形増大（<InlineMath math="|f(s)| \le C(1 + |s|)" />）の場合に扱い、弱解の存在を示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱解の定義</h2>

            <ContentBox type="definition" title="Definition 6.2-1 (弱解)">
                <p><InlineMath math="V = H_0^1(\Omega)" />、<InlineMath math="H = L^2(\Omega)" />、<InlineMath math="V^* = H^{-1}(\Omega)" />（<InlineMath math="V" /> の双対空間）とし、<InlineMath math="T > 0" />、<InlineMath math="u_0 \in H" /> とする。<InlineMath math="u \in L^2(0, T; V)" /> で、<InlineMath math="u_t \in L^2(0, T; V^*)" /> のものが、次を満たすとき、<InlineMath math="u" /> を、初期値問題の<b>弱解</b>という。</p>
                <BlockMath math="\begin{aligned} \langle u_t, v\rangle + (\nabla u, \nabla v) &= (f(u), v) \\ u(0) &= u_0 \end{aligned}" />
                <p>ただし、1 つ目の式は、すべての <InlineMath math="v \in V" /> と、ほとんどすべての <InlineMath math="t" /> について成り立つとする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (1 次元の弱解)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="f(s) = |s|" />（<InlineMath math="|f(s)| \le 1 + |s|" />）、<InlineMath math="u_0 = \sqrt2\sin\pi x" /> とする。<InlineMath math="e_1 = \sqrt2\sin\pi x > 0" />（<InlineMath math="(0, 1)" /> 上）と、<InlineMath math="u(t) = g(t)e_1" />（<InlineMath math="g > 0" />）について、<InlineMath math="f(u) = g\,e_1" /> で、<InlineMath math="u_t - u_{xx} = (g' + \pi^2g)e_1" /> なので、<InlineMath math="g' = -(\pi^2 - 1)g" />、<InlineMath math="g(0) = 1" /> とすれば、方程式が満たされる。したがって、<InlineMath math="u(t) = e^{-(\pi^2 - 1)t}\sqrt2\sin\pi x" /> で、<InlineMath math="u(0.1) \approx 0.4118\,e_1" /> である。この解は、古典解なので、すべての <InlineMath math="v \in V" /> に対して、部分積分を経て、<InlineMath math="\langle u_t, v\rangle + (\nabla u, \nabla v) = (f(u), v)" /> を満たし、弱解である。</p>
            </ContentBox>

            <p className="leading-relaxed">弱解の存在証明の核心は、近似解の列が強収束することです。時間微分についての評価を、空間の微分についての評価と組み合わせると、強収束が得られます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト性の補題</h2>

            <ContentBox type="lemma" title="Lemma 6.2-1 (アウビン＝リオンスの補題)">
                <p><InlineMath math="\mathcal{F} \subset L^2(0, T; V)" /> が有界で、<InlineMath math="\{u_t : u \in \mathcal{F}\} \subset L^2(0, T; V^*)" /> も有界ならば、<InlineMath math="\mathcal{F}" /> は、<InlineMath math="L^2(0, T; H)" /> で相対コンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）ベクトル値関数のコンパクト性についての、シモンの判定条件（コルモゴロフ＝リースの定理の拡張）を使う。判定条件は、(i) 任意の <InlineMath math="0 \le t_1 < t_2 \le T" /> について、<InlineMath math="\displaystyle \{\int_{t_1}^{t_2}u\,dt : u \in \mathcal{F}\}" /> が <InlineMath math="H" /> で相対コンパクトであること、(ii) <InlineMath math="\displaystyle \sup_{u \in \mathcal{F}}\|u(\cdot + h) - u\|_{L^2(0, T - h; H)} \to 0" />（<InlineMath math="h \to 0" />）、の 2 つである。</p>
                <p>(i) <InlineMath math="\displaystyle \int_{t_1}^{t_2}u\,dt" /> は <InlineMath math="V" /> で有界である。<InlineMath math="V = H_0^1(\Omega)" /> から <InlineMath math="H = L^2(\Omega)" /> への埋め込みは、コンパクトである（5-2 偏微分方程式 の Theorem 1.5-2）ので、相対コンパクトである。</p>
                <p>(ii) 次の不等式を、<InlineMath math="\|\cdot\|_H" /> について示す。任意の <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="\|w\|_H \le \varepsilon\|w\|_V + C_\varepsilon\|w\|_{V^*}" />（<InlineMath math="w \in V" />）が成り立つ。実際、そうでなければ、<InlineMath math="\|w_k\|_V = 1" />、<InlineMath math="\|w_k\|_H > \varepsilon + k\|w_k\|_{V^*}" /> となる列が存在し、<InlineMath math="V" /> から <InlineMath math="H" /> へのコンパクト埋め込みで、<InlineMath math="H" /> で強収束する部分列がとれる。極限 <InlineMath math="w" /> は、<InlineMath math="\|w_k\|_{V^*} \to 0" /> から <InlineMath math="w = 0" /> だが、<InlineMath math="\|w_k\|_H > \varepsilon" /> と矛盾する。この不等式を <InlineMath math="w = u(t + h) - u(t)" /> に使うと、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \int_0^{T-h}\|u(t + h) - u(t)\|_H^2dt &\le 8\varepsilon^2\|u\|_{L^2(V)}^2 \\ &\quad + 2C_\varepsilon^2\int_0^{T-h}\|u(t + h) - u(t)\|_{V^*}^2dt \end{aligned}" />
                <p>最後の項は、<InlineMath math="\displaystyle \|u(t + h) - u(t)\|_{V^*} \le \int_t^{t+h}\|u_t\|_{V^*}ds" /> から、<InlineMath math="h^2\|u_t\|_{L^2(V^*)}^2" /> で押さえられる。<InlineMath math="\mathcal{F}" /> での有界性を使い、先に <InlineMath math="\varepsilon" /> を小さく、次に <InlineMath math="h" /> を小さくすれば、(ii) が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">固有関数を使ったガレルキン近似と、この補題から、弱解の存在が示せます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガレルキン法による存在</h2>

            <ContentBox type="theorem" title="Theorem 6.2-1 (弱解の存在)">
                <p><InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界領域とし、<InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> を連続で、<InlineMath math="|f(s)| \le C(1 + |s|)" /> を満たすとする。このとき、任意の <InlineMath math="u_0 \in L^2(\Omega)" />、<InlineMath math="T > 0" /> について、<InlineMath math="u \in L^2(0, T; V) \cap C([0, T]; H)" /> で、<InlineMath math="u_t \in L^2(0, T; V^*)" /> の弱解が存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針は、3 段階です。まず、固有関数の張る有限次元空間 <InlineMath math="V_m" /> で、常微分方程式の近似解を作ります。次に、近似解の一様な評価を、エネルギー評価から得ます。最後に、Lemma 6.2-1 のコンパクト性で、強収束する部分列を取り出し、極限が弱解になることを確かめます。</p>

            <ContentBox type="proof" title="Proof">
                <p>(近似問題) <InlineMath math="-\Delta" /> のディリクレ固有関数 <InlineMath math="e_1, e_2, \ldots" /> は、<InlineMath math="H" /> の正規直交基底で、<InlineMath math="V" /> の内積について直交する（逆作用素のコンパクト性と、4-1 関数解析 のコンパクト自己共役作用素のスペクトル定理による）。<InlineMath math="V_m = \operatorname{span}\{e_1, \ldots, e_m\}" />、<InlineMath math="P_m" /> を <InlineMath math="H" /> での直交射影とし、<InlineMath math="\displaystyle u_m(t) = \sum_{k=1}^mg_k(t)e_k" /> を、次の常微分方程式系の解とする。</p>
                <BlockMath math="\begin{aligned} (u_m', e_k) + (\nabla u_m, \nabla e_k) &= (f(u_m), e_k) \quad (k \le m) \\ u_m(0) &= P_mu_0 \end{aligned}" />
                <p>これは、連続な右辺をもつ常微分方程式 <InlineMath math="g' = -\Lambda g + F(g)" /> で、ペアノの存在定理により、局所解が存在する。以下の評価で、解が <InlineMath math="[0, T]" /> 全体で存在する。</p>
                <p>(評価 1) <InlineMath math="u_m" /> を <InlineMath math="u_m" /> 自身でテストすると、<InlineMath math="\tfrac12\dfrac{d}{dt}\|u_m\|^2 + \|\nabla u_m\|^2 = (f(u_m), u_m) \le C_1 + C_2\|u_m\|^2" /> である（線形増大より）。グロンウォールの不等式で、次が成り立つ。</p>
                <BlockMath math="\sup_{t \le T}\|u_m(t)\|^2 + \int_0^T\|\nabla u_m\|^2dt \le C_3(T, \|u_0\|)" />
                <p>(評価 2) <InlineMath math="v \in V" />、<InlineMath math="\|v\|_V \le 1" /> とすると、<InlineMath math="(u_m', v) = (u_m', P_mv) = -(\nabla u_m, \nabla P_mv) + (f(u_m), P_mv)" /> で、<InlineMath math="\|P_mv\|_V \le \|v\|_V" />（固有関数の直交性）、<InlineMath math="\|P_mv\|_H \le \|v\|_H" /> から、<InlineMath math="\|u_m'\|_{V^*} \le \|\nabla u_m\| + C\|f(u_m)\|_{L^2}" /> である。評価 1 により、<InlineMath math="u_m'" /> は <InlineMath math="L^2(0, T; V^*)" /> で有界である。</p>
                <p>(極限) Lemma 6.2-1 により、部分列で、<InlineMath math="u_m \to u" />（<InlineMath math="L^2(0, T; H)" /> で強収束）、<InlineMath math="u_m \rightharpoonup u" />（<InlineMath math="L^2(0, T; V)" /> で弱収束）、<InlineMath math="u_m' \rightharpoonup u_t" />（<InlineMath math="L^2(0, T; V^*)" /> で弱収束）としてよい。さらに、<InlineMath math="u_m \to u" /> がほとんどすべての点で成り立つ部分列をとると、<InlineMath math="f" /> が連続なので <InlineMath math="f(u_m) \to f(u)" /> がほとんどすべての点で成り立ち、<InlineMath math="|f(u_m)|^2 \le 2C^2(1 + |u_m|^2)" /> と、<InlineMath math="u_m \to u" /> が <InlineMath math="L^2" /> で収束することから、一般の優収束定理により、<InlineMath math="f(u_m) \to f(u)" /> が <InlineMath math="L^2(Q)" /> で成り立つ。</p>
                <p>固定した <InlineMath math="k" /> と <InlineMath math="\varphi \in C^1[0, T]" />（<InlineMath math="\varphi(T) = 0" />）について、近似方程式に <InlineMath math="\varphi e_k" /> をかけて積分し、<InlineMath math="m \to \infty" /> とすると、極限 <InlineMath math="u" /> は、同じ方程式を、<InlineMath math="e_k" /> について満たす。<InlineMath math="\{e_k\}" /> の線形結合は、<InlineMath math="V" /> で稠密なので、すべての <InlineMath math="v \in V" /> についての弱形式が従う。<InlineMath math="u \in L^2(V)" />、<InlineMath math="u_t \in L^2(V^*)" /> なので、ライオンス＝マジェネスの補題（5-2 偏微分方程式 の Lemma 3.2-1）により、<InlineMath math="u \in C([0, T]; H)" /> で、初期値は、<InlineMath math="u_m(0) = P_mu_0 \to u_0" /> から、<InlineMath math="u(0) = u_0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の仮定は、非線形項が連続で、リプシッツ連続でなくてもよい点が特徴です。そのかわり、一意性は一般には成り立ちません。</p>

            <ContentBox type="example" title="Example 6.2-2 (ガレルキン近似と評価)">
                <p>Example 6.2-1 の <InlineMath math="f(s) = |s|" />、<InlineMath math="u_0 = e_1" /> で、<InlineMath math="m = 1" /> のガレルキン近似を考える。<InlineMath math="u_1 = g(t)e_1" /> で、<InlineMath math="(f(u_1), e_1) = |g|\int e_1^2 = |g|" /> なので、<InlineMath math="g' = -\pi^2g + |g|" />、<InlineMath math="g(0) = 1" /> である。<InlineMath math="g > 0" /> では <InlineMath math="g' = -(\pi^2 - 1)g" /> で、<InlineMath math="g(t) = e^{-(\pi^2 - 1)t}" /> である。この解は、<InlineMath math="m \ge 2" /> でも、<InlineMath math="u_m = u_1" />（他の係数は <InlineMath math="0" />）として、近似問題の解になる。したがって、評価 1 は、<InlineMath math="\tfrac12\dfrac{d}{dt}g^2 = -(\pi^2 - 1)g^2" /> で、<InlineMath math="\|u_m(t)\|^2 = e^{-2(\pi^2 - 1)t}" />、<InlineMath math="\displaystyle \int_0^T\|\nabla u_m\|^2dt = \pi^2\int_0^Te^{-2(\pi^2 - 1)t}dt" /> となる。<InlineMath math="T = 1" /> では、後者は <InlineMath math="\dfrac{\pi^2}{2(\pi^2 - 1)}(1 - e^{-2(\pi^2 - 1)}) \approx 0.5564" /> で、評価 1 の左辺を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の方法は、非線形項に、より強い増大を許したり、演算子が非線形（p-ラプラシアンなど）である場合にも広げられます。</p>

            <ContentBox type="remark" title="評価と、より一般の非線形項">
                <p>Theorem 6.2-1 の線形増大の条件を弱めると、評価 1 の右辺 <InlineMath math="(f(u_m), u_m)" /> の扱いが難しくなります。たとえば、<InlineMath math="f(s) = s - s^3" />（アレン＝カーン方程式）では、<InlineMath math="(f(u), u) = \|u\|^2 - \|u\|_{L^4}^4" /> なので、評価 1 から、<InlineMath math="\|u_m\|_{L^4}" /> についての評価も同時に得られます。ただし、このとき、<InlineMath math="f(u_m)" /> は <InlineMath math="L^{4/3}(Q)" /> で有界になるだけで、強収束はしません。<InlineMath math="u_m \to u" /> から、ほとんどすべての点で <InlineMath math="f(u_m) \to f(u)" /> が成り立つので、有界性と合わせて（リオンスの補題）、<InlineMath math="f(u_m)" /> の弱収束の極限が <InlineMath math="f(u)" /> であると同定できます。</p>
                <p>演算子が、p-ラプラシアン <InlineMath math="-\operatorname{div}(|\nabla u|^{p-2}\nabla u)" /> の場合、近似解の勾配 <InlineMath math="\nabla u_m" /> の強収束は、アウビン＝リオンスだけでは得られず、§6.1 のミンティの方法（単調性）を組み合わせます。このように、ガレルキン法は、(i) 近似解の評価、(ii) コンパクト性、(iii) 非線形項の極限の同定、の 3 段階で進みます。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、コンパクト性を使って、連続な非線形項をもつ熱方程式の弱解の存在が示せることを見ました。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱解は、<InlineMath math="u \in L^2(V)" />、<InlineMath math="u_t \in L^2(V^*)" /> で、すべての <InlineMath math="v \in V" /> について、<InlineMath math="\langle u_t, v\rangle + (\nabla u, \nabla v) = (f(u), v)" /> を満たす（Definition 6.2-1）。</li>
                    <li>アウビン＝リオンスの補題: <InlineMath math="L^2(V)" /> で有界で、時間微分が <InlineMath math="L^2(V^*)" /> で有界な族は、<InlineMath math="L^2(H)" /> で相対コンパクトである（Lemma 6.2-1）。</li>
                    <li><InlineMath math="f" /> が連続で線形増大なら、ガレルキン近似、エネルギー評価、コンパクト性により、弱解が存在する（Theorem 6.2-1）。</li>
                    <li><InlineMath math="f(s) = |s|" />、<InlineMath math="u_0 = \sqrt2\sin\pi x" /> では、<InlineMath math="u = e^{-(\pi^2 - 1)t}\sqrt2\sin\pi x" /> が弱解である（Example 6.2-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
